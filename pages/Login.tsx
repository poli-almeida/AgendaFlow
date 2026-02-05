
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User } from '../types';
import { Lock, Mail, Calendar, Clock, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
  users: User[];
}

const Login: React.FC<LoginProps> = ({ onLogin, users }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = users.find(u => u.email === email);
    
    if (user) {
      // Simplified demo logic for the specified test users
      if (email === 'dona@cadeiralivre.com.br' && password === 'admin') {
        onLogin(user);
        navigate('/dashboard');
        return;
      }
      if (email === 'profissional@cadeiralivre.com.br' && password === 'staff') {
        onLogin(user);
        navigate('/dashboard');
        return;
      }
    }

    setError('Credenciais inválidas. Verifique os dados de acesso ou sua assinatura.');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50/50">
      <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl shadow-blue-100/20 border border-slate-100 p-10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[6rem] -z-0 opacity-50"></div>
        
        <div className="relative z-10 text-center mb-10">
          <div className="relative inline-block mb-6">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-blue-200 rotate-6">
              <Calendar size={40} />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl shadow-xl flex items-center justify-center text-blue-600 border border-slate-50">
              <Clock size={20} />
            </div>
          </div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Painel de <span className="text-blue-600">Acesso</span></h2>
          <p className="text-slate-400 mt-2 font-bold text-sm tracking-tight uppercase tracking-widest opacity-60">Área Exclusiva para Assinantes</p>
        </div>

        <div className="mb-6 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-start space-x-3">
          <AlertCircle className="text-blue-500 flex-shrink-0 mt-0.5" size={16} />
          <p className="text-[10px] text-blue-700 font-bold leading-relaxed">
            Apenas usuários com assinatura ativa no valor de R$ 97/ano possuem acesso ao painel de gestão.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 text-xs font-black uppercase tracking-widest rounded-2xl border border-red-100 animate-shake text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-2">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input
                type="email"
                required
                className="w-full pl-12 pr-4 py-5 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-2">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input
                type="password"
                required
                className="w-full pl-12 pr-4 py-5 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-6 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-[0.3em] rounded-[2rem] transition-all shadow-xl shadow-blue-200 mt-4 active:scale-95"
          >
            Entrar no Sistema
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-50 text-center relative z-10">
           <Link to="/" className="text-[10px] text-slate-400 font-black uppercase tracking-widest hover:text-blue-600 transition-colors">
            Voltar para o site
           </Link>
        </div>
      </div>

      <p className="mt-8 text-[10px] text-slate-300 font-black uppercase tracking-[0.4em]">AgendaFlow • Gestão Profissional</p>
    </div>
  );
};

export default Login;
