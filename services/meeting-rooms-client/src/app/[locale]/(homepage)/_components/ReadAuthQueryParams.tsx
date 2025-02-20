'use client';

import { useContext, useEffect } from 'react';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';

interface IProps {
  email?: string;
  code?: string;
  idToken?: string;
  type?: string;
}

export const ReadAuthQueryParams = ({ email, code, idToken, type }: IProps) => {
  const { setAuthModalState, setAuthModalOpen } = useContext(AuthenticationContext);
  const router = useRouter();

  useEffect(() => {
    const sanitizedAuthType = type?.replace(/^['"]|['"]$/g, '');
    const routeToRedirect = localStorage.getItem('currentRoute') || '/';

    if (sanitizedAuthType === AuthModalType.UPDATE_PASSWORD && email && code) {
      setAuthModalState({ email, code });
      setAuthModalOpen(AuthModalType.UPDATE_PASSWORD);
      router.push(routeToRedirect);
      return;
    }

    if (sanitizedAuthType === AuthModalType.FINISH_SIGNING_UP && idToken) {
      const decoded: any = jwtDecode(idToken);
      const email = decoded.sub;
      const firstName = decoded.given_name;
      const lastName = decoded.family_name;
      setAuthModalState({ firstName, lastName, email, idToken });
      setAuthModalOpen(AuthModalType.FINISH_SIGNING_UP);
      router.push(routeToRedirect);
      return;
    }
  }, []);

  return null;
};
