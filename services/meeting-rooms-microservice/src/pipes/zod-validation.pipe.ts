import {
  PipeTransform,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ZodError, ZodSchema } from 'zod';

export class ZodValidationPipe<T = object> implements PipeTransform {
  constructor(private schema: ZodSchema) {}

  transform(value: T) {
    try {
      const parsedValue: T = this.schema.parse(value) as T;
      return parsedValue;
    } catch (error) {
      if (error instanceof ZodError) {
        throw new BadRequestException({
          message: 'Validation error',
          details: error.errors.map((err) => ({
            message: err.message,
            path: err.path.join('.'),
          })),
        });
      }
      throw new InternalServerErrorException('Zod validator');
    }
  }
}
