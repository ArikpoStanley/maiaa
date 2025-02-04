## Overview

- this is AWS Lambda for AWS Cognito message triggers

- we are using `email-templates` package and `babel transpajler` to make `static html pages` from `react components`

- we have implemented two templates for two events:
    - for `CustomMessage_ForgotPassword` event we use `MaiaaConfirmEmail`
    - for `CustomMessage_SignUp` event we use `MaiaaConfirmEmail`

- this lambda is `deployed as docker image` since it is bigger then allowed for zip upload

## Develop instructions

- `npm run dev` command will generate `static html template` in file `livedemo.html` based on selected template in `src/dev.ts` file
    - you should run this command so you can see how `generated html code` will look from `email template`

## Deploy instructions

- `npm run deploy-to-ecr` when you are satisfied with your changes and new docker image will be uploaded to ecs
- go to AWS Lambda `customizeCognitoMessages2` and click `deploy new image`. In following steps you should choose latest docker image for this lambda
