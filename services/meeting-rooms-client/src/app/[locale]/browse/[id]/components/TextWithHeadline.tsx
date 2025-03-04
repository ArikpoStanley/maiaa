interface IProps {
  text: string;
  headline: string;
}

export const TextWithHeadline = ({ text, headline }: IProps) => {
  return (
    <>
      <p className="text-label-xs font-semibold">{headline}</p>
      <p className="text-body-xl desktop:text-body-lg">{text}</p>
    </>
  );
};
