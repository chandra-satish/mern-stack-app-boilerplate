import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from the root .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  mongoose: {
    url: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/express-api-app',
    options: {}
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'default-secret-key-change-in-prod',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  }
};

export default config;
