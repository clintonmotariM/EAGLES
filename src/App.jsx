import React, { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { THEME_MIDNIGHT } from './theme';
import { roomsData } from './data/rooms';
import { buildingData } from './data/building';

// Component Imports
import BuildingShowcase from './components/building/BuildingShowcase';
import RoomCard from './components/rooms/RoomCard';
import SingleRoomView from './components/rooms/SingleRoomView';
import BookingFormModal from './components/booking/BookingFormModal';

const App = () => {
  const [currentView, setCurrentView] = useState('list');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  // Navigation Logic
  const handleViewGallery = (room) => {
    setSelectedRoom(room);
    setCurrentView('detail');
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentView('list');
    setSelectedRoom(null);
  };

  return (
    <div className={`min-h-screen ${THEME_MIDNIGHT.colors.bg} font-sans selection:bg-red-900 selection:text-white`}>
      
      {/* --- VIEW 1: LANDING PAGE --- */}
      {currentView === 'list' && (
        <div className="max-w-md mx-auto pb-24 min-h-screen relative">
          
          {/* 1. Header Section */}
          <div className="px-6 pt-8 mb-6">
            <h1 className={`text-4xl font-black uppercase tracking-tighter ${THEME_MIDNIGHT.colors.textMain}`}>
              {buildingData.name}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className={`h-1 w-8 ${THEME_MIDNIGHT.colors.primaryGradient} rounded-full`}></span>
              <p className={`text-xs font-bold uppercase tracking-wide ${THEME_MIDNIGHT.colors.textMuted}`}>
                {buildingData.tagline}
              </p>
            </div>
          </div>

          {/* 2. Building Showcase (The Hero Card) */}
          <div className="px-4">
            <BuildingShowcase data={buildingData} />
          </div>

          {/* Section Divider */}
          <div className="px-6 mb-6 flex items-center gap-3">
            <div className="h-px bg-stone-300 flex-1"></div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${THEME_MIDNIGHT.colors.textMuted}`}>
              Available Units
            </span>
            <div className="h-px bg-stone-300 flex-1"></div>
          </div>

          {/* 3. Room List */}
          <div className="px-4 space-y-6">
            {roomsData.map(room => (
              <RoomCard 
                key={room.id} 
                room={room} 
                onViewGallery={handleViewGallery} 
              />
            ))}
          </div>

          {/* 4. Gatekeeper / Caretaker Button */}
          <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
            <a 
              href="tel:+254700000000" 
              className="bg-stone-900 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center justify-center border-2 border-stone-700"
            >
              <Phone size={24} />
            </a>
            <a 
              href="https://wa.me/254700000000?text=Hello%20Eagles%20Management,%20I%20am%20interested%20in%20an%20apartment." 
              className="bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center justify-center border-2 border-white"
            >
              <MessageCircle size={24} />
            </a>
          </div>
        </div>
      )}

      {/* --- VIEW 2: DETAIL PAGE --- */}
      {currentView === 'detail' && selectedRoom && (
        <SingleRoomView 
          room={selectedRoom} 
          onBack={handleBack}
          onOpenForm={() => setShowBookingForm(true)}
        />
      )}

      {/* --- MODAL: BOOKING FORM --- */}
      {showBookingForm && selectedRoom && (
        <BookingFormModal 
          room={selectedRoom} 
          isWaitlist={selectedRoom.availabilityCount === 0}
          onClose={() => setShowBookingForm(false)} 
        />
      )}
    </div>
  );
};

export default App;