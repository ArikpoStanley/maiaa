import { plainToInstance } from 'class-transformer';
import {
  IsEnum,
  IsNumber,
  Max,
  Min,
  validateSync,
  IsString,
  IsBoolean,
  IsNotEmpty,
} from 'class-validator';
import { ToBoolean } from './utils';

export enum Environment {
  dev = 'dev',
  staging = 'staging',
  test = 'test',
  prod = 'prod',
  test_ci = 'test-ci',
}

class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment;

  @IsNumber()
  @Min(0)
  @Max(65535)
  PORT: number;

  @IsString()
  LOG_LEVEL: string;

  @IsString()
  DATABASE_HOST: string;

  @IsNumber()
  @Min(0)
  @Max(65535)
  DATABASE_PORT: number;

  @IsString()
  DATABASE_NAME: string;

  @IsString()
  DATABASE_USERNAME: string;

  @IsString()
  DATABASE_PASSWORD: string;

  @IsNumber()
  @Min(0)
  @Max(1)
  SEED_DATABASE: number;

  @IsString()
  EXCHANGE_RATES_API_KEY: string;

  @IsBoolean()
  @IsNotEmpty()
  @ToBoolean()
  SHOULD_FETCH_EXCHANGE_RATES: boolean;

  @IsString()
  IDMS_BASE_URL: string;

  @IsString()
  BASE_PLATFORM_CURRENCY: string;

  @IsString()
  STRIPE_API_KEY: string;

  @IsNumber()
  @Min(0)
  SUPER_ADMIN_RESPONSE_TIME_FOR_VENDOR_APPROVAL_IN_HOURS: number;

  @IsNumber()
  @Min(1)
  MAX_NUMER_OF_BOOKING_DAYS: number;

  @IsString()
  CLIENT_FRONTEND_URL: string;

  @IsString()
  STRIPE_WEBHOOK_SIGNING_SECRET: string;
}

const defaultEnvironmentVariables: EnvironmentVariables = {
  NODE_ENV: Environment.dev,
  PORT: 3000,
  LOG_LEVEL: 'http',
  DATABASE_HOST: 'localhost',
  DATABASE_PORT: 5432,
  DATABASE_NAME: 'meeting-rooms',
  DATABASE_USERNAME: 'postgres',
  DATABASE_PASSWORD: 'password',
  SEED_DATABASE: 0,
  EXCHANGE_RATES_API_KEY: '',
  SHOULD_FETCH_EXCHANGE_RATES: false,
  IDMS_BASE_URL: 'http://localhost:4000',
  BASE_PLATFORM_CURRENCY: 'DKK',
  STRIPE_API_KEY: 'sandbox_key',
  SUPER_ADMIN_RESPONSE_TIME_FOR_VENDOR_APPROVAL_IN_HOURS: 5 * 24,
  MAX_NUMER_OF_BOOKING_DAYS: 4,
  CLIENT_FRONTEND_URL: 'http://localhost:3002',
  STRIPE_WEBHOOK_SIGNING_SECRET: '',
};

export function validate(config: Record<string, unknown>) {
  const mergedConfig = {
    ...defaultEnvironmentVariables,
    ...config,
  };

  const validatedConfig = plainToInstance(EnvironmentVariables, mergedConfig, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }
  return validatedConfig;
}
