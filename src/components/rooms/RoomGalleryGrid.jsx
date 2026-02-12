import React from 'react';
import { X } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';

const RoomGalleryGrid = ({ images, onClose, section }) => {
  return (
    <div className={`fixed inset-0 ${THEME_MIDNIGHT.colors.bg} bg-opacity-95 z-50 overflow-y-auto backdrop-blur-xl`}>
      <div className="min-h-screen p-4">
        <div className={`flex justify-between items-center mb-4 sticky top-0 ${THEME_MIDNIGHT.colors.surfaceSolid} bg-opacity-90 backdrop-blur-xl py-3 px-4 ${THEME_MIDNIGHT.radius} z-10`}>
          <h3 className={`${THEME_MIDNIGHT.colors.textMain} text-lg font-semibold capitalize`}>{section} - All Photos</h3>
          <button onClick={onClose} className={`${THEME_MIDNIGHT.colors.textMain} p-2 hover:bg-white/10 ${THEME_MIDNIGHT.radius} transition-colors`}>
            <X size={24} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {images.map((img, idx) => (
            <div key={idx} className="aspect-square overflow-hidden rounded-xl border border-white/10">
              <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoomGalleryGrid;