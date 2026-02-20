import React, { useState } from 'react';
import { MapPin, Building, Star, Image as ImageIcon } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';
import RoomGalleryGrid from '../rooms/RoomGalleryGrid';

const BuildingShowcase = ({ data }) => {
  const [activeTab, setActiveTab] = useState('building'); 
  const [showFullGallery, setShowFullGallery] = useState(false);

  return (
    <div className="mb-8 relative group">
      {/* 1. The "Eagles Glow" - Maroon & Amber architectural lighting effect */}
      <div className={`absolute -inset-0.5 ${THEME_MIDNIGHT.colors.primaryGradient} rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200`}></div>
      
      {/* 2. Main Container - Switched to Light Surface */}
      <div className={`relative ${THEME_MIDNIGHT.colors.surfaceSolid} rounded-2xl overflow-hidden border-2 ${THEME_MIDNIGHT.colors.border} shadow-2xl`}>
        
        {/* Hero Image Section */}
        <div className="relative h-64 cursor-pointer" onClick={() => setShowFullGallery(true)}>
           <img 
             src={activeTab === 'building' ? data.photos[0] : data.hotspots[0].img} 
             className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
             alt="Building Highlight"
           />
           {/* Text Overlay - kept dark gradient for readability on photos, but refined */}
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-3xl font-black text-white tracking-tight mb-1 uppercase shadow-sm">{data.name}</h2>
                  <div className="flex items-center gap-2 text-amber-400">
                    <Star size={18} fill="currentColor" />
                    <span className="text-white font-bold text-lg">{data.rating}</span>
                    <span className="text-stone-300 text-sm font-medium tracking-wide">• {data.tagline}</span>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); setShowFullGallery(true); }}
                  className="bg-white/20 backdrop-blur-md border border-white/30 p-2.5 rounded-full text-white hover:bg-white/40 transition-all shadow-xl"
                >
                  <ImageIcon size={20} />
                </button>
              </div>
           </div>
        </div>

        {/* Tabs - Updated to Maroon Accents */}
        <div className="flex border-b border-stone-200">
          <button 
            onClick={() => setActiveTab('building')} 
            className={`flex-1 py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
              activeTab === 'building' 
                ? 'text-red-900 border-b-4 border-red-900 bg-red-50' 
                : 'text-stone-500 hover:bg-stone-100'
            }`}
          >
            <Building size={16} /> Inside
          </button>
          <button 
            onClick={() => setActiveTab('neighborhood')} 
            className={`flex-1 py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
              activeTab === 'neighborhood' 
                ? 'text-red-900 border-b-4 border-red-900 bg-red-50' 
                : 'text-stone-500 hover:bg-stone-100'
            }`}
          >
            <MapPin size={16} /> Area
          </button>
        </div>

        {/* Scroller - Light Cards with Borders */}
        <div className="p-5 flex gap-4 overflow-x-auto pb-4 no-scrollbar bg-stone-50">
          {activeTab === 'building' ? (
              data.photos.map((photo, i) => (
                  <div key={i} onClick={() => setShowFullGallery(true)} className="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden border-2 border-stone-200 shadow-sm hover:border-red-900 transition-colors cursor-pointer">
                    <img src={photo} loading="lazy" className="w-full h-full object-cover" alt="" />
                  </div>
              ))
          ) : (
              data.hotspots.map((spot, i) => (
                  <div key={i} onClick={() => setShowFullGallery(true)} className="flex-shrink-0 w-40 bg-white rounded-lg overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-all group/card cursor-pointer">
                      <div className="h-24 w-full overflow-hidden">
                        <img src={spot.img} loading="lazy" className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500" alt="" />
                      </div>
                      <div className="p-3">
                        <p className="text-slate-900 font-bold text-xs truncate uppercase tracking-tight">{spot.name}</p>
                        <span className="text-[10px] font-bold text-red-800 mt-1 block">{spot.distance}</span>
                      </div>
                  </div>
              ))
          )}
        </div>
      </div>

      {/* Full Gallery Modal */}
      {showFullGallery && (
        <RoomGalleryGrid 
          images={activeTab === 'building' ? data.photos : data.hotspots.map(s => s.img)}
          section={activeTab === 'building' ? "Eagles Building" : "Neighborhood"}
          onClose={() => setShowFullGallery(false)}
        />
      )}
    </div>
  );
};

export default BuildingShowcase;