import { Request, Response, NextFunction } from 'express';
import { CustomError } from '../errors/CustomError.js';

const errorHandler = (
  err: CustomError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  const details = err.details || [];

  res.status(status).json({
    message,
    details
  });
};

export default errorHandler;
