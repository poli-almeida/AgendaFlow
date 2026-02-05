
import React, { useMemo, useState } from 'react';
import { 
  AppState, 
  UserRole, 
  AppointmentStatus, 
  Appointment, 
  User, 
  Service 
} from '../types';
import { 
  MessageCircle, 
  Clock, 
  XCircle, 
  Plus, 
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  User as UserIcon,
  CheckCircle2,
  DollarSign,
  Users,
  AlertTriangle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';

interface DashboardProps {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, updateState }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  
  const isAdmin = state.currentUser?.role === UserRole.ADMIN;
  
  // Appointments for the selected day
  const dailyAppointments = useMemo(() => {
    return state.appointments.filter(a => a.date === selectedDate);
  }, [state.appointments, selectedDate]);

  const displayProfessionals = useMemo(() => {
    if (isAdmin) {
      return state.users.filter(u => u.role === UserRole.STAFF || u.role === UserRole.ADMIN);
    }
    return state.users.filter(u => u.id === state.currentUser?.id);
  }, [state.users, state.currentUser, isAdmin]);

  // Operational Summary Stats
  const stats = useMemo(() => {
    const total = dailyAppointments.length;
    const completed = dailyAppointments.filter(a => a.status === AppointmentStatus.COMPLETED).length;
    const inService = dailyAppointments.filter(a => a.status === AppointmentStatus.IN_SERVICE).length;
    const noShow = dailyAppointments.filter(a => a.status === AppointmentStatus.NO_SHOW).length;
    
    const revenue = dailyAppointments.reduce((acc, curr) => {
      if (curr.status === AppointmentStatus.NO_SHOW) return acc;
      const service = state.services.find(s => s.id === curr.serviceId);
      return acc + (service?.price || 0);
    }, 0);

    return { total, completed, inService, noShow, revenue };
  }, [dailyAppointments, state.services]);

  // Occupation Ranking Logic
  const occupationRanking = useMemo(() => {
    const TOTAL_DAILY_SLOTS = 11; // 08h to 18h

    return displayProfessionals.map(prof => {
      const profApts = dailyAppointments.filter(a => a.professionalId === prof.id);
      const occupancy = (profApts.length / TOTAL_DAILY_SLOTS) * 100;
      return {
        name: prof.name.split(' ')[0],
        fullName: prof.name,
        occupancy: Math.min(100, Math.round(occupancy)),
        id: prof.id,
        count: profApts.length
      };
    }).sort((a, b) => b.occupancy - a.occupancy);
  }, [displayProfessionals, dailyAppointments]);

  const handleStatusUpdate = (appointmentId: string, newStatus: AppointmentStatus) => {
    updateState(prev => ({
      ...prev,
      appointments: prev.appointments.map(a => a.id === appointmentId ? { ...a, status: newStatus } : a)
    }));
  };

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.RESERVED: return 'bg-yellow-50 text-yellow-700 border-yellow-100';
      case AppointmentStatus.IN_SERVICE: return 'bg-green-50 text-green-700 border-green-100';
      case AppointmentStatus.NO_SHOW: return 'bg-red-50 text-red-700 border-red-100';
      case AppointmentStatus.COMPLETED: return 'bg-slate-50 text-slate-400 border-slate-100';
      case AppointmentStatus.BLOCKED: return 'bg-slate-100 text-slate-500 border-slate-200';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  const starOfTheDay = occupationRanking[0];
  const coldChair = occupationRanking[occupationRanking.length - 1];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto pb-24">
      {/* Top Header & Date Selector */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => {
              const d = new Date(selectedDate + 'T12:00:00');
              d.setDate(d.getDate() - 1);
              setSelectedDate(d.toISOString().split('T')[0]);
            }}
            className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 border border-transparent hover:border-slate-100 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="text-center sm:text-left">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Agenda do Dia</p>
            <h2 className="font-black text-slate-800 text-lg">
              {new Date(selectedDate + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
            </h2>
          </div>
          <button 
            onClick={() => {
              const d = new Date(selectedDate + 'T12:00:00');
              d.setDate(d.getDate() + 1);
              setSelectedDate(d.toISOString().split('T')[0]);
            }}
            className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 border border-transparent hover:border-slate-100 transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        
        <button 
          onClick={() => setIsBookingModalOpen(true)}
          className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center space-x-2"
        >
          <Plus size={18} />
          <span>Novo Agendamento</span>
        </button>
      </div>

      {/* Admin Operational Summary Dashboard */}
      {isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Faturamento Previsto */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-[-20px] right-[-20px] p-10 bg-blue-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500">
              <DollarSign size={80} className="text-blue-100" />
            </div>
            <div className="relative z-10">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Faturamento Previsto Hoje</p>
              <div className="flex items-baseline space-x-1">
                <span className="text-sm font-black text-blue-600">R$</span>
                <h3 className="text-4xl font-black text-slate-800 tracking-tighter">
                  {stats.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </h3>
              </div>
              <div className="mt-4 flex items-center text-[10px] font-bold text-green-500 bg-green-50 w-max px-3 py-1 rounded-full">
                <TrendingUp size={12} className="mr-1" />
                <span>Baseado em {stats.total} horários</span>
              </div>
            </div>
          </div>

          {/* Ranking de Ocupação (Ranking de Cadeiras) */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Ranking de Cadeiras</p>
              <Users size={18} className="text-slate-200" />
            </div>
            <div className="space-y-4">
              {occupationRanking.slice(0, 3).map((prof, idx) => (
                <div key={prof.id} className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                    <span className="text-slate-600">{idx + 1}. {prof.fullName}</span>
                    <span className={prof.occupancy > 70 ? 'text-blue-600' : 'text-slate-400'}>{prof.occupancy}%</span>
                  </div>
                  <div className="h-2 bg-slate-50 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${prof.occupancy > 70 ? 'bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-slate-300'}`}
                      style={{ width: `${prof.occupancy}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-[8px] font-black text-slate-300 uppercase">Estrela do Dia</span>
                <span className="text-[10px] font-black text-blue-600 uppercase">{starOfTheDay?.name || '-'}</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[8px] font-black text-slate-300 uppercase">Cadeira Fria</span>
                <span className="text-[10px] font-black text-red-400 uppercase">{coldChair?.name || '-'}</span>
              </div>
            </div>
          </div>

          {/* Contador de Agendamentos */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex flex-col justify-between">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Fluxo Operacional</p>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-3 bg-slate-50 rounded-2xl">
                <p className="text-2xl font-black text-slate-800">{stats.total}</p>
                <p className="text-[8px] font-black text-slate-400 uppercase">Total</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-2xl">
                <p className="text-2xl font-black text-green-600">{stats.completed + stats.inService}</p>
                <p className="text-[8px] font-black text-green-600/60 uppercase">Vivos</p>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-2xl">
                <p className="text-2xl font-black text-red-500">{stats.noShow}</p>
                <p className="text-[8px] font-black text-red-500/60 uppercase">Faltas</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-slate-900 rounded-2xl flex items-center justify-between">
               <span className="text-[9px] font-black text-white/50 uppercase">Taxa de Conversão</span>
               <span className="text-sm font-black text-white">
                {stats.total > 0 ? Math.round(((stats.completed + stats.inService) / stats.total) * 100) : 0}%
               </span>
            </div>
          </div>
        </div>
      )}

      {/* Grid de Profissionais (Horizontal no Mobile) */}
      <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 pb-4">
        <div className="flex space-x-6 min-w-max">
          {displayProfessionals.map(prof => (
            <div key={prof.id} className="w-80 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col overflow-hidden group hover:border-blue-200 transition-colors">
              <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                    <UserIcon size={22} />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 text-sm leading-tight">{prof.name}</h3>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Agenda Profissional</p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 space-y-3 min-h-[500px]">
                {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map(time => {
                  const apt = dailyAppointments.find(a => a.professionalId === prof.id && a.time === time);
                  const service = apt ? state.services.find(s => s.id === apt.serviceId) : null;
                  
                  return (
                    <div 
                      key={time} 
                      className={`flex items-center p-4 rounded-[1.5rem] border transition-all ${apt ? getStatusColor(apt.status) : 'bg-slate-50/20 border-transparent opacity-40'}`}
                    >
                      <span className="text-[10px] font-black text-slate-400 w-12">{time}</span>
                      {apt ? (
                        <div className="flex-grow flex items-center justify-between ml-2">
                          <div className="overflow-hidden">
                            <p className="text-xs font-black text-slate-800 truncate">{apt.clientName}</p>
                            <p className="text-[9px] font-bold opacity-60 truncate uppercase tracking-tighter">{service?.name} (R$ {service?.price})</p>
                          </div>
                          <div className="flex items-center space-x-1 ml-2">
                            <a 
                              href={`https://api.whatsapp.com/send?phone=${apt.clientPhone}&text=${encodeURIComponent(`Olá ${apt.clientName}, confirmamos seu horário hoje às ${apt.time} no AgendaFlow. Até logo!`)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2.5 bg-white text-green-500 rounded-xl hover:bg-green-500 hover:text-white transition-all shadow-sm border border-slate-100"
                            >
                              <MessageCircle size={14} />
                            </a>
                            
                            <div className="group/menu relative">
                              <button className="p-2.5 bg-white text-slate-400 rounded-xl hover:bg-slate-100 transition-all shadow-sm border border-slate-100">
                                <Clock size={14} />
                              </button>
                              <div className="hidden group-hover/menu:block absolute right-0 top-full mt-2 bg-white border border-slate-100 rounded-[1.5rem] shadow-2xl z-50 p-2 w-48 overflow-hidden animate-in fade-in zoom-in duration-200">
                                <p className="text-[8px] font-black text-slate-300 px-3 py-2 uppercase tracking-widest border-b border-slate-50 mb-1">Alterar Status</p>
                                <button onClick={() => handleStatusUpdate(apt.id, AppointmentStatus.IN_SERVICE)} className="w-full text-left text-[10px] p-2.5 hover:bg-green-50 rounded-xl text-green-600 font-black flex items-center space-x-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div><span>Em Atendimento</span></button>
                                <button onClick={() => handleStatusUpdate(apt.id, AppointmentStatus.COMPLETED)} className="w-full text-left text-[10px] p-2.5 hover:bg-slate-50 rounded-xl text-slate-600 font-black flex items-center space-x-2"><div className="w-2 h-2 bg-slate-500 rounded-full"></div><span>Concluir</span></button>
                                <button onClick={() => handleStatusUpdate(apt.id, AppointmentStatus.NO_SHOW)} className="w-full text-left text-[10px] p-2.5 hover:bg-red-50 rounded-xl text-red-600 font-black flex items-center space-x-2"><div className="w-2 h-2 bg-red-500 rounded-full"></div><span>No-Show (Falta)</span></button>
                                <button onClick={() => handleStatusUpdate(apt.id, AppointmentStatus.RESERVED)} className="w-full text-left text-[10px] p-2.5 hover:bg-yellow-50 rounded-xl text-yellow-600 font-black flex items-center space-x-2"><div className="w-2 h-2 bg-yellow-500 rounded-full"></div><span>Pendente</span></button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex-grow flex items-center justify-center">
                           <button onClick={() => setIsBookingModalOpen(true)} className="text-[10px] font-black text-slate-200 hover:text-blue-400 transition-colors uppercase tracking-[0.2em]">Cadeira Livre</button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Agendamento */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-4" onClick={() => setIsBookingModalOpen(false)}>
          <div className="bg-white w-full max-w-md rounded-[3rem] p-8 shadow-2xl animate-in slide-in-from-bottom-10 duration-500" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Novo Horário</h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Lançamento de agendamento manual</p>
              </div>
              <button onClick={() => setIsBookingModalOpen(false)} className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 transition-all"><XCircle size={24} /></button>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const newApt: Appointment = {
                id: 'apt_' + Math.random().toString(36).substr(2, 9),
                professionalId: formData.get('prof') as string,
                serviceId: formData.get('service') as string,
                clientName: formData.get('name') as string,
                clientPhone: formData.get('phone') as string,
                date: formData.get('date') as string,
                time: formData.get('time') as string,
                status: AppointmentStatus.RESERVED
              };
              
              updateState(prev => ({ 
                ...prev, 
                appointments: [...prev.appointments, newApt] 
              }));
              
              setIsBookingModalOpen(false);
            }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Profissional Responsável</label>
                  <select name="prof" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 transition-all" required defaultValue={displayProfessionals[0]?.id}>
                    {displayProfessionals.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                
                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Serviço Desejado</label>
                  <select name="service" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 transition-all" required>
                    {state.services.map(s => <option key={s.id} value={s.id}>{s.name} - R${s.price}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Data</label>
                  <input name="date" type="date" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 transition-all" defaultValue={selectedDate} required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Horário</label>
                  <select name="time" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 transition-all" required>
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Nome da Cliente</label>
                <input name="name" type="text" placeholder="Nome Completo" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 transition-all" required />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">WhatsApp da Cliente</label>
                <input name="phone" type="tel" placeholder="11999999999" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 transition-all" required />
              </div>

              <button type="submit" className="w-full py-6 bg-blue-600 text-white font-black rounded-[2rem] shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all mt-6 text-xs uppercase tracking-[0.3em]">
                Gravar Agendamento
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
