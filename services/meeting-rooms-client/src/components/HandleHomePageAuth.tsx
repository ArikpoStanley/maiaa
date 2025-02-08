'use client';

import { useContext, useEffect } from 'react';
import { AuthenticationContext } from '@/providers/AuthenticationProvider';
import { useRouter } from 'next/navigation';

interface IProps {
  accessToken: string;
  idToken: string;
}

export const HandleHomePageAuth = ({ accessToken, idToken }: IProps) => {
  const { login } = useContext(AuthenticationContext);
  const router = useRouter();

  useEffect(() => {
    login(accessToken, idToken);
    router.replace('/');
  }, [accessToken, router, idToken, login]);

  return <></>;
};
