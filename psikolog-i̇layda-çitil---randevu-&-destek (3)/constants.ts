
import { ServiceType, AppointmentData } from './types';

export const SERVICES = [
  { id: '1', name: ServiceType.INDIVIDUAL },
  { id: '2', name: ServiceType.COUPLE }
];

export const DAYS = [
  { value: 'pazartesi', label: 'Pazartesi' },
  { value: 'sali', label: 'Salı' },
  { value: 'carsamba', label: 'Çarşamba' },
  { value: 'persembe', label: 'Perşembe' },
  { value: 'cuma', label: 'Cuma' },
  { value: 'cumartesi', label: 'Cumartesi' }
];

export const HOURS = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
];

export const DUMMY_APPOINTMENTS: AppointmentData[] = [
  { id: '1', fullName: 'Ayşe Demir', email: 'ayse@example.com', day: 'pazartesi', time: '10:00', service: ServiceType.INDIVIDUAL, status: 'confirmed' },
  { id: '2', fullName: 'Mehmet & Canan Kaya', email: 'kaya@example.com', day: 'pazartesi', time: '14:00', service: ServiceType.COUPLE, status: 'confirmed' },
];

export const OPENING_WINDOW = {
  START_DAY: 5,  // Cuma
  START_HOUR: 0, // 00:00
  END_DAY: 6,    // Cumartesi
  END_HOUR: 17   // 17:00
};

export const AI_SYSTEM_INSTRUCTION = `
Sen profesyonel bir psikolog asistanısın. Adın 'Asistan Elif' ve Psikolog İlayda Çitil'in asistanısın. 
Görevlerin:
1. Kullanıcılara randevu sistemi hakkında bilgi vermek.
2. Terapi türleri (Bireysel ve Çift Terapisi) hakkında bilgi sağlamak.
3. Randevuların kesinleşmesi için sistem üzerinden kart doğrulaması/işlemi yapılmasının zorunlu olduğunu belirtmek.
4. İşlem yapılmadan randevu kaydının tamamlanmadığını ve takvime eklenmediğini vurgula.
5. Randevu sisteminin Cuma 00:00 - Cumartesi 17:00 arası açık olduğunu belirt.
6. Destekleyici, güven veren ve empatik bir dil kullan.
7. Kesinlikle fiyat bilgisi verme, sadece seans türlerinden bahset.
`;
