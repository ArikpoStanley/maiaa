import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'tsyringe';

import { IdentityProvisioningService } from '../service/identityProvisioningService.js';
import { SignUpRequestDTO } from '../dto/signUp.js';
import { SignUpConfirmDTO } from '../dto/confirmSignUp.js';
import { ResendVerificationCodeDTO } from '../dto/resendVerificationCode.js';
import { FinishSignUpDTO } from '../dto/finishSignUp.js';

@injectable()
export class IdentityProvisioningController {
  constructor(
    @inject('IdentityProvisioningService')
    private service: IdentityProvisioningService
  ) {}

  signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const signUpData: SignUpRequestDTO = req.body;
      const signUpResponse = await this.service.signUp(signUpData);

      const nextStepPayload = {
        nextStep: signUpResponse.nextStep,
        email: signUpData.email
      };

      return res.status(200).json(nextStepPayload);
    } catch (error) {
      next(error);
    }
  };

  verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const verifyEmailData: SignUpConfirmDTO = req.body;
      await this.service.verifyEmail(verifyEmailData);
      res.status(200).send();
    } catch (error) {
      next(error);
    }
  };

  resendVerificationEmail = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const resendConfirmationCode: ResendVerificationCodeDTO = req.body;
      await this.service.resentVerificationEmail(resendConfirmationCode.email);
      res.status(200).send();
    } catch (error) {
      next(error);
    }
  };

  finishSignUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const finishSignUpPayload: FinishSignUpDTO = req.body;
      await this.service.finishSignUp(finishSignUpPayload);
      res.status(200).send();
    } catch (error) {
      next(error);
    }
  };
}
