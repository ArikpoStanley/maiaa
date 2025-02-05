import { getTermsAndConditionsData } from '@/app/[locale]/terms-and-conditions/loader';

export default async function TermsAndConditions() {
  const { terms } = await getTermsAndConditionsData();

  return (
    <>
      <pre className="whitespace-pre-wrap">{terms}</pre>
    </>
  );
}
