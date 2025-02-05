import { inject, injectable } from 'tsyringe';

import { SignInRequestDTO } from '../dto/signIn.js';
import { CognitoService } from './cognitoService.js';
import { SignInResponseDTO } from '../dto/signInResponse.js';

export interface UsernamePasswordSignInResponse {
  nextStep: 'userDisabled' | 'confirmEmail' | 'finishSignUp' | 'loggedIn';
  tokens?: { accessToken: string; idToken: string; tokenType: string };
}

@injectable()
export class AuthentificationService {
  constructor(
    @inject('CognitoService')
    private cognitoService: CognitoService
  ) {}

  async signIn(
    signUpDto: SignInRequestDTO
  ): Promise<UsernamePasswordSignInResponse> {
    return await this.cognitoService.signInUser(
      signUpDto.email,
      signUpDto.password
    );
  }

  getSignInExternalIdp(idp: string): string {
    return this.cognitoService.getSignInExternalLink(idp);
  }

  async signInWithExternalIdp(grantCode: string): Promise<SignInResponseDTO> {
    const cognitoSignInpResponse =
      await this.cognitoService.signInWithExternalIdp(grantCode);

    if (cognitoSignInpResponse.nextStep === 'finishSignUp') {
      return {
        accessToken: undefined,
        idToken: cognitoSignInpResponse.tokens.id_token,
        tokenType: cognitoSignInpResponse.tokens.token_type
      };
    }

    return {
      accessToken: cognitoSignInpResponse.tokens.access_token,
      idToken: cognitoSignInpResponse.tokens.id_token,
      tokenType: cognitoSignInpResponse.tokens.token_type
    };
  }
}
