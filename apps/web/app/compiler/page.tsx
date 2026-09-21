'use client';

import { useState, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Copy, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import api from '@/lib/api';
import toast from 'react-hot-toast';

// Monaco editor is large; load it client-side only
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

const DEFAULT_CODE = `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> nums = {5, 3, 8, 1, 9, 2};
    std::sort(nums.begin(), nums.end());

    std::cout << "Sorted: ";
    for (int n : nums) {
        std::cout << n << " ";
    }
    std::cout << std::endl;

    return 0;
}`;

interface RunResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  executionTimeMs: number;
}

export default function CompilerPage() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  const run = async () => {
    setRunning(true);
    setResult(null);
    try {
      const res = await api.post('/compiler/run', { code, language: 'cpp' });
      setResult(res.data.data);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Execution failed.';
      toast.error(msg);
    } finally {
      setRunning(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(code);
    toast.success('Code copied!');
  };

  const reset = () => setCode(DEFAULT_CODE);

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mt-6 mb-6"
        >
          <div>
            <h1 className="text-2xl font-black">Online C++ Compiler</h1>
            <p className="text-sm text-gray-500 mt-0.5">Write, compile, and run C++ directly in your browser</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={copy}>
              <Copy className="w-3.5 h-3.5" /> Copy
            </Button>
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </Button>
            <Button size="md" onClick={run} loading={running} className="px-6">
              <Play className="w-4 h-4 fill-current" />
              Run Code
            </Button>
          </div>
        </motion.div>

        {/* Editor + Output grid */}
        <div className="grid lg:grid-cols-2 gap-4 h-[calc(100vh-200px)]">
          {/* Editor */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl overflow-hidden border border-white/5 flex flex-col"
          >
            {/* Tab bar */}
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-dark-700">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
              </div>
              <span className="text-xs text-gray-500 font-mono ml-1">main.cpp</span>
              <div className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 text-primary-light text-xs">
                C++17
              </div>
            </div>

            <div className="flex-1">
              <Suspense fallback={<div className="flex-1 flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>}>
                <MonacoEditor
                  height="100%"
                  language="cpp"
                  value={code}
                  onChange={(v) => setCode(v ?? '')}
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                    fontLigatures: true,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    lineNumbersMinChars: 3,
                    padding: { top: 12, bottom: 12 },
                    bracketPairColorization: { enabled: true },
                    smoothScrolling: true,
                    cursorBlinking: 'smooth',
                  }}
                />
              </Suspense>
            </div>
          </motion.div>

          {/* Output */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl overflow-hidden border border-white/5 flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-dark-700">
              <span className="text-xs text-gray-500 font-medium">Output Console</span>
              {result && (
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-medium ${result.exitCode === 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    Exit: {result.exitCode}
                  </span>
                  <span className="text-xs text-gray-600">{result.executionTimeMs}ms</span>
                </div>
              )}
            </div>

            <div className="flex-1 p-4 font-mono text-sm overflow-y-auto">
              {running ? (
                <div className="flex items-center gap-2 text-gray-500">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Compiling and running…
                </div>
              ) : result ? (
                <>
                  {result.stdout && (
                    <div>
                      <p className="text-xs text-gray-600 mb-2">stdout</p>
                      <pre className="text-emerald-300 whitespace-pre-wrap">{result.stdout}</pre>
                    </div>
                  )}
                  {result.stderr && (
                    <div className={result.stdout ? 'mt-4' : ''}>
                      <p className="text-xs text-gray-600 mb-2">stderr</p>
                      <pre className="text-red-400 whitespace-pre-wrap">{result.stderr}</pre>
                    </div>
                  )}
                  {!result.stdout && !result.stderr && (
                    <p className="text-gray-600">(no output)</p>
                  )}
                </>
              ) : (
                <p className="text-gray-600">Click <span className="text-primary-light">Run Code</span> to see output here.</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
