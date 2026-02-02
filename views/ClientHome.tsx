
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const ClientHome: React.FC = () => {
  const navigate = useNavigate();
  const { user, setRole } = useApp();
  const [search, setSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      const serviceKeywords = ['plomero', 'gasista', 'limpieza', 'flete', 'clases', 'electricista'];
      const isService = serviceKeywords.some(key => search.toLowerCase().includes(key));
      navigate(isService ? `/order?q=${encodeURIComponent(search)}` : `/products?q=${encodeURIComponent(search)}`);
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-background-light">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md p-6 pb-4 pt-14">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-orange-100">
               <span className="material-symbols-outlined text-white text-3xl font-bold">location_on</span>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none mb-1">Tu zona ahora</p>
              <h2 className="text-[#181511] text-lg font-black leading-tight tracking-tighter uppercase">{user?.location || 'Palermo, CABA'}</h2>
            </div>
          </div>
          <button 
            onClick={() => {
              if(confirm("¿Querés cambiar al Modo Profesional?")) {
                setRole('PROVIDER');
              }
            }}
            className="size-12 rounded-full bg-cover bg-center border-2 border-white shadow-xl active:scale-90 transition-all" 
            style={{ backgroundImage: `url(${user?.avatar})` }}
          />
        </div>

        <form onSubmit={handleSearch} className="relative group">
          <input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-16 bg-gray-50 border-2 border-transparent rounded-3xl px-14 text-sm font-bold focus:bg-white focus:border-primary focus:ring-0 transition-all shadow-inner"
            placeholder="¿Qué buscás cerca tuyo?"
          />
          <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-primary font-bold">search</span>
          <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 bg-secondary text-white p-2 rounded-xl">
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </form>
      </header>

      <main className="flex-1 p-6 space-y-8 pb-32">
        <div className="grid grid-cols-1 gap-4">
          <div 
            onClick={() => navigate('/products')}
            className="group relative h-48 rounded-[40px] bg-secondary overflow-hidden shadow-2xl active:scale-95 transition-all cursor-pointer"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=400')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent"></div>
            <div className="relative h-full p-8 flex flex-col justify-end">
              <span className="bg-primary text-secondary text-[10px] font-black uppercase px-3 py-1 rounded-full w-fit mb-3 tracking-widest italic shadow-lg">Marketplace</span>
              <h3 className="text-white text-3xl font-black tracking-tighter italic uppercase leading-none">XERCA SHOP</h3>
              <p className="text-gray-300 text-xs font-bold mt-1">Comprá y vendé en tu barrio</p>
            </div>
            <span className="material-symbols-outlined absolute top-6 right-6 text-white/20 text-6xl rotate-12">shopping_bag</span>
          </div>

          <div 
            onClick={() => navigate('/order')}
            className="group relative h-48 rounded-[40px] bg-primary overflow-hidden shadow-2xl active:scale-95 transition-all cursor-pointer"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621905235277-226490332888?q=80&w=400')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/10 to-transparent"></div>
            <div className="relative h-full p-8 flex flex-col justify-end">
              <span className="bg-secondary text-white text-[10px] font-black uppercase px-3 py-1 rounded-full w-fit mb-3 tracking-widest italic shadow-lg">Profesionales</span>
              <h3 className="text-secondary text-3xl font-black tracking-tighter italic uppercase leading-none">XERCA PROS</h3>
              <p className="text-secondary/60 text-xs font-bold mt-1">Encontrá ayuda experta ya</p>
            </div>
            <span className="material-symbols-outlined absolute top-6 right-6 text-secondary/10 text-6xl -rotate-12">engineering</span>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6 px-1">Lo más buscado ahora</h4>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1">
             {['Bicis', 'Plomeros', 'iPhone', 'Fletes', 'Limpieza'].map(tag => (
               <button 
                key={tag}
                onClick={() => navigate(tag === 'Bicis' || tag === 'iPhone' ? '/products' : '/order')}
                className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 text-xs font-black uppercase tracking-widest whitespace-nowrap active:bg-primary transition-colors"
               >
                 {tag}
               </button>
             ))}
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 inset-x-0 bg-white/90 backdrop-blur-3xl border-t border-gray-100 pb-10 pt-4 px-10 z-50 rounded-t-[40px] shadow-2xl">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <button className="flex flex-col items-center gap-1.5 text-primary">
            <span className="material-symbols-outlined fill-icon text-2xl">explore</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Inicio</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-gray-300">
            <span className="material-symbols-outlined text-2xl">chat_bubble</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Mensajes</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-gray-300">
            <span className="material-symbols-outlined text-2xl">receipt_long</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Actividad</span>
          </button>
          <button 
            onClick={() => setRole('PROVIDER')}
            className="flex flex-col items-center gap-1.5 text-gray-300"
          >
            <span className="material-symbols-outlined text-2xl">person</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Perfil</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default ClientHome;
