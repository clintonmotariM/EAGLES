const express = require('express');
const router = express.Router();
const { getRoomById } = require('../../../services/rooms');

const ROOM_ID = 'type-4-standard';

// Handle GET request for this specific room
router.get('/', async (req, res) => {
  try {
    const { data, error } = await getRoomById(ROOM_ID);

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: `Room with ID '${ROOM_ID}' not found.` });
    }

    res.status(200).json(data);
  } catch (error) {
    console.error(`Error fetching room ${ROOM_ID}:`, error);
    res.status(500).json({ error: `Failed to fetch data for room ${ROOM_ID}.` });
  }
});

module.exports = router;
