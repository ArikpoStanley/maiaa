import Lightbox, { ControllerRef } from 'yet-another-react-lightbox';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import 'yet-another-react-lightbox/plugins/counter.css';
import '@/app/[locale]/(shared)/styles/gallery.css';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { ChevronRightIcon } from '@/app/[locale]/(shared)/icons/ChevronRightIcon';
import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { CloseIcon } from '@/app/[locale]/(shared)/icons/CloseIcon';
import { useRef, useState } from 'react';
import { GalleryImage } from '../types/gallery.type';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { useOrientation } from '@/app/[locale]/(shared)/hooks/useOrientation';

interface IProps {
  isOpen: boolean;
  close: () => void;
  images: GalleryImage[];
}

export const Gallery = ({ isOpen, close, images }: IProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const ref = useRef<ControllerRef>(null);
  const isMobile = useIsMobile();
  const orientation = useOrientation();

  const isMobilePortrait = isMobile && orientation === 'portrait';

  return (
    <Lightbox
      controller={{ ref }}
      plugins={[Thumbnails, Counter]}
      open={isOpen}
      close={close}
      index={currentIndex}
      on={{
        view: ({ index }) => setCurrentIndex(index)
      }}
      styles={{
        root: {
          '--yarl__color_backdrop': 'rgba(0, 0, 0, .9)'
        },
        slide: {
          '--yarl__carousel_padding_px': isMobilePortrait ? '0px' : '16px'
        }
      }}
      thumbnails={{
        width: 140,
        // @ts-ignore
        height: 'fit-content',
        border: 0,
        borderRadius: 0,
        padding: 0,
        gap: 24
      }}
      render={{
        buttonPrev: () => (
          <IconButton
            buttonType="secondary"
            onClick={() => ref.current?.prev()}
            fill="default"
            icon={<ChevronLeftIcon />}
            className={`absolute border-none focus-visible:outline focus-visible:outline-2 hover:bg-gray-200 ${isMobilePortrait ? 'left-0' : 'left-12'}`}
          />
        ),
        buttonNext: () => (
          <IconButton
            buttonType="secondary"
            onClick={() => ref.current?.next()}
            fill="default"
            icon={<ChevronRightIcon />}
            className={`absolute border-none focus-visible:outline focus-visible:outline-2 hover:bg-gray-200 ${isMobilePortrait ? 'right-0' : 'right-12'}`}
          />
        ),
        buttonClose: () => (
          <IconButton
            onClick={() => ref.current?.close()}
            key="close-button"
            className="mt-6 mr-6"
            buttonType="homepage"
            icon={<CloseIcon />}
            fill="white"
          />
        )
      }}
      counter={{
        container: {
          style: {
            fontWeight: 'normal',
            top: 40,
            left: 40,
            padding: 0,
            color: 'white'
          }
        }
      }}
      slides={images}
    />
  );
};
