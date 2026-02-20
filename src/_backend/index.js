require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); // Allow all origins for development
app.use(express.json());

// --- API Routes ---

// Booking endpoint
app.use('/api/bookings', require('./api/bookings'));

// Room endpoints
app.use('/api/rooms/type-1-balcony', require('./api/rooms/type-1-balcony'));
app.use('/api/rooms/type-2-premium', require('./api/rooms/type-2-premium'));
app.use('/api/rooms/type-3-large', require('./api/rooms/type-3-large'));
app.use('/api/rooms/type-4-standard', require('./api/rooms/type-4-standard'));
app.use('/api/rooms/one-bedroom', require('./api/rooms/one-bedroom'));


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
