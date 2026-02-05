
import React, { useState } from 'react';
import { 
  AppState, 
  Category, 
  Service, 
  User, 
  UserRole 
} from '../types';
import { 
  Plus, 
  Trash2, 
  Scissors, 
  Users, 
  Tag,
  DollarSign,
  Clock,
  AlertCircle,
  Copy,
  ExternalLink
} from 'lucide-react';

interface ConfigurationProps {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const Configuration: React.FC<ConfigurationProps> = ({ state, updateState }) => {
  const [activeTab, setActiveTab] = useState<'services' | 'staff' | 'page'>('services');

  const addCategory = () => {
    const name = prompt('Nome da nova categoria (ex: CABELO, UNHAS):');
    if (name && name.trim()) {
      updateState(prev => ({
        ...prev,
        categories: [...prev.categories, { id: 'cat_' + Date.now(), name: name.trim().toUpperCase() }]
      }));
    }
  };

  const deleteCategory = (id: string) => {
    if (window.confirm('Atenção: Isso excluirá permanentemente esta categoria e TODOS os serviços dentro dela. Deseja continuar?')) {
      updateState(prev => ({
        ...prev,
        categories: prev.categories.filter(c => c.id !== id),
        services: prev.services.filter(s => s.categoryId !== id)
      }));
    }
  };

  const addService = (categoryId: string) => {
    const name = prompt('Nome do Serviço:');
    if (!name || !name.trim()) return;
    
    const priceStr = prompt('Preço (R$):', '80');
    const price = parseFloat(priceStr?.replace(',', '.') || '0');
    
    const durationStr = prompt('Duração em minutos:', '60');
    const duration = parseInt(durationStr || '60');
    
    updateState(prev => ({
      ...prev,
      services: [...prev.services, { 
        id: 'ser_' + Date.now(), 
        categoryId, 
        name: name.trim(), 
        price, 
        durationMinutes: duration 
      }]
    }));
  };

  const deleteService = (serviceId: string) => {
    if (window.confirm('Excluir este serviço?')) {
      updateState(prev => ({
        ...prev,
        services: prev.services.filter(s => s.id !== serviceId)
      }));
    }
  };

  const copyPublicLink = () => {
    const link = `${window.location.origin}${window.location.pathname}#/agendar`;
    navigator.clipboard.writeText(link);
    alert('Link copiado para a área de transferência!');
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-4xl mx-auto pb-24">
      {/* Tab Navigation */}
      <div className="flex bg-white rounded-3xl p-1.5 border border-slate-100 shadow-sm overflow-x-auto scrollbar-hide">
        <button 
          onClick={() => setActiveTab('services')}
          className={`flex-1 min-w-[100px] flex items-center justify-center space-x-2 py-4 rounded-2xl transition-all ${activeTab === 'services' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Scissors size={18} />
          <span className="font-black text-[10px] uppercase tracking-widest">Serviços</span>
        </button>
        <button 
          onClick={() => setActiveTab('staff')}
          className={`flex-1 min-w-[100px] flex items-center justify-center space-x-2 py-4 rounded-2xl transition-all ${activeTab === 'staff' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Users size={18} />
          <span className="font-black text-[10px] uppercase tracking-widest">Equipe</span>
        </button>
        <button 
          onClick={() => setActiveTab('page')}
          className={`flex-1 min-w-[100px] flex items-center justify-center space-x-2 py-4 rounded-2xl transition-all ${activeTab === 'page' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <ExternalLink size={18} />
          <span className="font-black text-[10px] uppercase tracking-widest">Link Bio</span>
        </button>
      </div>

      {activeTab === 'services' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Categorias e Serviços</h2>
            <button 
              onClick={addCategory}
              className="px-6 py-3 bg-blue-50 text-blue-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-100 transition-all flex items-center space-x-2 border border-blue-100"
            >
              <Plus size={14} />
              <span>Nova Categoria</span>
            </button>
          </div>

          <div className="space-y-6">
            {state.categories.map(cat => (
              <div key={cat.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="bg-slate-50/50 px-8 py-5 flex items-center justify-between border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <Tag size={18} className="text-blue-500" />
                    <h3 className="font-black text-slate-700 uppercase tracking-[0.2em] text-xs">{cat.name}</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => addService(cat.id)}
                      className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-200 transition-all"
                    >
                      <Plus size={20} />
                    </button>
                    <button 
                      onClick={() => deleteCategory(cat.id)}
                      className="w-10 h-10 bg-red-50 text-red-400 rounded-xl flex items-center justify-center hover:bg-red-100 transition-all border border-red-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                <div className="divide-y divide-slate-50">
                  {state.services.filter(s => s.categoryId === cat.id).map(s => (
                    <div key={s.id} className="px-8 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                      <div className="flex-grow">
                        <p className="font-black text-slate-800 text-sm">{s.name}</p>
                        <div className="flex items-center space-x-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">
                          <span className="flex items-center space-x-1.5">
                            <DollarSign size={12} className="text-green-500" />
                            <span className="text-slate-600">R$ {s.price.toFixed(2)}</span>
                          </span>
                          <span className="flex items-center space-x-1.5">
                            <Clock size={12} className="text-blue-400" />
                            <span className="text-slate-600">{s.durationMinutes} MIN</span>
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={() => deleteService(s.id)}
                        className="p-3 text-slate-200 group-hover:text-red-400 hover:bg-red-50 rounded-2xl transition-all"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                  {state.services.filter(s => s.categoryId === cat.id).length === 0 && (
                    <div className="p-10 text-center border-t border-dashed border-slate-100">
                      <p className="text-[10px] text-slate-300 uppercase font-black tracking-widest">Nenhum serviço nesta categoria</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'staff' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <h2 className="text-xl font-black text-slate-800 tracking-tight">Gerenciar Equipe</h2>
          <div className="grid grid-cols-1 gap-4">
            {state.users.filter(u => u.role !== UserRole.CLIENT).map(user => (
              <div key={user.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-50 text-blue-600 rounded-2xl flex items-center justify-center font-black">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 text-sm">{user.name}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{user.role}</p>
                  </div>
                </div>
                {user.role !== UserRole.ADMIN && (
                   <button 
                    onClick={() => {
                      if(confirm(`Remover ${user.name}?`)) {
                        updateState(prev => ({ ...prev, users: prev.users.filter(u => u.id !== user.id) }));
                      }
                    }}
                    className="p-3 text-red-300 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'page' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm text-center">
            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <ExternalLink size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-2">Página de Agendamento</h2>
            <p className="text-slate-500 text-sm mb-8 px-4">Este é o link que você deve colocar na bio do seu Instagram para que as clientes agendem sozinhas.</p>
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 break-all text-xs font-mono text-slate-500">
              {window.location.origin}{window.location.pathname}#/agendar
            </div>

            <div className="flex flex-col space-y-3">
              <button 
                onClick={copyPublicLink}
                className="w-full py-5 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-blue-100 flex items-center justify-center space-x-2"
              >
                <Copy size={16} />
                <span>Copiar Link da Bio</span>
              </button>
              <a 
                href="#/agendar" 
                target="_blank"
                className="w-full py-5 bg-white border border-slate-200 text-slate-700 font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center space-x-2"
              >
                <ExternalLink size={16} />
                <span>Visualizar como Cliente</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Configuration;
