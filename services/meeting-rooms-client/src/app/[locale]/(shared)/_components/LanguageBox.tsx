interface IProps {
  name: string;
  description: string;
  isSelected: boolean;
  onClick: () => void;
}

export const LanguageBox = ({ name, description, isSelected, onClick }: IProps) => {
  return (
    <div
      className={`py-2 px-4 rounded-sm border border-nebula-100 hover:border-nebula-200 cursor-pointer w-full ${isSelected ? 'bg-slate-50' : ''}`}
      onClick={onClick}
    >
      <p className="text-strong text-label-md font-medium">{name}</p>
      <p className="text-default text-label-sm">{description}</p>
    </div>
  );
};
