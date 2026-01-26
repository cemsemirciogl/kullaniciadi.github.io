
import React, { useState } from 'react';
import { DAYS, HOURS, SERVICES } from '../constants';
import { ServiceType, SystemStatus } from '../types';

interface AppointmentFormProps {
  status: SystemStatus;
}

type FormStep = 'info' | 'payment' | 'success';

const AppointmentForm: React.FC<AppointmentFormProps> = ({ status }) => {
  const [step, setStep] = useState<FormStep>('info');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    day: '',
    time: '',
    serviceId: SERVICES[0].id
  });
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvc: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setStep('success');
  };

  const isClosed = status === SystemStatus.CLOSED;
  const selectedService = SERVICES.find(s => s.id === formData.serviceId);
  const dayLabel = DAYS.find(d => d.value === formData.day)?.label;

  const inputClasses = "w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-black focus:ring-2 focus:ring-[#7fb3d5] focus:border-transparent outline-none transition-all disabled:opacity-70 disabled:cursor-not-allowed text-sm";
  const selectClasses = "w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-black focus:ring-2 focus:ring-[#7fb3d5] outline-none transition-all disabled:bg-gray-50 appearance-none text-sm";

  if (step === 'success') {
    return (
      <div className="text-center py-8 space-y-6 animate-fade-in">
        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#2c3e50]">Randevunuz Kesinleşti!</h3>
          <p className="text-gray-500 text-sm mt-2">İşleminiz başarıyla tamamlandı ve randevu kaydınız oluşturuldu.</p>
        </div>
        <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-left">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">RANDEVU ONAYI</span>
            <span className="text-[10px] text-gray-400 font-mono">ID: {Math.floor(Math.random() * 1000000)}</span>
          </div>
          <p className="text-sm text-green-800 mb-4">
            Sayın <strong>{formData.name}</strong>, randevu talebiniz sisteme işlenmiştir. Detaylar <strong>{formData.email}</strong> adresine gönderilmiştir.
          </p>
          <div className="pt-4 border-t border-green-200 grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-gray-400 mb-1 italic">Seans Zamanı</p>
              <p className="font-bold text-gray-700">{dayLabel} - {formData.time}</p>
            </div>
            <div>
              <p className="text-gray-400 mb-1 italic">Hizmet</p>
              <p className="font-bold text-gray-700">{selectedService?.name}</p>
            </div>
          </div>
        </div>
        <button onClick={() => { setStep('info'); setFormData({...formData, name: '', email: '', day: '', time: ''}); }} className="text-[#7fb3d5] text-sm font-semibold hover:underline">
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <form onSubmit={handlePaymentSubmit} className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => setStep('info')} className="text-gray-400 hover:text-[#7fb3d5] text-xs flex items-center transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Randevu Bilgilerini Güncelle
          </button>
          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">GÜVENLİ ONAY ADIMI</span>
        </div>

        <div className="relative h-48 w-full bg-gradient-to-br from-[#2c3e50] via-[#34495e] to-[#2c3e50] rounded-2xl p-6 text-white shadow-2xl overflow-hidden mb-8 transition-transform hover:scale-[1.02]">
           <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
           <div className="flex justify-between items-start mb-12">
              <div className="w-12 h-9 bg-gradient-to-r from-amber-300 to-amber-500 rounded-md shadow-inner flex items-center justify-center">
                <div className="w-8 h-6 border border-amber-600/30 rounded"></div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold opacity-60 tracking-widest leading-none">PSİKOLOG</p>
                <p className="text-[10px] font-bold opacity-60 tracking-widest">İLAYDA ÇİTİL</p>
              </div>
           </div>
           <p className="text-xl font-mono tracking-[0.25em] mb-6 drop-shadow-md">
             {cardData.number || '•••• •••• •••• ••••'}
           </p>
           <div className="flex justify-between items-end">
             <div className="flex-1 mr-4">
               <p className="text-[8px] uppercase opacity-50 mb-1">KART SAHİBİ</p>
               <p className="text-sm font-medium tracking-wide truncate">{formData.name.toUpperCase() || 'AD SOYAD'}</p>
             </div>
             <div className="w-16">
               <p className="text-[8px] uppercase opacity-50 mb-1 text-right">SON KUL.</p>
               <p className="text-sm font-medium text-right font-mono">{cardData.expiry || 'MM/YY'}</p>
             </div>
           </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-widest">Kart Numarası</label>
            <input
              type="text"
              required
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              className={inputClasses}
              value={cardData.number}
              onChange={e => {
                const val = e.target.value.replace(/\D/g, '');
                const formatted = val.match(/.{1,4}/g)?.join(' ') || '';
                setCardData({...cardData, number: formatted});
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-widest">Son Kullanma</label>
              <input
                type="text"
                required
                placeholder="AA/YY"
                maxLength={5}
                className={inputClasses}
                value={cardData.expiry}
                onChange={e => {
                  let val = e.target.value.replace(/\D/g, '');
                  if (val.length >= 2) val = val.substring(0,2) + '/' + val.substring(2,4);
                  setCardData({...cardData, expiry: val});
                }}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-widest">Güvenlik (CVC)</label>
              <input
                type="password"
                required
                placeholder="***"
                maxLength={3}
                className={inputClasses}
                value={cardData.cvc}
                onChange={e => setCardData({...cardData, cvc: e.target.value.replace(/\D/g, '')})}
              />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 flex items-center justify-center bg-[#7fb3d5] hover:bg-[#5dade2] disabled:bg-gray-400"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                İşleniyor...
              </>
            ) : (
              'Randevuyu Kesinleştir'
            )}
          </button>
          <div className="mt-6 flex flex-col items-center">
            <p className="text-[10px] text-gray-400 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              256-bit SSL şifreleme ile verileriniz korunmaktadır.
            </p>
          </div>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleNextToPayment} className="space-y-5">
      <div className="flex space-x-2 mb-6">
         <div className="flex-1 h-1.5 rounded-full bg-[#7fb3d5]"></div>
         <div className="flex-1 h-1.5 rounded-full bg-gray-100"></div>
         <div className="flex-1 h-1.5 rounded-full bg-gray-100"></div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Danışan Adı Soyadı</label>
        <input
          type="text"
          required
          disabled={isClosed}
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
          className={inputClasses}
          placeholder="Örn: Ayşe Yılmaz"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">E-posta Adresiniz</label>
        <input
          type="email"
          required
          disabled={isClosed}
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
          className={inputClasses}
          placeholder="iletisim@ornek.com"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Hangi Gün?</label>
          <select
            required
            disabled={isClosed}
            value={formData.day}
            onChange={e => setFormData({ ...formData, day: e.target.value })}
            className={selectClasses}
          >
            <option value="">Günü Seçiniz...</option>
            {DAYS.map(day => (
              <option key={day.value} value={day.value}>{day.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Hangi Saat?</label>
          <select
            required
            disabled={isClosed}
            value={formData.time}
            onChange={e => setFormData({ ...formData, time: e.target.value })}
            className={selectClasses}
          >
            <option value="">Saati Seçiniz...</option>
            {HOURS.map(hour => (
              <option key={hour} value={hour}>{hour}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Terapi Türü</label>
        <select
          required
          disabled={isClosed}
          value={formData.serviceId}
          onChange={e => setFormData({ ...formData, serviceId: e.target.value })}
          className={selectClasses}
        >
          {SERVICES.map(service => (
            <option key={service.id} value={service.id}>
              {service.name}
            </option>
          ))}
        </select>
      </div>

      <div className="pt-6">
        <button
          type="submit"
          disabled={isClosed}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 flex items-center justify-center ${
            isClosed ? 'bg-gray-300 cursor-not-allowed' : 'bg-[#7fb3d5] hover:bg-[#5dade2]'
          }`}
        >
          {isClosed ? 'Sistem Kapalı' : (
            <>
              Randevuyu Onayla
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>
        <p className="text-[10px] text-gray-400 text-center mt-4">
          * İşlem sonrası randevunuz otomatik olarak takvime eklenecektir.
        </p>
      </div>
    </form>
  );
};

export default AppointmentForm;
