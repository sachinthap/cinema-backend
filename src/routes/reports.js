import express from 'express';
import { BOOKINGS } from '../data/store.js';

const router = express.Router();

// Revenue report
router.get('/revenue', (req, res) => {
  const totalRevenue = +BOOKINGS.reduce((sum, b) => sum + b.total, 0).toFixed(2);
  const totalDiscount = +BOOKINGS.reduce((sum, b) => sum + b.discount, 0).toFixed(2);
  const totalBookings = BOOKINGS.length;
  const totalSeats = BOOKINGS.reduce((sum, b) => sum + b.seats.length, 0);
  const byMovie = {};
  for (const b of BOOKINGS) {
    byMovie[b.movieId] = byMovie[b.movieId] || { bookings: 0, revenue: 0 };
    byMovie[b.movieId].bookings += 1;
    byMovie[b.movieId].revenue = +(byMovie[b.movieId].revenue + b.total).toFixed(2);
  }
  res.json({ totalRevenue, totalDiscount, totalBookings, totalSeats, byMovie });
});

export default router;
