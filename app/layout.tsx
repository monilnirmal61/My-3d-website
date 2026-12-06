import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'My 3D Website',
  description: 'An interactive 3D website built with Next.js, React Three Fiber and Supabase.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
