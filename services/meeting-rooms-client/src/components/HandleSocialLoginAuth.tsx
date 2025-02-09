'use client';

import { useContext, useEffect } from 'react';
import { AuthenticationContext } from '@/providers/AuthenticationProvider';
import { useRouter } from 'next/navigation';

interface IProps {
  accessToken: string;
  idToken: string;
}

export const HandleSocialLoginAuth = ({ accessToken, idToken }: IProps) => {
  const { login } = useContext(AuthenticationContext);
  const router = useRouter();
  const routeToRedirect = localStorage.getItem('currentRoute') || '/';
  console.log('deployment')

  useEffect(() => {
    login(accessToken, idToken);
    router.replace(routeToRedirect);
  }, []);

  return <></>;
};
