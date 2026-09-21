'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import api from '@/lib/api';

type Status = 'loading' | 'success' | 'error';

export function VerifyEmailContent() {
  const params = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    const token = params.get('token');
    if (!token) {
      setStatus('error');
      return;
    }

    api
      .get(`/auth/verify-email?token=${encodeURIComponent(token)}`)
      .then(() => {
        setStatus('success');
        setTimeout(() => router.push('/auth/login'), 3000);
      })
      .catch(() => setStatus('error'));
  }, [params, router]);

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl p-10 text-center max-w-md border border-white/10 z-10"
      >
        {status === 'loading' && (
          <>
            <Loader2 className="w-12 h-12 text-primary-light animate-spin mx-auto mb-4" />
            <h2 className="text-xl font-bold">Verifying your email…</h2>
          </>
        )}
        {status === 'success' && (
          <>
            <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-4" />
            <h2 className="text-2xl font-black mb-2">Email Verified!</h2>
            <p className="text-gray-400 text-sm mb-6">
              Your account is active. Redirecting you to sign in…
            </p>
            <Link href="/auth/login" className="btn-primary inline-flex">
              Go to Sign In
            </Link>
          </>
        )}
        {status === 'error' && (
          <>
            <XCircle className="w-14 h-14 text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-black mb-2">Verification Failed</h2>
            <p className="text-gray-400 text-sm mb-6">
              The link is invalid or has expired. Request a new one from your profile.
            </p>
            <Link href="/auth/login" className="btn-ghost inline-flex">
              Back to Sign In
            </Link>
          </>
        )}
      </motion.div>
    </div>
  );
}
