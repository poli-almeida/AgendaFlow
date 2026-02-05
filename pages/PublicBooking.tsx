
import React, { useState, useMemo } from 'react';
import { 
  AppState, 
  User, 
  Service, 
  AppointmentStatus, 
  Appointment,
  UserRole
} from '../types';
import { 
  Calendar, 
  CheckCircle, 
  ArrowLeft, 
  User as UserIcon, 
  Scissors, 
  Clock, 
  ChevronRight,
  Phone,
  UserCheck
} from 'lucide-react';

interface PublicBookingProps {
  state: AppState;
  onBooking: (booking: Omit<Appointment, 'id'>) => void;
}

const Logo = () => (
  <div className="flex flex-col items-center mb-10 group">
    <div className="relative mb-4">
      <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-100 transition-transform group-hover:scale-105">
        <Calendar size={32} />
      </div>
      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-xl shadow-lg flex items-center justify-center text-blue-600 border border-slate-100">
        <Clock size={16} />
      </div>
    </div>
    <h1 className="text-3xl font-black text-slate-800 tracking-tight">
      Agenda<span className="text-blue-600">Flow</span>
    </h1>
    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mt-2">Agendamento Online</p>
  </div>
);

const PublicBooking: React.FC<PublicBookingProps> = ({ state, onBooking }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedProf, setSelectedProf] = useState<User | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientInfo, setClientInfo] = useState({ name: '', phone: '' });

  const professionals = useMemo(() => 
    state.users.filter(u => u.role === UserRole.STAFF || u.role === UserRole.ADMIN), 
  [state.users]);

  const availableTimes = useMemo(() => {
    const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
    if (!selectedProf) return [];
    const today = new Date().toISOString().split('T')[0];
    return times.filter(t => {
      const exists = state.appointments.some(a => a.professionalId === selectedProf.id && a.time === t && a.date === today);
      return !exists;
    });
  }, [state.appointments, selectedProf]);

  const resetBooking = () => {
    setStep(1);
    setSelectedProf(null);
    setSelectedService(null);
    setSelectedTime(null);
    setClientInfo({ name: '', phone: '' });
  };

  const handleComplete = () => {
    if (selectedProf && selectedService && selectedTime) {
      onBooking({
        professionalId: selectedProf.id,
        serviceId: selectedService.id,
        clientName: clientInfo.name,
        clientPhone: clientInfo.phone,
        date: new Date().toISOString().split('T')[0],
        time: selectedTime,
        status: AppointmentStatus.RESERVED
      });
      setStep(5);
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-black text-slate-800 mb-6 text-center">Com quem você deseja agendar?</h2>
            {professionals.map(p => (
              <button 
                key={p.id}
                onClick={() => { setSelectedProf(p); setStep(2); }}
                className="w-full bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-500 hover:shadow-xl hover:shadow-blue-50 transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <UserIcon size={24} />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-slate-800">{p.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Disponível hoje</p>
                  </div>
                </div>
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-300 group-hover:text-blue-600 group-hover:bg-white transition-all">
                  <ChevronRight size={20} />
                </div>
              </button>
            ))}
          </div>
        );
      case 2:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center space-x-2 mb-6">
              <button onClick={() => setStep(1)} className="p-3 bg-white text-slate-400 rounded-2xl hover:bg-slate-100 transition-all shadow-sm"><ArrowLeft size={20} /></button>
              <h2 className="text-xl font-black text-slate-800">Escolha o serviço</h2>
            </div>
            {state.services.map(s => (
              <button 
                key={s.id}
                onClick={() => { setSelectedService(s); setStep(3); }}
                className="w-full bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-500 transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 transition-colors">
                    <Scissors size={24} />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-slate-800">{s.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">R$ {s.price} • {s.durationMinutes} min</p>
                  </div>
                </div>
                <ChevronRight className="text-slate-200 group-hover:text-blue-500" />
              </button>
            ))}
          </div>
        );
      case 3:
        return (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center space-x-2 mb-6">
              <button onClick={() => setStep(2)} className="p-3 bg-white text-slate-400 rounded-2xl hover:bg-slate-100 transition-all shadow-sm"><ArrowLeft size={20} /></button>
              <h2 className="text-xl font-black text-slate-800">Horários para hoje</h2>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {availableTimes.map(t => (
                <button 
                  key={t}
                  onClick={() => { setSelectedTime(t); setStep(4); }}
                  className="py-5 px-2 bg-white rounded-2xl border border-slate-100 font-black text-slate-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm"
                >
                  {t}
                </button>
              ))}
              {availableTimes.length === 0 && (
                <div className="col-span-3 text-center py-12 px-6 bg-white rounded-[2rem] border border-dashed border-slate-200">
                  <Clock size={40} className="mx-auto text-slate-200 mb-4" />
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Agenda lotada por hoje!</p>
                  <p className="text-xs text-slate-300 mt-2">Tente outro profissional ou amanhã.</p>
                </div>
              )}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center space-x-2 mb-2">
              <button onClick={() => setStep(3)} className="p-3 bg-white text-slate-400 rounded-2xl hover:bg-slate-100 transition-all shadow-sm"><ArrowLeft size={20} /></button>
              <h2 className="text-xl font-black text-slate-800">Seus dados</h2>
            </div>
            
            <div className="bg-blue-600 p-6 rounded-[2.5rem] text-white shadow-xl shadow-blue-100 space-y-4 relative overflow-hidden">
              <div className="absolute top-[-20%] right-[-10%] opacity-10">
                <CheckCircle size={150} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Resumo do Agendamento</p>
              <div className="space-y-2">
                <p className="font-bold flex items-center space-x-2"><UserIcon size={16} /> <span>{selectedProf?.name}</span></p>
                <p className="font-bold flex items-center space-x-2"><Scissors size={16} /> <span>{selectedService?.name} (R$ {selectedService?.price})</span></p>
                <p className="text-xl font-black flex items-center space-x-2"><Clock size={20} /> <span>Hoje, {selectedTime}h</span></p>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Seu Nome Completo</label>
                <div className="relative">
                  <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Como devemos te chamar?" 
                    className="w-full pl-12 pr-4 py-5 bg-white border border-slate-100 rounded-2xl shadow-sm outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-700"
                    value={clientInfo.name}
                    onChange={e => setClientInfo(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">WhatsApp para aviso</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="tel" 
                    placeholder="11 99999-9999" 
                    className="w-full pl-12 pr-4 py-5 bg-white border border-slate-100 rounded-2xl shadow-sm outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold text-slate-700"
                    value={clientInfo.phone}
                    onChange={e => setClientInfo(prev => ({ ...prev, phone: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <button 
                onClick={handleComplete}
                disabled={!clientInfo.name || !clientInfo.phone}
                className="w-full py-6 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.3em] rounded-[2rem] shadow-2xl hover:bg-black transition-all disabled:opacity-50 disabled:bg-slate-300 disabled:shadow-none mt-4"
              >
                Confirmar Agora
              </button>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="text-center space-y-8 py-10 animate-in zoom-in duration-500">
            <div className="relative mx-auto w-32 h-32">
              <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20"></div>
              <div className="relative w-full h-full bg-green-100 text-green-500 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
                <CheckCircle size={64} />
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2 text-center">Agendado com Sucesso!</h2>
              <p className="text-slate-500 leading-relaxed px-4">
                Tudo pronto, <strong>{clientInfo.name}</strong>. Já avisamos o <strong>{selectedProf?.name}</strong> que você está indo.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 text-left space-y-4 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-[4rem] -z-0 opacity-50"></div>
               <div className="relative z-10 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Serviço:</span>
                  <span className="font-black text-slate-800">{selectedService?.name}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Valor:</span>
                  <span className="font-black text-slate-800">R$ {selectedService?.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Horário:</span>
                  <span className="font-black text-blue-600 text-lg">{selectedTime}</span>
                </div>
               </div>
            </div>

            <button 
              onClick={resetBooking}
              className="w-full py-6 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] rounded-[2rem] hover:bg-black transition-all shadow-xl"
            >
              Fazer novo agendamento
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 max-w-lg mx-auto flex flex-col">
      <Logo />

      <div className="flex-grow">
        {renderStep()}
      </div>

      <div className="mt-12 text-center pb-8">
        <p className="text-[9px] text-slate-300 font-black uppercase tracking-[0.4em]">AgendaFlow • Plataforma de Agendamentos</p>
      </div>
    </div>
  );
};

export default PublicBooking;
