import { cva } from 'class-variance-authority';

interface IProps {
  type: 'horizontal' | 'vertical';
}

export const Separator = ({ type }: IProps) => {
  const separatorStyles = cva(['bg-nebula-100'], {
    variants: {
      type: {
        horizontal: 'w-full h-[1px]',
        vertical: 'w-[1px] h-full'
      }
    }
  });

  const styles = separatorStyles({ type });

  return <div className={styles}></div>;
};
