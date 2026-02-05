
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppState, UserRole } from '../types';
import { CheckCircle2, ShieldCheck, Mail, Lock, User as UserIcon, ArrowRight, Zap, Star } from 'lucide-react';

interface ActivationProps {
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const Activation: React.FC<ActivationProps> = ({ updateState }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Captura dados da URL enviados pela Kiwify
  // Se o usuário configurou nome={name} na Kiwify, pegamos pelo 'nome'
  const urlEmail = searchParams.get('email') || '';
  const urlNome = searchParams.get('nome') || '';

  const [form, setForm] = useState({ 
    name: urlNome, 
    email: urlEmail, 
    password: '' 
  });

  // Sincroniza campos se a URL mudar (raro, mas seguro)
  useEffect(() => {
    if (urlEmail || urlNome) {
      setForm(prev => ({ ...prev, name: urlNome, email: urlEmail }));
    }
  }, [urlEmail, urlNome]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    updateState(prev => {
      // Evita duplicatas se o usuário atualizar a página
      if (prev.users.find(u => u.email.toLowerCase() === form.email.toLowerCase())) return prev;
      
      return {
        ...prev,
        users: [...prev.users, {
          id: 'u_' + Date.now(),
          name: form.name || 'Nova Administradora',
          email: form.email,
          role: UserRole.ADMIN,
        }]
      };
    });

    setStep(2);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[3.5rem] shadow-2xl border border-slate-100 p-10 relative overflow-hidden">
        {/* Decorativo de fundo */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[5rem] -z-0 opacity-40"></div>
        
        {step === 1 ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
            <div className="text-center mb-8">
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 bg-blue-600 text-white rounded-3xl flex items-center justify-center shadow-xl shadow-blue-100 rotate-3">
                  <ShieldCheck size={40} />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 text-white rounded-full flex items-center justify-center shadow-lg">
                  <Star size={14} fill="currentColor" />
                </div>
              </div>
              
              {urlNome ? (
                <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-tight">
                  Bem-vinda, <br/><span className="text-blue-600">{urlNome.split(' ')[0]}!</span>
                </h2>
              ) : (
                <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-tight">Quase lá!</h2>
              )}
              
              <p className="text-slate-400 mt-3 font-black text-[10px] uppercase tracking-[0.2em]">Crie sua senha de acesso ao sistema</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-2">E-mail de Cadastro</label>
                <div className="relative">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 ${urlEmail ? 'text-blue-400' : 'text-slate-300'}`} size={18} />
                  <input
                    type="email"
                    required
                    readOnly={!!urlEmail}
                    className={`w-full pl-12 pr-4 py-5 rounded-[1.5rem] outline-none font-bold text-slate-700 transition-all border ${urlEmail ? 'bg-blue-50/30 border-blue-100 cursor-not-allowed' : 'bg-slate-50 border-slate-100 focus:ring-4 focus:ring-blue-500/10'}`}
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                  />
                </div>
                {urlEmail && (
                  <div className="flex items-center space-x-1 mt-2 ml-2">
                    <CheckCircle2 size={12} className="text-green-500" />
                    <span className="text-[9px] text-green-600 font-black uppercase tracking-widest">E-mail verificado na Kiwify</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-2">Nome do Salão / Negócio</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input
                    type="text"
                    required
                    className="w-full pl-12 pr-4 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-700 transition-all"
                    placeholder="Ex: Studio Bela"
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-2">Defina sua Senha</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input
                    type="password"
                    required
                    minLength={6}
                    className="w-full pl-12 pr-4 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-700 transition-all"
                    placeholder="Mínimo 6 caracteres"
                    value={form.password}
                    onChange={e => setForm({...form, password: e.target.value})}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-6 bg-blue-600 text-white font-black text-xs uppercase tracking-[0.3em] rounded-[2rem] shadow-xl shadow-blue-100 mt-6 flex items-center justify-center space-x-3 hover:bg-blue-700 transition-all group"
              >
                <span>Finalizar Ativação</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-10 animate-in zoom-in duration-700 relative z-10">
            <div className="relative inline-block mb-10">
              <div className="w-24 h-24 bg-green-500 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-green-100 border-4 border-white rotate-6">
                <CheckCircle2 size={48} />
              </div>
            </div>
            <h2 className="text-4xl font-black text-slate-800 mb-4 tracking-tight leading-tight">Sucesso!</h2>
            <p className="text-slate-400 font-bold text-sm mb-10 px-4 leading-relaxed uppercase tracking-wider">Sua licença Premium está ativa por 365 dias.</p>
            
            <button
              onClick={() => navigate('/login')}
              className="w-full py-6 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.3em] rounded-[2rem] shadow-2xl hover:bg-black transition-all flex items-center justify-center space-x-2"
            >
              <span>Acessar Meu Painel</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
      <div className="mt-12 flex items-center space-x-2 opacity-30 grayscale">
         <ShieldCheck size={16} />
         <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.5em]">AgendaFlow • Secure Activation</span>
      </div>
    </div>
  );
};

export default Activation;
