require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const { authenticateJWT } = require('./middleware/auth');

const app = express();
app.use(cors()); // in prod, configure allowed origins
app.use(express.json());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', authenticateJWT, taskRoutes); // protected routes

console.log(process.env.MONGO_URI)

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> {
    console.log('Mongo connected');
    app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
  })
  .catch(err => console.error('Mongo connect err', err));
