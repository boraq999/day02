const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const ApiResponse = require('./src/utils/apiResponse');
const logger = require('./src/utils/logger');

// Import routes
const authRoutes = require('./src/routes/auth.routes');
const adminRoutes = require('./src/routes/admin.routes');
const storeRoutes = require('./src/routes/store.routes');
const pickerRoutes = require('./src/routes/picker.routes');
const warehouseRoutes = require('./src/routes/warehouse.routes');
const dispatcherRoutes = require('./src/routes/dispatcher.routes');
const driverRoutes = require('./src/routes/driver.routes');
const exchangeRoutes = require('./src/routes/exchange.routes');
const subscriptionRoutes = require('./src/routes/subscription.routes');
const financeRoutes = require('./src/routes/finance.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static files
app.use('/uploads', express.static('uploads'));
app.use('/api-tester', express.static('public'));

// Serve API Tester on root
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/store', storeRoutes);
app.use('/api/picker', pickerRoutes);
app.use('/api/warehouse', warehouseRoutes);
app.use('/api/dispatcher', dispatcherRoutes);
app.use('/api/driver', driverRoutes);
app.use('/api/exchanges', exchangeRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/finance', financeRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
  ApiResponse.notFound(res, 'المسار غير موجود');
});

// Error handler
app.use((err, req, res, next) => {
  logger.error(err.stack);
  
  if (err.name === 'SequelizeValidationError') {
    const errors = err.errors.map(e => ({
      field: e.path,
      message: e.message
    }));
    return ApiResponse.validationError(res, errors);
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return ApiResponse.error(res, 'القيمة موجودة بالفعل', 400);
  }

  ApiResponse.error(res, err.message || 'خطأ في الخادم', err.statusCode || 500);
});

module.exports = app;
