import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'PureTodo — Focus on What Matters',
  description:
    'A minimalist todo app that respects your time. No distractions, no over-engineering — just you and your tasks.',
  keywords: ['todo', 'tasks', 'minimalist', 'productivity'],
  authors: [{ name: 'PureTodo' }],
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'PureTodo — Focus on What Matters',
    description:
      'A minimalist todo app that respects your time. No distractions, no over-engineering — just you and your tasks.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'PureTodo — Focus on What Matters',
    description:
      'A minimalist todo app that respects your time.',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('puretodo-theme');
                  var theme = stored ? JSON.parse(stored) : 'system';
                  var resolved = 'light';
                  if (theme === 'dark') {
                    resolved = 'dark';
                  } else if (theme === 'system') {
                    resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  document.documentElement.classList.add(resolved);
                } catch(e) {
                  document.documentElement.classList.add('light');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full font-sans bg-background text-foreground">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
