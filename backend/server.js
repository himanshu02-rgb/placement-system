const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const resumeRoutes = require('./routes/resumeRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

// Render sits behind a proxy. This tells Express the original request was HTTPS,
// so the Secure cookie is handled correctly.
app.set('trust proxy', 1);

// Browsers send the Origin header without a trailing slash,
// so every allowed origin is stored without one.
const cleanOrigin = (url) => (url ? url.trim().replace(/\/$/, '') : '');

const allowedOrigins = [
  'http://localhost:5173',
  cleanOrigin(process.env.CLIENT_URL),
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // No origin means Postman or a server-to-server call. Allow it.
      if (!origin) return callback(null, true);

      // Disallowed origins get no CORS header, so the browser blocks them.
      return callback(null, allowedOrigins.includes(origin));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});