'use client';

import { useParams } from 'next/navigation';
import { Star, Video, MapPin, CheckCircle, Calendar, MessageCircle, PlayCircle, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';

type Interprete = {
  id: number;
  name: string;
  photo: string;
  rating: number;
  reviews: number;
  specialties: string[];
  mode: string[];
  distance: string;
  price: string;
  available: boolean;
  verified: boolean;
  bio: string;
  diploma: string;
};

export default function InterpreteProfile() {
  const params = useParams();
  const id = params.id;
  
  const [interprete, setInterprete] = useState<Interprete | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterprete = async () => {
      try {
        const res = await fetch(`/api/interpretes/${id}`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setInterprete(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchInterprete();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!interprete) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Interprète introuvable</h1>
        <Link href="/recherche" className="text-blue-600 hover:underline">
          Retour à la recherche
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header Profile */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div className="px-6 pb-6 relative">
          <div className="flex justify-between items-end -mt-16 mb-4">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md">
              <Image src={interprete.photo} alt={interprete.name} fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex gap-2">
              <button className="p-3 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors">
                <MessageCircle className="w-6 h-6" />
              </button>
              <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors shadow-md">
                Réserver
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-3xl font-extrabold text-gray-900">{interprete.name}</h1>
              {interprete.verified && (
                <span title="Diplôme vérifié">
                  <ShieldCheck className="w-6 h-6 text-green-500" />
                </span>
              )}
            </div>
            <p className="text-lg text-gray-600 mb-4">{interprete.diploma}</p>

            <div className="flex flex-wrap gap-4 text-sm text-gray-700 mb-6">
              <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1.5 rounded-full text-yellow-700 font-medium">
                <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                {interprete.rating} ({interprete.reviews} avis)
              </div>
              <div className="flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-full text-blue-700 font-medium">
                <span className="font-bold">{interprete.price}</span>
              </div>
              {interprete.available && (
                <div className="flex items-center gap-1 bg-green-50 px-3 py-1.5 rounded-full text-green-700 font-medium">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Disponible aujourd&apos;hui
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
          {/* Video Presentation */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Video className="w-6 h-6 text-blue-600" />
              Présentation LSF
            </h2>
            <div className="relative w-full aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-md group cursor-pointer">
              <Image src="https://picsum.photos/800/450?random=4" alt="Video Thumbnail" fill className="object-cover opacity-70 group-hover:opacity-50 transition-opacity" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayCircle className="w-16 h-16 text-white opacity-90 group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-medium text-lg drop-shadow-md">Bonjour, je suis {interprete.name.split(' ')[0]}...</p>
              </div>
            </div>
          </section>

          {/* Bio & Specialties */}
          <section>
            <h2 className="text-2xl font-bold mb-4">À propos</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">{interprete.bio}</p>
            
            <h3 className="text-xl font-bold mb-3">Spécialités</h3>
            <div className="flex flex-wrap gap-2">
              {interprete.specialties.map((spec, i) => (
                <span key={i} className="px-4 py-2 bg-gray-100 text-gray-800 rounded-xl font-medium">
                  {spec}
                </span>
              ))}
            </div>
          </section>

          {/* Reviews */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Avis des clients sourds</h2>
            <div className="space-y-4">
              {[1, 2].map((review) => (
                <div key={review} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                      <div>
                        <p className="font-bold text-gray-900">Client Anonyme</p>
                        <p className="text-sm text-gray-500">Il y a 2 jours</p>
                      </div>
                    </div>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                  </div>
                  <p className="text-gray-700">&quot;Très claire dans ses gestes, très expressive. Elle a parfaitement traduit mon rendez-vous médical. Je recommande !&quot;</p>
                  <div className="mt-4 flex gap-2">
                    <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-md border border-green-100">Clarté des gestes: 5/5</span>
                    <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-md border border-blue-100">Expressivité: 5/5</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Booking Card */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="text-xl font-bold mb-4">Disponibilités</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">Aujourd&apos;hui</span>
                </div>
                <span className="text-green-600 font-bold">14:00 - 18:00</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">Demain</span>
                </div>
                <span className="text-gray-900 font-bold">09:00 - 12:00</span>
              </div>
            </div>

            <h4 className="font-bold mb-3">Modes d&apos;intervention</h4>
            <div className="space-y-2 mb-6">
              {interprete.mode.includes('Visio') && (
                <div className="flex items-center gap-2 text-gray-700">
                  <Video className="w-5 h-5 text-blue-600" />
                  <span>Visioconférence</span>
                </div>
              )}
              {interprete.mode.includes('Présentiel') && (
                <div className="flex items-center gap-2 text-gray-700">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span>Présentiel (jusqu&apos;à 20km)</span>
                </div>
              )}
            </div>

            <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-colors shadow-md text-lg">
              Demander une session
            </button>
            <p className="text-center text-sm text-gray-500 mt-3">Aucun paiement avant validation</p>
          </div>
        </div>
      </div>
    </div>
  );
}
