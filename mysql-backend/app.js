require('dotenv').config({
  path: `.env.${process.env.NODE_ENV || 'development'}`
});


const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes')
// const adminRoutes = require('./routes/adminRoutes'); // Add as needed
// const userRoutes = require('./routes/userRoutes');
// const ownerRoutes = require('./routes/ownerRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
// app.use('/api/user', userRoutes);
// app.use('/api/owner', ownerRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
