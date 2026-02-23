'use client';

import { useState, useEffect } from 'react';
import { Clock, FileText, MessageSquare, Settings, LogOut, Video, Calendar, MapPin } from 'lucide-react';
import Image from 'next/image';

type SessionData = {
  session: {
    id: number;
    clientId: number;
    interpreteId: number;
    date: string;
    duration: number;
    price: number;
    mode: string;
    status: string;
  };
  interprete: {
    id: number;
    name: string;
    photo: string;
  };
};

export default function Compte() {
  const [activeTab, setActiveTab] = useState('historique');
  const [sessions, setSessions] = useState<SessionData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeTab === 'historique') {
      const fetchSessions = async () => {
        setLoading(true);
        try {
          const res = await fetch('/api/sessions');
          if (!res.ok) throw new Error('Failed to fetch');
          const data = await res.json();
          setSessions(data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchSessions();
    }
  }, [activeTab]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-1/4">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-2xl">
                JD
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Jean Dupont</h2>
                <p className="text-sm text-gray-500">Client</p>
              </div>
            </div>
            
            <nav className="space-y-2">
              <button 
                onClick={() => setActiveTab('historique')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'historique' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Clock className="w-5 h-5" />
                Historique
              </button>
              <button 
                onClick={() => setActiveTab('factures')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'factures' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <FileText className="w-5 h-5" />
                Factures
              </button>
              <button 
                onClick={() => setActiveTab('messages')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'messages' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <MessageSquare className="w-5 h-5" />
                Messagerie
                <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">2</span>
              </button>
              <button 
                onClick={() => setActiveTab('parametres')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'parametres' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Settings className="w-5 h-5" />
                Paramètres
              </button>
            </nav>
          </div>

          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-600 font-medium hover:bg-red-50 rounded-xl transition-colors">
            <LogOut className="w-5 h-5" />
            Déconnexion
          </button>
        </div>

        {/* Main Content */}
        <div className="w-full md:w-3/4">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 min-h-[600px]">
            
            {activeTab === 'historique' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Historique des sessions</h2>
                
                {loading ? (
                  <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                ) : sessions.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Aucune session trouvée.</p>
                ) : (
                  <div className="space-y-4">
                    {sessions.map((item) => (
                      <div key={item.session.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border border-gray-100 rounded-2xl hover:shadow-md transition-shadow gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden relative">
                            <Image src={item.interprete.photo} alt={item.interprete.name} fill className="object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900">{item.interprete.name}</h3>
                            <p className="text-sm text-gray-500 flex items-center gap-1">
                              <Calendar className="w-4 h-4" /> 
                              {new Date(item.session.date).toLocaleDateString('fr-FR', {
                                day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                          <div className={`flex items-center gap-1 text-sm font-medium px-3 py-1 rounded-full ${
                            item.session.mode === 'Visio' ? 'text-blue-600 bg-blue-50' : 'text-green-600 bg-green-50'
                          }`}>
                            {item.session.mode === 'Visio' ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                            {item.session.mode}
                          </div>
                          <span className="font-bold text-gray-900">{item.session.price.toFixed(2)} €</span>
                          <button className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors text-sm">
                            Détails
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'factures' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Mes Factures</h2>
                <div className="text-center py-12 text-gray-500">
                  <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Vos factures apparaîtront ici.</p>
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Messagerie</h2>
                <div className="text-center py-12 text-gray-500">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Vous n&apos;avez pas de nouveaux messages.</p>
                </div>
              </div>
            )}

            {activeTab === 'parametres' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Paramètres du compte</h2>
                <div className="max-w-md space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                    <input type="text" defaultValue="Jean Dupont" className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" defaultValue="jean.dupont@example.com" className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md mt-4">
                    Enregistrer les modifications
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
