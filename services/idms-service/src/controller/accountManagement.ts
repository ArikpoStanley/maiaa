import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'tsyringe';

import { AccountManagementService } from '../service/accountManagement.js';
import { ConfirmResetPasswordDTO } from '../dto/confirmResetPassword.js';
import { ForgotPasswordDTO } from '../dto/forgotPassword.js';

@injectable()
export class AccountManagementController {
  constructor(
    @inject('AccountManagementService')
    private service: AccountManagementService
  ) {}

  getAccountById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accountId = req.params.accountId
      const accountInfo = await this.service.getAccountById(accountId)
      if(accountInfo) {
        res.status(200).send(accountInfo)
      } else {
        res.status(404)
      }
    } catch(error) {
      next(error)
    }
  }

  forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const forgotPassowrdData: ForgotPasswordDTO = req.body;
      await this.service.forgotPassword(forgotPassowrdData.email);
      res.status(200).send();
    } catch (error) {
      next(error);
    }
  };

  resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const confirmResetPasswordData: ConfirmResetPasswordDTO = req.body;
      await this.service.resetPassword(confirmResetPasswordData);
      res.status(200).send();
    } catch (error) {
      next(error);
    }
  };
}
