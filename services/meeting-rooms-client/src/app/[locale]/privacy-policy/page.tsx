import { getPrivacyPolicyData } from '@/app/[locale]/privacy-policy/loader';

export default async function PrivacyPolicy() {
  const { privacyPolicy } = await getPrivacyPolicyData();

  return (
    <>
      <pre className="whitespace-pre-wrap">{privacyPolicy}</pre>
    </>
  );
}
