import { PointOfInterest } from '@/app/[locale]/browse/types/point-of-interest';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';

export interface IProps {
  elements: PointOfInterest[];
}

export const PointsOfInterest = ({ elements }: IProps) => {
  return (
    <>
      {elements.map((element, index) => (
        <div key={element.name}>
          <div className="text-body-md flex items-center justify-between">
            <p className="text-strong">{element.name}</p>
            <p className="text-default">
              {element.distance} {element.unit}
            </p>
          </div>
          {index !== elements.length - 1 && (
            <div className="my-3">
              <Separator type="horizontal" />
            </div>
          )}
        </div>
      ))}
    </>
  );
};
