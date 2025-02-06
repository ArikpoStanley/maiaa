import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'tsyringe';

import {
  AuthentificationService,
  UsernamePasswordSignInResponse
} from '../service/authentification.js';
import { SignInRequestDTO } from '../dto/signIn.js';
import { SignInExternalIdpDTO } from '../dto/signInExternalIdPDto.js';
import { Config } from '../config/config.js';

@injectable()
export class AuthentificationController {
  constructor(
    @inject('AuthentificationService')
    private service: AuthentificationService,
    @inject(Config)
    private config: Config
  ) {}

  signIn = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const signInData: SignInRequestDTO = req.body;
      const signInResponse: UsernamePasswordSignInResponse =
        await this.service.signIn(signInData);

      if (signInResponse.nextStep === 'loggedIn') {
        return res.status(200).json(signInResponse.tokens);
      } else {
        const notAuthorizedPayload = {
          nextStep: signInResponse.nextStep,
          email: signInData.email
        };
        return res.status(401).json(notAuthorizedPayload);
      }
    } catch (error) {
      next(error);
    }
  };

  signInWithExternalIdp = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const payload: SignInExternalIdpDTO = req.body as SignInExternalIdpDTO;
      const externalIdpUrl = this.service.getSignInExternalIdp(payload.idp);
      res.status(200).json({ redirectUrl: externalIdpUrl });
    } catch (error) {
      next(error);
    }
  };

  signInWithExternalIdpCallack = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      if (req.query.error_description) {
        const url = `${this.config.client.host}:${this.config.client.port}`;
        return res.redirect(url);
      }
      if (req.query.code) {
        const grantCode = req.query.code as string;
        const tokens = await this.service.signInWithExternalIdp(grantCode);
        let url = `${this.config.client.host}:${this.config.client.port}?type=finish-signing-up&idToken=${encodeURIComponent(tokens.idToken || '')}`;
        if (tokens.accessToken) {
          url = `${this.config.client.host}:${this.config.client.port}?accessToken=${encodeURIComponent(tokens.accessToken || '')}&idToken=${encodeURIComponent(tokens.idToken || '')}`;
        }
        return res.redirect(url);
      }
      return res.status(401);
    } catch (error) {
      next(error);
    }
  };
}
