import Slider from 'react-slick';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { ChevronRightIcon } from '@/app/[locale]/(shared)/icons/ChevronRightIcon';
import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';

interface IProps {
  images: string[];
  meetingRoomId: string;
  disableArrows?: boolean;
}

export const MeetingRoomCardCarousel = ({ meetingRoomId, images, disableArrows = false }: IProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useTranslation();
  const sliderRef = useRef<Slider>(null);
  const router = useRouter();

  const settings = { draggable: false, arrows: false };

  const handleNavigation = () => {
    router.push('/browse/' + meetingRoomId);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    sliderRef.current?.slickPrev();
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    sliderRef.current?.slickNext();
  };

  return (
    <div
      className="relative cursor-pointer"
      onClick={handleNavigation}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Slider ref={sliderRef} {...settings}>
        {images.map((image, index) => (
          <img key={index} className="cursor-pointer aspect-[4/5]" src={image} alt="meeting-room-image" />
        ))}
      </Slider>

      <div className="w-full flex justify-between absolute px-3 bottom-[calc(50%-20px)]">
        <IconButton
          buttonType="secondary"
          onClick={handlePrev}
          fill="default"
          icon={<ChevronLeftIcon />}
          className={`transition-all border-none duration-300 ease-out focus-visible:outline focus-visible:outline-2 hover:bg-gray-200 ${
            isHovered && !disableArrows ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-20px]'
          }`}
        />
        <IconButton
          buttonType="secondary"
          onClick={handleNext}
          fill="default"
          icon={<ChevronRightIcon />}
          className={`transition-all border-none duration-300 ease-out focus-visible:outline focus-visible:outline-2 hover:bg-gray-200 ${
            isHovered && !disableArrows ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[20px]'
          }`}
        />
      </div>
    </div>
  );
};
