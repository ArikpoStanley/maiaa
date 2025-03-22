import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';
import { Public } from '../../auth/public.decorator';

@Controller()
export class TelemetryController {
  constructor() {}

  @Get('/health')
  @Public()
  async search(@Res() res: Response) {
    res.status(200).json({ status: 'OK', service: 'meeting-rooms-service' });
  }
}
