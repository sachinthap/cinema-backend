import express from 'express';
import cors from 'cors';
import bookingsRouter from './src/routes/bookings.js';
import reportsRouter from './src/routes/reports.js';
import { MOVIES, HALLS, SHOWTIMES } from './src/data/store.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'cinema-backend' }));

// Public read-only data for frontend
app.get('/api/movies', (req, res) => res.json(MOVIES));
app.get('/api/halls', (req, res) => res.json(HALLS));
app.get('/api/showtimes', (req, res) => res.json(SHOWTIMES));

app.use('/api/bookings', bookingsRouter);
app.use('/api/reports', reportsRouter);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => console.log(`Cinema backend running on http://localhost:${PORT}`));
export default app;
