import React from 'react';
import { Wifi, Car, Droplets, ShieldCheck } from 'lucide-react';

const AmenityBadge = ({ type }) => {
  const config = {
    wifi: { icon: Wifi, label: 'Fiber Ready' },
    water: { icon: Droplets, label: 'Borehole' },
    parking: { icon: Car, label: 'Parking' },
    cctv: { icon: ShieldCheck, label: '24/7 CCTV' },
  };
  const Item = config[type];
  if (!Item) return null;
  return (
    <div className="flex flex-col items-center justify-center p-3 bg-slate-800/50 rounded-xl border border-white/5 hover:bg-slate-800/70 transition-colors">
      <Item.icon size={20} className="text-indigo-400 mb-2" />
      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{Item.label}</span>
    </div>
  );
};

export default AmenityBadge;