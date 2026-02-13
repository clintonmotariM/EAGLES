import React, { useState } from 'react';
import { ArrowLeft, Share2, Info, ChevronRight, Calculator } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';
import SkeletonBox from '../common/SkeletonBox';
import AmenityBadge from '../common/AmenityBadge';
import RoomGalleryGrid from './RoomGalleryGrid';

const SingleRoomView = ({ room, onBack, onOpenForm }) => {
  const [activeSection, setActiveSection] = useState('main'); 
  const [showGridModal, setShowGridModal] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);

  // Get list of sections (Main, Kitchen, Bathroom, etc.)
  const sections = Object.keys(room.sections);
  const currentContent = room.sections[activeSection];
  const isAvailable = room.availabilityCount > 0;

  const handleShare = () => {
    if (navigator.share) {
        navigator.share({ title: room.name, text: `Check out ${room.name} at Eagles Apartments!`, url: window.location.href });
    } else {
        alert('Link copied to clipboard!');
    }
  };

  return (
    <div className={`min-h-screen ${THEME_MIDNIGHT.colors.bg} pb-32`}>
      
      {/* 1. Floating Header (Glass Effect) */}
      <div className="fixed top-0 inset-x-0 z-40 p-5 flex justify-between items-start pointer-events-none">
        <button 
            onClick={onBack} 
            className="pointer-events-auto p-3 bg-white/90 backdrop-blur-md rounded-full text-slate-900 shadow-xl border border-white/20 hover:scale-110 transition-transform"
        >
            <ArrowLeft size={24} />
        </button>
        <div className="flex gap-3 pointer-events-auto">
          <button 
            onClick={handleShare} 
            className="p-3 bg-white/90 backdrop-blur-md rounded-full text-slate-900 shadow-xl border border-white/20 hover:scale-110 transition-transform"
          >
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* 2. Hero Viewport */}
      <div className="relative h-[50vh] w-full bg-stone-200">
        {imgLoading && <SkeletonBox className="absolute inset-0 z-10" />}
        
        <img 
          key={activeSection}
          src={currentContent.hero} 
          alt={activeSection}
          className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setImgLoading(false)}
        />
        
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pt-24 pb-6 px-6">
          <div className="flex justify-between items-end">
            <div>
                <h1 className="text-3xl font-black text-white mb-1 uppercase tracking-tight drop-shadow-md">
                    {room.name}
                </h1>
                <p className="text-amber-300 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                    Viewing: {activeSection}
                </p>
            </div>
            <button 
                onClick={() => setShowGridModal(true)} 
                className="px-5 py-2 bg-white/20 backdrop-blur-md rounded-full text-white border border-white/30 text-xs font-bold uppercase hover:bg-white/30 transition-colors"
            >
                View Photos
            </button>
          </div>
        </div>
      </div>

      {/* 3. Chip Navigation (Maroon & Cream) */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="px-6 py-4 overflow-x-auto no-scrollbar">
            <div className="flex space-x-3">
            {sections.map((sec) => (
                <button
                key={sec}
                onClick={() => { setActiveSection(sec); setImgLoading(true); }}
                className={`
                    px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all border-2 
                    ${activeSection === sec 
                        ? 'bg-red-900 text-white border-red-900 shadow-lg shadow-red-900/20' 
                        : 'bg-white text-stone-500 border-stone-200 hover:border-red-900 hover:text-red-900'}
                `}
                >
                {sec}
                </button>
            ))}
            </div>
        </div>
      </div>

      {/* 4. Content Area */}
      <div className="px-6 mt-8 space-y-10 max-w-3xl mx-auto">
        
        {/* Description */}
        <div>
            <h3 className="text-stone-900 font-black uppercase text-lg mb-3 flex items-center gap-2">
                <Info size={20} className="text-red-900" />
                Details
            </h3>
            <p className="text-stone-600 leading-relaxed font-medium text-base border-l-4 border-red-900 pl-5 bg-white p-4 rounded-r-xl shadow-sm">
                {currentContent.description}
            </p>
        </div>
        
        {/* Amenities Grid */}
        <div>
          <h4 className="text-xs font-black text-stone-400 uppercase tracking-widest mb-4">Included Amenities</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {room.amenities.map((a, i) => (
                <div key={i}>
                    <AmenityBadge type={a} />
                </div>
            ))}
          </div>
        </div>

        {/* Financial Breakdown Card (The Invoice Look) */}
        <div className="bg-white rounded-2xl p-6 border-2 border-stone-200 shadow-xl relative overflow-hidden">
          {/* Decorative Background Icon */}
          <Calculator className="absolute -right-5 -top-5 text-stone-50 opacity-50" size={150} />
          
          <h4 className="text-sm font-black text-red-900 uppercase tracking-widest mb-6 flex items-center gap-2 relative z-10">
            Financial Breakdown
          </h4>
          
          <div className="space-y-4 relative z-10">
            <div className="flex justify-between items-center text-stone-600 font-medium text-sm border-b border-stone-100 pb-2">
                <span>Monthly Rent</span>
                <span className="font-bold text-stone-900">KES {room.financials.rent.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-stone-600 font-medium text-sm border-b border-stone-100 pb-2">
                <span>Refundable Deposit</span>
                <span className="font-bold text-stone-900">KES {room.financials.deposit.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-stone-600 font-medium text-sm border-b border-stone-100 pb-2">
                <span>Service Charge</span>
                <span className="font-bold text-stone-900">
                    {room.financials.service === 0 ? 'Included' : `KES ${room.financials.service}`}
                </span>
            </div>
            
            {/* Total Row */}
            <div className="pt-2 mt-2 flex justify-between items-center">
                <span className="text-stone-900 font-black uppercase text-sm">Total to Move In</span>
                <span className="text-2xl font-black text-red-900">
                    KES {room.financials.total.toLocaleString()}
                </span>
            </div>
            <p className="text-[10px] text-stone-400 uppercase font-bold text-center pt-2">
                * Utility charges (Water/Power) billed separately based on usage
            </p>
          </div>
        </div>
      </div>

      {/* 5. Sticky Action Footer */}
      <div className="fixed bottom-0 inset-x-0 p-4 bg-white/90 backdrop-blur-xl border-t border-stone-200 z-50 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="max-w-3xl mx-auto flex gap-4 items-center">
            <div className="hidden md:block">
                <p className="text-xs font-bold text-stone-500 uppercase">Total Required</p>
                <p className="text-xl font-black text-red-900">KES {room.financials.total.toLocaleString()}</p>
            </div>
            <button 
                onClick={onOpenForm} 
                className={`
                    flex-1 py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-red-900/20 
                    transition-all active:scale-95 flex items-center justify-center gap-2
                    ${isAvailable 
                        ? `${THEME_MIDNIGHT.colors.primaryGradient} text-white hover:brightness-110` 
                        : 'bg-stone-200 text-stone-500 cursor-not-allowed'}
                `}
            >
                {isAvailable ? (
                    <>
                        I'm Interested <ChevronRight size={18} strokeWidth={3} />
                    </>
                ) : (
                    "Join Waitlist"
                )}
            </button>
        </div>
      </div>

      {/* Gallery Modal */}
      {showGridModal && (
        <RoomGalleryGrid 
            images={[currentContent.hero, ...currentContent.gallery]} 
            section={activeSection} 
            onClose={() => setShowGridModal(false)} 
        />
      )}
    </div>
  );
};

export default SingleRoomView;