'use client';

import { useContext, useEffect } from 'react';
import { AuthenticationContext } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { useRouter } from 'next/navigation';

interface IProps {
  accessToken: string;
  idToken: string;
}

export const HandleSocialLoginAuth = ({ accessToken, idToken }: IProps) => {
  const { login } = useContext(AuthenticationContext);
  const router = useRouter();

  useEffect(() => {
    login(accessToken, idToken);
    const routeToRedirect = localStorage.getItem('currentRoute') || '/';
    router.replace(routeToRedirect);
  }, []);

  return <></>;
};
