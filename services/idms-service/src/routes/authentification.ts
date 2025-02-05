import { Router } from 'express';
import { container } from 'tsyringe';
import { AuthentificationController } from '../controller/authentification.js';
import { validateDTO } from '../middleware/validateDTO.js';
import { SignInRequestDTO } from '../dto/signIn.js';
import { SignInExternalIdpDTO } from '../dto/signInExternalIdPDto.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { EXTERNAL_IDP_SIGN_IN_CALLBACK_PATH } from '../constants/authentificationConstants.js';

const getRoutes = () => {
  const controller: AuthentificationController =
    container.resolve<AuthentificationController>('AuthentificationController');
  const router = Router();

  router.post('/sign-in', validateDTO(SignInRequestDTO), controller.signIn);

  router.get('/login-page', (_reg, response) => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    response.sendFile(path.join(__dirname, 'public', 'login.html'));
  });

  router.post(
    '/sign-in-external-idp',
    validateDTO(SignInExternalIdpDTO),
    controller.signInWithExternalIdp
  );

  router.get(
    EXTERNAL_IDP_SIGN_IN_CALLBACK_PATH,
    controller.signInWithExternalIdpCallack
  );

  return router;
};

export { getRoutes };
