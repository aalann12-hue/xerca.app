
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { geminiService } from '../services/geminiService';

const OrderDetail: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const query = params.get('q') || '';
  
  const [description, setDescription] = useState(query);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    if (query) {
       handleAISuggestion();
    }
  }, []);

  const handleAISuggestion = async () => {
    if (!description) return;
    setLoadingAI(true);
    const suggested = await geminiService.generateJobDescription(description);
    setDescription(suggested || description);
    setLoadingAI(false);
  };

  return (
    <div className="flex flex-col flex-1 bg-white min-h-screen">
      <header className="sticky top-0 z-50 bg-white p-6 pt-14 border-b border-gray-100 flex items-center gap-4">
        <button onClick={() => navigate('/')} className="size-11 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100 active:scale-90 transition-all">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <div>
          <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">XERCA PROS</h2>
          <p className="text-[9px] font-black text-primary uppercase tracking-widest mt-1">Buscando expertos en tu zona</p>
        </div>
      </header>

      <main className="flex-1 p-8 space-y-10 pb-40">
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">¿Qué problema tenés?</h3>
            <button 
              onClick={handleAISuggestion}
              disabled={loadingAI}
              className="bg-primary/10 text-primary text-[10px] font-black uppercase px-4 py-2 rounded-xl flex items-center gap-2 active:scale-95 transition-all disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              {loadingAI ? 'Pensando...' : 'Optimizar pedido'}
            </button>
          </div>
          <div className="relative">
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-48 bg-gray-50 border-2 border-transparent focus:border-primary focus:bg-white rounded-[32px] p-6 text-sm font-bold leading-relaxed transition-all outline-none shadow-inner"
              placeholder="Ej: Se me rompió un caño en el baño y sale mucha agua..."
            />
            {description.length < 10 && (
               <div className="absolute bottom-6 left-6 flex items-center gap-2 text-gray-300">
                  <span className="material-symbols-outlined text-sm">info</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">Sugerencia: Sé específico</span>
               </div>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Fotos del problema</h3>
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col items-center justify-center aspect-[4/3] rounded-[32px] border-2 border-dashed border-gray-200 bg-gray-50 hover:bg-white hover:border-primary cursor-pointer transition-all group">
              <span className="material-symbols-outlined text-primary text-4xl mb-2 group-hover:scale-110 transition-transform">add_a_photo</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Agregar Foto</span>
              <input type="file" className="hidden" accept="image/*" />
            </label>
            <div className="relative aspect-[4/3] group">
              <div className="w-full h-full bg-cover bg-center rounded-[32px] border border-gray-100" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581244276891-9977142ec901?q=80&w=400')` }}></div>
              <button className="absolute -top-2 -right-2 bg-secondary text-white rounded-full size-8 flex items-center justify-center shadow-xl active:scale-90 transition-all">
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
          </div>
        </section>

        <section className="bg-secondary p-8 rounded-[40px] text-white space-y-4 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex justify-between items-center">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Tu ubicación</h4>
              <p className="text-xl font-black italic tracking-tighter uppercase">Palermo Soho, CABA</p>
            </div>
            <button className="bg-white/10 p-3 rounded-2xl hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined">map</span>
            </button>
          </div>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest relative z-10">Tenemos 14 profesionales disponibles cerca tuyo</p>
          <span className="material-symbols-outlined absolute -right-8 -bottom-8 text-white/5 text-[140px] rotate-12">location_on</span>
        </section>
      </main>

      <footer className="fixed bottom-0 inset-x-0 p-8 pb-14 bg-white/95 backdrop-blur-3xl border-t border-gray-100 z-50 rounded-t-[48px] shadow-2xl">
        <button 
          onClick={() => navigate('/searching')}
          className="w-full h-20 bg-primary text-secondary font-black rounded-3xl shadow-xl shadow-orange-100 flex items-center justify-center gap-4 text-sm uppercase tracking-widest active:scale-95 transition-all"
        >
          <span>Lanzar Pedido al Radar</span>
          <span className="material-symbols-outlined font-bold">radar</span>
        </button>
      </footer>
    </div>
  );
};

export default OrderDetail;
