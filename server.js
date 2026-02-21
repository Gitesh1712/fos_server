require('dotenv')?.config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const db = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

app?.use(helmet());
app?.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app?.use(morgan('dev'));
app?.use(express?.json());
app?.use(express?.urlencoded({ extended: true }));

app?.get('/api/health', (req, res) => {
  res?.json({ status: 'OK', message: 'Food Management System API is running' });
});

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const restaurantRoutes = require('./routes/restaurant.routes');
const menuRoutes = require('./routes/menu.routes');
const orderRoutes = require('./routes/order.routes');
const paymentRoutes = require('./routes/payment.routes');
const regionRoutes = require('./routes/region.routes');
const roleRoutes = require('./routes/role.routes');

app?.use('/api/auth', authRoutes);
app?.use('/api/users', userRoutes);
app?.use('/api/restaurants', restaurantRoutes);
app?.use('/api/menu', menuRoutes);
app?.use('/api/orders', orderRoutes);
app?.use('/api/payments', paymentRoutes);
app?.use('/api/regions', regionRoutes);
app?.use('/api/roles', roleRoutes);

app?.use(errorHandler);

db?.getConnection()?.then(connection => {
    console.log('✅ Database connected successfully');
    connection?.release();
    
    app?.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 Environment: ${process.env.NODE_ENV}`);
    });
  })?.catch(err => {
    console.error('❌ Database connection failed:', err?.message);
    process.exit(1);
  });