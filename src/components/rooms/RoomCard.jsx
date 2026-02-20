import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Check, X } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';
import SkeletonBox from '../common/SkeletonBox';

const RoomCard = ({ room, onViewGallery }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  
  // Logic: Is there at least 1 unit?
  const isAvailable = room.availabilityCount > 0;

  return (
    <div 
      className={`
        ${THEME_MIDNIGHT.colors.surface} 
        ${THEME_MIDNIGHT.radius} 
        overflow-hidden mb-6 
        border-2 ${THEME_MIDNIGHT.colors.border} 
        transition-all duration-500 
        hover:border-red-900 hover:shadow-xl
        group
      `}
    >
      <div className="cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        
        {/* Image Section */}
        <div className="relative h-56 overflow-hidden">
          {imageLoading && <SkeletonBox className="absolute inset-0 z-10" />}
          
                      <img 
                        src={room.sections.main.hero} 
                        alt={room.name}
                        loading="lazy"
                        className={`
                          w-full h-full object-cover transition-transform duration-700 
                          group-hover:scale-105
                          ${!isAvailable ? 'grayscale opacity-50' : ''} 
                          ${imageLoading ? 'opacity-0' : 'opacity-100'}
                        `}
                        onLoad={() => setImageLoading(false)}
                      />          
          {/* Availability Badge */}
          <div className="absolute top-4 right-4 z-20">
            <span className={`
              ${isAvailable ? 'bg-emerald-500 text-white' : 'bg-slate-500 text-white'} 
              px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1
            `}>
              {isAvailable ? <Check size={12} strokeWidth={4} /> : <X size={12} strokeWidth={4} />}
              {isAvailable ? `${room.availabilityCount} Units` : 'Full'}
            </span>
          </div>
          
          {/* Price Overlay (Always visible) */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
            <h3 className="text-white text-xl font-black uppercase tracking-tight drop-shadow-md">
              {room.name}
            </h3>
            <p className="text-amber-300 font-bold text-lg drop-shadow-md">
              {room.price} <span className="text-xs text-white/80 font-normal">/ month</span>
            </p>
          </div>
        </div>
        
        {/* Details Section */}
        <div className="p-5 bg-white">
          <div className="flex justify-between items-center">
            <div>
              <p className={`${THEME_MIDNIGHT.colors.textMuted} text-xs font-bold uppercase tracking-wide`}>
                {room.locationNote}
              </p>
            </div>
            
            {/* Expand Icon */}
            <div className={`p-2 rounded-full bg-stone-100 ${THEME_MIDNIGHT.colors.textMain} transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
              <ChevronDown size={20} />
            </div>
          </div>
          
          {/* Expanded Content */}
          <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
            <div className="overflow-hidden">
              <div className="grid grid-cols-2 gap-4 text-sm mb-6 border-t border-stone-200 pt-4">
                <div>
                  <p className={`${THEME_MIDNIGHT.colors.textMuted} text-xs uppercase`}>Deposit</p>
                  <p className={`${THEME_MIDNIGHT.colors.textMain} font-bold`}>KES {room.financials.deposit.toLocaleString()}</p>
                </div>
                <div>
                  <p className={`${THEME_MIDNIGHT.colors.textMuted} text-xs uppercase`}>Floor</p>
                  <p className={`${THEME_MIDNIGHT.colors.textMain} font-bold`}>{room.floor}</p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={(e) => { 
                  e.stopPropagation(); 
                  onViewGallery(room); 
                }}
                className={`
                  w-full ${THEME_MIDNIGHT.colors.primaryGradient} 
                  text-stone-50 font-black uppercase tracking-widest text-sm
                  py-4 rounded-lg shadow-lg 
                  hover:shadow-red-900/20 hover:scale-[1.02] 
                  transition-all duration-300
                `}
              >
                View Full Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;