import 'reflect-metadata';
import express from 'express';
import morgan from 'morgan';
import { container } from 'tsyringe';

import { initDIContainer } from './initDIContainer.js';
import { Config } from './config/config.js';
import {
  MaiaaMicroserviceLogger,
  getMorganFormat,
  getMorganStream
} from './toolbox/logger/index.js';
import { getRoutes as getIdentityProvisioningRoutes } from './routes/identityProvisioning.js';
import { getRoutes as getAuthentificationRoutes } from './routes/authentification.js';
import { getRoutes as getAccountManagementRoutes } from './routes/accountManagement.js';
import { getRoutes as getPolicyEnforcementRoutes } from './routes/policyEnforcement.js';
import errorHandler from './middleware/errorHandler.js';
import { API_PREFIX_V1 } from './constants/apiConstants.js';
import { CronManager } from './cron/cronManager.js';

await initDIContainer();

const config = container.resolve(Config);
const logger = container.resolve<MaiaaMicroserviceLogger>('Logger');

const cronManager = container.resolve<CronManager>('CronManager');
cronManager.start();

const app = express();
app.use(express.json());
app.use(morgan(getMorganFormat(), { stream: getMorganStream(logger) }));

// Add a simple health check endpoint at '/health'
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.use(`${API_PREFIX_V1}/`, getIdentityProvisioningRoutes());
app.use(`${API_PREFIX_V1}/`, getAuthentificationRoutes());
app.use(`${API_PREFIX_V1}/`, getAccountManagementRoutes());
app.use(`${API_PREFIX_V1}/`, getPolicyEnforcementRoutes());

app.use(errorHandler);

app.listen(config.port, () => {
  logger.info(`Server is running on port ${config.port}`);
});

process.on('uncaughtException', err => {
  logger.error('uncaughtException', err);
  process.exit(1);
});

process.on('unhandledRejection', err => {
  logger.error('unhandledRejection', err as Error);
  process.exit(1);
});
