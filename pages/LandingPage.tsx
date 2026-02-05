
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
  ZapOff,
  MousePointer2
} from 'lucide-react';

const LandingPage: React.FC = () => {
  // CONFIGURAÇÃO: Link real do checkout Kiwify atualizado
  const KIWIFY_CHECKOUT_URL = "https://pay.kiwify.com.br/Uu7Vqxx";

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
    "Ranking de Ocupação (Estrela do Dia vs Cadeira Fria)",
    "Controle de No-Show (Faltas e Histórico)",
    "Lembretes Rápidos via WhatsApp em 1 clique",
    "Página Pública de Agendamento Profissional",
    "Acesso de qualquer celular ou tablet",
    "Suporte prioritário via WhatsApp"
  ];

  return (
    <div className="bg-white selection:bg-blue-100">
      {/* Navbar Minimal */}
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
            <a 
              href={KIWIFY_CHECKOUT_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              Assinar Agora
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full font-black text-[10px] uppercase tracking-widest mb-8 animate-bounce">
          <Zap size={14} />
          <span>Ative sua Licença em Segundos</span>
        </div>
        <h1 className="text-5xl sm:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight mb-8">
          Sua agenda cheia, seu <br /> 
          <span className="text-blue-600">celular em silêncio.</span>
        </h1>
        <p className="text-slate-500 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
          O AgendaFlow é o gerente digital que o seu salão precisa. Automatize agendamentos pelo Instagram e tenha o controle total do seu lucro por apenas R$ 97 ao ano.
        </p>
        <div className="flex flex-col items-center justify-center space-y-4">
          <a 
            href={KIWIFY_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-12 py-6 bg-slate-900 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl shadow-2xl hover:bg-black hover:-translate-y-1 transition-all flex items-center justify-center space-x-3"
          >
            <span>Quero Começar Agora</span>
            <ArrowRight size={18} />
          </a>
          <div className="flex items-center space-x-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
            <span className="flex items-center space-x-1"><ShieldCheck size={14} className="text-green-500" /> <span>Kiwify Checkout Seguro</span></span>
            <span className="flex items-center space-x-1"><Zap size={14} className="text-yellow-500" /> <span>Liberação via Webhook</span></span>
          </div>
        </div>
      </section>

      {/* Como Funciona a Integração */}
      <section className="py-24 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black text-slate-800 mb-12 tracking-tight">Fluxo de Ativação Automática</h2>
          <div className="grid md:grid-cols-3 gap-8 relative">
             <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-[2px] bg-slate-200 -z-0"></div>
             
             {[
               { icon: <DollarSign />, label: "Pagamento", desc: "Você faz o Pix ou Cartão na Kiwify" },
               { icon: <Zap />, label: "Webhook", desc: "A Kiwify nos avisa na mesma hora" },
               { icon: <MousePointer2 />, label: "Ativação", desc: "Você cria seu acesso e começa a usar" }
             ].map((step, i) => (
               <div key={i} className="relative z-10 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                 <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                   {step.icon}
                 </div>
                 <h4 className="font-black text-slate-800 uppercase tracking-widest text-xs mb-2">{step.label}</h4>
                 <p className="text-slate-400 text-[10px] font-bold uppercase leading-relaxed">{step.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Benefícios em Grade */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {benefits.map((b, i) => (
          <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
              {b.icon}
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-3">{b.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">{b.desc}</p>
          </div>
        ))}
      </section>

      {/* Oferta Irresistível */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-slate-900 leading-tight mb-8">
              Sua plataforma completa por menos de <span className="text-blue-600">R$ 0,27 por dia.</span>
            </h2>
            <div className="space-y-5">
              {fullDeliverables.map((item, i) => (
                <div key={i} className="flex items-center space-x-3 group">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 group-hover:bg-green-500 group-hover:text-white transition-colors">
                    <CheckCircle size={14} />
                  </div>
                  <span className="text-slate-700 font-bold text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white border-2 border-blue-600 rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 p-6">
              <span className="bg-blue-600 text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest rotate-12 inline-block shadow-lg">Oferta Vitalícia*</span>
            </div>
            
            <div className="mb-8">
              <div className="flex items-baseline justify-center">
                <span className="text-2xl font-bold text-slate-400 mr-2">R$</span>
                <span className="text-8xl font-black text-slate-900 tracking-tighter">97</span>
                <span className="text-xl font-bold text-slate-400 ml-2">,00/ano</span>
              </div>
              <p className="text-slate-400 text-xs font-bold mt-2 uppercase tracking-widest opacity-60">Acesso total por 12 meses</p>
            </div>

            <div className="space-y-4 mb-10">
              <div className="p-4 bg-blue-50/50 rounded-2xl flex items-center space-x-3 border border-blue-100/50">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm"><Users size={20} /></div>
                <p className="text-[10px] font-black text-blue-800 uppercase text-left tracking-wider">Ideal para salões que buscam profissionalismo e lucro real.</p>
              </div>
            </div>

            <a 
              href={KIWIFY_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-6 bg-blue-600 text-white font-black text-xs uppercase tracking-[0.3em] rounded-2xl flex items-center justify-center space-x-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 animate-pulse hover:animate-none"
            >
              <span>Ativar Minha Licença</span>
              <ArrowRight size={18} />
            </a>
            
            <p className="text-center text-[9px] text-slate-400 mt-6 font-black uppercase tracking-[0.2em]">Pagamento Seguro via Kiwify</p>
          </div>
        </div>
      </section>

      {/* Objection Killer */}
      <section className="py-24 px-6 bg-slate-900 text-white rounded-[4rem] mx-4 mb-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
           <div className="grid grid-cols-10 gap-4">
              {Array.from({length: 100}).map((_, i) => <Calendar key={i} size={40} />)}
           </div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-black mb-12 tracking-tight">O fim da agenda de papel chegou.</h2>
          <div className="grid sm:grid-cols-2 gap-8 text-left">
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
              <ShieldAlert className="text-red-400 mb-4" size={32} />
              <h4 className="font-black text-xl mb-2 tracking-tight">Nunca mais perca um horário</h4>
              <p className="text-white/60 text-sm font-medium leading-relaxed">Sua agenda na nuvem. Se o celular quebrar, seus dados estão salvos. Acesse de onde estiver, quando quiser.</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
              <ZapOff className="text-yellow-400 mb-4" size={32} />
              <h4 className="font-black text-xl mb-2 tracking-tight">Chega de 'vácuo' no WhatsApp</h4>
              <p className="text-white/60 text-sm font-medium leading-relaxed">Sua cliente agenda enquanto você atende. Menos conversa fiada, mais dinheiro no bolso e foco total na cadeira.</p>
            </div>
          </div>
          <div className="mt-16 flex flex-col items-center">
            <a 
              href={KIWIFY_CHECKOUT_URL} 
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-white text-slate-900 font-black uppercase tracking-widest text-xs rounded-2xl hover:scale-105 transition-all"
            >
              Começar Agora por R$ 97/ano
            </a>
            <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.4em] mt-4">Vagas limitadas para este preço promocional</p>
          </div>
        </div>
      </section>

      {/* Footer Minimalist */}
      <footer className="py-20 px-6 text-center border-t border-slate-50">
        <div className="max-w-xl mx-auto space-y-8">
          <div className="flex items-center justify-center space-x-2">
            <Calendar size={20} className="text-blue-500" />
            <span className="text-slate-800 text-xl font-black tracking-tight">AgendaFlow</span>
          </div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            A revolução na gestão de beleza do Brasil.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black text-slate-300 uppercase tracking-widest">
            <Link to="/login" className="hover:text-blue-600 transition-colors">Entrar no Painel</Link>
            <span className="cursor-pointer hover:text-blue-600">Políticas</span>
            <span className="cursor-pointer hover:text-blue-600">Contato</span>
          </div>
          <div className="pt-8 border-t border-slate-50">
            <p className="text-[9px] text-slate-200 font-black uppercase tracking-[0.5em]">AgendaFlow • Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
