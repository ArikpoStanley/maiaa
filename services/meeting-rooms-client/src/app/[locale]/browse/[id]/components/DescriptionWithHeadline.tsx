interface IProps {
  headline: string;
  subtitle: string;
  descriptions: string[];
}

export const DescriptionWithHeadline = ({ headline, subtitle, descriptions }: IProps) => {
  return (
    <>
      <p className="text-label-md text-roseQuartz-600 mb-4">{headline}</p>
      <p className="text-strong text-[24px] font-light mb-6">{subtitle}</p>
      {descriptions.map((description, index) => (
        <p className={`text-default text-body-md ${index !== description.length - 1 ? 'mb-6' : ''}`} key={index}>
          {description}
        </p>
      ))}
    </>
  );
};
