import { Config } from '../../config/config.js';
import { IMaiaaMicroserviceLogger } from './IMaiaaMicroserviceLogger.js';
import { MaiaaMicroserviceLogger } from './maiaaMicroserviceLogger.js';
import { getMorganFormat, getMorganStream } from './morganHelpers.js';

let logger: IMaiaaMicroserviceLogger | undefined = undefined;

const initLogger = (config: Config): IMaiaaMicroserviceLogger => {
  if (!logger) {
    logger = new MaiaaMicroserviceLogger(config);
  }
  return logger;
};

const getLogger = (): IMaiaaMicroserviceLogger => {
  if (!logger) {
    throw Error("logger doesn't exist, it should be initialized first");
  }
  return logger;
};

export {
  MaiaaMicroserviceLogger,
  initLogger,
  getLogger,
  getMorganFormat,
  getMorganStream
};
