import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

const images = [
  {
    original: 'https://picsum.photos/id/1018/1000/600/',
    thumbnail: 'https://picsum.photos/id/1018/250/150/'
  },
  {
    original: 'https://picsum.photos/id/1015/1000/600/',
    thumbnail: 'https://picsum.photos/id/1015/250/150/'
  },
  {
    original: 'https://picsum.photos/id/1019/1000/600/',
    thumbnail: 'https://picsum.photos/id/1019/250/150/'
  }
];

interface IProps {
  isOpen: boolean;
  close: () => void;
}

export const Gallery = ({ isOpen, close }: IProps) => {
  return (
    <Lightbox
      open={isOpen}
      close={close}
      slides={[
        { src: 'https://picsum.photos/id/1018/1000/600/' },
        { src: 'https://picsum.photos/id/1015/1000/600/' },
        { src: 'https://picsum.photos/id/1019/1000/600/' }
      ]}
    />
  );
};
