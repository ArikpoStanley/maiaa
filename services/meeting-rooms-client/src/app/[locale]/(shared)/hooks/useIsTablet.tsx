import { useEffect, useState } from 'react';

export const useIsTablet = () => {
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const updateIsTablet = () => setIsTablet(window.innerWidth >= 834 && window.innerWidth < 1440);
    updateIsTablet();
    window.addEventListener('resize', updateIsTablet);

    return () => {
      window.removeEventListener('resize', updateIsTablet);
    };
  }, []);

  return isTablet;
};
