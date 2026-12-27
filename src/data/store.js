export const MOVIES = [
  { id: 'm1', title: 'Dune: Messiah Chronicles', price: 14.50, status: 'now_showing' },
  { id: 'm2', title: 'Neon Shadows', price: 13.00, status: 'now_showing' },
  { id: 'm3', title: 'Last Symphony', price: 12.00, status: 'now_showing' },
  { id: 'm4', title: 'Ocean of Stars', price: 11.50, status: 'coming_soon' },
];

export const HALLS = [
  { id: 'h1', name: 'Hall 1 - Standard', priceMultiplier: 1, vipRows: ['A', 'B'] },
  { id: 'h2', name: 'Hall 2 - Premium', priceMultiplier: 1.25, vipRows: ['A', 'B', 'C'] },
  { id: 'h3', name: 'Hall 3 - IMAX', priceMultiplier: 1.5, vipRows: ['A', 'B', 'C', 'D'] },
];

export const SHOWTIMES = [
  { id: 's1', movieId: 'm1', hallId: 'h1', date: '2026-12-15', time: '18:00' },
  { id: 's2', movieId: 'm1', hallId: 'h2', date: '2026-12-15', time: '20:30' },
  { id: 's3', movieId: 'm2', hallId: 'h1', date: '2026-12-16', time: '17:00' },
  { id: 's4', movieId: 'm3', hallId: 'h3', date: '2026-12-16', time: '19:00' },
];

export const PROMOS = [
  { code: 'STUDENT10', discountPercent: 10 },
  { code: 'WELCOME20', discountPercent: 20 },
];

export const BOOKINGS = [];
export const REVIEWS = [];
export const NOTIFICATIONS = [];
