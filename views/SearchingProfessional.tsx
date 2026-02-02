
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchingProfessional: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => navigate('/chat/p1'), 1000);
          return 100;
        }
        return p + 5;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="flex flex-col flex-1 relative overflow-hidden bg-background-light">
      {/* Background Map Simulation */}
      <div 
        className="absolute inset-0 bg-cover bg-center grayscale opacity-40" 
        style={{ backgroundImage: `url('https://picsum.photos/seed/ba-map/800/1200')` }}
      />
      
      <header className="absolute top-0 inset-x-0 z-20 flex items-center bg-white/90 backdrop-blur-md p-4 justify-between border-b border-gray-100">
        <span className="material-symbols-outlined cursor-pointer">arrow_back_ios</span>
        <h2 className="text-lg font-black tracking-tighter uppercase">XERCA</h2>
        <div className="w-6"></div>
      </header>

      <div className="relative z-10 flex-1 flex flex-col pt-24 items-center px-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/50 w-full text-center mb-8">
          <h3 className="text-xl font-bold pb-2 tracking-tight">Escaneando lo que está XERCA...</h3>
          <p className="text-gray-500 text-sm font-medium mb-3">Conectando con proveedores y comercios locales</p>
          <div className="rounded-full bg-gray-200 h-1.5 w-full overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* Pulsating Center */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
             <div className="z-10 bg-primary p-3 rounded-full shadow-lg border-2 border-white animate-bounce">
              <span className="material-symbols-outlined text-white text-3xl">radar</span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full animate-ping"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full border border-primary/30"></div>
          </div>
        </div>

        <div className="mt-auto w-full p-4 space-y-4">
          <div className="flex gap-4 rounded-xl bg-white p-4 shadow-xl border border-gray-100">
            <div className="flex flex-col gap-1 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-xl">security</span>
                <p className="font-bold text-base">Comprá con confianza</p>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                En XERCA verificamos cada perfil y comercio para que tu experiencia sea segura y rápida.
              </p>
            </div>
          </div>
          
          <button 
            onClick={() => navigate('/')}
            className="w-full py-4 rounded-xl bg-gray-100 text-gray-800 font-semibold hover:bg-gray-200 transition-colors"
          >
            Cancelar búsqueda
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchingProfessional;
