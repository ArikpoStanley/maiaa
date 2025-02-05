import { IMaiaaMicroserviceLogger } from './IMaiaaMicroserviceLogger.js';
import { Request, Response } from 'express';

export const getMorganFormat =
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  () => (tokens: any, req: Request, res: Response) => {
    return JSON.stringify({
      method: tokens.method(req, res),
      url: tokens.url(req, res),
      status: Number.parseFloat(tokens.status(req, res) || '400'),
      content_length: tokens.res(req, res, 'content-length'),
      response_time: Number.parseFloat(tokens['response-time'](req, res) || '0')
    });
  };

export const getMorganStream = (logger: IMaiaaMicroserviceLogger) => {
  return {
    write: (message: string) => {
      logger.http(message);
    }
  };
};
