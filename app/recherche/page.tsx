'use client';

import { useState, useEffect, Suspense } from 'react';
import { MapPin, Video, Star, Filter, Search as SearchIcon } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';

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
};

function RechercheContent() {
  const searchParams = useSearchParams();
  const initialSpecialite = searchParams.get('specialite') || '';
  
  const [interpretes, setInterpretes] = useState<Interprete[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState(initialSpecialite || 'Tous');

  useEffect(() => {
    const fetchInterpretes = async () => {
      setLoading(true);
      try {
        let url = '/api/interpretes';
        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (filter !== 'Tous') {
          if (['Visio', 'Présentiel'].includes(filter)) {
            // We'll filter mode on client side for simplicity
          } else {
            params.append('specialite', filter);
          }
        }
        
        if (params.toString()) {
          url += `?${params.toString()}`;
        }

        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch');
        let data = await res.json();
        
        if (['Visio', 'Présentiel'].includes(filter)) {
          data = data.filter((i: Interprete) => i.mode.includes(filter));
        }
        
        setInterpretes(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchInterpretes();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, filter]);

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-4rem)]">
      {/* Sidebar / List */}
      <div className="w-full md:w-1/3 bg-white border-r border-gray-200 overflow-y-auto flex flex-col">
        {/* Search Header */}
        <div className="p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h1 className="text-2xl font-bold mb-4">Trouver un interprète</h1>
          
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Nom, spécialité..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-xl border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            <button className="p-2 bg-gray-100 rounded-xl text-gray-600 hover:bg-gray-200">
              <Filter className="w-6 h-6" />
            </button>
          </div>

          {/* Quick Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['Tous', 'En Visio', 'Présentiel', 'Médical', 'Juridique', 'Éducation', 'Entreprise'].map(f => {
              const filterValue = f === 'En Visio' ? 'Visio' : f;
              return (
                <button 
                  key={f}
                  onClick={() => setFilter(filterValue)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${filter === filterValue ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results List */}
        <div className="p-4 flex-1">
          {loading ? (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-4">{interpretes.length} interprètes trouvés</p>
              <div className="space-y-4">
                {interpretes.map((interprete) => (
                  <Link href={`/interprete/${interprete.id}`} key={interprete.id} className="block bg-white border border-gray-200 rounded-2xl p-4 hover:border-blue-500 hover:shadow-md transition-all">
                    <div className="flex gap-4">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={interprete.photo} alt={interprete.name} fill className="object-cover" referrerPolicy="no-referrer" />
                        {interprete.available && (
                          <div className="absolute top-1 right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold text-lg text-gray-900">{interprete.name}</h3>
                          <span className="font-semibold text-blue-600">{interprete.price}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium text-gray-900">{interprete.rating}</span>
                          <span>({interprete.reviews} avis)</span>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-2">
                          {interprete.specialties.map((spec, i) => (
                            <span key={i} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-md">
                              {spec}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          {interprete.mode.includes('Visio') && (
                            <div className="flex items-center gap-1">
                              <Video className="w-4 h-4" /> Visio
                            </div>
                          )}
                          {interprete.mode.includes('Présentiel') && (
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" /> {interprete.distance}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Map Area (Desktop) */}
      <div className="hidden md:block md:w-2/3 bg-gray-100 relative">
        {/* Placeholder for Map */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
          <MapPin className="w-16 h-16 mb-4 opacity-50" />
          <p className="text-lg font-medium">Carte interactive (Google Maps / Mapbox)</p>
          <p className="text-sm">Affiche les interprètes disponibles autour de vous</p>
        </div>
      </div>
    </div>
  );
}

export default function Recherche() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>}>
      <RechercheContent />
    </Suspense>
  );
}
