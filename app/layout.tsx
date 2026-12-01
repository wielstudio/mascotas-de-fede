import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartProvider } from '@/lib/cart';
import { CartDrawer } from '@/components/tienda/CartDrawer';
import { FloatingActions } from '@/components/flotantes/FloatingActions';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lasmascotasdefede.com'),
  title: {
    default: 'Las Mascotas de Fede — Veterinaria en Villa Crespo',
    template: '%s · Las Mascotas de Fede',
  },
  description:
    'Veterinaria en Villa Crespo, CABA (Vera 623). Clínica médica, ecografías, electrocardiogramas, cirugías, peluquería y farmacia veterinaria.',
  openGraph: {
    title: 'Las Mascotas de Fede — Veterinaria en Villa Crespo',
    description:
      'Cuidado veterinario moderno, cálido y de confianza en Vera 623, Villa Crespo. Reservá tu turno online o por WhatsApp.',
    type: 'website',
    locale: 'es_AR',
    url: '/',
  },
};

export const viewport: Viewport = {
  themeColor: '#FBF7EE',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${bricolage.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream font-body text-navy">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingActions />
        </CartProvider>
      </body>
    </html>
  );
}
