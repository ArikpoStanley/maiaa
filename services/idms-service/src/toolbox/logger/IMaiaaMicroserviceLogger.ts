export interface IMaiaaMicroserviceLogger {
  error(message: string, meta?: object): void;
  warrning(message: string, meta?: object): void;
  info(message: string, meta?: object): void;
  http(message: string, meta?: object): void;
  verbose(message: string, meta?: object): void;
  debug(message: string, meta?: object): void;
}
