const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const recordRoutes = require('./routes/recordRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Auth backend is running',
    status: 'ok',
  });
});

app.use('/auth', authRoutes);
app.use('/sleep-entries', recordRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
