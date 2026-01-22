import React, { useState } from 'react';
import { DAYS, HOURS, SERVICES } from '../constants';
import { ServiceType, SystemStatus } from '../types';

interface AppointmentFormProps {
  status: SystemStatus;
}

const AppointmentForm: React.FC<AppointmentFormProps> = ({ status }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    day: '',
    time: '',
    serviceId: SERVICES[0].id
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // E-posta gönderim ve ödeme simülasyonu
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const isClosed = status === SystemStatus.CLOSED;

  if (isSuccess) {
    const service = SERVICES.find(s => s.id === formData.serviceId);
    const dayLabel = DAYS.find(d => d.value === formData.day)?.label;

    return (
      <div className="text-center py-10 space-y-6 animate-fade-in">
        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#2c3e50]">Randevu Talebi Alındı!</h3>
        <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-left">
          <p className="text-green-800 font-medium mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            E-posta Hatırlatması Gönderildi
          </p>
          <p className="text-sm text-green-700">
            Sayın {formData.name}, <strong>{formData.email}</strong> adresinize randevu detaylarınız ve hatırlatma mesajınız başarıyla iletilmiştir.
          </p>
          <div className="mt-4 pt-4 border-t border-green-200 text-xs text-green-600">
            <p><strong>Seans:</strong> {dayLabel} - {formData.time}</p>
            <p><strong>Tür:</strong> {service?.name}</p>
          </div>
        </div>
        <button 
          onClick={() => setIsSuccess(false)}
          className="text-[#7fb3d5] text-sm font-semibold hover:underline"
        >
          Yeni bir randevu oluştur
        </button>
      </div>
    );
  }

  const inputClasses = "w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-black focus:ring-2 focus:ring-[#7fb3d5] focus:border-transparent outline-none transition-all disabled:opacity-70 disabled:cursor-not-allowed";
  const selectClasses = "w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-black focus:ring-2 focus:ring-[#7fb3d5] outline-none transition-all disabled:bg-gray-50 appearance-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Adınız Soyadınız</label>
        <input
          type="text"
          required
          disabled={isClosed || isSubmitting}
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
          className={inputClasses}
          placeholder="Örn: Ahmet Yılmaz"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">E-posta Adresiniz (Hatırlatma için)</label>
        <input
          type="email"
          required
          disabled={isClosed || isSubmitting}
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
          className={inputClasses}
          placeholder="örnek@eposta.com"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Seans Günü</label>
          <div className="relative">
            <select
              required
              disabled={isClosed || isSubmitting}
              value={formData.day}
              onChange={e => setFormData({ ...formData, day: e.target.value })}
              className={selectClasses}
            >
              <option value="">Günü seçiniz...</option>
              {DAYS.map(day => (
                <option key={day.value} value={day.value}>{day.label}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Seans Saati</label>
          <div className="relative">
            <select
              required
              disabled={isClosed || isSubmitting}
              value={formData.time}
              onChange={e => setFormData({ ...formData, time: e.target.value })}
              className={selectClasses}
            >
              <option value="">Saati seçiniz...</option>
              {HOURS.map(hour => (
                <option key={hour} value={hour}>{hour}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Terapi Türü</label>
        <div className="relative">
          <select
            required
            disabled={isClosed || isSubmitting}
            value={formData.serviceId}
            onChange={e => setFormData({ ...formData, serviceId: e.target.value })}
            className={selectClasses}
          >
            {SERVICES.map(service => (
              <option key={service.id} value={service.id}>
                {service.name} - {service.price} TL
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
            <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
          </div>
        </div>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isClosed || isSubmitting}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 flex items-center justify-center ${
            isClosed 
              ? 'bg-gray-300 cursor-not-allowed' 
              : 'bg-[#7fb3d5] hover:bg-[#5dade2] hover:-translate-y-1'
          }`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              E-posta Gönderiliyor...
            </>
          ) : isClosed ? (
            'Randevu Sistemi Kapalı'
          ) : (
            'Randevuyu Onayla ve Hatırlatma Al'
          )}
        </button>
      </div>

      {isClosed && (
        <p className="text-center text-xs text-red-500 font-semibold animate-pulse">
          * Randevu alım talepleri Cuma 00:00'da başlar, Cumartesi 17:00'de sona erer.
        </p>
      )}
    </form>
  );
};

export default AppointmentForm;
