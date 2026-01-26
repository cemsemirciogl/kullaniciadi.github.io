
import React, { useState, useEffect } from 'react';
import StatusBadge from './components/StatusBadge';
import AppointmentForm from './components/AppointmentForm';
import ChatBot from './components/ChatBot';
import AdminDashboard from './components/AdminDashboard';
import { SystemStatus, AppView } from './types';
import { OPENING_WINDOW } from './constants';

const App: React.FC = () => {
  const [status, setStatus] = useState<SystemStatus>(SystemStatus.CHECKING);
  const [view, setView] = useState<AppView>('client');

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();

      const isOpen = (day === OPENING_WINDOW.START_DAY && hour >= OPENING_WINDOW.START_HOUR) || 
                     (day === OPENING_WINDOW.END_DAY && hour < OPENING_WINDOW.END_HOUR);
      
      setStatus(isOpen ? SystemStatus.OPEN : SystemStatus.CLOSED);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center pb-20 px-4 bg-[#f9fbfc]">
      {/* Navbar */}
      <header className="w-full py-6 px-8 flex justify-between items-center bg-white shadow-sm mb-12 border-b border-gray-100">
        <div onClick={() => setView('client')} className="cursor-pointer">
          <h1 className="text-2xl font-bold text-[#2c3e50]">
            Psikolog <span className="text-[#7fb3d5]">İlayda Çitil</span>
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setView(view === 'client' ? 'admin' : 'client')}
            className={`text-xs font-bold px-4 py-2 rounded-full transition-all ${
              view === 'admin' ? 'bg-[#2c3e50] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {view === 'admin' ? '← Danışan Ekranına Dön' : '🔒 Yönetici Girişi'}
          </button>
        </div>
      </header>

      <main className="max-w-5xl w-full">
        {view === 'client' ? (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 animate-fade-in">
            {/* Left Side: Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full">
                <h2 className="text-2xl font-semibold mb-4 text-[#2c3e50]">Yolculuğunuz Burada Başlıyor</h2>
                <div className="mb-6 p-4 bg-amber-50 border-l-4 border-amber-400 rounded-r-xl">
                  <p className="text-amber-800 text-sm font-medium">
                    Not: Randevu alım talepleri Cuma 00:00 ve Cumartesi 17:00 saatleri arasındadır.
                  </p>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Online terapi seansları için haftalık randevu sistemimiz aşağıdadır. Kontenjanlarımız her hafta Cuma günü yenilenmektedir.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-50 p-2 rounded-lg text-[#7fb3d5]">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">Randevu Penceresi</h4>
                      <p className="text-xs text-gray-500">Cuma 00:00 - Cumartesi 17:00 arası</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-green-50 p-2 rounded-lg text-green-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">Mail Hatırlatma</h4>
                      <p className="text-xs text-gray-500">Seans öncesi otomatik bildirim alırsınız.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Appointment Card */}
            <div className="lg:col-span-3">
              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <h3 className="text-2xl font-bold text-[#2c3e50]">Seans Seçimi</h3>
                  <StatusBadge status={status} />
                </div>
                <AppointmentForm status={status} />
              </div>
            </div>
          </div>
        ) : (
          <AdminDashboard />
        )}
      </main>

      <footer className="w-full max-w-4xl mt-16 text-center text-gray-400 text-sm py-8 border-t border-gray-100">
        <p>&copy; 2026 Psikolog İlayda Çitil Yönetim Sistemi. Tüm hakları saklıdır.</p>
      </footer>

      <ChatBot />
    </div>
  );
};

export default App;
