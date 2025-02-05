import { inject, injectable } from 'tsyringe';
import { Config } from '../config/config.js';
import { IMaiaaMicroserviceLogger } from '../toolbox/logger/IMaiaaMicroserviceLogger.js';
import { CognitoService } from '../service/cognitoService.js';
import cron from 'node-cron';

@injectable()
export class CronManager {
  private cleanUpNotVerifiedUsersTaskRunning: boolean;

  constructor(
    @inject(Config) private config: Config,
    @inject('Logger') private logger: IMaiaaMicroserviceLogger,
    @inject('CognitoService')
    private cognitoService: CognitoService
  ) {
    this.cleanUpNotVerifiedUsersTaskRunning = false;
  }

  start() {
    this.cleanUpUsersTask();
  }

  private cleanUpUsersTask() {
    if (this.cleanUpNotVerifiedUsersTaskRunning) {
      return;
    }
    this.cleanUpNotVerifiedUsersTaskRunning = true;

    const timeSchedule = this.config.cron.cleanUpUsersTaskSchedule;

    //TODO: start in child process or use PM2 to not block event loop
    cron.schedule(timeSchedule, async () => {
      try {
        this.logger.info('cleanUpUsersTask started');
        await this.cognitoService.cleanUpNotVerifiedUsers();
        this.logger.info('cleanUpUsersTask finished');
      } catch (e) {
        this.logger.error(`cleanUpUsersTask failed with ${e}`);
        this.cleanUpNotVerifiedUsersTaskRunning = false;
      }
    });
  }
}
