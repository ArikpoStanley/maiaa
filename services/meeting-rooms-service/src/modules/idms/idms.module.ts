import { Module } from '@nestjs/common';
import { IDMSService } from './idms.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  exports: [IDMSService],
  providers: [IDMSService],
})
export class IdmsModule {}
