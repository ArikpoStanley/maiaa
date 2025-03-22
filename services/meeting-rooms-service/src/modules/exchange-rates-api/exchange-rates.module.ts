import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { EXCHANGE_RATE_API } from './exchange-rates.api.constants';
import { OpenExchangeRatesApi } from './open-exchange-rates-api/open-exchange-rates.api';

@Module({
  imports: [HttpModule],
  providers: [
    {
      provide: EXCHANGE_RATE_API,
      useClass: OpenExchangeRatesApi,
    },
  ],
  exports: [
    {
      provide: EXCHANGE_RATE_API,
      useClass: OpenExchangeRatesApi,
    },
  ],
})
export class ExchangeRatesModule {}
