import React from 'react';
import { X } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';

const RoomGalleryGrid = ({ images, onClose, section }) => {
  return (
    // Updated background to light blur (bg-white/95)
    <div className={`fixed inset-0 bg-white/95 z-50 overflow-y-auto backdrop-blur-xl transition-all duration-300`}>
      <div className="min-h-screen p-4 max-w-4xl mx-auto">
        
        {/* Header - Sticky & Clean */}
        <div className={`
          flex justify-between items-center mb-6 sticky top-4 
          ${THEME_MIDNIGHT.colors.surface} 
          shadow-xl border border-stone-200
          py-4 px-6 rounded-full z-50
        `}>
          <h3 className={`${THEME_MIDNIGHT.colors.textMain} text-lg font-black uppercase tracking-tight`}>
            {section} <span className="text-red-900 mx-2">•</span> Gallery
          </h3>
          
          <button 
            onClick={onClose} 
            className={`
              p-2 rounded-full 
              hover:bg-stone-100 text-stone-500 hover:text-red-900 
              transition-colors
            `}
          >
            <X size={24} />
          </button>
        </div>

        {/* Grid - High Quality Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-10">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className={`
                aspect-video overflow-hidden ${THEME_MIDNIGHT.radius} 
                border-2 ${THEME_MIDNIGHT.colors.border} 
                shadow-sm hover:shadow-xl hover:scale-[1.02] 
                transition-all duration-500
              `}
            >
              <img 
                src={img} 
                alt={`Gallery View ${idx + 1}`} 
                className="w-full h-full object-cover" 
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoomGalleryGrid;