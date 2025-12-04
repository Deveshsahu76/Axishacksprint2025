const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const routes = require('./routes');
const { errorHandler } = require('./middleware/errorHandler');
const { requestLogger } = require('./middleware/logger');

const createApp = (config) => {
  const app = express();
  app.use(helmet());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(morgan('dev'));
  app.use(requestLogger);

  app.use(cors({
    origin: config.CLIENT_URL,
    credentials: true
  }));
  
  app.get("/", (req, res) => {
  res.json({ message: "Backend running successfully 🚀" });
});


  app.use('/api', routes);

  app.use(errorHandler);

  return app;
};

module.exports = createApp;
