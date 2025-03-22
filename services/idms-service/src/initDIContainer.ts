import { Lifecycle, container } from 'tsyringe';

import { Config } from './config/config.js';
import { initLogger } from './toolbox/logger/index.js';
import { CognitoService } from './service/cognitoService.js';
import { AccountManagementService } from './service/accountManagement.js';
import { AuthentificationService } from './service/authentification.js';
import { IdentityProvisioningService } from './service/identityProvisioningService.js';
import { PolicyEnforcementService } from './service/policyEnforcement.js';
import { AccountManagementController } from './controller/accountManagement.js';
import { AuthentificationController } from './controller/authentification.js';
import { IdentityProvisioningController } from './controller/identityProvisioning.js';
import { PolicyEnforcementController } from './controller/policyEnforcement.js';
import { CronManager } from './cron/cronManager.js';
import { CacheService } from './service/cacheService.js';

export const initDIContainer = async () => {
  const config = container.resolve(Config);
  const logger = initLogger(config);

  container.register('Logger', {
    useValue: logger
  });

  container.register(
    'CognitoService',
    {
      useClass: CognitoService
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );
  container.register(
    'AccountManagementService',
    {
      useClass: AccountManagementService
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    'AuthentificationService',
    {
      useClass: AuthentificationService
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    'IdentityProvisioningService',
    {
      useClass: IdentityProvisioningService
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    'PolicyEnforcementService',
    {
      useClass: PolicyEnforcementService
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    'AccountManagementController',
    {
      useClass: AccountManagementController
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    'AuthentificationController',
    {
      useClass: AuthentificationController
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    'IdentityProvisioningController',
    {
      useClass: IdentityProvisioningController
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    'PolicyEnforcementController',
    {
      useClass: PolicyEnforcementController
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    'CronManager',
    {
      useClass: CronManager
    },
    {
      lifecycle: Lifecycle.Singleton
    }
  );

  container.register(
    "CacheService",
    {
      useClass: CacheService
    }, {
      lifecycle: Lifecycle.Singleton
    }
  )


};
