const dotenv = require('dotenv');
dotenv.config();

const config = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI,
  CLIENT_URL: process.env.CLIENT_URL
};

const createApp = require('./app');
const connectDB = require('./config/db');

const app = createApp(config);

connectDB(process.env.MONGODB_URI)
  .then(() => {
    app.listen(config.PORT, "0.0.0.0", () => {
      console.log(`Server running on http://0.0.0.0:${config.PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server', err);
    process.exit(1);
  });
