import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Leszarians API is running' });
});

app.post('/api/contact', (req, res) => {
  const { name, email, company, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Please fill in name, email, and message.' });
  }

  return res.json({
    success: true,
    message: 'Thank you for reaching out. We will contact you shortly.'
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
