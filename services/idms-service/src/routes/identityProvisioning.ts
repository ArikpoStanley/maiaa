import { Router } from 'express';
import { container } from 'tsyringe';
import { IdentityProvisioningController } from '../controller/identityProvisioning.js';
import { validateDTO } from '../middleware/validateDTO.js';
import { SignUpRequestDTO } from '../dto/signUp.js';
import { SignUpConfirmDTO } from '../dto/confirmSignUp.js';
import { ResendVerificationCodeDTO } from '../dto/resendVerificationCode.js';
import { FinishSignUpDTO } from '../dto/finishSignUp.js';

const getRoutes = () => {
  const controller: IdentityProvisioningController =
    container.resolve<IdentityProvisioningController>(
      'IdentityProvisioningController'
    );
  const router = Router();

  router.post('/sign-up', validateDTO(SignUpRequestDTO), controller.signUp);
  router.post(
    '/verify-email',
    validateDTO(SignUpConfirmDTO),
    controller.verifyEmail
  );
  router.post(
    '/resend-confirmation-code',
    validateDTO(ResendVerificationCodeDTO),
    controller.resendVerificationEmail
  );
  router.post(
    '/finish-sign-up',
    validateDTO(FinishSignUpDTO),
    controller.finishSignUp
  );

  return router;
};

export { getRoutes };
