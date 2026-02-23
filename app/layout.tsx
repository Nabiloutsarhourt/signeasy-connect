import type {Metadata} from 'next';
import './globals.css'; // Global styles
import Navbar from '@/components/Navbar';
import SOSButton from '@/components/SOSButton';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'SignEasy Connect',
  description: 'Mise en relation avec des interprètes LSF',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-900 pb-16 md:pb-0 md:pt-16 flex flex-col min-h-screen" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-white border-t border-gray-200 py-8 mt-12 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
            <p className="mb-4">&copy; 2023 SignEasy Connect. Tous droits réservés.</p>
            <Link href="/devenir-interprete" className="text-blue-600 hover:underline font-medium">
              Vous êtes interprète LSF ? Rejoignez-nous
            </Link>
          </div>
        </footer>
        <SOSButton />
      </body>
    </html>
  );
}
