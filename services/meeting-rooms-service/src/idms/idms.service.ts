import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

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
    const url = `${this.idmsBaseURL}/verify-access-token`;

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
}
