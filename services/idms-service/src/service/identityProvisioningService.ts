import { inject, injectable } from 'tsyringe';

import { SignUpRequestDTO } from '../dto/signUp.js';
import { SignUpConfirmDTO } from '../dto/confirmSignUp.js';
import { FinishSignUpDTO } from '../dto/finishSignUp.js';

import { CognitoService } from './cognitoService.js';
import { UsernamePasswordSignInResponse } from './authentification.js';

@injectable()
export class IdentityProvisioningService {
  constructor(
    @inject('CognitoService')
    private cognitoService: CognitoService
  ) {}

  async signUp(
    signUpDto: SignUpRequestDTO
  ): Promise<UsernamePasswordSignInResponse> {
    return await this.cognitoService.signUpUser(
      signUpDto.email,
      signUpDto.password
    );
  }

  async verifyEmail(confirmDto: SignUpConfirmDTO): Promise<void> {
    await this.cognitoService.confirmSignUp(confirmDto.email, confirmDto.code);
  }

  async resentVerificationEmail(email: string): Promise<void> {
    await this.cognitoService.resentVerificationEmail(email);
  }

  async finishSignUp(finishSignUpDto: FinishSignUpDTO): Promise<void> {
    await this.cognitoService.finishSignUp(finishSignUpDto);
  }
}
