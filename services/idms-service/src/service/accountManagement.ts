import { inject, injectable } from 'tsyringe';

import { ConfirmResetPasswordDTO } from '../dto/confirmResetPassword.js';
import { CustomError } from '../errors/CustomError.js';
import { ERROR_MESSAGES } from '../constants/error_message_constants.js';
import { CognitoService } from './cognitoService.js';

@injectable()
export class AccountManagementService {
  constructor(
    @inject('CognitoService')
    private cognitoService: CognitoService
  ) {}

  async forgotPassword(email: string): Promise<undefined> {
    try {
      await this.cognitoService.forgotPassword(email);
    } catch (error) {
      const message = (error as Error).message;
      throw new CustomError(ERROR_MESSAGES.FORGOT_PASSWORD, [message]);
    }
  }

  async resetPassword(
    confirmResetPasswordDTO: ConfirmResetPasswordDTO
  ): Promise<undefined> {
    try {
      await this.cognitoService.confirmNewPassword(
        confirmResetPasswordDTO.email,
        confirmResetPasswordDTO.password,
        confirmResetPasswordDTO.code
      );
    } catch (error) {
      const message = (error as Error).message;
      throw new CustomError(ERROR_MESSAGES.RESET_PASSWORD, [message]);
    }
  }

  async cleanUpNotVerifiedUsers() {
    try {
      await this.cognitoService.cleanUpNotVerifiedUsers();
    } catch (error) {
      const message = (error as Error).message;
      throw new CustomError(ERROR_MESSAGES.RESET_PASSWORD, [message]);
    }
  }

  async getAccountById(accountId: string) {
    try {
      const accountInfo = await this.cognitoService.getCognitoUserInfo(accountId);
      return accountInfo
    } catch (error) {
      const message = (error as Error).message;
      throw new CustomError(ERROR_MESSAGES.GET_ACCOUNT_INFO, [message]);
    }
  }
}
