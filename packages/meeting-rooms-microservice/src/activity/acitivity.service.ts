import { Injectable } from '@nestjs/common';
import { Activity } from './activity.model';

@Injectable()
export class ActivityService {
  private activities: Activity[] = [];

  findAll(): Promise<Activity[]> {
    return Promise.resolve(this.activities);
  }

  async add(newActivity: Activity) {
    this.activities.push(newActivity);
    return Promise.resolve(this.activities);
  }
}
