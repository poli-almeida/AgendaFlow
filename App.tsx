
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { 
  User, 
  AppState, 
  UserRole 
} from './types';
import { loadState, saveState } from './store';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Configuration from './pages/Configuration';
import PublicBooking from './pages/PublicBooking';
import LandingPage from './pages/LandingPage';
import Activation from './pages/Activation';
import { 
  Calendar, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Home,
  PlusCircle,
  Clock
} from 'lucide-react';

const Layout: React.FC<{ state: AppState; updateState: (u: (p: AppState) => AppState) => void; handleLogout: () => void; children: React.ReactNode }> = ({ state, handleLogout, children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isPublicPage = location.pathname === '/' || 
                       location.pathname.startsWith('/agendar') || 
                       location.pathname === '/login' ||
                       location.pathname === '/ativar';

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <Link 
      to={to} 
      onClick={() => setIsMenuOpen(false)}
      className="flex items-center space-x-4 px-5 py-4 hover:bg-slate-50 rounded-2xl text-slate-600 transition-all font-black text-[10px] uppercase tracking-widest border border-transparent hover:border-slate-100"
    >
      <Icon size={18} className="text-blue-500" />
      <span>{label}</span>
    </Link>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto sm:max-w-full">
      {state.currentUser && !isPublicPage && (
        <header className="bg-white border-b border-slate-100 sticky top-0 z-50 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
                <Calendar size={20} />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-lg shadow-md flex items-center justify-center text-blue-600 border border-slate-50">
                <Clock size={10} />
              </div>
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">Agenda<span className="text-blue-600">Flow</span></h1>
          </div>
          
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-3 text-slate-400 bg-slate-50 rounded-2xl hover:bg-slate-100">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {isMenuOpen && (
            <div className="fixed inset-0 top-[73px] bg-slate-900/40 backdrop-blur-sm z-40" onClick={() => setIsMenuOpen(false)}>
              <div className="absolute right-0 top-0 h-full w-72 bg-white p-6 flex flex-col space-y-3 animate-in slide-in-from-right duration-300 rounded-l-[3rem]" onClick={e => e.stopPropagation()}>
                <div className="pb-6 mb-4 border-b border-slate-50">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-3">Painel de Gestão</p>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black">{state.currentUser.name.charAt(0)}</div>
                    <div>
                      <p className="font-black text-slate-800 text-sm leading-tight">{state.currentUser.name}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{state.currentUser.role}</p>
                    </div>
                  </div>
                </div>
                <NavItem to="/dashboard" icon={Home} label="Início" />
                {state.currentUser.role === UserRole.ADMIN && <NavItem to="/config" icon={Settings} label="Configurações" />}
                <NavItem to="/agendar" icon={PlusCircle} label="Link da Bio" />
                <div className="flex-grow"></div>
                <button onClick={handleLogout} className="flex items-center space-x-4 px-5 py-4 text-red-400 hover:bg-red-50 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest border border-transparent hover:border-red-100 w-full text-left">
                  <LogOut size={18} />
                  <span>Sair</span>
                </button>
              </div>
            </div>
          )}
        </header>
      )}
      <main className="flex-grow overflow-auto">{children}</main>
    </div>
  );
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleLogin = (user: User) => setState(prev => ({ ...prev, currentUser: user }));
  const handleLogout = () => setState(prev => ({ ...prev, currentUser: null }));
  const updateState = (updater: (prev: AppState) => AppState) => {
    setState(prev => {
      const newState = updater(prev);
      saveState(newState);
      return newState;
    });
  };

  const ProtectedRoute = ({ children, allowedRoles }: { children?: React.ReactNode, allowedRoles?: UserRole[] }) => {
    if (!state.currentUser) return <Navigate to="/login" replace />;
    if (allowedRoles && !allowedRoles.includes(state.currentUser.role)) return <Navigate to="/dashboard" replace />;
    return <>{children}</>;
  };

  return (
    <HashRouter>
      <Layout state={state} updateState={updateState} handleLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login onLogin={handleLogin} users={state.users} />} />
          <Route path="/ativar" element={<Activation updateState={updateState} />} />
          <Route path="/agendar" element={<PublicBooking state={state} onBooking={(booking) => {
            updateState(prev => ({
              ...prev,
              appointments: [...prev.appointments, { ...booking, id: 'apt_' + Date.now() }]
            }));
          }} />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard state={state} updateState={updateState} /></ProtectedRoute>} />
          <Route path="/config" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><Configuration state={state} updateState={updateState} /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
