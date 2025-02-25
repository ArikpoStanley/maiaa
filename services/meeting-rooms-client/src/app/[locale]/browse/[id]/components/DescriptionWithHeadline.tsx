interface IProps {
  headline: string;
  description: string;
}

export const DescriptionWithHeadline = ({ headline, description }: IProps) => {
  return (
    <>
      <p className="text-label-md text-roseQuartz-600 mb-4">{headline}</p>
      <p className="text-strong text-body-xl font-light">{description}</p>
    </>
  );
};
