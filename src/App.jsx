import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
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
    <div className={`min-h-screen ${THEME_MIDNIGHT.colors.bg} font-sans`}>
      
      {/* --- VIEW 1: LANDING PAGE --- */}
      {currentView === 'list' && (
        <div className="p-4 max-w-md mx-auto pb-24">
          <div className="mb-6 pt-4">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">The Heights</h1>
            <p className={THEME_MIDNIGHT.colors.textMuted}>Thika, Kiambu • Premium Living</p>
          </div>

          {/* 1. The Building Hero Card */}
          <BuildingShowcase data={buildingData} />

          {/* 2. The Room List */}
          {roomsData.map(room => (
            <RoomCard key={room.id} room={room} onViewGallery={handleViewGallery} />
          ))}

          {/* 3. Gatekeeper WhatsApp Button */}
          <a href="https://wa.me/254700000000?text=I'm%20at%20the%20gate" className="fixed bottom-6 right-6 bg-[#25D366] text-slate-900 p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center font-bold gap-2">
            <MessageCircle size={24} />
            <span className="text-xs hidden sm:block">Chat with Gatekeeper</span>
          </a>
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