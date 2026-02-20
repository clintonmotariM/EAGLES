import React, { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';
import Lightbox from '../common/Lightbox';

const RoomGalleryGrid = ({ images, onClose, section }) => {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const handleOpenLightbox = (index) => {
    setActiveLightboxIndex(index);
  };

  const handleNext = () => {
    setActiveLightboxIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    // Updated background to light blur (bg-white/95)
    <div className={`fixed inset-0 bg-white/95 z-50 overflow-y-auto backdrop-blur-xl transition-all duration-300`}>
      <div className="min-h-screen p-4 max-w-4xl mx-auto pb-24">
        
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              onClick={() => handleOpenLightbox(idx)}
              className={`
                group relative aspect-video overflow-hidden ${THEME_MIDNIGHT.radius} 
                border-2 ${THEME_MIDNIGHT.colors.border} 
                shadow-sm hover:shadow-xl hover:scale-[1.01] 
                transition-all duration-500 cursor-zoom-in
              `}
            >
              <img 
                src={img} 
                alt={`Gallery View ${idx + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                loading="lazy"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white/20 backdrop-blur-md p-3 rounded-full text-white border border-white/30">
                  <Maximize2 size={24} strokeWidth={3} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for full expanded image */}
        {activeLightboxIndex !== null && (
          <Lightbox 
            images={images} 
            currentIndex={activeLightboxIndex} 
            onClose={() => setActiveLightboxIndex(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </div>
    </div>
  );
};

export default RoomGalleryGrid;