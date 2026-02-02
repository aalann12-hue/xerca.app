
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const ProductDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="flex flex-col flex-1 bg-white min-h-screen">
      <header className="absolute top-0 inset-x-0 z-50 p-6 pt-14 flex justify-between">
        <button onClick={() => navigate(-1)} className="size-11 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center border border-gray-100 shadow-xl active:scale-90 transition-all">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <button className="size-11 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center border border-gray-100 shadow-xl active:scale-90 transition-all">
          <span className="material-symbols-outlined">share</span>
        </button>
      </header>

      <main className="pb-32">
        <div className="h-[400px] bg-gray-100">
          <img src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="product" />
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-primary/10 text-primary text-[9px] font-black uppercase px-2 py-1 rounded-lg tracking-widest italic">Casi nuevo</span>
              <span className="bg-gray-100 text-gray-500 text-[9px] font-black uppercase px-2 py-1 rounded-lg tracking-widest">A 400m</span>
            </div>
            <h1 className="text-3xl font-black italic tracking-tighter text-secondary leading-none uppercase">Bicicleta Rodado 29 Firebird</h1>
            <p className="text-4xl font-black text-primary tracking-tighter mt-4">$150.000</p>
          </div>

          <div className="bg-gray-50 rounded-4xl p-6 flex items-center gap-4 border border-gray-100">
             <div className="size-14 rounded-2xl bg-cover bg-center border-2 border-white shadow-lg" style={{backgroundImage: "url('https://picsum.photos/seed/seller/200/200')"}}></div>
             <div className="flex-1">
               <h4 className="font-black text-sm uppercase tracking-tighter leading-none mb-1">Carlos Tech</h4>
               <p className="text-[10px] text-gray-400 font-bold flex items-center gap-1 uppercase tracking-widest"><span className="material-symbols-outlined text-[12px] fill-icon text-primary">star</span> 4.8 • 12 ventas</p>
             </div>
             <button onClick={() => navigate('/chat/p1')} className="text-primary text-[10px] font-black uppercase underline tracking-widest">Chat</button>
          </div>

          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em]">Descripción</h3>
            <p className="text-sm font-bold text-gray-700 leading-relaxed italic">
              "Vendo Firebird excelente estado. La usé muy poco. Frenos a disco hidráulicos, cambios Shimano. Ideal para moverte por Palermo. La retirás por mi local XERCA."
            </p>
          </div>

          <div className="bg-green-50 border border-green-100 rounded-3xl p-5 flex items-start gap-4">
             <span className="material-symbols-outlined text-green-500 text-2xl fill-icon">security</span>
             <div className="flex-1">
               <h4 className="text-[10px] font-black text-green-700 uppercase tracking-widest leading-none mb-1">Compra Protegida</h4>
               <p className="text-[10px] text-green-600/80 font-bold leading-tight">Tu dinero está seguro hasta que retires y confirmes el producto.</p>
             </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-3xl border-t border-gray-100 p-8 pb-14 flex gap-4 z-50 rounded-t-5xl shadow-2xl safe-bottom">
        <button onClick={() => navigate('/chat/p1')} className="flex-1 h-16 bg-gray-100 rounded-3xl flex items-center justify-center font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all">
          Preguntar
        </button>
        <button onClick={() => navigate('/checkout')} className="flex-[2] h-16 bg-primary text-secondary rounded-3xl flex items-center justify-center font-black text-[10px] uppercase tracking-widest shadow-xl shadow-orange-100 active:scale-95 transition-all">
          Comprar Ahora
        </button>
      </footer>
    </div>
  );
};

export default ProductDetail;
