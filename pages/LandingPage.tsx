
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  CheckCircle, 
  ArrowRight,
  Star,
  Zap,
  ShieldCheck,
  Play,
  Scissors,
  Users,
  DollarSign,
  Heart,
  Gift,
  BadgeCheck,
  MessageSquare,
  MousePointer2,
  Sparkles,
  History,
  Lock,
  XCircle,
  AlertCircle,
  TrendingDown,
  BrainCircuit
} from 'lucide-react';

const LandingPage: React.FC = () => {
  // Link de checkout oficial solicitado
  const CHECKOUT_URL = "https://pay.kiwify.com.br/Uu7Vqxx"; 

  const pains = [
    {
      title: "Mensagens Perdidas",
      desc: "Clientes esperando horas por uma resposta no WhatsApp e acabam agendando na concorrência.",
      icon: <MessageSquare className="text-red-400" size={24} />
    },
    {
      title: "Cadeiras Vazias",
      desc: "Horários esquecidos no papel que poderiam estar gerando faturamento real agora.",
      icon: <TrendingDown className="text-red-400" size={24} />
    },
    {
      title: "O Caos das Faltas",
      desc: "O famoso 'No-show' que quebra seu planejamento e te faz perder dinheiro sem aviso.",
      icon: <XCircle className="text-red-400" size={24} />
    },
    {
      title: "Exaustão Mental",
      desc: "Chegar em casa cansada e ainda ter que gastar 1 hora organizando o dia seguinte.",
      icon: <BrainCircuit className="text-red-400" size={24} />
    }
  ];

  const targetAudience = [
    { title: "Donas de Salão", icon: <Users size={24} /> },
    { title: "Manicures & Pedicures", icon: <Heart size={24} /> },
    { title: "Barbearias", icon: <Scissors size={24} /> },
    { title: "Clínicas de Estética", icon: <Sparkles size={24} /> }
  ];

  const steps = [
    {
      number: "1",
      title: "Acesse o sistema",
      desc: "Faça login na plataforma de qualquer dispositivo, direto pelo seu celular ou computador."
    },
    {
      number: "2",
      title: "Cadastre sua equipe",
      desc: "Adicione seus profissionais e serviços em poucos segundos. O sistema organiza a grade para você."
    },
    {
      number: "3",
      title: "Link na Bio",
      desc: "Coloque seu link exclusivo no Instagram e deixe suas clientes agendarem sozinhas 24h por dia."
    }
  ];

  const bonuses = [
    {
      title: "Script Anti-Faltas",
      desc: "Modelos de mensagens prontas para WhatsApp que reduzem o 'no-show' em até 80%.",
      icon: <MessageSquare size={20} />
    },
    {
      title: "Guia: Lucro no Salão",
      desc: "Aprenda a organizar suas entradas e saídas sem misturar com suas contas de casa.",
      icon: <DollarSign size={20} />
    },
    {
      title: "Suporte VIP via WhatsApp",
      desc: "Dúvidas na configuração? Nosso time ajuda você a deixar tudo pronto para as clientes.",
      icon: <Zap size={20} />
    }
  ];

  return (
    <div className="bg-white selection:bg-blue-100 overflow-x-hidden">
      {/* Navbar Minimalista */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
              <Calendar size={22} />
            </div>
            <span className="text-xl font-black text-slate-800 tracking-tight">Agenda<span className="text-blue-600">Flow</span></span>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/login" className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">
              Já sou cliente
            </Link>
            <a 
              href={CHECKOUT_URL}
              className="px-6 py-3 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              Ativar Acesso
            </a>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="pt-32 pb-16 px-6 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full font-black text-[10px] uppercase tracking-widest mb-8">
          <BadgeCheck size={14} />
          <span>Organização Profissional para Salões</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight mb-8">
          Organize a agenda do seu salão em 5 minutos <br /> 
          <span className="text-blue-600">e elimine de vez a confusão nos horários.</span>
        </h1>
        
        <p className="text-slate-500 text-lg max-w-2xl mx-auto mb-10 font-medium">
          Dê adeus ao papel e às mensagens infinitas no WhatsApp. 
          Tenha o controle total da sua equipe e deixe suas clientes agendarem sozinhas.
        </p>

        <a 
          href={CHECKOUT_URL}
          className="w-full sm:w-auto px-12 py-6 bg-slate-900 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl shadow-2xl hover:bg-black hover:-translate-y-1 transition-all flex items-center justify-center space-x-3 mx-auto mb-16"
        >
          <span>Quero Organizar Meu Salão</span>
          <ArrowRight size={18} />
        </a>

        {/* Vídeo Demonstrativo */}
        <div className="max-w-4xl mx-auto relative group">
          <div className="aspect-video bg-slate-900 rounded-[3.5rem] shadow-2xl overflow-hidden flex items-center justify-center border-[12px] border-slate-50/50 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-10 text-left">
               <p className="text-white font-black text-xs uppercase tracking-[0.3em] mb-2">Demo: Como funciona o sistema</p>
               <p className="text-white/60 text-sm font-medium">Veja a simplicidade de gerenciar sua agenda</p>
            </div>
            <button className="w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-10 border-8 border-white/20">
              <Play size={32} fill="white" />
            </button>
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" 
              alt="Ambiente de Salão" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO DE DORES - O Custo da Bagunça */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-10 w-64 h-64 bg-red-600 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-10 w-64 h-64 bg-blue-600 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-red-500/10 text-red-400 rounded-full font-black text-[10px] uppercase tracking-widest mb-4">
              <AlertCircle size={14} />
              <span>O Preço da Falta de Organização</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Esses erros estão custando <br className="hidden sm:block" />
              <span className="text-red-500 underline decoration-red-500/30 underline-offset-8">seu tempo e seu dinheiro...</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pains.map((pain, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all group">
                <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {pain.icon}
                </div>
                <h3 className="text-xl font-black text-white mb-3 tracking-tight">{pain.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">{pain.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mb-8">Você não precisa mais passar por isso.</p>
            <div className="w-px h-16 bg-gradient-to-b from-red-500/50 to-transparent mx-auto"></div>
          </div>
        </div>
      </section>

      {/* 3. Para Quem é o App (Público-alvo antes dos 3 passos) */}
      <section className="py-24 px-6 max-w-6xl mx-auto bg-white">
        <div className="text-center mb-16">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-4 block">Público-alvo</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">O fim da agenda de papel para:</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {targetAudience.map((target, i) => (
            <div key={i} className="flex flex-col items-center text-center p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] shadow-sm hover:border-blue-500 transition-all">
              <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                {target.icon}
              </div>
              <span className="font-black text-[10px] uppercase tracking-widest text-slate-800">{target.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 3 Passos Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Em 3 passos, você tem <br className="hidden sm:block" />
              <span className="text-blue-600">o controle total do seu dia</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-200/60 shadow-xl shadow-slate-200/5 relative group hover:-translate-y-2 transition-all">
                <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-black text-xl mb-8 shadow-lg shadow-blue-100 rotate-3 group-hover:rotate-0 transition-transform">
                  {step.number}
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-4 tracking-tight">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bonus Area */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 rounded-full mb-6">
               <Gift size={16} />
               <span className="text-[10px] font-black uppercase tracking-widest text-white">Bônus Exclusivos para Você</span>
            </div>
            <h2 className="text-4xl font-black tracking-tight">Além da agenda, você recebe:</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {bonuses.map((bonus, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-[3rem] hover:bg-white/10 transition-all">
                <div className="w-14 h-14 bg-white text-blue-600 rounded-2xl flex items-center justify-center mb-8">
                  {bonus.icon}
                </div>
                <h3 className="text-xl font-black mb-4 tracking-tight">{bonus.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed font-medium">{bonus.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Preço e Oferta Final */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="bg-white border-[6px] border-blue-600 rounded-[4rem] p-12 shadow-[0_40px_100px_-20px_rgba(59,130,246,0.2)] text-center relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">
             Licença Premium Anual
          </div>

          <div className="mt-8 mb-12">
            <h2 className="text-6xl font-black text-slate-900 tracking-tighter mb-4">
              <span className="text-2xl font-bold align-top mr-1">R$</span>97<span className="text-xl text-slate-400 font-bold ml-1">/ano</span>
            </h2>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">Pagamento único • Acesso por 12 meses</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-12 text-left">
            {[
              "Agendamento via Link da Bio",
              "Gestão de Profissionais",
              "Dashboard de Faturamento",
              "Status em Tempo Real",
              "Botão de WhatsApp Direto",
              "Configuração em 5 minutos"
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <CheckCircle size={18} className="text-green-500" />
                <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{item}</span>
              </div>
            ))}
          </div>

          <a 
            href={CHECKOUT_URL}
            className="w-full py-7 bg-blue-600 text-white font-black text-sm uppercase tracking-[0.3em] rounded-3xl shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center space-x-3 group mb-12"
          >
            <span>Quero Garantir Minha Vaga</span>
            <MousePointer2 size={18} className="group-hover:translate-y-1 transition-transform" />
          </a>
          
          <div className="pt-8 border-t border-slate-100">
             <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Ambiente de Pagamento 100% Seguro</p>
          </div>
        </div>
      </section>

      {/* 7. Seção Completa de Garantia - ÚLTIMA ABA ANTES DO FOOTER */}
      <section className="py-24 bg-blue-50 overflow-hidden relative border-t border-blue-100">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[4rem] p-12 md:p-20 shadow-xl border border-blue-100 flex flex-col md:flex-row items-center gap-16 relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            
            <div className="flex-shrink-0 relative">
              <div className="w-48 h-48 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-blue-200 border-8 border-white relative z-10">
                 <div className="text-center">
                    <span className="block text-5xl font-black">7</span>
                    <span className="text-[10px] font-black uppercase tracking-widest">Dias</span>
                 </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-green-500 rounded-3xl flex items-center justify-center text-white shadow-xl z-20 rotate-12">
                <ShieldCheck size={32} />
              </div>
            </div>

            <div className="flex-grow text-center md:text-left">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-4 block">Satisfação Garantida ou seu dinheiro de volta</span>
              <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Teste sem riscos por 7 dias</h2>
              <p className="text-slate-500 text-lg mb-8 leading-relaxed font-medium">
                Nós confiamos tanto na transformação que o AgendaFlow trará para o seu salão que oferecemos uma garantia incondicional. 
                Use o sistema, cadastre sua equipe e veja a agenda funcionar. Se você não sentir que sua vida está mais organizada na primeira semana, devolvemos 100% do seu investimento.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="flex items-center space-x-3 text-slate-700 font-black text-[10px] uppercase tracking-widest bg-slate-50 px-6 py-3 rounded-full border border-slate-100">
                  <History size={16} className="text-blue-600" />
                  <span>Reembolso Instantâneo</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-700 font-black text-[10px] uppercase tracking-widest bg-slate-50 px-6 py-3 rounded-full border border-slate-100">
                  <Lock size={16} className="text-blue-600" />
                  <span>Sem Perguntas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="py-20 px-6 text-center border-t border-slate-50">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <Calendar size={20} className="text-blue-500" />
            <span className="text-slate-800 text-xl font-black tracking-tight">Agenda<span className="text-blue-600">Flow</span></span>
          </div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mb-12">
            Organização • Rapidez • Lucro
          </p>
          <div className="pt-8 border-t border-slate-100">
            <p className="text-[9px] text-slate-300 font-black uppercase tracking-[0.5em]">© AgendaFlow 2024 • Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
