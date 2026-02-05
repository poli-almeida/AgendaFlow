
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
  CheckCircle2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';

interface DashboardProps {
  state: AppState;
  updateState: (updater: (prev: AppState) => AppState) => void;
}

type Period = 'day' | 'week' | 'month';

const Dashboard: React.FC<DashboardProps> = ({ state, updateState }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('day');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  
  const isAdmin = state.currentUser?.role === UserRole.ADMIN;
  
  // Helper to get range of dates for predictability
  const dateRange = useMemo(() => {
    const start = new Date(selectedDate + 'T12:00:00'); // Mid-day to avoid TZ issues
    const end = new Date(selectedDate + 'T12:00:00');
    
    if (selectedPeriod === 'week') {
      const day = start.getDay();
      const diff = start.getDate() - day;
      start.setDate(diff);
      end.setDate(diff + 6);
    } else if (selectedPeriod === 'month') {
      start.setDate(1);
      end.setMonth(end.getMonth() + 1);
      end.setDate(0);
    }
    
    return { 
      start: start.toISOString().split('T')[0], 
      end: end.toISOString().split('T')[0] 
    };
  }, [selectedDate, selectedPeriod]);

  // Appointments for the daily grid
  const dailyAppointments = useMemo(() => {
    return state.appointments.filter(a => a.date === selectedDate);
  }, [state.appointments, selectedDate]);

  // Appointments for the dashboard summary (Day, Week, Month)
  const periodAppointments = useMemo(() => {
    if (selectedPeriod === 'day') return dailyAppointments;
    return state.appointments.filter(a => a.date >= dateRange.start && a.date <= dateRange.end);
  }, [state.appointments, selectedPeriod, dateRange, dailyAppointments]);

  const displayProfessionals = useMemo(() => {
    if (isAdmin) {
      return state.users.filter(u => u.role === UserRole.STAFF || u.role === UserRole.ADMIN);
    }
    return state.users.filter(u => u.id === state.currentUser?.id);
  }, [state.users, state.currentUser, isAdmin]);

  const stats = useMemo(() => {
    const total = periodAppointments.length;
    // FIX: Count both IN_SERVICE and COMPLETED as successful atendimentos
    const completed = periodAppointments.filter(a => 
      a.status === AppointmentStatus.COMPLETED || a.status === AppointmentStatus.IN_SERVICE
    ).length;
    const noShow = periodAppointments.filter(a => a.status === AppointmentStatus.NO_SHOW).length;
    
    const revenue = periodAppointments.reduce((acc, curr) => {
      // Don't count revenue for no-shows unless there's a policy
      if (curr.status === AppointmentStatus.NO_SHOW) return acc;
      const service = state.services.find(s => s.id === curr.serviceId);
      return acc + (service?.price || 0);
    }, 0);

    return { total, completed, noShow, revenue };
  }, [periodAppointments, state.services]);

  const occupationData = useMemo(() => {
    // Days in period for slots calculation
    let daysMultiplier = 1;
    if (selectedPeriod === 'week') daysMultiplier = 6; // 6 dias úteis
    if (selectedPeriod === 'month') daysMultiplier = 24; // Média de dias úteis
    
    const TOTAL_DAILY_SLOTS = 11; // 08:00 to 18:00
    const TOTAL_PERIOD_SLOTS = TOTAL_DAILY_SLOTS * daysMultiplier;

    return displayProfessionals.map(prof => {
      const profApts = periodAppointments.filter(a => a.professionalId === prof.id);
      const occupancy = (profApts.length / TOTAL_PERIOD_SLOTS) * 100;
      return {
        name: prof.name.split(' ')[0],
        occupancy: Math.min(100, Math.round(occupancy)),
        id: prof.id
      };
    }).sort((a, b) => b.occupancy - a.occupancy);
  }, [displayProfessionals, periodAppointments, selectedPeriod]);

  const handleStatusUpdate = (appointmentId: string, newStatus: AppointmentStatus) => {
    updateState(prev => ({
      ...prev,
      appointments: prev.appointments.map(a => a.id === appointmentId ? { ...a, status: newStatus } : a)
    }));
  };

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.RESERVED: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case AppointmentStatus.IN_SERVICE: return 'bg-green-100 text-green-700 border-green-200';
      case AppointmentStatus.NO_SHOW: return 'bg-red-100 text-red-700 border-red-200';
      case AppointmentStatus.COMPLETED: return 'bg-slate-100 text-slate-500 border-slate-200';
      case AppointmentStatus.BLOCKED: return 'bg-slate-200 text-slate-600 border-slate-300';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Date & Period Control */}
      <div className="space-y-4">
        <div className="flex items-center justify-between bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
          <button 
            onClick={() => {
              const d = new Date(selectedDate + 'T12:00:00');
              d.setDate(d.getDate() - 1);
              setSelectedDate(d.toISOString().split('T')[0]);
            }}
            className="p-2 hover:bg-slate-50 rounded-full text-slate-400"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-2">
              <CalendarIcon size={16} className="text-blue-500" />
              <span className="font-black text-slate-800 text-sm">
                {new Date(selectedDate + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' })}
              </span>
            </div>
            {selectedPeriod !== 'day' && (
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                Filtro: {selectedPeriod === 'week' ? 'Semana Atual' : 'Mês Atual'}
              </span>
            )}
          </div>
          <button 
            onClick={() => {
              const d = new Date(selectedDate + 'T12:00:00');
              d.setDate(d.getDate() + 1);
              setSelectedDate(d.toISOString().split('T')[0]);
            }}
            className="p-2 hover:bg-slate-50 rounded-full text-slate-400"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {isAdmin && (
          <div className="flex bg-slate-200/50 p-1 rounded-2xl">
            {(['day', 'week', 'month'] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${
                  selectedPeriod === p ? 'bg-white text-blue-600 shadow-sm border border-slate-100' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {p === 'day' ? 'Hoje' : p === 'week' ? 'Semana' : 'Mês'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Admin Summary Dashboard */}
      {isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-100 relative overflow-hidden group">
            <div className="absolute top-[-20%] right-[-10%] p-8 opacity-10 group-hover:scale-110 transition-transform">
              <TrendingUp size={180} />
            </div>
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-1">Previsão {selectedPeriod === 'day' ? 'Hoje' : selectedPeriod === 'week' ? 'Semana' : 'Mês'}</p>
              <p className="text-4xl font-black">R$ {stats.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              <p className="text-[10px] mt-4 bg-white/20 w-max px-3 py-1 rounded-full font-bold backdrop-blur-sm">Potencial de Receita</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Fluxo de Clientes</p>
            <div className="flex items-center justify-between">
              <div className="text-center">
                <p className="text-3xl font-black text-slate-800">{stats.total}</p>
                <p className="text-[10px] text-slate-400 uppercase font-black">Agendados</p>
              </div>
              <div className="h-10 w-[1px] bg-slate-100"></div>
              <div className="text-center">
                <p className="text-3xl font-black text-green-500">{stats.completed}</p>
                <p className="text-[10px] text-slate-400 uppercase font-black">Realizados</p>
              </div>
              <div className="h-10 w-[1px] bg-slate-100"></div>
              <div className="text-center">
                <p className="text-3xl font-black text-red-500">{stats.noShow}</p>
                <p className="text-[10px] text-slate-400 uppercase font-black">Faltas</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Ocupação de Cadeiras</p>
              <div className="flex items-center space-x-1 text-[10px] font-bold text-blue-500">
                <CheckCircle2 size={12} />
                <span>Meta: 80%</span>
              </div>
            </div>
            <div className="h-[80px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={occupationData}>
                  <XAxis dataKey="name" hide />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    content={({active, payload}) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white text-[10px] px-2 py-1 rounded shadow-lg font-black">
                            {payload[0].payload.name}: {payload[0].value}%
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="occupancy" radius={[6, 6, 0, 0]}>
                    {occupationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.occupancy > 50 ? '#3b82f6' : '#cbd5e1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex justify-between items-center text-[9px] font-black text-slate-500 uppercase tracking-tighter">
              <span className="flex items-center space-x-1 text-blue-600">
                <TrendingUp size={10} />
                <span>Estrela: {occupationData[0]?.name || '-'}</span>
              </span>
              <span>Cadeira Fria: {occupationData[occupationData.length-1]?.name || '-'}</span>
            </div>
          </div>
        </div>
      )}

      {/* Manual Booking Button */}
      <button 
        onClick={() => setIsBookingModalOpen(true)}
        className="w-full py-4 bg-white border-2 border-dashed border-blue-200 text-blue-600 rounded-3xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center space-x-2 hover:bg-blue-50 hover:border-blue-300 transition-all shadow-sm"
      >
        <Plus size={18} />
        <span>Agendamento Manual</span>
      </button>

      {/* Grid of Professionals */}
      <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 pb-4">
        <div className="flex space-x-4 min-w-max">
          {displayProfessionals.map(prof => (
            <div key={prof.id} className="w-80 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
              <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-500">
                    <UserIcon size={20} />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 text-sm leading-tight">{prof.name}</h3>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Profissional</p>
                  </div>
                </div>
              </div>
              
              <div className="p-2 space-y-2 min-h-[450px]">
                {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map(time => {
                  const apt = dailyAppointments.find(a => a.professionalId === prof.id && a.time === time);
                  const service = apt ? state.services.find(s => s.id === apt.serviceId) : null;
                  
                  return (
                    <div 
                      key={time} 
                      className={`flex items-center p-3 rounded-2xl border transition-all ${apt ? getStatusColor(apt.status) : 'bg-slate-50/30 border-slate-50 opacity-40'}`}
                    >
                      <span className="text-[10px] font-black text-slate-400 w-10">{time}</span>
                      {apt ? (
                        <div className="flex-grow flex items-center justify-between ml-2 overflow-hidden">
                          <div className="overflow-hidden">
                            <p className="text-xs font-black text-slate-800 truncate">{apt.clientName}</p>
                            <p className="text-[9px] font-bold opacity-60 truncate uppercase tracking-tighter">{service?.name}</p>
                          </div>
                          <div className="flex items-center space-x-1 ml-2">
                            <a 
                              href={`https://api.whatsapp.com/send?phone=${apt.clientPhone}&text=${encodeURIComponent(`Olá ${apt.clientName}, confirmamos seu horário hoje às ${apt.time} no AgendaFlow. Até logo!`)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 bg-white/50 rounded-xl hover:bg-white transition-all shadow-sm"
                            >
                              <MessageCircle size={14} />
                            </a>
                            
                            <div className="group relative">
                              <button className="p-2 bg-white/50 rounded-xl hover:bg-white transition-all shadow-sm">
                                <Clock size={14} />
                              </button>
                              <div className="hidden group-hover:block absolute right-0 top-full mt-1 bg-white border border-slate-100 rounded-2xl shadow-2xl z-50 p-1 w-44 overflow-hidden animate-in fade-in zoom-in duration-100">
                                <p className="text-[8px] font-black text-slate-300 px-3 py-2 uppercase tracking-widest border-b border-slate-50 mb-1">Status do Horário</p>
                                <button onClick={() => handleStatusUpdate(apt.id, AppointmentStatus.IN_SERVICE)} className="w-full text-left text-[10px] p-2 hover:bg-green-50 rounded-xl text-green-600 font-black flex items-center space-x-2"><div className="w-2 h-2 bg-green-500 rounded-full shadow-sm"></div><span>Em Atendimento</span></button>
                                <button onClick={() => handleStatusUpdate(apt.id, AppointmentStatus.COMPLETED)} className="w-full text-left text-[10px] p-2 hover:bg-slate-50 rounded-xl text-slate-600 font-black flex items-center space-x-2"><div className="w-2 h-2 bg-slate-500 rounded-full shadow-sm"></div><span>Concluir Serviço</span></button>
                                <button onClick={() => handleStatusUpdate(apt.id, AppointmentStatus.RESERVED)} className="w-full text-left text-[10px] p-2 hover:bg-yellow-50 rounded-xl text-yellow-600 font-black flex items-center space-x-2"><div className="w-2 h-2 bg-yellow-500 rounded-full shadow-sm"></div><span>Voltar p/ Espera</span></button>
                                <button onClick={() => handleStatusUpdate(apt.id, AppointmentStatus.NO_SHOW)} className="w-full text-left text-[10px] p-2 hover:bg-red-50 rounded-xl text-red-600 font-black flex items-center space-x-2"><div className="w-2 h-2 bg-red-500 rounded-full shadow-sm"></div><span>Marcar Falta</span></button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex-grow flex items-center justify-center">
                           <button onClick={() => setIsBookingModalOpen(true)} className="text-[10px] font-bold text-slate-200 hover:text-blue-300 transition-colors uppercase tracking-widest">Livre</button>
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

      {/* Booking Modal */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-4" onClick={() => setIsBookingModalOpen(false)}>
          <div className="bg-white w-full max-w-md rounded-[3rem] p-8 shadow-2xl animate-in slide-in-from-bottom duration-300" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Novo Agendamento</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Registro Manual</p>
              </div>
              <button onClick={() => setIsBookingModalOpen(false)} className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100"><XCircle size={24} /></button>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const newApt: Appointment = {
                id: Math.random().toString(36).substr(2, 9),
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
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Profissional</label>
                  <select name="prof" className="w-full p-4 bg-slate-100 border-none rounded-2xl outline-none font-bold text-slate-700" required defaultValue={displayProfessionals[0]?.id}>
                    {displayProfessionals.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                
                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Serviço</label>
                  <select name="service" className="w-full p-4 bg-slate-100 border-none rounded-2xl outline-none font-bold text-slate-700" required defaultValue={state.services[0]?.id}>
                    {state.services.map(s => <option key={s.id} value={s.id}>{s.name} - R${s.price}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Data</label>
                  <input name="date" type="date" className="w-full p-4 bg-slate-100 border-none rounded-2xl outline-none font-bold text-slate-700" defaultValue={selectedDate} required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Horário</label>
                  <select name="time" className="w-full p-4 bg-slate-100 border-none rounded-2xl outline-none font-bold text-slate-700" required>
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Cliente</label>
                <input name="name" type="text" placeholder="Nome da Cliente" className="w-full p-4 bg-slate-100 border-none rounded-2xl outline-none font-bold text-slate-700" required />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">WhatsApp</label>
                <input name="phone" type="tel" placeholder="11999999999" className="w-full p-4 bg-slate-100 border-none rounded-2xl outline-none font-bold text-slate-700" required />
              </div>

              <button type="submit" className="w-full py-5 bg-blue-600 text-white font-black rounded-3xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all mt-4 text-xs uppercase tracking-[0.2em]">
                Confirmar Agendamento
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
