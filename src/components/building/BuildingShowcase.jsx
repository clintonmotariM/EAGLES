import React, { useState } from 'react';
import { MapPin, Building, Star } from 'lucide-react';

const BuildingShowcase = ({ data }) => {
  const [activeTab, setActiveTab] = useState('building'); 

  return (
    <div className="mb-8 relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
      <div className="relative bg-slate-900 rounded-2xl overflow-hidden border border-white/10">
        
        {/* Hero Image */}
        <div className="relative h-64">
           <img 
             src={activeTab === 'building' ? data.photos[0] : data.hotspots[0].img} 
             className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
             alt="Building Highlight"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex flex-col justify-end p-5">
              <h2 className="text-3xl font-black text-white tracking-tight mb-1">{data.name}</h2>
              <div className="flex items-center gap-2 text-yellow-400">
                <Star size={16} fill="currentColor" />
                <span className="text-white font-bold">{data.rating}</span>
                <span className="text-slate-400 text-sm">• {data.tagline}</span>
              </div>
           </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          <button onClick={() => setActiveTab('building')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 ${activeTab === 'building' ? 'text-white border-b-2 border-purple-500 bg-white/5' : 'text-slate-500'}`}>
            <Building size={16} /> Inside
          </button>
          <button onClick={() => setActiveTab('neighborhood')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 ${activeTab === 'neighborhood' ? 'text-white border-b-2 border-pink-500 bg-white/5' : 'text-slate-500'}`}>
            <MapPin size={16} /> Area
          </button>
        </div>

        {/* Scroller */}
        <div className="p-4 flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {activeTab === 'building' ? (
              data.photos.map((photo, i) => (
                  <div key={i} className="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden border border-white/10"><img src={photo} className="w-full h-full object-cover" alt="" /></div>
              ))
          ) : (
              data.hotspots.map((spot, i) => (
                  <div key={i} className="flex-shrink-0 w-40 bg-slate-800 rounded-lg overflow-hidden border border-white/10">
                      <div className="h-20 w-full"><img src={spot.img} className="w-full h-full object-cover" alt="" /></div>
                      <div className="p-2"><p className="text-white font-bold text-xs truncate">{spot.name}</p><span className="text-[10px] text-purple-400">{spot.distance}</span></div>
                  </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
};

export default BuildingShowcase;