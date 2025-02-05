'use client';

import { useContext, useEffect } from 'react';
import { AuthenticationContext } from '@/providers/AuthenticationProvider';
import { useRouter } from 'next/navigation';

interface IProps {
  accessToken: string;
}

export const HandleHomePageAuth = ({ accessToken }: IProps) => {
  console.log("Testing CI/CD");
  const { setIsUserLoggedIn } = useContext(AuthenticationContext);
  const router = useRouter();

  useEffect(() => {
    setIsUserLoggedIn(true);
    localStorage.setItem('accessToken', accessToken);
    router.replace('/');
  }, [accessToken, router, setIsUserLoggedIn]);

  return <></>;
};
