import { SignInModal } from '@/app/[locale]/(auth)/components/SignInModal';
import { SignUpModal } from '@/app/[locale]/(auth)/components/SignUpModal';
import { LanguageModal } from '@/app/[locale]/(shared)/components/LanguageModal';
import { ForgotPasswordModal } from '@/app/[locale]/(auth)/components/ForgotPasswordModal';
import { ConfirmEmailModal } from '@/app/[locale]/(auth)/components/ConfirmEmailModal';
import { UpdatePasswordModal } from '@/app/[locale]/(auth)/components/UpdatePasswordModal';
import { FinishSigningUpModal } from '@/app/[locale]/(auth)/components/FinishSigningUpModal';
import { SearchModal } from '@/app/[locale]/(shared)/components/search/mobile/SearchModal';
import { SearchModalCalendar } from '@/app/[locale]/(shared)/components/search/mobile/SearchModalCalendar';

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
