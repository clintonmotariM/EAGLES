import React, { useState } from 'react';
import { X } from 'lucide-react';
import { THEME_MIDNIGHT } from '../../theme';

const BookingFormModal = ({ room, onClose, isWaitlist }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', moveInDate: '' });
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', formData);
    setSubmitted(true);
    setTimeout(() => onClose(), 2000);
  };
  
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center backdrop-blur-sm">
      <div className={`${THEME_MIDNIGHT.colors.surfaceSolid} w-full sm:max-w-md rounded-t-3xl sm:${THEME_MIDNIGHT.radius} p-6 max-h-[90vh] overflow-y-auto border ${THEME_MIDNIGHT.colors.border}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-xl font-bold ${THEME_MIDNIGHT.colors.textMain}`}>{isWaitlist ? 'Join Waitlist' : "I'm Interested! ⚡"}</h3>
          <button onClick={onClose} className={THEME_MIDNIGHT.colors.textMuted}><X size={24} /></button>
        </div>
        
        {submitted ? (
          <div className="text-center py-8">
            <div className={`${THEME_MIDNIGHT.colors.success} text-5xl mb-3`}>✓</div>
            <p className={`text-lg font-semibold ${THEME_MIDNIGHT.colors.textMain}`}>Thank you!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1">Full Name</label>
              <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-800 rounded-xl px-4 py-3 text-white border border-white/10 focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">Phone</label>
              <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-slate-800 rounded-xl px-4 py-3 text-white border border-white/10 focus:outline-none focus:border-indigo-500" placeholder="07XX..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">Move-in Date</label>
              <input type="date" required value={formData.moveInDate} onChange={(e) => setFormData({...formData, moveInDate: e.target.value})} className="w-full bg-slate-800 rounded-xl px-4 py-3 text-white border border-white/10 focus:outline-none focus:border-indigo-500" />
            </div>
            <button type="submit" className={`w-full mt-6 ${THEME_MIDNIGHT.colors.primaryGradient} text-white font-bold py-4 rounded-xl shadow-lg`}>
              {isWaitlist ? 'JOIN WAITING LIST' : 'REQUEST VIEWING'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingFormModal;