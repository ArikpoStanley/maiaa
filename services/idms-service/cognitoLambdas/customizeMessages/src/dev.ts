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

console.log(generateConfirmationEmail('463644'));
// console.log(generateResetPasswordEmail('463644'));
