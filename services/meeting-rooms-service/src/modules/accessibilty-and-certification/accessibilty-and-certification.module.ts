import { Module } from '@nestjs/common';
import { AccessibiltyAndCertificationService } from './accessibilty-and-certification.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessibiltyAndCertification } from './accessibilty-and-certification.model';

@Module({
  imports: [TypeOrmModule.forFeature([AccessibiltyAndCertification])],
  providers: [AccessibiltyAndCertificationService],
  exports: [AccessibiltyAndCertificationService],
})
export class AccessibiltyAndCertificationModule {}
