
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col flex-1 bg-background-light">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 p-4 flex items-center justify-between">
         <div className="size-10 flex items-center justify-center"><span className="material-symbols-outlined">menu</span></div>
         <h2 className="text-lg font-bold flex-1 text-center pr-10">Panel de Control</h2>
         <div className="size-10 flex items-center justify-center"><span className="material-symbols-outlined">notifications</span></div>
      </header>

      <main className="p-4 pb-24 space-y-6">
        <div className="flex items-center justify-between">
           <div>
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Región</p>
              <div className="flex items-center gap-1 font-bold">CABA & AMBA <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span></div>
           </div>
           <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-50"><span className="material-symbols-outlined">calendar_today</span></div>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
           <div className="min-w-[160px] bg-white p-5 rounded-xl border border-gray-50 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Trabajos Hoy</p>
              <p className="text-2xl font-black">142</p>
              <span className="text-[10px] text-green-600 font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">trending_up</span> +12%</span>
           </div>
           <div className="min-w-[160px] bg-white p-5 rounded-xl border border-gray-50 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Ingresos Mes</p>
              <p className="text-2xl font-black">$840.5k</p>
              <span className="text-[10px] text-green-600 font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">trending_up</span> +5%</span>
           </div>
        </div>

        <div>
           <h3 className="text-lg font-bold mb-4">Actividad en Vivo</h3>
           <div className="h-48 rounded-xl bg-cover bg-center relative" style={{ backgroundImage: `url('https://picsum.photos/seed/map-ba-admin/800/400')` }}>
              <div className="absolute top-1/2 left-1/3 size-3 bg-primary border-2 border-white rounded-full animate-ping"></div>
              <div className="absolute top-1/4 left-1/2 size-3 bg-primary border-2 border-white rounded-full"></div>
              <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-xl">54 servicios activos ahora</div>
           </div>
        </div>

        <div>
           <h3 className="text-lg font-bold mb-4">Alertas Pendientes</h3>
           <div className="space-y-1">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white p-4 rounded-xl border border-gray-50 flex items-center gap-4">
                   <div className="size-12 rounded-full bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/user-${i}/100/100')` }}></div>
                   <div className="flex-1">
                      <p className="text-sm font-bold">Juan P. - {i === 1 ? 'Plomero' : 'Electricista'}</p>
                      <p className="text-[10px] text-gray-400">Verificación de DNI pendiente</p>
                   </div>
                   <button className="bg-primary text-white text-[10px] font-bold px-4 py-2 rounded-lg">Revisar</button>
                </div>
              ))}
           </div>
        </div>
      </main>

      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-gray-100 py-3 px-6 flex justify-around max-w-[430px] mx-auto z-50">
        <div className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined fill-icon">dashboard</span>
          <span className="text-[10px] font-bold">Resumen</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <span className="material-symbols-outlined">group</span>
          <span className="text-[10px] font-medium">Usuarios</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <span className="material-symbols-outlined">payments</span>
          <span className="text-[10px] font-medium">Finanzas</span>
        </div>
      </nav>
    </div>
  );
};

export default AdminDashboard;
