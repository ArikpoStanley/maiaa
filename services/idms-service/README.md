# Identity management service for Maiaa project Testing CI...

```sh
controllers:
    - identity provisioning
        - signUp => for user, not for admin or vendor
        - verifyEmail
    - authentification
        - signIn 
    - account management
        - forgot password 
        - confirm reset password
    - policy enforcement
        - implement on resource server not here??
        - resouce server should call idms-service/verifyAccessToken

    - logout
        - logout route
        - can we implement it just on frontend by using Amplify, or we will need to create API endpoint
    
    - authorization
        - add custom claims to JWT token => try with cognito triggers before adding here
```