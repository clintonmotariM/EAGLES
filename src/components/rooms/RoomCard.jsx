import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';
import SkeletonBox from '../common/SkeletonBox';

const RoomCard = ({ room, onViewGallery }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const isAvailable = room.availabilityCount > 0;
  
  return (
    <div className={`${THEME_MIDNIGHT.colors.surface} ${THEME_MIDNIGHT.radius} overflow-hidden mb-4 border ${THEME_MIDNIGHT.colors.border} ${!isAvailable ? 'opacity-75' : ''} transition-all duration-300`}>
      <div className="cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="relative h-48 overflow-hidden">
          {imageLoading && <SkeletonBox className="absolute inset-0" />}
          <img 
            src={room.sections.main.hero} alt={room.name}
            className={`w-full h-full object-cover transition-all ${!isAvailable ? 'grayscale' : ''} ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
            onLoad={() => setImageLoading(false)}
          />
          <div className="absolute top-3 right-3">
            <span className={`${isAvailable ? THEME_MIDNIGHT.colors.available : THEME_MIDNIGHT.colors.unavailable} border px-3 py-1.5 ${THEME_MIDNIGHT.radius} text-xs font-bold uppercase tracking-wide backdrop-blur-md`}>
              {isAvailable ? `${room.availabilityCount} Units Left` : 'Full'}
            </span>
          </div>
        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className={`text-xl font-bold ${THEME_MIDNIGHT.colors.textMain}`}>{room.name}</h3>
              <p className={`text-sm ${THEME_MIDNIGHT.colors.textMuted} mt-1`}>{room.locationNote}</p>
            </div>
            {isExpanded ? <ChevronUp className={THEME_MIDNIGHT.colors.textMuted} /> : <ChevronDown className={THEME_MIDNIGHT.colors.textMuted} />}
          </div>
          
          {isExpanded && (
            <div className="mt-4 space-y-3 animate-fadeIn">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><p className={THEME_MIDNIGHT.colors.textMuted}>Price</p><p className={`font-semibold text-lg ${THEME_MIDNIGHT.colors.textMain}`}>{room.price}</p></div>
                <div><p className={THEME_MIDNIGHT.colors.textMuted}>Floor</p><p className={`font-semibold ${THEME_MIDNIGHT.colors.textMain}`}>{room.floor}</p></div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onViewGallery(room); }}
                className={`w-full ${THEME_MIDNIGHT.colors.primaryGradient} ${THEME_MIDNIGHT.colors.textMain} font-semibold py-3 rounded-full transition-all duration-300 ${THEME_MIDNIGHT.colors.glow} hover:scale-105`}
              >
                VIEW GALLERY
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomCard;