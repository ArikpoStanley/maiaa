import { ReactElement } from 'react';

interface IProps {
  title: string;
  subtitle?: string;
  content: ReactElement;
}

export const DesktopSection = ({ title, subtitle, content }: IProps) => {
  return (
    <div className="flex">
      <div className="flex-[5]">
        <p className="text-display-lg font-medium text-strong">{title}</p>
        {subtitle && <p className="text-body-xl mt-2 text-default">{subtitle}</p>}
      </div>
      <div className="flex-[6]">{content}</div>
    </div>
  );
};
