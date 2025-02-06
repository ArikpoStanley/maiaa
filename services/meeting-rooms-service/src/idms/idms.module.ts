import { Module } from '@nestjs/common';
import { IDMSService } from './idms.service';

@Module({ exports: [IDMSService], providers: [IDMSService] })
export class IdmsModule {}
