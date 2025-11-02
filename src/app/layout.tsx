import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Inter, Figtree } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

export const metadata: Metadata = {
  title: 'FoodChain Connect',
  description: 'Connecting surplus food with those in need.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${figtree.variable} font-body antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
