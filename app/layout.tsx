import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LaunchPad - Build Your Next Big Idea',
  description: 'The modern platform for teams who want to ship faster, collaborate better, and build products that users love.',
  keywords: 'SaaS, productivity, collaboration, software, platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
