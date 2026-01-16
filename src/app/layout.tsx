import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FirebaseClientProvider } from '@/firebase';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { DynamicChatbot } from '@/components/shared/DynamicChatbot';

const fontBody = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: {
    default: "Naija Property Hub",
    template: "%s | Naija Property Hub",
  },
  description: 'Your trusted partner for buying, selling, and renting properties in Nigeria. Discover exclusive listings and get expert guidance.',
  keywords: ['real estate nigeria', 'property for sale lagos', 'house for sale abuja', 'naija property hub'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased',
          fontBody.variable
        )}
      >
        <FirebaseClientProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <DynamicChatbot />
          <WhatsAppButton />
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
