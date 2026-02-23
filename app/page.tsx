import Link from 'next/link';
import { Search, Stethoscope, Scale, GraduationCap, Briefcase, Video, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
          Besoin d&apos;un interprète LSF ?
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Trouvez rapidement un professionnel qualifié pour vos rendez-vous, en visio ou en présentiel.
        </p>
        
        <Link 
          href="/recherche" 
          className="inline-flex items-center justify-center gap-3 bg-blue-600 text-white text-2xl font-bold px-8 py-6 rounded-2xl shadow-lg hover:bg-blue-700 transition-transform hover:scale-105 w-full md:w-auto"
        >
          <Search className="w-8 h-8" />
          Trouver un interprète
        </Link>
      </div>

      {/* Modes de consultation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
          <div className="bg-green-100 p-4 rounded-full text-green-600">
            <Video className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">En Visioconférence</h3>
            <p className="text-gray-600">Interprétation à distance immédiate ou sur rendez-vous avec notre outil vidéo adapté.</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
          <div className="bg-blue-100 p-4 rounded-full text-blue-600">
            <MapPin className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">En Présentiel</h3>
            <p className="text-gray-600">Trouvez un interprète près de chez vous grâce à la géolocalisation.</p>
          </div>
        </div>
      </div>

      {/* Spécialités */}
      <h2 className="text-2xl font-bold mb-6 text-center">Recherche par spécialité</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link href="/recherche?specialite=medical" className="flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-500 hover:shadow-md transition-all group">
          <Stethoscope className="w-12 h-12 text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
          <span className="font-semibold text-gray-800">Médical</span>
        </Link>
        <Link href="/recherche?specialite=juridique" className="flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-500 hover:shadow-md transition-all group">
          <Scale className="w-12 h-12 text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
          <span className="font-semibold text-gray-800">Juridique</span>
        </Link>
        <Link href="/recherche?specialite=education" className="flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-500 hover:shadow-md transition-all group">
          <GraduationCap className="w-12 h-12 text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
          <span className="font-semibold text-gray-800">Éducation</span>
        </Link>
        <Link href="/recherche?specialite=entreprise" className="flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-500 hover:shadow-md transition-all group">
          <Briefcase className="w-12 h-12 text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
          <span className="font-semibold text-gray-800">Entreprise</span>
        </Link>
      </div>
    </div>
  );
}
