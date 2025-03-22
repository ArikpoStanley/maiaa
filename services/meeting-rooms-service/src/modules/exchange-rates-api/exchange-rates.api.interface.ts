export interface ExchangeRateApiInterface {
  convert(from: string, to: string, amount: number): Promise<number>;
}
