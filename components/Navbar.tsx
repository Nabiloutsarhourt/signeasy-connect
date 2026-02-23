import Link from 'next/link';
import { Home, Search, User, HelpCircle, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="hidden md:flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="font-bold text-xl text-gray-900">SignEasy</span>
          </Link>
          
          <div className="flex justify-around w-full md:w-auto md:gap-8">
            <Link href="/" className="flex flex-col items-center justify-center w-16 h-16 text-gray-600 hover:text-blue-600">
              <Home className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Accueil</span>
            </Link>
            <Link href="/recherche" className="flex flex-col items-center justify-center w-16 h-16 text-gray-600 hover:text-blue-600">
              <Search className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Chercher</span>
            </Link>
            <Link href="/compte" className="flex flex-col items-center justify-center w-16 h-16 text-gray-600 hover:text-blue-600">
              <User className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Compte</span>
            </Link>
            <Link href="/aide" className="flex flex-col items-center justify-center w-16 h-16 text-gray-600 hover:text-blue-600">
              <HelpCircle className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Aide</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
