import '@babel/register'; // Required to enable Babel in Node.js
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import MaiaaConfirmEmail from './MaiaaConfirmEmailTemplate';
import MaiaaResetPasswordEmail from './MaiaaResetPasswordTemplate';

const generateConfirmationEmail = (validationCode: string) => {
  return renderToStaticMarkup(
    React.createElement(MaiaaConfirmEmail, { validationCode })
  );
};

const generateResetPasswordEmail = (resetLink: string) => {
  return renderToStaticMarkup(
    React.createElement(MaiaaResetPasswordEmail, { resetLink })
  );
};

export const handler = async (event: any) => {
  if (
    event.triggerSource === 'CustomMessage_SignUp' ||
    event.triggerSource === 'CustomMessage_ResendCode'
  ) {
    const message = generateConfirmationEmail(event.request.codeParameter);
    event.response.emailMessage = message;
    event.response.emailSubject = 'Confirm your email address - maiaa';
  }

  if (event.triggerSource === 'CustomMessage_ForgotPassword') {
    const email = event.request.userAttributes.email;
    const code = event.request.codeParameter;
    const frontendURL = process.env.FRONTEND_URL || 'http://localhost:3000';
    const resetLink = `${frontendURL}/?type=update-password&email=${email}&code=${code}`;
    const message = generateResetPasswordEmail(resetLink);

    event.response.emailMessage = message;
    event.response.emailSubject = 'Reset your password - maiaa';
  }

  return event;
};
