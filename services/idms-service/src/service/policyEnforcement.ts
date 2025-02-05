import { inject, injectable } from 'tsyringe';
import jwkToPem from 'jwk-to-pem';
import jwt, { Jwt, VerifyErrors } from 'jsonwebtoken';
import fetch from 'node-fetch';

import { Config } from '../config/config.js';
import { IMaiaaMicroserviceLogger } from '../toolbox/logger/IMaiaaMicroserviceLogger.js';
import { CustomError } from '../errors/CustomError.js';
import { ERROR_MESSAGES } from '../constants/error_message_constants.js';

type Key = {
  kid: string;
  n: string;
  e: string;
  kty: 'RSA';
};

@injectable()
export class PolicyEnforcementService {
  pems: { [key: string]: string } = {};

  constructor(
    @inject(Config) private config: Config,
    @inject('Logger') private logger: IMaiaaMicroserviceLogger
  ) {
    this.setUp();
  }

  decodeToken(token: string): jwt.Jwt {
    if (!token) {
      throw new CustomError(ERROR_MESSAGES.VERIFY_ACCESS_TOKEN);
    }

    const decodedJwt: Jwt | null = jwt.decode(token, { complete: true });
    if (decodedJwt === null) {
      throw new CustomError(ERROR_MESSAGES.VERIFY_ACCESS_TOKEN);
    }
    return decodedJwt;
  }

  verifyAccessToken(token: string): void {
    const decodedJwt = this.decodeToken(token);
    const kid = decodedJwt.header.kid;
    const pem = this.pems[kid!];
    if (!pem) {
      throw new CustomError(ERROR_MESSAGES.VERIFY_ACCESS_TOKEN);
    }
    jwt.verify(
      token,
      pem,
      function (err: VerifyErrors | null, _payload: unknown) {
        if (err) {
          throw new CustomError(ERROR_MESSAGES.VERIFY_ACCESS_TOKEN);
        }
      }
    );
  }

  private async setUp() {
    const URL = `https://cognito-idp.${this.config.cognito.region}.amazonaws.com/${this.config.cognito.userPoolId}/.well-known/jwks.json`;

    try {
      const response = await fetch(URL);
      if (response.status !== 200) {
        throw new CustomError({
          message: 'can not fetch JWKs from Cognito',
          status: 500
        });
      }
      const data = await response.json();
      const { keys } = data as { keys: Key[] };
      for (let i = 0; i < keys.length; i++) {
        const key_id = keys[i].kid;
        const modulus = keys[i].n;
        const exponent = keys[i].e;
        const key_type = keys[i].kty;
        const jwk = { kty: key_type, n: modulus, e: exponent };
        const pem = jwkToPem(jwk);
        this.pems[key_id] = pem;
      }
    } catch (_error) {
      this.logger.error('Error! Unable to download JWKs');
      throw new CustomError({
        message: 'Error! Unable to download JWKs',
        status: 500
      });
    }
  }
}
