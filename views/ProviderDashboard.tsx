
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const ProviderDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { setRole } = useApp();
  const [isOnline, setIsOnline] = useState(true);

  const ACTIVE_MISSIONS = [
    { id: 'm1', type: 'RADAR', client: 'Sofía L.', issue: 'Caño roto en cocina', distance: '350m', price: '$18.000', urgent: true, time: 'Hace 2 min' },
    { id: 'm2', type: 'DIRECT', client: 'Marcos R.', issue: 'Instalación de grifería', distance: '1.2km', price: '$12.000', urgent: false, time: 'Programado hoy 16hs' },
  ];

  return (
    <div className={`flex flex-col flex-1 min-h-screen transition-colors duration-500 ${isOnline ? 'bg-background-light' : 'bg-gray-100'}`}>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md p-6 pt-14 border-b border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div 
            className="flex items-center gap-3 cursor-pointer active:opacity-60 transition-opacity"
            onClick={() => {
              if(confirm("¿Volver al modo cliente?")) setRole('CLIENT');
            }}
          >
             <div className="size-12 rounded-2xl bg-secondary flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-primary text-3xl font-bold">engineering</span>
             </div>
             <div>
                <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">XERCA PRO</h2>
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Panel de Control</p>
             </div>
          </div>
          <button 
            onClick={() => setIsOnline(!isOnline)}
            className={`h-12 px-6 rounded-2xl flex items-center gap-3 transition-all font-black text-[10px] uppercase tracking-widest ${isOnline ? 'bg-green-500 text-white shadow-lg shadow-green-100' : 'bg-gray-200 text-gray-500'}`}
          >
            <span className={`size-2 rounded-full bg-white ${isOnline ? 'animate-pulse' : ''}`}></span>
            {isOnline ? 'En Línea' : 'Desconectado'}
          </button>
        </div>

        {isOnline && (
          <div className="bg-secondary rounded-[32px] p-6 text-white relative overflow-hidden shadow-2xl animate-float">
             <div className="relative z-10 flex justify-between items-center">
                <div>
                   <p className="text-[10px] text-primary font-black uppercase tracking-widest mb-1">Radar Activo</p>
                   <h3 className="text-2xl font-black italic tracking-tighter uppercase">Buscando Clientes...</h3>
                </div>
                <div className="relative size-12">
                   <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
                   <div className="relative size-full bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">radar</span>
                   </div>
                </div>
             </div>
             <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-white/5 text-[120px] rotate-12">location_searching</span>
          </div>
        )}
      </header>

      <main className="flex-1 p-6 space-y-8 pb-32">
        <div className="grid grid-cols-2 gap-4">
           <div onClick={() => navigate('/provider/wallet')} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm active:scale-95 transition-all cursor-pointer">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Ganado Hoy</p>
              <p className="text-2xl font-black text-secondary tracking-tighter">$32.500</p>
           </div>
           <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Rating</p>
              <div className="flex items-center gap-1">
                 <p className="text-2xl font-black text-secondary tracking-tighter">4.9</p>
                 <span className="material-symbols-outlined text-primary fill-icon text-lg">star</span>
              </div>
           </div>
        </div>

        <section className="space-y-4">
           <div className="flex justify-between items-center px-1">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Misiones Cercanas</h3>
              <span className="bg-primary/10 text-primary text-[8px] font-black px-2 py-1 rounded-lg uppercase">{ACTIVE_MISSIONS.length} DISPONIBLES</span>
           </div>
           
           <div className="space-y-4">
              {ACTIVE_MISSIONS.map(mission => (
                <div key={mission.id} className={`bg-white rounded-[40px] p-6 border-2 transition-all ${mission.urgent ? 'border-primary/30 shadow-xl shadow-orange-50' : 'border-gray-50 shadow-sm'}`}>
                   <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                         <div className="size-12 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100">
                            <span className="material-symbols-outlined text-secondary">{mission.urgent ? 'bolt' : 'event'}</span>
                         </div>
                         <div>
                            <h4 className="font-black text-sm uppercase tracking-tighter">{mission.client}</h4>
                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{mission.time}</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="text-xl font-black text-secondary tracking-tighter leading-none">{mission.price}</p>
                         <p className="text-[10px] text-primary font-black uppercase tracking-tighter mt-1 italic">Xerca de vos • {mission.distance}</p>
                      </div>
                   </div>
                   
                   <div className="bg-gray-50 rounded-2xl p-4 mb-5">
                      <p className="text-xs font-bold text-gray-600 italic">"{mission.issue}"</p>
                   </div>

                   <div className="flex gap-3">
                      <button className="flex-1 h-12 bg-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all">Descartar</button>
                      <button 
                        onClick={() => navigate('/chat/u1')}
                        className="flex-[2] h-12 bg-secondary text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
                      >
                         Tomar Misión
                         <span className="material-symbols-outlined text-sm">rocket_launch</span>
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </section>
      </main>

      <nav className="fixed bottom-0 inset-x-0 bg-white/90 backdrop-blur-3xl border-t border-gray-100 pb-10 pt-4 px-10 z-50 rounded-t-[40px] shadow-2xl">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <button className="flex flex-col items-center gap-1.5 text-primary">
            <span className="material-symbols-outlined fill-icon text-2xl">radar</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Radar</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-gray-300">
            <span className="material-symbols-outlined text-2xl">inventory_2</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Productos</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-gray-300">
            <span className="material-symbols-outlined text-2xl">history</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Historial</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-gray-300" onClick={() => navigate('/provider/wallet')}>
            <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
            <span className="text-[9px] font-black uppercase tracking-widest">Billetera</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default ProviderDashboard;
