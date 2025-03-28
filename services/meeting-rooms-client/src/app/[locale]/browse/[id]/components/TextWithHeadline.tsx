interface IProps {
  text: string;
  headline: string;
}

export const TextWithHeadline = ({ text, headline }: IProps) => {
  return (
    <>
      <p className="text-label-xs font-semibold mb-2">{headline}</p>
      <p className="text-body-lg tablet:text-body-xl">{text}</p>
    </>
  );
};
