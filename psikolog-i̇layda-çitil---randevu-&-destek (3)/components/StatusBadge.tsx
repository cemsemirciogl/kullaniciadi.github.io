
import React from 'react';
import { SystemStatus } from '../types';

interface StatusBadgeProps {
  status: SystemStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  if (status === SystemStatus.CHECKING) {
    return (
      <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-100 text-gray-500 text-sm font-semibold animate-pulse">
        <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
        Sistem Durumu Kontrol Ediliyor...
      </div>
    );
  }

  const isOpen = status === SystemStatus.OPEN;

  return (
    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
      isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
    }`}>
      <span className={`w-2 h-2 rounded-full mr-2 ${isOpen ? 'bg-green-500 animate-ping' : 'bg-red-500'}`}></span>
      {isOpen ? 'Sistem Randevulara Açık' : 'Sistem Şu An Kapalı'}
    </div>
  );
};

export default StatusBadge;
