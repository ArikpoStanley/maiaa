import Slider from 'react-slick';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { ChevronRightIcon } from '@/app/[locale]/(shared)/icons/ChevronRightIcon';
import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { useRef, useState } from 'react';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';

interface IProps {
  images: string[];
  meetingRoomId: string;
}

export const MeetingRoomCardCarousel = ({ meetingRoomId, images }: IProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useTranslation();
  const sliderRef = useRef<Slider>(null);
  const router = useRouter();

  const settings = { draggable: false, arrows: false };

  return (
    <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <Slider ref={sliderRef} {...settings}>
        {images.map((image, index) => (
          <img key={index} className="cursor-pointer aspect-[4/5]" src={image} alt="meeting-room-image" />
        ))}
      </Slider>
      <Button
        className={`absolute hover:!bg-nebula-950 hover:!bg-opacity-60 active:bg-[rgba(46,46,61,0.6)] active:!bg-opacity-60 right-6 bottom-6 transition-all duration-300 ease-out backdrop-blur-[2.5px] ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        size="lg"
        onClick={() => router.push('/browse/' + meetingRoomId)}
        buttonType="tertiary"
        label={t('browse:meetingRoomCard.viewLocation')}
      />
      <div className="w-full flex justify-between absolute px-3 bottom-[calc(50%-20px)]">
        <IconButton
          buttonType="secondary"
          onClick={() => sliderRef.current?.slickPrev()}
          fill="default"
          icon={<ChevronLeftIcon />}
          className={`transition-all border-none duration-300 ease-out hover:bg-gray-200 ${
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-20px]'
          }`}
        />
        <IconButton
          buttonType="secondary"
          onClick={() => sliderRef.current?.slickNext()}
          fill="default"
          icon={<ChevronRightIcon />}
          className={`transition-all border-none duration-300 ease-out hover:bg-gray-200 ${
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[20px]'
          }`}
        />
      </div>
    </div>
  );
};
