import { Router } from 'express';
import { container } from 'tsyringe';
import { PolicyEnforcementController } from '../controller/policyEnforcement.js';
import { validateDTO } from '../middleware/validateDTO.js';
import { VerifyTokenDTO } from '../dto/verifyToken.js';

const getRoutes = () => {
  const controller: PolicyEnforcementController =
    container.resolve<PolicyEnforcementController>(
      'PolicyEnforcementController'
    );
  const router = Router();

  router.post(
    '/verify-access-token',
    validateDTO(VerifyTokenDTO),
    controller.verifyAccessToken
  );

  return router;
};

export { getRoutes };
