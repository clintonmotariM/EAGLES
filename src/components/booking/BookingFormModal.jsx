import React, { useState } from 'react';
import { X } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';

const BookingFormModal = ({ room, onClose, isWaitlist }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', moveInDate: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const response = await fetch(`${API_BASE_URL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, roomId: room.id }),
      });

      if (!response.ok) {
        throw new Error('Something went wrong');
      }

      const result = await response.json();
      console.log('Submitted:', result);
      setSubmitted(true);

      // Prepare WhatsApp message
      const managerPhone = '254714190070';
      const message = encodeURIComponent(
        `Hello Eagles Management,\n\nI am interested in ${room.name}.\n\n*My Details:*\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Move-in Date: ${formData.moveInDate}\n\n${isWaitlist ? 'Please add me to the waitlist.' : 'Please let me know the next steps.'}`
      );
      
      // Delay redirect slightly to show the success state
      setTimeout(() => {
        window.open(`https://wa.me/${managerPhone}?text=${message}`, '_blank');
        onClose();
      }, 1500);
    } catch (error) {
      console.error('Failed to submit booking:', error);
      setError(error.message);
    }
  };
  
  return (
    // Changed backdrop to be slightly lighter (bg-black/60) for the light theme
    <div className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center backdrop-blur-sm p-4">
      <div className={`${THEME_MIDNIGHT.colors.surfaceSolid} w-full sm:max-w-md rounded-t-3xl sm:${THEME_MIDNIGHT.radius} p-8 max-h-[90vh] overflow-y-auto border-2 ${THEME_MIDNIGHT.colors.border} shadow-2xl`}>
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 border-b border-stone-200 pb-4">
          <div>
            <h3 className={`text-2xl font-black uppercase tracking-tight ${THEME_MIDNIGHT.colors.textMain}`}>
              {isWaitlist ? 'Join Waitlist' : "I'm Interested!"}
            </h3>
            <p className="text-sm text-stone-500 font-bold uppercase tracking-wide mt-1">{room.name}</p>
          </div>
          <button 
            onClick={onClose} 
            className={`p-2 rounded-full hover:bg-stone-200 transition-colors ${THEME_MIDNIGHT.colors.textMuted}`}
          >
            <X size={24} />
          </button>
        </div>
        {submitted ? (
          <div className="text-center py-10">
            <div className={`${THEME_MIDNIGHT.colors.success} text-6xl mb-4 flex justify-center`}>✓</div>
            <p className={`text-xl font-bold ${THEME_MIDNIGHT.colors.textMain} uppercase tracking-wide`}>Request Received!</p>
            <p className="text-stone-500 mt-2">We will contact you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <strong className="font-bold">Error:</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider ${THEME_MIDNIGHT.colors.textMuted} mb-2`}>
                Full Name
              </label>
              <input 
                type="text" 
                required 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                // Light theme input styles: White bg, dark text, stone border
                className={`w-full bg-white rounded-lg px-4 py-3.5 ${THEME_MIDNIGHT.colors.textMain} border-2 ${THEME_MIDNIGHT.colors.border} focus:outline-none focus:border-red-900 focus:ring-1 focus:ring-red-900 transition-all font-medium placeholder:text-stone-400`}
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider ${THEME_MIDNIGHT.colors.textMuted} mb-2`}>
                Phone Number
              </label>
              <input 
                type="tel" 
                required 
                value={formData.phone} 
                onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                className={`w-full bg-white rounded-lg px-4 py-3.5 ${THEME_MIDNIGHT.colors.textMain} border-2 ${THEME_MIDNIGHT.colors.border} focus:outline-none focus:border-red-900 focus:ring-1 focus:ring-red-900 transition-all font-medium placeholder:text-stone-400`} 
                placeholder="07XX..." 
              />
            </div>
            
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider ${THEME_MIDNIGHT.colors.textMuted} mb-2`}>
                Move-in Date
              </label>
              <input 
                type="date" 
                required 
                value={formData.moveInDate} 
                onChange={(e) => setFormData({...formData, moveInDate: e.target.value})}
                className="w-full bg-white px-4 py-3.5 border rounded"
              />
            </div>

            <button 
              type="submit" 
              className={`w-full mt-4 ${THEME_MIDNIGHT.colors.primaryGradient} text-stone-50 font-black tracking-wide uppercase py-4 rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300`}
            >
              {isWaitlist ? 'Join Waiting List' : 'Send Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingFormModal;