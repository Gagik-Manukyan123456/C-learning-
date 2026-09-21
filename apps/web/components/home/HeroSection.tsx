'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Play, Sparkles, Star } from 'lucide-react';

const CODE_SNIPPET = `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> v = {5, 3, 1, 4, 2};
    std::sort(v.begin(), v.end());

    for (auto n : v)
        std::cout << n << " ";

    return 0; // Output: 1 2 3 4 5
}`;

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-glow-pulse [animation-delay:1.5s]" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-accent-pink/10 rounded-full blur-3xl animate-glow-pulse [animation-delay:3s]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99,102,241,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.8) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="section-tag mb-6"
            >
              <Sparkles className="w-4 h-4" />
              The #1 C++ Learning Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
            >
              Master{' '}
              <span className="gradient-text">C++</span>
              <br />
              From Zero to{' '}
              <span className="relative">
                Hero
                <motion.span
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-400 leading-relaxed mb-8 max-w-lg"
            >
              Interactive lessons, live in-browser compiler, AI-powered assistant,
              quizzes, and certificates. Everything you need to go from beginner to
              expert C++ developer.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Link href="/auth/register" className="btn-primary text-base px-8 py-3">
                Start Learning Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/compiler" className="btn-ghost text-base px-8 py-3">
                <Play className="w-4 h-4 fill-current" />
                Try Compiler
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-dark-900 bg-gradient-to-br from-primary to-accent"
                    style={{ filter: `hue-rotate(${i * 40}deg)` }}
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Trusted by <span className="text-gray-300 font-medium">50,000+</span> learners
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right — code editor mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block animate-float"
          >
            <div className="glass rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border border-white/10">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-dark-700">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
                <span className="ml-2 text-xs text-gray-500 font-mono">main.cpp</span>
                <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent-green/10 border border-accent-green/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
                  <span className="text-xs text-accent-green font-medium">Running</span>
                </div>
              </div>

              {/* Code body */}
              <div className="p-6 font-mono text-sm leading-relaxed">
                {CODE_SNIPPET.split('\n').map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + i * 0.06 }}
                    className="flex"
                  >
                    <span className="w-8 text-right text-gray-600 mr-4 select-none shrink-0">
                      {i + 1}
                    </span>
                    <span
                      className="text-gray-300"
                      dangerouslySetInnerHTML={{ __html: highlightLine(line) }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Output console */}
              <div className="border-t border-white/5 bg-dark-900 px-4 py-3">
                <p className="text-xs text-gray-600 mb-1">Output</p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8 }}
                  className="text-sm font-mono text-accent-green"
                >
                  1 2 3 4 5
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Very lightweight syntax highlight for the hero snippet (no runtime dep). */
function highlightLine(line: string): string {
  return line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /(#include|int|auto|return|for)/g,
      '<span style="color:#818cf8">$1</span>'
    )
    .replace(
      /(std|cout|endl|vector|sort)/g,
      '<span style="color:#22d3ee">$1</span>'
    )
    .replace(/(\/\/.*$)/g, '<span style="color:#4b5563">$1</span>')
    .replace(/(".*?")/g, '<span style="color:#10b981">$1</span>');
}
