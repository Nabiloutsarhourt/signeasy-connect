'use client';

import { PlayCircle, HelpCircle, Search, FileText } from 'lucide-react';
import Image from 'next/image';

const TUTORIELS = [
  { id: 1, title: "Comment trouver un interprète ?", duration: "2:15" },
  { id: 2, title: "Comment utiliser le bouton SOS ?", duration: "1:30" },
  { id: 3, title: "Comment payer une session ?", duration: "3:00" },
  { id: 4, title: "Comment laisser un avis ?", duration: "1:45" },
];

export default function Aide() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4 flex items-center justify-center gap-3">
          <HelpCircle className="w-10 h-10 text-blue-600" />
          Centre d&apos;Aide
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Toutes nos explications sont disponibles en Langue des Signes Française (LSF).
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
        <input 
          type="text" 
          placeholder="Rechercher une aide..." 
          className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg transition-all"
        />
      </div>

      {/* Video Tutorials Grid */}
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <PlayCircle className="w-6 h-6 text-blue-600" />
        Tutoriels Vidéo LSF
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {TUTORIELS.map((tuto) => (
          <div key={tuto.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group cursor-pointer hover:shadow-md transition-all">
            <div className="relative w-full aspect-video bg-gray-900">
              <Image src={`https://picsum.photos/600/338?random=${tuto.id + 10}`} alt={tuto.title} fill className="object-cover opacity-70 group-hover:opacity-50 transition-opacity" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayCircle className="w-16 h-16 text-white opacity-90 group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-medium">
                {tuto.duration}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">{tuto.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Text FAQ Link */}
      <div className="bg-blue-50 rounded-3xl p-8 text-center border border-blue-100">
        <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Vous préférez lire ?</h2>
        <p className="text-gray-600 mb-6">Consultez notre Foire Aux Questions au format texte classique.</p>
        <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors">
          Voir la FAQ texte
        </button>
      </div>
    </div>
  );
}
