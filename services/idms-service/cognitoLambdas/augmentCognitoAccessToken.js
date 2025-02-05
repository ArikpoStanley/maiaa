export const handler = async event => {
  if (
    event.triggerSource === 'TokenGeneration_Authentication' ||
    event.triggerSource === 'TokenGeneration_HostedAuth'
  ) {
    const isAdmin = event.request.userAttributes['custom:isAdmin'];
    const isVendor = event.request.userAttributes['custom:isVendor'];

    event.response.claimsAndScopeOverrideDetails = event.response
      .claimsAndScopeOverrideDetails ?? {
      accessTokenGeneration: undefined
    };

    const isUserNotConfirmed =
      event.request.userAttributes['cognito:user_status'] === 'UNCONFIRMED';
    const isUserNotFinishedRegistration =
      event.request.userAttributes['custom:registrationFinished'] !== 'true';

    const emptyScopesForNotValidUser = [];

    if (isUserNotConfirmed || isUserNotFinishedRegistration) {
      event.response.claimsAndScopeOverrideDetails.accessTokenGeneration = {
        ...event.response.claimsAndScopeOverrideDetails.accessTokenGeneration,
        scopesToSuppress: ['aws.cognito.signin.user.admin'],
        scopesToAdd: emptyScopesForNotValidUser
      };
    } else {
      event.response.claimsAndScopeOverrideDetails.accessTokenGeneration = {
        ...event.response.claimsAndScopeOverrideDetails.accessTokenGeneration,
        scopesToSuppress: ['aws.cognito.signin.user.admin'],
        scopesToAdd: ['meetingroom-service:getOne', 'meetingroom-service:list']
      };

      if (isVendor === 'true') {
        event.response.claimsAndScopeOverrideDetails.accessTokenGeneration = {
          ...event.response.claimsAndScopeOverrideDetails.accessTokenGeneration,
          scopesToAdd: [
            'meetingroom-service:getOne',
            'meetingroom-service:list',
            'meetingroom-service:delete',
            'meetingroom-service:update',
            'meetingroom-service:create'
          ]
        };
      }

      if (isAdmin === 'true') {
        event.response.claimsAndScopeOverrideDetails.accessTokenGeneration = {
          ...event.response.claimsAndScopeOverrideDetails.accessTokenGeneration,
          scopesToAdd: ['meetingroom-service:*', 'idms-service:*'],
          scopesToSuppress: ['aws.cognito.signin.user.admin']
        };
      }
    }
  }
  return event;
};
