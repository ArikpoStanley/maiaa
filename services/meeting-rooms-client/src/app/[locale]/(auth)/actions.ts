'use server';

const createApiRequest = async (path: string, formData: FormData) => {
  const BASE_URL = process.env.IDMS_BASE_URL;

  const data = Object.fromEntries(formData);

  return fetch(`${BASE_URL}/${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    method: 'POST',
    body: JSON.stringify(data)
  });
};

export const signIn = async (formData: FormData) => {
  try {
    const request = await createApiRequest('sign-in', formData);
    return await request.json();
  } catch (error) {
    return { details: ['Something went wrong'] };
  }
};

export const signInWithExternalIdp = async (formData: FormData) => {
  try {
    const request = await createApiRequest('sign-in-external-idp', formData);
    return await request.json();
  } catch (error) {
    return { details: ['Something went wrong'] };
  }
};

export const signUp = async (formData: FormData) => {
  try {
    const request = await createApiRequest('sign-up', formData);
    return await request.json();
  } catch (error) {
    return { details: ['Something went wrong'] };
  }
};

export const forgotPassword = async (formData: FormData) => {
  try {
    const request = await createApiRequest('forgot-password', formData);
    return request.ok ? 'Forgot password successful' : await request.json();
  } catch (error) {
    return { details: ['Something went wrong'] };
  }
};

export const resetPassword = async (formData: FormData) => {
  try {
    const request = await createApiRequest('reset-password', formData);
    return request.ok ? 'Reset password successful' : await request.json();
  } catch (error) {
    return { details: ['Something went wrong'] };
  }
};

export const verifyEmail = async (formData: FormData) => {
  try {
    const request = await createApiRequest('verify-email', formData);
    return request.ok ? 'Email successfully verified' : await request.json();
  } catch (error) {
    return { details: ['Something went wrong'] };
  }
};

export const resendVerificationCode = async (formData: FormData) => {
  try {
    const request = await createApiRequest('resend-confirmation-code', formData);
    return request.ok ? 'Verification code resent' : await request.json();
  } catch (error) {
    return { details: ['Something went wrong'] };
  }
};

export const finishSignUp = async (formData: FormData) => {
  try {
    const request = await createApiRequest('finish-sign-up', formData);
    return request.ok ? 'Sign up finished successfully' : await request.json();
  } catch (error) {
    return { details: ['Something went wrong'] };
  }
};
