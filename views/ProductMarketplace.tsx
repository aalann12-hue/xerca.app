
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Product } from '../types';

const MOCK_PRODUCTS: Product[] = [
  { id: '1', title: 'Bicicleta Rodado 29', price: 150000, distance: '0.4 km', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=400', sellerId: 'p1', condition: 'used', category: 'Deportes' },
  { id: '2', title: 'Taladro Percutor 700w', price: 45000, distance: '0.8 km', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400', sellerId: 'p2', condition: 'new', category: 'Herramientas' },
  { id: '3', title: 'Silla Gamer RGB', price: 120000, distance: '1.2 km', image: 'https://images.unsplash.com/photo-1598550476439-6847785fce6e?auto=format&fit=crop&q=80&w=400', sellerId: 'p3', condition: 'used', category: 'Muebles' },
  { id: '4', title: 'Iphone 13 128gb', price: 850000, distance: '2.5 km', image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=400', sellerId: 'p4', condition: 'used', category: 'Tech' },
];

const ProductMarketplace: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const query = params.get('q') || '';
  const [search, setSearch] = useState(query);
  const [results, setResults] = useState(MOCK_PRODUCTS);

  useEffect(() => {
    if (search) {
      setResults(MOCK_PRODUCTS.filter(p => p.title.toLowerCase().includes(search.toLowerCase())));
    } else {
      setResults(MOCK_PRODUCTS);
    }
  }, [search]);

  return (
    <div className="flex flex-col flex-1 bg-background-light min-h-screen">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl p-4 pt-14 border-b border-gray-100 rounded-b-4xl">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate('/')} className="size-11 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100 shadow-sm">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <div className="flex-1 relative">
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-11 bg-gray-100 border-none rounded-2xl px-10 text-sm font-bold focus:ring-2 focus:ring-primary outline-none transition-all"
              placeholder="¿Qué estás buscando?"
            />
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary text-xl">search</span>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-1">
          <button className="bg-primary text-secondary px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Cerca de mí</button>
          <button className="bg-gray-100 text-gray-500 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Menos de $50k</button>
          <button className="bg-gray-100 text-gray-500 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Usados</button>
        </div>
      </header>

      <main className="p-4 grid grid-cols-2 gap-4 pb-24">
        {results.length > 0 ? results.map(product => (
          <div 
            key={product.id} 
            onClick={() => navigate(`/product/${product.id}`)}
            className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm active:scale-95 transition-all flex flex-col group"
          >
            <div className="relative aspect-square overflow-hidden">
              <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={product.title} />
              <div className="absolute top-2 left-2">
                 <span className="bg-white/90 backdrop-blur-md text-[8px] font-black uppercase px-2 py-1 rounded-lg shadow-sm tracking-tighter italic">Xerca tuyo</span>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col gap-1">
              <h4 className="text-xs font-black text-gray-900 line-clamp-2 leading-tight uppercase tracking-tighter">{product.title}</h4>
              <p className="text-lg font-black text-primary tracking-tighter">${product.price.toLocaleString('es-AR')}</p>
              <div className="mt-auto flex items-center justify-between">
                 <p className="text-[9px] text-gray-400 font-bold flex items-center gap-1 uppercase tracking-tighter"><span className="material-symbols-outlined text-[12px]">location_on</span> {product.distance}</p>
                 <span className="material-symbols-outlined text-gray-200 text-lg">favorite</span>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-span-2 py-20 text-center">
            <span className="material-symbols-outlined text-gray-200 text-7xl mb-4">search_off</span>
            <p className="text-gray-400 font-black italic tracking-tighter">No encontramos nada XERCA...</p>
          </div>
        )}
      </main>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <button className="bg-secondary text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 font-black text-xs uppercase tracking-widest active:scale-90 transition-all">
          <span className="material-symbols-outlined">add_circle</span>
          Vender
        </button>
      </div>
    </div>
  );
};

export default ProductMarketplace;
