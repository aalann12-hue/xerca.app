
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProviderOnboarding: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  return (
    <div className="flex flex-col flex-1 bg-background-light">
      <header className="sticky top-0 z-50 bg-white p-4 border-b border-gray-100 flex items-center justify-between">
         <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-1"><span className="material-symbols-outlined">arrow_back</span></button>
         <h2 className="text-lg font-bold flex-1 text-center pr-8">Registro</h2>
      </header>

      <div className="p-4 bg-white">
        <div className="flex justify-between text-xs font-bold mb-2">
          <span>Paso {step} de 4</span>
          <span>{step * 25}%</span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all duration-300" style={{ width: `${step * 25}%` }}></div>
        </div>
      </div>

      <main className="flex-1 p-4 pb-24">
        {step === 1 && (
          <div>
            <h1 className="text-3xl font-bold mb-2">Convertite en un Prestador</h1>
            <p className="text-gray-500 mb-6">Seleccioná los rubros en los que brindás servicios.</p>
            <div className="space-y-3">
              {['Plomería', 'Electricidad', 'Gasista', 'Aire Acondicionado'].map(rubro => (
                <div key={rubro} className={`p-4 rounded-xl border-2 flex justify-between items-center ${rubro === 'Plomería' ? 'border-primary bg-primary/5' : 'border-transparent bg-white shadow-sm'}`}>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">plumbing</span>
                    <span className="font-bold">{rubro}</span>
                  </div>
                  <div className={`size-6 rounded-full flex items-center justify-center ${rubro === 'Plomería' ? 'bg-primary text-white' : 'border-2 border-gray-100'}`}>
                    {rubro === 'Plomería' && <span className="material-symbols-outlined text-sm">check</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="text-3xl font-bold mb-2">Tus Datos</h1>
            <p className="text-gray-500 mb-6">Identificate para generar confianza.</p>
            <div className="space-y-4">
               <div>
                 <label className="text-xs font-bold text-gray-400 block mb-1">Nombre Completo</label>
                 <input className="w-full h-14 bg-white rounded-xl border border-gray-100 px-4 focus:ring-primary focus:ring-2 outline-none" placeholder="Ej: Juan Pérez" />
               </div>
               <div>
                 <label className="text-xs font-bold text-gray-400 block mb-1">DNI (Sin puntos)</label>
                 <input className="w-full h-14 bg-white rounded-xl border border-gray-100 px-4 focus:ring-primary focus:ring-2 outline-none" placeholder="Ej: 30123456" />
               </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h1 className="text-3xl font-bold mb-2">Documentación</h1>
            <p className="text-gray-500 mb-6">Sube tus fotos para verificación.</p>
            <div className="space-y-3">
              {['DNI (Frente/Dorso)', 'Certificado Antecedentes', 'Foto de Perfil'].map(doc => (
                 <div key={doc} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="size-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">description</span>
                      </div>
                      <span className="text-sm font-bold">{doc}</span>
                    </div>
                    <button className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-lg">Subir</button>
                 </div>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col h-full">
            <h1 className="text-3xl font-bold mb-2 text-center">Zona de Cobertura</h1>
            <p className="text-gray-500 mb-8 text-center">Define el radio de atención para que los clientes te encuentren.</p>
            <div className="flex-1 min-h-[300px] bg-cover bg-center rounded-2xl relative flex items-center justify-center" style={{ backgroundImage: `url('https://picsum.photos/seed/map-ba/600/600')` }}>
               <div className="size-48 bg-primary/20 border-2 border-primary rounded-full backdrop-blur-[1px] flex items-center justify-center">
                  <div className="size-3 bg-primary rounded-full shadow-lg"></div>
               </div>
               <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                 <button className="bg-white p-2 rounded-lg shadow-lg"><span className="material-symbols-outlined">my_location</span></button>
                 <button className="bg-white p-2 rounded-lg shadow-lg"><span className="material-symbols-outlined">add</span></button>
               </div>
            </div>
            <div className="mt-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
               <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="font-bold">10 km a la redonda</p>
                    <p className="text-[10px] text-gray-400">Cubre CABA y parte de Zona Norte</p>
                  </div>
                  <span className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded">MEDIO</span>
               </div>
               <input type="range" className="w-full accent-primary" />
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 inset-x-0 p-4 pb-8 bg-white border-t border-gray-100 max-w-[430px] mx-auto">
         <button 
           onClick={() => step < 4 ? setStep(step + 1) : navigate('/provider')}
           className="w-full h-14 bg-primary text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2"
         >
           {step === 4 ? 'Finalizar Registro' : 'Continuar'}
           <span className="material-symbols-outlined">{step === 4 ? 'check_circle' : 'arrow_forward'}</span>
         </button>
      </footer>
    </div>
  );
};

export default ProviderOnboarding;
