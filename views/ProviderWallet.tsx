
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProviderWallet: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col flex-1 bg-white min-h-screen">
      <header className="sticky top-0 z-50 bg-white p-6 pt-14 border-b border-gray-100 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="size-11 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100 active:scale-90 transition-all">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <div>
          <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">MI BILLETERA</h2>
          <p className="text-[9px] font-black text-primary uppercase tracking-widest mt-1">Gestión de ingresos</p>
        </div>
      </header>

      <main className="p-8 space-y-8 pb-32">
        <div className="bg-secondary rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl">
           <div className="relative z-10 text-center">
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em] mb-4">Saldo para retirar</p>
              <h1 className="text-5xl font-black italic tracking-tighter mb-2">$45.200</h1>
              <div className="flex items-center justify-center gap-2 mt-6">
                 <span className="bg-green-500/20 text-green-400 text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">+12% vs ayer</span>
              </div>
           </div>
           <span className="material-symbols-outlined absolute -right-10 -bottom-10 text-white/5 text-[200px] rotate-12">account_balance_wallet</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <button className="h-16 bg-primary text-secondary rounded-3xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">
              <span className="material-symbols-outlined text-sm">download</span>
              Retirar
           </button>
           <button className="h-16 bg-gray-100 text-gray-500 rounded-3xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all">
              <span className="material-symbols-outlined text-sm">link</span>
              Cuentas
           </button>
        </div>

        <section className="space-y-4">
           <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 px-1">Últimos movimientos</h3>
           <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                         <span className="material-symbols-outlined text-primary text-xl">payments</span>
                      </div>
                      <div>
                         <h4 className="font-black text-xs uppercase tracking-tighter leading-none mb-1">Misión Completada</h4>
                         <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">ID: #XRC-8273{i}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-sm font-black text-green-600">+$8.500</p>
                      <p className="text-[8px] text-gray-400 font-black uppercase tracking-tighter mt-1">Finalizado</p>
                   </div>
                </div>
              ))}
           </div>
        </section>

        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
           <div className="flex items-center gap-4 mb-4">
              <span className="material-symbols-outlined text-primary">info</span>
              <h4 className="text-[10px] font-black uppercase tracking-widest">¿Cómo funcionan los cobros?</h4>
           </div>
           <p className="text-[10px] text-gray-500 font-bold leading-relaxed uppercase tracking-tighter">
              XERCA retiene el pago del cliente por seguridad. Una vez que marcas el trabajo como "Finalizado" y el cliente confirma, el saldo se acredita instantáneamente en tu cuenta, menos la comisión del 5%.
           </p>
        </div>
      </main>
    </div>
  );
};

export default ProviderWallet;
