import { inject, injectable } from 'tsyringe';
import {
  CognitoIdentityProviderClient,
  SignUpResponse,
  InitiateAuthResponse,
  ForgotPasswordResponse,
  SignUpCommand,
  ConfirmSignUpCommand,
  ForgotPasswordCommand,
  ConfirmForgotPasswordCommand,
  InitiateAuthCommand,
  AuthFlowType,
  ResendConfirmationCodeCommand,
  AdminUpdateUserAttributesCommand,
  AdminGetUserCommand,
  ListUsersCommand,
  ListUsersCommandOutput,
  AdminDeleteUserCommand,
  ListUsersRequest
} from '@aws-sdk/client-cognito-identity-provider';
import crypto from 'crypto';

import { Config } from '../config/config.js';
import { IMaiaaMicroserviceLogger } from '../toolbox/logger/IMaiaaMicroserviceLogger.js';
import { CustomError } from '../errors/CustomError.js';
import { ERROR_MESSAGES } from '../constants/error_message_constants.js';
import { FinishSignUpDTO } from '../dto/finishSignUp.js';
import axios from 'axios';
import { PolicyEnforcementService } from './policyEnforcement.js';
import { EXTERNAL_IDP_SIGN_IN_CALLBACK_PATH } from '../constants/authentificationConstants.js';
import { API_PREFIX_V1 } from '../constants/apiConstants.js';
import { UsernamePasswordSignInResponse } from './authentification.js';
import { CacheService } from './cacheService.js';

@injectable()
export class CognitoService {
  private cognitoClient: CognitoIdentityProviderClient;

  constructor(
    @inject(Config) private config: Config,
    @inject('Logger') private logger: IMaiaaMicroserviceLogger,
    @inject('PolicyEnforcementService')
    private policyEnforcementService: PolicyEnforcementService,
    @inject('CacheService') private cacheService: CacheService
  ) {
    this.cognitoClient = new CognitoIdentityProviderClient({
      apiVersion: this.config.cognito.apiVersion,
      region: this.config.cognito.region
    });
  }

  public async getCognitoUserInfo(cognitoUserId: string){

    const cachedCognitoUser = await this.cacheService.get("cognitoUserInfo", cognitoUserId)
    if(cachedCognitoUser) {
      return cachedCognitoUser
    }

    const listUserParams: ListUsersRequest = {
      UserPoolId: this.config.cognito.userPoolId /* required */,
      AttributesToGet: [
        "email",
        "given_name",
        "family_name",
        "custom:image",
        "custom:about"
      ],
      Filter: `sub = "${cognitoUserId}"`,
      Limit: 1
    };

    const listUserCommand = new ListUsersCommand(listUserParams);
    const listUserResponse = await this.cognitoClient.send(listUserCommand);
    
    if(!listUserResponse.Users?.length) {
      throw new Error(`[CognitoService] - getCognitoUserInfo - User not found ${cognitoUserId}`)
    }

    const userProfile = listUserResponse.Users[0]

    if (!userProfile.Enabled) {
      throw new Error("User is not enabled")
    }

    const atributesMap = new Map()
    userProfile.Attributes?.forEach((attributeNameValue)=> {
      atributesMap.set(attributeNameValue.Name, attributeNameValue.Value)
    })

    const accountInfo = {
      id: cognitoUserId,
      firstName: atributesMap.get("given_name"),
      lastName: atributesMap.get("family_name"),
      image: atributesMap.get('custom:image'),
      about: atributesMap.get('custom:about')
    }

    await this.cacheService.set("cognitoUserInfo", cognitoUserId, accountInfo)
    return accountInfo
  }

  public async signUpUser(
    email: string,
    password: string
  ): Promise<UsernamePasswordSignInResponse> {
    const params = {
      ClientId: this.config.cognito.clientId /* required */,
      Password: password /* required */,
      Username: email /* required */,
      SecretHash: this.hashSecret(email),
      UserAttributes: [{ Name: 'custom:registrationFinished', Value: 'false' }]
    };

    try {
      const signUpCommand: SignUpCommand = new SignUpCommand(params);
      const data: SignUpResponse = await this.cognitoClient.send(signUpCommand);

      this.logger.info(
        `Sign up successfully for user with id(sub)${data.UserSub}`
      );
      return {
        nextStep: 'confirmEmail'
      };
    } catch (error) {
      if ((error as Error).name === 'UsernameExistsException') {
        return this.signInUser(email, password);
      } else {
        this.logger.error('Sign up failed');
        throw new CustomError(ERROR_MESSAGES.SIGN_UP, [
          (error as Error).message
        ]);
      }
    }
  }

  public async signInUser(
    email: string,
    password: string
  ): Promise<UsernamePasswordSignInResponse> {
    const params = {
      AuthFlow: 'USER_PASSWORD_AUTH' as AuthFlowType /* required */,
      ClientId: this.config.cognito.clientId /* required */,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
        SECRET_HASH: this.hashSecret(email)
      }
    };

    try {
      const signInCommand = new InitiateAuthCommand(params);
      const data: InitiateAuthResponse =
        await this.cognitoClient.send(signInCommand);

      const getUserParams = {
        UserPoolId: this.config.cognito.userPoolId /* required */,
        Username: email /* required */
      };

      const getUserCommand = new AdminGetUserCommand(getUserParams);
      const userProfile = await this.cognitoClient.send(getUserCommand);

      if (!userProfile.Enabled) {
        return {
          nextStep: 'userDisabled'
        };
      }

      const isEmailVerified = userProfile.UserAttributes?.filter(
        userAttribute => userAttribute.Name === 'email_verified'
      );
      if (
        !isEmailVerified ||
        isEmailVerified.length !== 1 ||
        isEmailVerified[0].Value !== 'true'
      ) {
        return {
          nextStep: 'confirmEmail'
        };
      }
      const registrationFinishedAttribute = userProfile.UserAttributes?.filter(
        userAttribute => userAttribute.Name === 'custom:registrationFinished'
      );
      if (
        !registrationFinishedAttribute ||
        registrationFinishedAttribute.length !== 1 ||
        registrationFinishedAttribute[0].Value !== 'true'
      ) {
        return {
          nextStep: 'finishSignUp'
        };
      }

      this.logger.info(`sign in successfull for ${email}`);
      return {
        nextStep: 'loggedIn',
        tokens: {
          accessToken: data.AuthenticationResult?.AccessToken as string,
          idToken: data.AuthenticationResult?.IdToken as string,
          tokenType: data.AuthenticationResult?.TokenType as string
        }
      };
    } catch (error) {
      if ((error as Error).name === 'UserNotConfirmedException') {
        return {
          nextStep: 'confirmEmail'
        };
      }

      this.logger.error('failed sign in');
      throw new CustomError(ERROR_MESSAGES.SIGN_IN, [(error as Error).message]);
    }
  }

  public getSignInExternalLink(idpName: string): string {
    const clientAppHostedUI = this.getAWSCognitoClientAppHostedUIUrl();
    const redirectUri = this.getExternalIdpRedirectUrl();
    const queryParams = `identity_provider=${idpName}&redirect_uri=${redirectUri}&response_type=CODE&client_id=${this.config.cognito.clientId}&scope=email%20openid%20profile`;
    const redirectURL = `${clientAppHostedUI}/authorize?${queryParams}`;
    return redirectURL;
  }

  public async signInWithExternalIdp(grantCode: string) {
    const clientAppHostedUI = this.getAWSCognitoClientAppHostedUIUrl();
    const oAuthTokenEndpoint = `${clientAppHostedUI}/token`;
    const redirectUri = this.getExternalIdpRedirectUrl();

    const params = new URLSearchParams({
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
      code: grantCode
    });

    // Perform the Axios POST request to get ID token, accessToken from cognito
    try {
      const response = await axios.post(oAuthTokenEndpoint, params.toString(), {
        headers: {
          Authorization: this.getAuthorizationHeader(),
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      // check if custom:registrationFinished is present and it is set to true...
      const decodedJwt = this.policyEnforcementService.decodeToken(
        response.data.access_token
      );
      const username = decodedJwt.payload.sub;
      const getUserParams = {
        UserPoolId: this.config.cognito.userPoolId /* required */,
        Username: username as string /* required */
      };
      const updateExternalUsers = {
        UserPoolId: this.config.cognito.userPoolId /* required */,
        Username: username as string /* required */,
        SecretHash: this.hashSecret(username as string),
        UserAttributes: [
          { Name: 'custom:registrationFinished', Value: false.toString() },
          { Name: 'custom:isAdmin', Value: false.toString() },
          { Name: 'custom:isVendor', Value: false.toString() }
        ]
      };

      const getUserCommand = new AdminGetUserCommand(getUserParams);
      const userProfile = await this.cognitoClient.send(getUserCommand);

      if (!userProfile) {
        throw new CustomError(ERROR_MESSAGES.VERIFY_EMAIL, [
          'can not finish sign in since user not found'
        ]);
      }

      // If user didn't completed registration flow add default values to new cognito user and throw error
      // so Frontend can redirect him to finish signUp page
      const registrationFinishedAttribute = userProfile.UserAttributes?.filter(
        userAttribute => userAttribute.Name === 'custom:registrationFinished'
      );
      if (
        !registrationFinishedAttribute ||
        registrationFinishedAttribute.length !== 1 ||
        registrationFinishedAttribute[0].Value !== 'true'
      ) {
        const command = new AdminUpdateUserAttributesCommand(
          updateExternalUsers
        );
        await this.cognitoClient.send(command);

        return {
          nextStep: 'finishSignUp',
          tokens: response.data
        };
      }

      this.logger.info('Success:', response.data);

      return {
        nextStep: 'homePage',
        tokens: response.data
      };
    } catch (error) {
      this.logger.error('failed sign in');
      throw new CustomError(ERROR_MESSAGES.SIGN_IN, [(error as Error).message]);
    }
  }

  public async confirmSignUp(email: string, code: string): Promise<void> {
    const params = {
      ClientId: this.config.cognito.clientId,
      ConfirmationCode: code,
      Username: email,
      SecretHash: this.hashSecret(email)
    };

    try {
      const command = new ConfirmSignUpCommand(params);
      await this.cognitoClient.send(command);

      this.logger.info('sign up confirmed');
    } catch (error) {
      this.logger.error('sign up confirmation failed');
      throw new CustomError(ERROR_MESSAGES.SIGN_UP_CONFIRMATION, [
        (error as Error).message
      ]);
    }
  }

  public async resentVerificationEmail(email: string): Promise<void> {
    const params = {
      ClientId: this.config.cognito.clientId,
      Username: email,
      SecretHash: this.hashSecret(email)
    };

    try {
      const command = new ResendConfirmationCodeCommand(params);
      await this.cognitoClient.send(command);

      this.logger.info(`Email verification code resent ${email}`);
    } catch (error) {
      this.logger.error('resent verification email failed');
      throw new CustomError(ERROR_MESSAGES.RESENT_VERIFY_EMAIL, [
        (error as Error).message
      ]);
    }
  }

  public async forgotPassword(email: string): Promise<void> {
    const params = {
      ClientId: this.config.cognito.clientId /* required */,
      Username: email /* required */,
      SecretHash: this.hashSecret(email)
    };

    try {
      const command = new ForgotPasswordCommand(params);
      const data: ForgotPasswordResponse =
        await this.cognitoClient.send(command);

      this.logger.info('forgot password email sent', data);
    } catch (error) {
      this.logger.error('forgot password failed');
      throw new CustomError(ERROR_MESSAGES.FORGOT_PASSWORD, [
        (error as Error).message
      ]);
    }
  }

  public async confirmNewPassword(
    email: string,
    password: string,
    code: string
  ): Promise<void> {
    const params = {
      ClientId: this.config.cognito.clientId /* required */,
      ConfirmationCode: code /* required */,
      Password: password /* required */,
      Username: email /* required */,
      SecretHash: this.hashSecret(email)
    };

    try {
      const command = new ConfirmForgotPasswordCommand(params);
      await this.cognitoClient.send(command);

      this.logger.info('new password confirmed');
    } catch (error) {
      this.logger.error('new password not confirmed');
      throw new CustomError(ERROR_MESSAGES.RESET_PASSWORD, [
        (error as Error).message
      ]);
    }
  }

  public async finishSignUp(payload: FinishSignUpDTO): Promise<void> {
    const getUserParams = {
      UserPoolId: this.config.cognito.userPoolId /* required */,
      Username: payload.email /* required */
    };
    const finishSignUpParams = {
      UserPoolId: this.config.cognito.userPoolId /* required */,
      Username: payload.email /* required */,
      SecretHash: this.hashSecret(payload.email),
      UserAttributes: [
        { Name: 'custom:registrationFinished', Value: true.toString() },
        { Name: 'given_name', Value: payload.firstName },
        { Name: 'family_name', Value: payload.lastName }
      ]
    };

    if (payload.company != null && payload.company != undefined) {
      finishSignUpParams.UserAttributes.push({
        Name: 'custom:company',
        Value: payload.company
      });
    }

    if (payload.phoneNumber != null && payload.phoneNumber != undefined) {
      finishSignUpParams.UserAttributes.push({
        Name: 'phone_number',
        Value: payload.phoneNumber
      });
    }


    try {
      const getUserCommand = new AdminGetUserCommand(getUserParams);
      const userProfile = await this.cognitoClient.send(getUserCommand);

      if (!userProfile.Enabled) {
        throw new CustomError(ERROR_MESSAGES.VERIFY_EMAIL, [
          'can not finish sign up before email is verified'
        ]);
      }

      const registrationFinishedAttribute = userProfile.UserAttributes?.filter(
        userAttribute => userAttribute.Name === 'custom:registrationFinished'
      );
      if (
        !registrationFinishedAttribute ||
        registrationFinishedAttribute.length !== 1 ||
        registrationFinishedAttribute[0].Value !== 'false'
      ) {
        throw new CustomError(ERROR_MESSAGES.FINISH_SIGN_UP, [
          'sign up finish process already done'
        ]);
      }

      const command = new AdminUpdateUserAttributesCommand(finishSignUpParams);
      await this.cognitoClient.send(command);
      this.logger.info(`sign up finished successfully for ${payload.email}`);
    } catch (error) {
      this.logger.error('finish signup failed');
      throw new CustomError(ERROR_MESSAGES.FINISH_SIGN_UP, [
        (error as Error).message
      ]);
    }
  }

  wait(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async cleanUpNotVerifiedUsers() {
    let paginationToken: string | undefined;
    let firstIteration = true;
    try {
      // eslint-disable-next-line no-constant-condition
      const deleteUsersCommands: AdminDeleteUserCommand[] = [];
      while (true) {
        const input = {
          AttributesToGet: ['email', 'sub', 'custom:registrationFinished'],
          Limit: 60,
          paginationToken,
          UserPoolId: this.config.cognito.userPoolId
        };
        const command = new ListUsersCommand(input);

        const response: ListUsersCommandOutput =
          await this.cognitoClient.send(command);

        paginationToken = response.PaginationToken;
        if (!paginationToken && !firstIteration) {
          break;
        }
        firstIteration = false;

        const users = response.Users;

        if (!users || users.length < 1) {
          break;
        }

        for (const user of users) {
          const currentDate = new Date();

          // Subtract 1 hour (60mins * 60 * 1000 milliseconds)
          const currentDateMinusFourHours = new Date(
            currentDate.getTime() -
              this.config.unverifiedUserCleanUpLifeTime * 60 * 1000
          );

          const isUserCreatedBeforeOneHour = user.UserCreateDate
            ? user.UserCreateDate.getTime() <=
              currentDateMinusFourHours.getTime()
            : true;

          const isUserFinishedRegistration = user.Attributes?.find(
            atribure => atribure.Name == 'custom:registrationFinished'
          )?.Value;
          if (
            isUserCreatedBeforeOneHour &&
            (!isUserFinishedRegistration ||
              isUserFinishedRegistration !== 'true')
          ) {
            const deleteCommandInput = {
              UserPoolId: this.config.cognito.userPoolId,
              Username: user.Username
            };
            const deleteUserCommand = new AdminDeleteUserCommand(
              deleteCommandInput
            );
            deleteUsersCommands.push(deleteUserCommand);
          }
        }
      }

      for (const deleteUserCommand of deleteUsersCommands) {
        //TODO: need back of strategy or way to send multiple commands and once to prevent hitting AWS Cognito rate limit for this API
        await this.cognitoClient.send(deleteUserCommand);
        await this.wait(200);
      }
    } catch (error) {
      this.logger.error('finish signup failed');
      throw new CustomError(ERROR_MESSAGES.FINISH_SIGN_UP, [
        (error as Error).message
      ]);
    }
  }

  private hashSecret(email: string): string {
    return crypto
      .createHmac('SHA256', this.config.cognito.clientSecret)
      .update(email + this.config.cognito.clientId)
      .digest('base64');
  }

  private getAuthorizationHeader(): string {
    const credentials = `${this.config.cognito.clientId}:${this.config.cognito.clientSecret}`;
    const base64EncodedCredentials =
      Buffer.from(credentials).toString('base64');

    return `Basic ${base64EncodedCredentials}`;
  }

  private getAWSCognitoClientAppHostedUIUrl(): string {
    return `${this.config.cognito.userPoolDomain}/oauth2`;
  }

  private getExternalIdpRedirectUrl(): string {
    return `${this.config.callback.host}:${this.config.callback.port}${API_PREFIX_V1}${EXTERNAL_IDP_SIGN_IN_CALLBACK_PATH}`;
  }
}
