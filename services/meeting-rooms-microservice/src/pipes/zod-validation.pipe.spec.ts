import { Request, Response, NextFunction } from 'express';
import { ZodSchema, z } from 'zod';
import { ZodValidationPipe } from './zod-validation.pipe';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

describe('Zod validation pipe', () => {
  const schema: ZodSchema = z.object({
    name: z.string(),
  });

  let zodValidationPipe: ZodValidationPipe<{ name: string }>;

  beforeEach(() => {
    zodValidationPipe = new ZodValidationPipe<{ name: string }>(schema);
  });

  it('should return parsed value if validation passes', () => {
    const payload = { name: 'Valid Name' };
    const parsedValue = zodValidationPipe.transform(payload);

    expect(parsedValue).toEqual(payload);
  });

  it('should return 400 if validation fails', () => {
    const payload = { name: 123 };
    try {
      zodValidationPipe.transform(payload as any);
      fail(
        'Expected BadRequestException to be thrown, but no exception was thrown.',
      );
    } catch (error) {
      expect(error).toBeInstanceOf(BadRequestException);
      expect(error.status).toBe(400);
      expect(error.message).toBe('Validation error');
      expect(error.getResponse()).toEqual({
        message: 'Validation error',
        details: [
          {
            message: 'Expected string, received number',
            path: 'name',
          },
        ],
      });
    }
  });

  it('should return 500 if an unexpected error occurs', () => {
    schema.parse = () => {
      throw new Error('Unexpected error');
    };

    const payload = { name: 'Valid Name' };
    try {
      zodValidationPipe.transform(payload as any);
      fail(
        'Expected InternalServerErrorException to be thrown, but no exception was thrown.',
      );
    } catch (error) {
      expect(error).toBeInstanceOf(InternalServerErrorException);
      expect(error.status).toBe(500);
      expect(error.message).toBe('Zod validator');
    }
  });
});
