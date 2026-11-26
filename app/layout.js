import { Syne, DM_Mono, Lora } from 'next/font/google';
import './globals.css';

const syne = Syne({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--f-display' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono' });
const lora = Lora({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-body' });

export const metadata = {
  title: 'Sudharsan S — Frontend Engineer',
  description: 'Frontend Developer building production-grade React & TypeScript web apps.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${mono.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
