import { HandleSocialLoginAuth } from '@/app/[locale]/(homepage)/_components/HandleSocialLoginAuth';
import { LandingPage } from '@/app/[locale]/(homepage)/_components/LandingPage';
import { ReadAuthQueryParams } from '@/app/[locale]/(homepage)/_components/ReadAuthQueryParams';

interface IProps {
  searchParams: Promise<{
    accessToken?: string;
    idToken?: string;
    email?: string;
    code?: string;
    type?: string;
  }>;
}

export default async function Home(props: IProps) {
  const searchParams = await props.searchParams;
  return (
    <>
      {searchParams.idToken && searchParams.accessToken && (
        <HandleSocialLoginAuth accessToken={searchParams.accessToken} idToken={searchParams.idToken} />
      )}
      <LandingPage />
      <ReadAuthQueryParams
        email={searchParams.email}
        code={searchParams.code}
        type={searchParams.type}
        idToken={searchParams.idToken}
      />
    </>
  );
}
