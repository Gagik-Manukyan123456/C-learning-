'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';
import toast from 'react-hot-toast';

function OAuthCallbackHandler() {
  const params = useSearchParams();
  const router = useRouter();
  const { setAuth } = useAuthStore();

  useEffect(() => {
    const token = params.get('token');
    const userId = params.get('userId');

    if (!token || !userId) {
      toast.error('Google sign-in failed.');
      router.replace('/auth/login');
      return;
    }

    api
      .get('/users/me', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setAuth(res.data.data, token);
        toast.success('Signed in with Google!');
        router.replace('/dashboard');
      })
      .catch(() => {
        toast.error('Could not complete Google sign-in.');
        router.replace('/auth/login');
      });
  }, [params, router, setAuth]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <Loader2 className="w-10 h-10 text-primary-light animate-spin" />
      <p className="text-gray-400 text-sm">Completing sign-in…</p>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary-light animate-spin" />
        </div>
      }
    >
      <OAuthCallbackHandler />
    </Suspense>
  );
}
