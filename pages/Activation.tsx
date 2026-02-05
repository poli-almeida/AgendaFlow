
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState, UserRole } from '../types';
import { CheckCircle2, ShieldCheck, Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';

interface ActivationProps {
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const Activation: React.FC<ActivationProps> = ({ updateState }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simula a criação do usuário ADMIN no "Banco de Dados" (AppState)
    updateState(prev => ({
      ...prev,
      users: [...prev.users, {
        id: 'u_' + Date.now(),
        name: form.name,
        email: form.email,
        role: UserRole.ADMIN
      }]
    }));

    setStep(2);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-10 relative overflow-hidden">
        {step === 1 ? (
          <div className="animate-in fade-in duration-500">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-100">
                <ShieldCheck size={40} />
              </div>
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">Pagamento Aprovado!</h2>
              <p className="text-slate-400 mt-2 font-bold text-sm uppercase tracking-widest">Crie sua conta de Administradora agora</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-2">Nome do Salão / Seu Nome</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input
                    type="text"
                    required
                    className="w-full pl-12 pr-4 py-5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-700"
                    placeholder="Ex: Studio Bela"
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-2">E-mail de Acesso</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input
                    type="email"
                    required
                    className="w-full pl-12 pr-4 py-5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-700"
                    placeholder="o mesmo usado na Kiwify"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-2">Senha de Segurança</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input
                    type="password"
                    required
                    className="w-full pl-12 pr-4 py-5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-700"
                    placeholder="mínimo 6 caracteres"
                    value={form.password}
                    onChange={e => setForm({...form, password: e.target.value})}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-6 bg-blue-600 text-white font-black text-xs uppercase tracking-[0.3em] rounded-[2rem] shadow-xl shadow-blue-200 mt-6 flex items-center justify-center space-x-2"
              >
                <span>Finalizar Ativação</span>
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-10 animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-green-200 border-4 border-white">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">Tudo Pronto!</h2>
            <p className="text-slate-500 font-medium mb-10 px-4">Sua licença anual do AgendaFlow está ativa. Bem-vinda à revolução do seu salão.</p>
            
            <button
              onClick={() => navigate('/login')}
              className="w-full py-6 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.3em] rounded-[2rem] shadow-xl hover:bg-black transition-all"
            >
              Entrar no Painel Agora
            </button>
          </div>
        )}
      </div>
      
      <p className="mt-8 text-[10px] text-slate-300 font-black uppercase tracking-[0.4em]">AgendaFlow • Sucesso Garantido</p>
    </div>
  );
};

export default Activation;
