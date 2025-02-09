import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const useRouteTracker = (): string => {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.localStorage) {
      return;
    }
    const currentPath = localStorage.getItem('currentRoute') || '/';

    if (currentPath !== pathname) {
      localStorage.setItem('previousRoute', currentPath);
      localStorage.setItem('currentRoute', pathname);
    }
  }, [pathname]);

  return localStorage.getItem('previousRoute') || '/';
};

export default useRouteTracker;
