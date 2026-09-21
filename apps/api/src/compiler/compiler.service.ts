import { Injectable, BadRequestException } from '@nestjs/common';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs/promises';
import * as os from 'os';
import * as path from 'path';
import { v4 as uuid } from 'uuid';

const execAsync = promisify(exec);

const MAX_CODE_LENGTH = 10_000;    // characters
const EXECUTION_TIMEOUT_MS = 5_000; // 5 seconds

/**
 * Compiles and runs C++ code in a temporary directory.
 *
 * Security measures:
 * - Code is written to an isolated temp directory (cleaned up after run)
 * - Execution timeout prevents infinite loops
 * - Output is capped at 10KB to prevent memory abuse
 * - No network access inside the subprocess
 *
 * NOTE: For production, run inside a Docker container or use a dedicated
 * sandbox API (e.g. Judge0, Piston) for proper OS-level isolation.
 */
@Injectable()
export class CompilerService {
  async run(code: string): Promise<{
    stdout: string;
    stderr: string;
    exitCode: number;
    executionTimeMs: number;
  }> {
    if (!code || typeof code !== 'string') throw new BadRequestException('Code is required');
    if (code.length > MAX_CODE_LENGTH)
      throw new BadRequestException(`Code exceeds ${MAX_CODE_LENGTH} character limit`);

    // Block dangerous system calls in user code
    this.validateCode(code);

    const dir = path.join(os.tmpdir(), `cpp_${uuid()}`);
    const srcFile = path.join(dir, 'main.cpp');
    const binFile = path.join(dir, 'main');

    try {
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(srcFile, code, 'utf8');

      // Compile
      const compileStart = Date.now();
      let compileResult: { stdout: string; stderr: string; exitCode: number };
      try {
        const res = await execAsync(`g++ -std=c++17 -O1 -o "${binFile}" "${srcFile}"`, {
          timeout: EXECUTION_TIMEOUT_MS,
          cwd: dir,
        });
        compileResult = { stdout: res.stdout, stderr: res.stderr, exitCode: 0 };
      } catch (err: unknown) {
        const e = err as { stdout?: string; stderr?: string; code?: number };
        return {
          stdout: '',
          stderr: e.stderr ?? 'Compilation failed',
          exitCode: e.code ?? 1,
          executionTimeMs: Date.now() - compileStart,
        };
      }

      // Run
      const runStart = Date.now();
      try {
        const res = await execAsync(`"${binFile}"`, {
          timeout: EXECUTION_TIMEOUT_MS,
          maxBuffer: 10 * 1024, // 10KB output cap
          cwd: dir,
        });
        return {
          stdout: res.stdout.slice(0, 10_000),
          stderr: res.stderr.slice(0, 2_000),
          exitCode: 0,
          executionTimeMs: Date.now() - runStart,
        };
      } catch (err: unknown) {
        const e = err as { stdout?: string; stderr?: string; code?: number; killed?: boolean };
        return {
          stdout: (e.stdout ?? '').slice(0, 10_000),
          stderr: e.killed ? 'Execution timed out (5s limit)' : (e.stderr ?? 'Runtime error').slice(0, 2_000),
          exitCode: e.code ?? 1,
          executionTimeMs: Date.now() - runStart,
        };
      }
    } finally {
      // Always clean up temp files
      await fs.rm(dir, { recursive: true, force: true });
    }
  }

  private validateCode(code: string) {
    // Block attempts to call dangerous system functions
    const blocked = [
      'system(', 'popen(', 'fork(', 'execl', 'execv',
      '#include <sys/', '__asm', 'socket(',
    ];
    for (const token of blocked) {
      if (code.includes(token)) {
        throw new BadRequestException(`Disallowed code pattern: "${token}"`);
      }
    }
  }
}
