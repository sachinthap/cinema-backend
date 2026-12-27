# Cinema Backend

## Run
```
npm install
npm start
```
Server: http://localhost:3001

## Test
```
npm test
```

## Endpoints
- GET /health
- GET /api/movies, /api/halls, /api/showtimes
- POST /api/bookings { movieId, hallId, showtimeId, seats, promoCode, customerName, customerEmail }
- GET /api/bookings, GET /api/bookings/:id, DELETE /api/bookings/:id
- GET /api/reports/revenue

## Promo codes
STUDENT10 (10%), WELCOME20 (20%)
