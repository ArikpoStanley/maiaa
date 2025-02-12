import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const useRouteTracker = (): string => {
  const pathname = usePathname();
  const [previousRoute, setPreviousRoute] = useState('/');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const currentPath = localStorage.getItem('currentRoute') || '/';
    if (currentPath !== pathname) {
      localStorage.setItem('previousRoute', currentPath);
      localStorage.setItem('currentRoute', pathname);
      setPreviousRoute(currentPath);
    }
  }, [pathname]);

  return previousRoute;
};

export default useRouteTracker;
