import { singleton } from 'tsyringe';
import * as dotenv from 'dotenv';

@singleton()
export class Config {
  port: string;
  logLevel: string;
  env: string;
  cognito: {
    apiVersion: string;
    region: string;
    clientSecret: string;
    clientId: string;
    userPoolId: string;
    userPoolDomain: string;
  };
  callback: {
    host: string;
    port: string;
  };
  client: {
    host: string;
    port: string;
  };

  cron: {
    cleanUpUsersTaskSchedule: string;
  };

  unverifiedUserCleanUpLifeTime: number;

  constructor() {
    dotenv.config();

    const env = process.env.NODE_ENV || 'dev';
    const port = process.env.PORT || '3002';
    const logLevel = process.env.LOG_LEVEL || 'http';

    const apiVersion = process.env.COGNITO_API_VERSION || '2016-04-18';
    const region = process.env.COGNITO_REGION || 'eu-north-1';
    const clientId = process.env.COGNITO_CLIENT_ID || '';
    const clientSecret = process.env.COGNITO_CLIENT_SECRET || '';

    const userPoolId =
      process.env.COGNITO_USER_POOL_ID || 'eu-north-1_O6ckWeldZ';

    const userPoolDomain = process.env.COGNITO_USER_POOL_DOMAIN || '';

    const clientHost = process.env.CLIENT_HOST || 'http://localhost';
    const clientPort = process.env.CLIENT_PORT || '3000';

    const callbackPort = process.env.CALLBACK_PORT || '3002';
    const callbackHost = process.env.CALLBACK_HOST || 'http://localhost';

    const cleanUpUsersTaskSchedule =
      process.env.CRON_CLEANUP_USERS || '* * * * *';

    const unverifiedUserCleanUpLifeTime = Number.parseInt(
      process.env.UNVERIFIED_USER_LIFETIME_MINUTES || '60'
    );

    this.port = port;
    this.logLevel = logLevel;
    this.env = env;
    this.cognito = {
      apiVersion,
      region,
      clientId,
      clientSecret,
      userPoolId,
      userPoolDomain
    };
    this.client = {
      host: clientHost,
      port: clientPort
    };

    this.callback = {
      host: callbackHost,
      port: callbackPort
    };

    this.cron = {
      cleanUpUsersTaskSchedule
    };
    this.unverifiedUserCleanUpLifeTime = unverifiedUserCleanUpLifeTime;
  }
}
