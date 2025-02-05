import { IMaiaaMicroserviceLogger } from './IMaiaaMicroserviceLogger.js';
import { Config } from '../../config/config.js';
import { Logger, createLogger, format, transports } from 'winston';

export class MaiaaMicroserviceLogger implements IMaiaaMicroserviceLogger {
  logger: Logger;

  constructor(config: Config) {
    this.logger = createLogger({
      level: config.logLevel, // default is "http"
      defaultMeta: {
        service: 'meeting-rooms-servicee'
      },
      format: format.combine(
        format.errors({ stack: true }),
        format.timestamp(),
        format.align(),
        format.printf(
          ({ timestamp, level, message, service, stack }) =>
            `${service} ${timestamp} ${level.toUpperCase()} : ${message} ${stack ?? ''}`
        )
      ),
      transports: [new transports.Console()]
    });

    //TODO: add aditional log transporter for production
  }

  error(message: string, meta?: object): void {
    this.logger.error(message, meta);
  }

  warrning(message: string, meta?: object): void {
    this.logger.warn(message, meta);
  }

  info(message: string, meta?: object): void {
    this.logger.info(message, meta);
  }

  http(message: string, meta?: object): void {
    this.logger.http(message, meta);
  }

  debug(message: string, meta?: object): void {
    this.logger.debug(message, meta);
  }

  verbose(message: string, meta?: object): void {
    this.logger.verbose(message, meta);
  }
}
