import { Module } from '@nestjs/common';
import { ActivityService } from './acitivity.service';

@Module({ exports: [ActivityService], providers: [ActivityService] })
export class ActivityModule {}
