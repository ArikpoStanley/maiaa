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


// This function will be used in production to validate and merge configuration settings.

// export function validate(config: Record<string, unknown>) {

//   const mergedConfig = {
//     ...defaultEnvironmentVariables,
//     ...config,
//   };


//   if (process.env.MEETINGROOMSDB_SECRET) {
//     try {
//       const secret = JSON.parse(process.env.MEETINGROOMSDB_SECRET);
//       mergedConfig.DATABASE_HOST = secret.host;
//       mergedConfig.DATABASE_PORT = +secret.port;
//       mergedConfig.DATABASE_NAME = secret.dbname;
//       mergedConfig.DATABASE_USERNAME = secret.username;
//       mergedConfig.DATABASE_PASSWORD = secret.password;
//     } catch (err) {
//       throw new Error(
//         `Failed to parse MEETINGROOMSDB_SECRET JSON: ${err.message}`
//       );
//     }
//   }


//   const validatedConfig = plainToInstance(EnvironmentVariables, mergedConfig, {
//     enableImplicitConversion: true,
//   });


//   const errors = validateSync(validatedConfig, { skipMissingProperties: false });
//   if (errors.length > 0) {
//     throw new Error(errors.toString());
//   }

//   return validatedConfig;
// }
