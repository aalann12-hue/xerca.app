
import React, { useState, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserRole, User } from './types';
import ClientHome from './views/ClientHome';
import OrderDetail from './views/OrderDetail';
import SearchingProfessional from './views/SearchingProfessional';
import ChatView from './views/ChatView';
import ProfessionalProfile from './views/ProfessionalProfile';
import CheckoutView from './views/CheckoutView';
import ProviderDashboard from './views/ProviderDashboard';
import ProviderWallet from './views/ProviderWallet';
import ProviderOnboarding from './views/ProviderOnboarding';
import ProductMarketplace from './views/ProductMarketplace';
import ProductDetail from './views/ProductDetail';

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  user: User | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>('CLIENT');
  
  const clientUser: User = {
    id: 'u1',
    name: 'Juan Pérez',
    role: 'CLIENT',
    avatar: 'https://i.pravatar.cc/150?u=juan',
    location: 'Palermo, CABA'
  };

  const providerUser: User = {
    id: 'p1',
    name: 'Matias G.',
    role: 'PROVIDER',
    avatar: 'https://i.pravatar.cc/150?u=matias',
    location: 'CABA, AMBA',
    rating: 4.8,
    reviews: 128,
    verified: true
  };

  const currentUser = role === 'CLIENT' ? clientUser : providerUser;

  return (
    <AppContext.Provider value={{ role, setRole, user: currentUser }}>
      <HashRouter>
        <div className="max-w-[430px] mx-auto min-h-screen bg-white shadow-2xl overflow-x-hidden relative flex flex-col">
          {/* Botón Flotante de Desarrollo */}
          <button 
            onClick={() => setRole(role === 'CLIENT' ? 'PROVIDER' : 'CLIENT')}
            className="fixed top-14 right-4 z-[100] bg-black/80 backdrop-blur-md text-white text-[9px] font-bold px-4 py-2 rounded-full uppercase tracking-widest border border-white/20 active:scale-90 transition-all shadow-xl"
          >
            Modo: {role === 'CLIENT' ? 'Cliente' : 'PRO'}
          </button>

          <Routes>
            <Route path="/" element={role === 'CLIENT' ? <ClientHome /> : <Navigate to="/provider" />} />
            <Route path="/products" element={<ProductMarketplace />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/order" element={<OrderDetail />} />
            <Route path="/searching" element={<SearchingProfessional />} />
            <Route path="/chat/:id" element={<ChatView />} />
            <Route path="/profile/:id" element={<ProfessionalProfile />} />
            <Route path="/checkout" element={<CheckoutView />} />
            <Route path="/provider" element={role === 'PROVIDER' ? <ProviderDashboard /> : <Navigate to="/" />} />
            <Route path="/provider/wallet" element={<ProviderWallet />} />
            <Route path="/provider/onboarding" element={<ProviderOnboarding />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;
