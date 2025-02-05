import { SignInModal } from '@/components/modals/auth/SignInModal';
import { SignUpModal } from '@/components/modals/auth/SignUpModal';
import { LanguageModal } from '@/app/[locale]/(shared)/_components/LanguageModal';
import { ForgotPasswordModal } from '@/components/modals/auth/ForgotPasswordModal';
import { ConfirmEmailModal } from '@/components/modals/auth/ConfirmEmailModal';
import { UpdatePasswordModal } from '@/components/modals/auth/UpdatePasswordModal';
import { FinishSigningUpModal } from '@/components/modals/auth/FinishSigningUpModal';
import { SearchModal } from '@/components/search/mobile/SearchModal';
import { SearchModalCalendar } from '@/components/search/mobile/SearchModalCalendar';

export const AppModals = () => {
  return (
    <>
      <SignInModal />
      <SignUpModal />
      <ForgotPasswordModal />
      <UpdatePasswordModal />
      <LanguageModal />
      <ConfirmEmailModal />
      <FinishSigningUpModal />
      <SearchModal />
      <SearchModalCalendar />
    </>
  );
};
