
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfessionalProfile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col flex-1 bg-background-light">
      <header className="sticky top-0 z-50 flex items-center bg-white/80 backdrop-blur-md p-4 justify-between border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold">Perfil del Profesional</h2>
        <button className="size-10 flex items-center justify-center"><span className="material-symbols-outlined">share</span></button>
      </header>

      <main className="pb-32">
        <div className="p-4 flex flex-col items-center">
          <div className="relative mb-4">
            <div className="size-32 rounded-full border-4 border-white shadow-md bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/pro-man/200/200')` }}></div>
            <div className="absolute bottom-1 right-1 bg-primary text-white p-1 rounded-full border-2 border-white">
              <span className="material-symbols-outlined text-sm block fill-icon">verified</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold">Matias G.</h1>
          <p className="text-gray-500">Electricista Matriculado</p>
          <div className="flex items-center gap-1 mt-1 text-primary">
            <span className="material-symbols-outlined text-sm fill-icon">verified_user</span>
            <span className="text-xs font-semibold uppercase">Profesional Verificado</span>
          </div>
          <button className="mt-4 w-full max-w-[280px] bg-gray-100 py-2 rounded-lg font-bold text-sm">Ver Certificaciones</button>
        </div>

        <div className="grid grid-cols-3 gap-3 px-4 py-3">
          <div className="bg-white rounded-xl border border-gray-100 p-3 text-center">
            <div className="flex items-center justify-center gap-1">
              <span className="text-xl font-bold">4.8</span>
              <span className="material-symbols-outlined text-primary text-lg fill-icon">star</span>
            </div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Reseñas</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-3 text-center">
            <p className="text-xl font-bold">150+</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Trabajos</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-3 text-center">
            <p className="text-xl font-bold">5 años</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase">Exp.</p>
          </div>
        </div>

        <div className="px-4 py-6">
          <h3 className="text-lg font-bold mb-2">Sobre mí</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Especialista en instalaciones eléctricas residenciales y comerciales en CABA y AMBA. 
            Ofrezco un servicio profesional, puntual y con garantía de calidad.
          </p>
        </div>

        <div className="px-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold">Galería de trabajos</h3>
            <span className="text-primary text-sm font-semibold">Ver todos</span>
          </div>
          <div className="flex overflow-x-auto gap-3 no-scrollbar">
            {[1, 2, 3].map(i => (
              <div key={i} className="min-w-[160px] h-32 rounded-lg bg-cover bg-center flex-shrink-0" style={{ backgroundImage: `url('https://picsum.photos/seed/work-${i}/300/200')` }}></div>
            ))}
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-lg border-t border-gray-100 p-4 pb-8 flex gap-3 z-50 max-w-[430px] mx-auto">
        <button 
          onClick={() => navigate('/chat/p1')}
          className="flex-1 h-14 bg-gray-50 rounded-xl flex items-center justify-center gap-2 font-bold"
        >
          <span className="material-symbols-outlined fill-icon">chat</span>
          Chat
        </button>
        <button className="flex-[1.5] h-14 bg-primary text-white rounded-xl flex items-center justify-center gap-2 font-bold shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined fill-icon">call</span>
          Llamar
        </button>
      </footer>
    </div>
  );
};

export default ProfessionalProfile;
