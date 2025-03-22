import { HttpService } from '@nestjs/axios';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { AccountInfo } from './idms.response.types';

@Injectable()
export class IDMSService {
  idmsBaseURL: string | undefined;
  
  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    this.idmsBaseURL = this.configService.get('IDMS_BASE_URL');
  }

  async verifyToken(jwtToken: string) {
    const url = `${this.idmsBaseURL}/api/v1/verify-access-token`;

    try {
      const response = await firstValueFrom(
        this.httpService.post(url, { token: jwtToken }),
      );
      if (response.status === 200) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      throw new Error(
        `[IDMSService] verifyToken failed with message: ${error.message}`,
      );
    }
  }

  async getAccountById(accountId: string): Promise<AccountInfo> {
    const url = `${this.idmsBaseURL}/api/v1/account/${accountId}`;

    try {
      const response = await firstValueFrom(this.httpService.get(url));
      if (response.status === 200) {
        return response.data;
      } else {
        throw new NotFoundException(`account with ${accountId} is not found`);
      }
    } catch (error) {
      throw new Error(
        `[IDMSService] getAccountById failed with message: ${error.message}`,
      );
    }
  }
}
