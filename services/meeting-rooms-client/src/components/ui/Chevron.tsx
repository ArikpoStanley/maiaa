interface IProps {
  orientation?: 'up' | 'down' | 'left' | 'right';
}

export const Chevron = ({ orientation }: IProps) => {
  return <img src={`/icons/chevron_${orientation}.svg`} alt="chevron" />;
};
