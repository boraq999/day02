const app = require('./app');
const { connectDB } = require('./src/config/db');
const logger = require('./src/utils/logger');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 الخادم يعمل على المنفذ ${PORT}`);
      console.log(`📍 البيئة: ${process.env.NODE_ENV || 'development'}`);
      logger.info(`Server started on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ فشل بدء الخادم:', error);
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
  logger.error('Unhandled Rejection:', err);
  process.exit(1);
});
