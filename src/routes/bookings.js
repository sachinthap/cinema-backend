import express from 'express';
import { MOVIES, HALLS, PROMOS, BOOKINGS } from '../data/store.js';
import { calculateTotal } from '../utils/pricing.js';

const router = express.Router();
const lockedSeats = new Set(); // key: showtimeId:seat

function seatKey(showtimeId, seat) { return `${showtimeId}:${seat}`; }

// Create booking - with seat locking + promo + pricing
router.post('/', (req, res) => {
  const { movieId, hallId, showtimeId, seats, promoCode, customerName, customerEmail } = req.body || {};
  if (!movieId || !hallId || !showtimeId || !Array.isArray(seats) || seats.length === 0) {
    return res.status(400).json({ error: 'movieId, hallId, showtimeId and seats are required' });
  }
  const movie = MOVIES.find(m => m.id === movieId);
  const hall = HALLS.find(h => h.id === hallId);
  if (!movie) return res.status(404).json({ error: 'Movie not found' });
  if (!hall) return res.status(404).json({ error: 'Hall not found' });

  // Check already booked / locked
  for (const seat of seats) {
    if (lockedSeats.has(seatKey(showtimeId, seat))) {
      return res.status(409).json({ error: `Seat ${seat} is already booked` });
    }
  }
  const promo = promoCode ? PROMOS.find(p => p.code === promoCode) : null;
  if (promoCode && !promo) return res.status(400).json({ error: 'Invalid promo code' });

  const pricing = calculateTotal({ movie, hall, seats, promo });
  const booking = {
    id: `b${Date.now()}`,
    movieId, hallId, showtimeId, seats,
    customerName: customerName || 'Guest',
    customerEmail: customerEmail || '',
    promoCode: promo?.code || null,
    ...pricing,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: new Date().toISOString(),
  };
  seats.forEach(seat => lockedSeats.add(seatKey(showtimeId, seat)));
  BOOKINGS.push(booking);
  res.status(201).json(booking);
});

// List bookings
router.get('/', (req, res) => res.json(BOOKINGS));

// Get one booking
router.get('/:id', (req, res) => {
  const b = BOOKINGS.find(x => x.id === req.params.id);
  if (!b) return res.status(404).json({ error: 'Booking not found' });
  res.json(b);
});

// Cancel booking - releases seats
router.delete('/:id', (req, res) => {
  const idx = BOOKINGS.findIndex(x => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Booking not found' });
  const [removed] = BOOKINGS.splice(idx, 1);
  removed.seats.forEach(seat => lockedSeats.delete(seatKey(removed.showtimeId, seat)));
  res.json({ message: 'Booking cancelled', booking: removed });
});

export default router;
