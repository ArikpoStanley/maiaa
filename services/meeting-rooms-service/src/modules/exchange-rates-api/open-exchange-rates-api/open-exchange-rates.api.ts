import { ConfigService } from '@nestjs/config';
import { ExchangeRateApiInterface } from '../exchange-rates.api.interface';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { promises as fs } from 'fs';
import * as path from 'path';
import { BadRequestException, Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

interface OpenExchangeRatesApiResponse {
  timestamp: string;
  base: string; // it will be USD since it is only option in free plan
  rates: Map<string, number>;
}

@Injectable()
export class OpenExchangeRatesApi implements ExchangeRateApiInterface {
  updateInProgress: Promise<any> | undefined;
  apiKey: string | undefined;
  shouldFetchExchangeRates: boolean = false;
  baseCurrency: string;
  currencyMap: Map<string, number> = new Map();

  constructor(
    private configService: ConfigService,
    private httpService: HttpService,
  ) {
    this.apiKey = this.configService.get('EXCHANGE_RATES_API_KEY');
    this.shouldFetchExchangeRates =
      this.configService.get('SHOULD_FETCH_EXCHANGE_RATES') === 'true';
    this.buildCurrencyMap();
  }

  @Cron(CronExpression.EVERY_HOUR)
  private async buildCurrencyMap() {
    if (!this.shouldFetchExchangeRates) {
      try {
        const filePath = path.join(
          __dirname,
          'open-exchange-rates.api.mock.json',
        );
        this.updateInProgress = fs.readFile(filePath, 'utf8');
        const data = await this.updateInProgress;
        const parsedData = JSON.parse(data) as OpenExchangeRatesApiResponse;

        this.currencyMap.clear();
        this.baseCurrency = parsedData.base;
        this.currencyMap.set(`${parsedData.base}-${parsedData.base}`, 1);

        for (const [currency, rate] of Object.entries(parsedData.rates)) {
          this.currencyMap.set(`${parsedData.base}-${currency}`, rate);
          this.currencyMap.set(
            `${currency}-${parsedData.base}`,
            Number((1 / rate).toFixed(6)),
          );
        }
      } catch (error) {
        throw new Error(`Error reading file: ${error.message}`);
      } finally {
        this.updateInProgress = undefined;
      }
    } else {
      const url = `https://openexchangerates.org/api/latest.json?app_id=${this.apiKey}`;
      try {
        this.updateInProgress = firstValueFrom(this.httpService.get(url));
        const response = await this.updateInProgress;
        const parsedData = JSON.parse(
          response.data,
        ) as OpenExchangeRatesApiResponse;

        this.currencyMap.clear();
        this.baseCurrency = parsedData.base;
        this.currencyMap.set(`${parsedData.base}-${parsedData.base}`, 1);

        for (const [currency, rate] of Object.entries(parsedData.rates)) {
          this.currencyMap.set(`${parsedData.base}-${currency}`, rate);
          this.currencyMap.set(
            `${currency}-${parsedData.base}`,
            Number((1 / rate).toFixed(6)),
          );
        }
      } catch (error) {
        throw new Error(`Error fetching data: ${error.message}`);
      } finally {
        this.updateInProgress = undefined;
      }
    }
  }

  async convert(from: string, target: string, amount: number): Promise<number> {
    if (this.updateInProgress) {
      await this.updateInProgress;
    }
    if (from === target) {
      return amount;
    } else {
      const fromToBaseRate = this.currencyMap.get(
        `${from}-${this.baseCurrency}`,
      );
      const fromBasetoTargetRate = this.currencyMap.get(
        `${this.baseCurrency}-${target}`,
      );

      if (!fromToBaseRate) {
        throw new BadRequestException(`not supported currency ${from}`);
      }
      if (!fromBasetoTargetRate) {
        throw new BadRequestException(`not supported currency ${target}`);
      }
      const amountInUSD = fromToBaseRate * amount;
      return Number.parseFloat((amountInUSD * fromBasetoTargetRate).toFixed(2));
    }
  }
}
