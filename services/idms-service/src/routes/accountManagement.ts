import { Router } from 'express';
import { container } from 'tsyringe';
import { AccountManagementController } from '../controller/accountManagement.js';
import { validateDTO } from '../middleware/validateDTO.js';
import { ConfirmResetPasswordDTO } from '../dto/confirmResetPassword.js';
import { ForgotPasswordDTO } from '../dto/forgotPassword.js';

const getRoutes = () => {
  const controller: AccountManagementController =
    container.resolve<AccountManagementController>(
      'AccountManagementController'
    );
  const router = Router();

  router.get('/account/:accountId', controller.getAccountById)

  router.post(
    '/forgot-password',
    validateDTO(ForgotPasswordDTO),
    controller.forgotPassword
  );

  router.post(
    '/reset-password',
    validateDTO(ConfirmResetPasswordDTO),
    controller.resetPassword
  );

  return router;
};

export { getRoutes };
