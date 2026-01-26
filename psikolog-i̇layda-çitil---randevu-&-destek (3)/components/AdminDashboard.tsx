
import React, { useState } from 'react';
import { DUMMY_APPOINTMENTS, DAYS, HOURS } from '../constants';

const AdminDashboard: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState('pazartesi');
  const [isSendingReport, setIsSendingReport] = useState(false);

  const dailyApps = DUMMY_APPOINTMENTS.filter(app => app.day === selectedDay);
  
  const handleSendReport = () => {
    setIsSendingReport(true);
    setTimeout(() => {
      setIsSendingReport(false);
      alert(`Günlük randevu listesi e-posta olarak gönderildi.\nToplam Randevu: ${dailyApps.length}`);
    }, 1200);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden animate-fade-in">
      <div className="bg-[#2c3e50] p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Yönetici Paneli</h2>
          <p className="text-xs opacity-70">İlayda Çitil — Seans Listesi</p>
        </div>
        <button 
          onClick={handleSendReport}
          disabled={isSendingReport}
          className="bg-[#7fb3d5] hover:bg-[#5dade2] px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
          </svg>
          <span>{isSendingReport ? 'Hazırlanıyor...' : 'Listeyi Mail At'}</span>
        </button>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">Toplam Seans</p>
            <p className="text-2xl font-bold text-blue-800">{dailyApps.length}</p>
          </div>
          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
            <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-1">Takvim Durumu</p>
            <p className="text-2xl font-bold text-amber-800">Aktif</p>
          </div>
        </div>

        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {DAYS.map(day => (
            <button
              key={day.value}
              onClick={() => setSelectedDay(day.value)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                selectedDay === day.value 
                  ? 'bg-[#7fb3d5] text-white shadow-md' 
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {day.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Seans Çizelgesi</h3>
             <span className="text-[10px] text-gray-400 italic">Kesinleşmiş danışan randevuları</span>
          </div>
          
          {HOURS.map(hour => {
            const app = dailyApps.find(a => a.time === hour);
            return (
              <div key={hour} className={`flex items-center p-4 rounded-2xl border transition-all ${app ? 'border-[#7fb3d5] bg-blue-50/20' : 'border-gray-100 bg-gray-50/10 opacity-40'}`}>
                <div className="w-16 font-mono font-bold text-[#2c3e50]">{hour}</div>
                <div className="flex-1">
                  {app ? (
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold text-gray-800">{app.fullName}</p>
                        <p className="text-[10px] text-[#7fb3d5] font-medium uppercase tracking-tight">{app.service}</p>
                      </div>
                      <div className="text-right">
                        <span className="bg-green-100 text-green-700 text-[9px] px-2 py-1 rounded-full font-bold uppercase block mb-1">Onaylandı</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-400 text-xs italic">Müsait</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
