import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { ReplicateService } from './services/ReplicateService';
import { IconService } from './services/IconService';
import { IconRepository } from './repositories/IconRepository';
import { IconController } from './controllers/IconController';
import { createIconRoutes } from './routes/iconRoutes';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Dependency Injection Setup
const replicateApiToken: string = process.env.REPLICATE_API_TOKEN || '';

if (!process.env.REPLICATE_API_TOKEN) {
  console.warn(
    'Warning: REPLICATE_API_TOKEN not set in environment. Using default token. Please set your own token in production.'
  );
}

const replicateService = new ReplicateService(replicateApiToken);
const iconRepository = new IconRepository();
const iconService = new IconService(replicateService, iconRepository);
const iconController = new IconController(iconService);

// Routes
app.use('/api/icons', createIconRoutes(iconController));

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
