import { NextFunction, Request, Response } from 'express';
import { ZodError, ZodSchema } from 'zod';

export const validateDTO = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          message: 'Validation error',
          details: error.errors.map(err => ({
            message: err.message,
            path: err.path.join('.')
          }))
        });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  };
};
