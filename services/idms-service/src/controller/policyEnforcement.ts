import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'tsyringe';

import { PolicyEnforcementService } from '../service/policyEnforcement.js';
import { VerifyTokenDTO } from '../dto/verifyToken.js';

@injectable()
export class PolicyEnforcementController {
  constructor(
    @inject('PolicyEnforcementService')
    private service: PolicyEnforcementService
  ) {}

  verifyAccessToken = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const tokenData: VerifyTokenDTO = req.body;
      this.service.verifyAccessToken(tokenData.token);
      res.status(200).send();
    } catch (error) {
      next(error);
    }
  };
}
