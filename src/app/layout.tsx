import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppWidget } from '@/components/whatsapp-widget';

export const metadata: Metadata = {
  title: 'Edu Mali - Éducation pour un Avenir Meilleur',
  description: 'Soutenir l\'éducation des enfants indigents au Mali pour lutter contre l\'analphabétisme et construire un avenir meilleur.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <Header />
        <main>{children}</main>
        <WhatsAppWidget />
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
