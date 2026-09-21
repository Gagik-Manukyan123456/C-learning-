'use client';

import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';

/**
 * Wraps the entire app with:
 * - next-themes for dark/light mode (persisted via localStorage)
 * - react-hot-toast notification portal
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="cpp-theme"
    >
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#e2e8f0',
            border: '1px solid rgba(99,102,241,0.3)',
            borderRadius: '12px',
          },
        }}
      />
    </ThemeProvider>
  );
}
