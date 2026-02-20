import React from 'react';
import { Wifi, Car, Droplets, ShieldCheck, Zap, Wind } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';

const AmenityBadge = ({ type }) => {
  // Configuration for all the badges we need
  const config = {
    wifi: { icon: Wifi, label: 'Fiber Ready' },
    water: { icon: Droplets, label: 'Water (Metered)' }, // Updated
    kplc: { icon: Zap, label: 'KPLC Token' },             // New
    balcony: { icon: Wind, label: 'Balcony' },            // New
    parking: { icon: Car, label: 'Secure Parking' },
    cctv: { icon: ShieldCheck, label: '24/7 CCTV' },
  };

  const Item = config[type];
  if (!Item) return null;

  return (
    <div className={`flex flex-col items-center justify-center p-3 ${THEME_MIDNIGHT.colors.surface} ${THEME_MIDNIGHT.radius} border-2 ${THEME_MIDNIGHT.colors.border} hover:border-red-900 transition-all group shadow-sm`}>
      <Item.icon 
        size={20} 
        className={`${THEME_MIDNIGHT.colors.solidAccent} mb-2 group-hover:scale-110 transition-transform duration-300`} 
      />
      <span className={`text-[10px] uppercase tracking-wider ${THEME_MIDNIGHT.colors.textMuted} font-bold text-center leading-tight`}>
        {Item.label}
      </span>
    </div>
  );
};

export default AmenityBadge;