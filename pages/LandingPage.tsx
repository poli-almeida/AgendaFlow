
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  CheckCircle, 
  Smartphone, 
  TrendingUp, 
  Clock, 
  ArrowRight,
  Star,
  Zap,
  ShieldCheck,
  MessageCircle,
  Scissors,
  Users,
  DollarSign,
  Heart,
  LayoutDashboard,
  ShieldAlert,
  ZapOff
} from 'lucide-react';

const LandingPage: React.FC = () => {
  // CONFIGURAÇÃO: Insira seu link da Kiwify aqui
  const KIWIFY_CHECKOUT_URL = "https://pay.kiwify.com.br/SEU_LINK_AQUI";

  const benefits = [
    {
      title: "Agenda Inteligente",
      desc: "Visão mestre para você e individual para sua equipe. Sem confusão de horários.",
      icon: <LayoutDashboard className="text-blue-600" size={24} />
    },
    {
      title: "Link da Bio Mágico",
      desc: "Sua cliente agenda sozinha 24h por dia. O sistema faz o trabalho de uma secretária.",
      icon: <Smartphone className="text-blue-600" size={24} />
    },
    {
      title: "Gestão Financeira",
      desc: "Saiba quanto vai faturar antes do dia começar. Gráficos de ocupação em tempo real.",
      icon: <TrendingUp className="text-blue-600" size={24} />
    }
  ];

  const fullDeliverables = [
    "Sistema Multi-Profissional (Até 10 cadeiras)",
    "Dashboard de Faturamento Diário/Mensal",
    "Ranking de Ocupação (Saiba quem mais produz)",
    "Controle de No-Show (Faltas)",
    "Lembretes rápidos via WhatsApp",
    "Página Pública de Agendamento Personalizada",
    "Acesso Mobile-First (Use de qualquer celular)",
    "Suporte via WhatsApp 24h"
  ];

  return (
    <div className="bg-white selection:bg-blue-100">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
              <Calendar size={22} />
            </div>
            <span className="text-xl font-black text-slate-800 tracking-tight">Agenda<span className="text-blue-600">Flow</span></span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login" className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">
              Já sou cliente
            </Link>
            <a href={KIWIFY_CHECKOUT_URL} className="px-6 py-2.5 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
              Assinar Agora
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full font-black text-[10px] uppercase tracking-widest mb-8 animate-bounce">
          <Zap size={14} />
          <span>Oferta Especial de Lançamento</span>
        </div>
        <h1 className="text-5xl sm:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight mb-8">
          Sua agenda cheia, seu <br /> 
          <span className="text-blue-600">celular em silêncio.</span>
        </h1>
        <p className="text-slate-500 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
          O AgendaFlow é o gerente digital que o seu salão precisa. Automatize agendamentos pelo Instagram e tenha o controle total do seu lucro.
        </p>
        <div className="flex flex-col items-center justify-center space-y-4">
          <a 
            href={KIWIFY_CHECKOUT_URL}
            className="w-full sm:w-auto px-12 py-6 bg-slate-900 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl shadow-2xl hover:bg-black hover:-translate-y-1 transition-all flex items-center justify-center space-x-3"
          >
            <span>Quero Organizar meu Salão</span>
            <ArrowRight size={18} />
          </a>
          <div className="flex items-center space-x-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
            <span className="flex items-center space-x-1"><ShieldCheck size={14} className="text-green-500" /> <span>Pagamento Seguro</span></span>
            <span className="flex items-center space-x-1"><Zap size={14} className="text-yellow-500" /> <span>Acesso Imediato</span></span>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                {b.icon}
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-3">{b.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Offer - O que ganha */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-slate-900 leading-tight mb-6">
              Tudo o que você ganha ao entrar para o <span className="text-blue-600">AgendaFlow</span> hoje:
            </h2>
            <div className="space-y-4">
              {fullDeliverables.map((item, i) => (
                <div key={i} className="flex items-center space-x-3 group">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 group-hover:bg-green-500 group-hover:text-white transition-colors">
                    <CheckCircle size={14} />
                  </div>
                  <span className="text-slate-700 font-bold">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white border-2 border-blue-600 rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6">
              <span className="bg-blue-600 text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest rotate-12 inline-block">Melhor Escolha</span>
            </div>
            
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Plano Anual Vitalício*</p>
            <div className="mb-8">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-slate-400 mr-2">R$</span>
                <span className="text-8xl font-black text-slate-900 tracking-tighter">97</span>
                <span className="text-xl font-bold text-slate-400 ml-2">,00 /ano</span>
              </div>
              <p className="text-slate-400 text-xs font-bold mt-2">Pagamento único. Sem mensalidades.</p>
            </div>

            <div className="space-y-4 mb-10">
              <div className="p-4 bg-slate-50 rounded-2xl flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm"><Users size={20} /></div>
                <p className="text-xs font-bold text-slate-600">Ideal para salões com até 10 profissionais.</p>
              </div>
            </div>

            <a 
              href={KIWIFY_CHECKOUT_URL}
              className="w-full py-6 bg-blue-600 text-white font-black text-xs uppercase tracking-[0.3em] rounded-2xl flex items-center justify-center space-x-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
            >
              <span>Ativar Minha Licença</span>
              <ArrowRight size={18} />
            </a>
            
            <p className="text-center text-[10px] text-slate-400 mt-6 font-bold uppercase tracking-widest">Acesso liberado segundos após o Pix</p>
          </div>
        </div>
      </section>

      {/* Objection Killer */}
      <section className="py-24 px-6 bg-slate-900 text-white rounded-[4rem] mx-4 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-12 tracking-tight">Por que o AgendaFlow é diferente?</h2>
          <div className="grid sm:grid-cols-2 gap-8 text-left">
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
              <ShieldAlert className="text-red-400 mb-4" size={32} />
              <h4 className="font-black text-xl mb-2">Sem perda de dados</h4>
              <p className="text-white/60 text-sm font-medium">Esqueça a agenda de papel que molha, rasga ou some. Seus dados estão na nuvem, acessíveis de qualquer lugar.</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
              <ZapOff className="text-yellow-400 mb-4" size={32} />
              <h4 className="font-black text-xl mb-2">Foco total no lucro</h4>
              <p className="text-white/60 text-sm font-medium">Nosso dashboard não é apenas bonito, ele te diz quem está dando prejuízo e quais horários você precisa promover.</p>
            </div>
          </div>
          <a href={KIWIFY_CHECKOUT_URL} className="inline-block mt-16 text-blue-400 font-black uppercase tracking-widest text-xs hover:text-white transition-colors border-b-2 border-blue-400/30 pb-1">
            Quero garantir minha licença anual de R$ 97 agora →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 text-center border-t border-slate-100">
        <div className="max-w-xl mx-auto space-y-8">
          <div className="flex items-center justify-center space-x-2">
            <Calendar size={20} className="text-blue-500" />
            <span className="text-slate-800 text-xl font-black">AgendaFlow</span>
          </div>
          <p className="text-slate-400 text-sm font-medium">
            Simplificando a gestão de beleza no Brasil.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">
            <Link to="/login" className="hover:text-blue-600 transition-colors">Acesso Administrativo</Link>
            <span>Políticas da Plataforma</span>
            <span>Suporte</span>
          </div>
          <div className="pt-8">
            <p className="text-[9px] text-slate-200 font-black uppercase tracking-[0.4em]">AgendaFlow • Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
