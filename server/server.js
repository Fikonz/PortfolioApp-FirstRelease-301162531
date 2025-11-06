const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') }); // <-- add this
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db'); // ← this path must exist

const authRoutes = require('./routes/authRoutes');
const educationRoutes = require('./routes/educationRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

connectDB();

app.get('/', (req, res) => res.json({ ok: true }));

app.use('/auth', authRoutes);
app.use('/education', educationRoutes);
app.use('/contact', contactRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
