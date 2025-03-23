interface IProps {
  headline: string;
  subtitle: string;
  description: string;
}

export const DescriptionWithHeadline = ({ headline, subtitle, description }: IProps) => {
  return (
    <>
      <p className="text-label-lg text-roseQuartz-600 mb-4">{headline}</p>
      <p className="text-strong text-[38px] leading-[42px] font-light mb-8">{subtitle}</p>
      <p className="text-default text-body-xl font-light">{description}</p>
    </>
  );
};
