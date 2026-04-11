import { Inter, Playfair_Display } from 'next/font/google';
import SmoothScrolling from '../components/SmoothScrolling';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], style: ['italic', 'normal'], variable: '--font-playfair' });

export const metadata = {
  title: 'Quikwink - Professional Agency',
  description: 'A premium, modern SaaS-like agency template.',
  icons: {
    icon: '/favicon.ico',
    apple: '/icon-192.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning>
        <SmoothScrolling>
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
