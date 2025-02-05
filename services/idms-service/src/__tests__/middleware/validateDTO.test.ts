import { Request, Response, NextFunction } from 'express';
import { ZodSchema, z } from 'zod';
import { validateDTO } from '../../middleware/validateDTO.js';

describe('validateDTO middleware', () => {
  it('should call next() if validation passes', () => {
    const schema: ZodSchema = z.object({
      name: z.string()
    });

    const req = { body: { name: 'Valid Name' } } as Partial<Request>;
    const res = {} as Partial<Response>;
    const next = jest.fn() as NextFunction;

    validateDTO(schema)(req as Request, res as Response, next);

    expect(next).toHaveBeenCalled();
  });

  it('should return 400 if validation fails', () => {
    const schema: ZodSchema = z.object({
      name: z.string()
    });

    const req = { body: { name: 123 } } as Partial<Request>;
    const jsonMock = jest.fn();
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jsonMock
    } as Partial<Response>;
    const next = jest.fn() as NextFunction;

    validateDTO(schema)(req as Request, res as Response, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(jsonMock).toHaveBeenCalledWith({
      message: 'Validation error',
      details: [
        {
          message: 'Expected string, received number',
          path: 'name'
        }
      ]
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 500 if an unexpected error occurs', () => {
    const schema: ZodSchema = z.object({
      name: z.string()
    });

    const req = { body: { name: 'Valid Name' } } as Partial<Request>;
    const jsonMock = jest.fn();
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jsonMock
    } as Partial<Response>;
    const next = jest.fn().mockImplementation(() => {
      throw new Error('Unexpected error');
    });

    try {
      validateDTO(schema)(req as Request, res as Response, next);
    } catch (_error) {
      expect(res.status).toHaveBeenCalledWith(500);
      expect(jsonMock).toHaveBeenCalledWith({
        message: 'Internal server error'
      });
    }
  });
});
