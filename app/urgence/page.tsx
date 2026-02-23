'use client';

import { AlertTriangle, Stethoscope, ShieldAlert, Car, Home, Video, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Urgence() {
  const [context, setContext] = useState<string | null>(null);
  const [mode, setMode] = useState<'visio' | 'presentiel'>('visio');
  const [isSearching, setIsSearching] = useState(false);
  const router = useRouter();

  const handleSOS = async () => {
    setIsSearching(true);
    try {
      const res = await fetch('/api/sos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, mode }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        alert(`${data.message} (${data.interprete.name})`);
        router.push('/compte'); // Redirect to history
      } else {
        alert(data.error || "Une erreur est survenue.");
        setIsSearching(false);
      }
    } catch (error) {
      console.error(error);
      alert("Erreur de connexion.");
      setIsSearching(false);
    }
  };

  if (isSearching) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center bg-red-50 p-4">
        <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center animate-pulse mb-8">
          <AlertTriangle className="w-16 h-16 text-red-600 animate-bounce" />
        </div>
        <h1 className="text-3xl font-extrabold text-red-900 mb-4 text-center">Recherche en cours...</h1>
        <p className="text-xl text-red-700 text-center max-w-md">
          Nous contactons tous les interprètes disponibles pour votre urgence.
        </p>
        <div className="mt-12 w-full max-w-md bg-white rounded-full h-4 overflow-hidden">
          <div className="bg-red-600 h-full w-1/2 animate-[pulse_1s_ease-in-out_infinite]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-6 md:p-8 shadow-lg">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-red-600 p-4 rounded-full text-white shadow-md">
            <AlertTriangle className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-red-900">Urgence SOS</h1>
            <p className="text-red-700 font-medium text-lg">Trouver un interprète immédiatement</p>
          </div>
        </div>

        {/* Context Selection */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">1. Quel est le problème ?</h2>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button 
            onClick={() => setContext('medical')}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${context === 'medical' ? 'border-red-600 bg-red-100 shadow-md' : 'border-gray-200 bg-white hover:border-red-300'}`}
          >
            <Stethoscope className={`w-12 h-12 mb-3 ${context === 'medical' ? 'text-red-600' : 'text-gray-500'}`} />
            <span className={`font-bold text-lg ${context === 'medical' ? 'text-red-900' : 'text-gray-700'}`}>Médical</span>
          </button>
          <button 
            onClick={() => setContext('police')}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${context === 'police' ? 'border-red-600 bg-red-100 shadow-md' : 'border-gray-200 bg-white hover:border-red-300'}`}
          >
            <ShieldAlert className={`w-12 h-12 mb-3 ${context === 'police' ? 'text-red-600' : 'text-gray-500'}`} />
            <span className={`font-bold text-lg ${context === 'police' ? 'text-red-900' : 'text-gray-700'}`}>Police / Justice</span>
          </button>
          <button 
            onClick={() => setContext('accident')}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${context === 'accident' ? 'border-red-600 bg-red-100 shadow-md' : 'border-gray-200 bg-white hover:border-red-300'}`}
          >
            <Car className={`w-12 h-12 mb-3 ${context === 'accident' ? 'text-red-600' : 'text-gray-500'}`} />
            <span className={`font-bold text-lg ${context === 'accident' ? 'text-red-900' : 'text-gray-700'}`}>Accident</span>
          </button>
          <button 
            onClick={() => setContext('domicile')}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${context === 'domicile' ? 'border-red-600 bg-red-100 shadow-md' : 'border-gray-200 bg-white hover:border-red-300'}`}
          >
            <Home className={`w-12 h-12 mb-3 ${context === 'domicile' ? 'text-red-600' : 'text-gray-500'}`} />
            <span className={`font-bold text-lg ${context === 'domicile' ? 'text-red-900' : 'text-gray-700'}`}>Domicile</span>
          </button>
        </div>

        {/* Mode Selection */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">2. Comment ?</h2>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button 
            onClick={() => setMode('visio')}
            className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${mode === 'visio' ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-200 bg-white hover:border-blue-300'}`}
          >
            <Video className={`w-8 h-8 ${mode === 'visio' ? 'text-blue-600' : 'text-gray-500'}`} />
            <span className={`font-bold text-lg ${mode === 'visio' ? 'text-blue-900' : 'text-gray-700'}`}>Visio (Plus rapide)</span>
          </button>
          <button 
            onClick={() => setMode('presentiel')}
            className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${mode === 'presentiel' ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-200 bg-white hover:border-blue-300'}`}
          >
            <MapPin className={`w-8 h-8 ${mode === 'presentiel' ? 'text-blue-600' : 'text-gray-500'}`} />
            <span className={`font-bold text-lg ${mode === 'presentiel' ? 'text-blue-900' : 'text-gray-700'}`}>Venir ici</span>
          </button>
        </div>

        {/* Submit */}
        <button 
          onClick={handleSOS}
          disabled={!context}
          className={`w-full flex items-center justify-center gap-4 py-6 rounded-2xl text-2xl font-extrabold text-white shadow-xl transition-all ${!context ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 hover:scale-105'}`}
        >
          <Send className="w-8 h-8" />
          LANCER L&apos;ALERTE
        </button>
        {!context && (
          <p className="text-center text-red-500 mt-4 font-medium">Veuillez choisir un problème d&apos;abord.</p>
        )}
      </div>
    </div>
  );
}
