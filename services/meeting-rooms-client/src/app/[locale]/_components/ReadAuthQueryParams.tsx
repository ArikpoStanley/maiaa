'use client';

import { useContext, useEffect } from 'react';
import { AuthenticationContext, AuthModalType } from '@/providers/AuthenticationProvider';
import { useRouter } from 'next/navigation';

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

    if (sanitizedAuthType === AuthModalType.UPDATE_PASSWORD && email && code) {
      setAuthModalState({ email, code });
      setAuthModalOpen(AuthModalType.UPDATE_PASSWORD);
      router.push('/');
      return;
    }

    if (sanitizedAuthType === AuthModalType.FINISH_SIGNING_UP && idToken) {
      setAuthModalState({ idToken });
      setAuthModalOpen(AuthModalType.FINISH_SIGNING_UP);
      router.push('/');
      return;
    }
  }, []);

  return null;
};
