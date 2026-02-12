import React, { useState } from 'react';
import { ArrowLeft, Share2, Info } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';
import SkeletonBox from '../common/SkeletonBox';
import AmenityBadge from '../common/AmenityBadge';
import RoomGalleryGrid from './RoomGalleryGrid';

const SingleRoomView = ({ room, onBack, onOpenForm }) => {
  const [activeSection, setActiveSection] = useState('main'); 
  const [showGridModal, setShowGridModal] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);

  const sections = Object.keys(room.sections);
  const currentContent = room.sections[activeSection];
  const isAvailable = room.availabilityCount > 0;

  const handleShare = () => {
    if (navigator.share) navigator.share({ title: room.name, text: `Check out ${room.name}`, url: window.location.href });
    else alert('Link copied!');
  };

  return (
    <div className={`min-h-screen ${THEME_MIDNIGHT.colors.bg} pb-28`}>
      {/* Header */}
      <div className="fixed top-0 inset-x-0 z-40 p-4 flex justify-between items-center pointer-events-none">
        <button onClick={onBack} className="pointer-events-auto p-2 bg-black/40 backdrop-blur-md rounded-full text-white border border-white/10"><ArrowLeft size={24} /></button>
        <div className="flex gap-2 pointer-events-auto">
          <button onClick={handleShare} className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white border border-white/10"><Share2 size={20} /></button>
          <button onClick={() => setShowGridModal(true)} className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-full text-white border border-white/10 text-xs font-bold uppercase">More</button>
        </div>
      </div>

      {/* Hero Viewport */}
      <div className="relative h-[55vh] w-full bg-slate-900">
        {imgLoading && <SkeletonBox className="absolute inset-0" />}
        <img 
          key={activeSection}
          src={currentContent.hero} 
          alt={activeSection}
          className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setImgLoading(false)}
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent pt-20 pb-4 px-4">
          <h1 className="text-3xl font-bold text-white mb-1">{room.name}</h1>
          <p className="text-indigo-400 text-sm font-medium capitalize">Viewing: {activeSection}</p>
        </div>
      </div>

      {/* Chip Navigation */}
      <div className="px-4 py-4 overflow-x-auto no-scrollbar border-b border-white/5">
        <div className="flex space-x-3">
          {sections.map((sec) => (
            <button
              key={sec}
              onClick={() => { setActiveSection(sec); setImgLoading(true); }}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                activeSection === sec ? 'bg-indigo-600 text-white border-transparent' : 'bg-slate-800 text-slate-400 border-white/10'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* Info & Financials */}
      <div className="px-4 mt-6 space-y-6">
        <p className="text-slate-300 leading-relaxed text-sm border-l-2 border-indigo-500 pl-4">{currentContent.description}</p>
        
        {/* Amenities */}
        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Amenities</h4>
          <div className="grid grid-cols-4 gap-2">
            {room.amenities.map(a => <AmenityBadge key={a} type={a} />)}
          </div>
        </div>

        {/* Move-in Cost */}
        <div className="bg-slate-900 rounded-xl p-5 border border-white/10">
          <h4 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center gap-2"><Info size={14} /> Move-in Cost</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-400"><span>Rent</span><span>{room.financials.rent.toLocaleString()}</span></div>
            <div className="flex justify-between text-slate-400"><span>Deposit</span><span>{room.financials.deposit.toLocaleString()}</span></div>
            <div className="h-px bg-white/10 my-2" />
            <div className="flex justify-between text-white font-bold text-lg"><span>Total</span><span className="text-emerald-400">KES {room.financials.total.toLocaleString()}</span></div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 inset-x-0 p-4 bg-slate-950/80 backdrop-blur-xl border-t border-white/10 z-30">
        <button onClick={onOpenForm} className={`w-full py-4 rounded-xl font-bold text-lg shadow-xl transition-all active:scale-95 ${isAvailable ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
          {isAvailable ? "I'M INTERESTED" : "JOIN WAITLIST"}
        </button>
      </div>

      {showGridModal && <RoomGalleryGrid images={[currentContent.hero, ...currentContent.gallery]} section={activeSection} onClose={() => setShowGridModal(false)} />}
    </div>
  );
};

export default SingleRoomView;