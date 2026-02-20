const express = require('express');
const router = express.Router();
const supabase = require('../../lib/supabaseClient');

// Handle POST request to create a new booking
router.post('/', async (req, res) => {
  const { name, phone, moveInDate, roomId } = req.body;

  if (!name || !phone || !moveInDate || !roomId) {
    return res.status(400).json({ error: 'Missing required booking information.' });
  }

  try {
    const { data, error } = await supabase
      .from('bookings')
      .insert([
        { 
          name, 
          phone, 
          move_in_date: moveInDate,
          room_id: roomId,
          status: 'pending'
        },
      ])
      .select();

    if (error) {
      throw error;
    }

    res.status(201).json({ message: 'Booking request received successfully!', data: data });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ error: 'Failed to create booking request.' });
  }
});

module.exports = router;
