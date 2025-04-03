interface IProps {
  headline: string;
  subtitle: string;
  description: string;
}

export const DescriptionWithHeadline = ({ headline, subtitle, description }: IProps) => {
  return (
    <>
      <p className="text-label-md tablet:text-label-lg text-roseQuartz-600 mb-4">{headline}</p>
      <p className="text-strong text-[24px] tablet:text-[38px] leading-[28px] tablet:leading-[42px] font-light mb-8">
        {subtitle}
      </p>
      <p className="text-default text-body-md tablet:text-body-xl tablet:font-light">{description}</p>
    </>
  );
};
