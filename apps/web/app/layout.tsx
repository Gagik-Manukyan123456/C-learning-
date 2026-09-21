import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { LayoutShell } from '@/components/layout/LayoutShell';

export const metadata: Metadata = {
  title: 'CppMaster — Learn C++ from Zero to Hero',
  description:
    'The most modern, interactive C++ learning platform. Beginner to advanced with AI assistance, live compiler, quizzes, and certificates.',
  metadataBase: new URL('https://cppmaster.dev'),
  openGraph: {
    title: 'CppMaster',
    description: 'Learn C++ interactively',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-dark-900">
        <Providers>
          <LayoutShell>{children}</LayoutShell>
        </Providers>
      </body>
    </html>
  );
}
