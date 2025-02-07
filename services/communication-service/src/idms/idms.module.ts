import { Module } from '@nestjs/common';
import { IdmsService } from './idms.service';

@Module({
  providers: [IdmsService]
})
export class IdmsModule {}
