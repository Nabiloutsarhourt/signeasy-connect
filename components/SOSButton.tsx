'use client';

import { AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SOSButton() {
  const router = useRouter();

  const handleSOSClick = () => {
    // Vibrate if supported
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([200, 100, 200]);
    }
    router.push('/urgence');
  };

  return (
    <button
      onClick={handleSOSClick}
      className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-50 bg-red-600 text-white rounded-full p-4 shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:bg-red-700 hover:scale-105 transition-all flex items-center justify-center"
      aria-label="Demande d'urgence SOS"
    >
      <AlertTriangle className="w-8 h-8" />
    </button>
  );
}
