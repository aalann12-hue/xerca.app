
import React from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col flex-1 bg-background-light">
      <header className="sticky top-0 z-50 flex items-center bg-white p-4 border-b border-gray-100">
        <button onClick={() => navigate('/')} className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-10">Finalización</h2>
      </header>

      <main className="flex-1 p-4 pb-32">
        <div className="flex flex-col items-center py-8">
          <div className="bg-primary/20 p-4 rounded-full mb-4">
            <span className="material-symbols-outlined text-primary text-5xl fill-icon">task_alt</span>
          </div>
          <h2 className="text-3xl font-bold text-center">¡Servicio Finalizado!</h2>
          <p className="text-gray-500 text-sm mt-2">El trabajo se ha completado con éxito</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-black/5 mb-8 text-center">
          <div className="size-24 rounded-full mx-auto mb-4 bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/matias/200/200')` }}></div>
          <h3 className="text-xl font-bold">Juan Pérez</h3>
          <p className="text-gray-500 text-sm">Gasista Matriculado</p>
        </div>

        <div className="mb-8">
           <h4 className="text-gray-400 text-xs font-bold uppercase text-center mb-4 tracking-widest">¿Cómo calificarías el servicio?</h4>
           <div className="flex justify-center gap-2 text-primary">
             {[1, 2, 3, 4, 5].map(i => (
               <span key={i} className={`material-symbols-outlined text-4xl ${i <= 4 ? 'fill-icon' : 'opacity-30'}`}>star</span>
             ))}
           </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-black/5 mb-8">
          <h3 className="text-sm font-bold uppercase mb-4 tracking-wider">Resumen del Pago</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Costo del Servicio</span>
              <span className="font-bold">$25.000,00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Comisión Marketplace</span>
              <span className="font-bold">$1.250,00</span>
            </div>
            <div className="pt-3 border-t flex justify-between items-center">
              <span className="font-bold">Total a Pagar</span>
              <span className="text-primary font-black text-2xl">$26.250,00</span>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 inset-x-0 p-4 pb-10 bg-white/80 backdrop-blur-md border-t border-gray-100 max-w-[430px] mx-auto">
        <button 
          onClick={() => navigate('/')}
          className="w-full bg-primary text-white font-bold py-5 rounded-xl shadow-lg flex items-center justify-center gap-2"
        >
          <span>Finalizar y Pagar</span>
          <span className="material-symbols-outlined">payments</span>
        </button>
      </div>
    </div>
  );
};

export default CheckoutView;
