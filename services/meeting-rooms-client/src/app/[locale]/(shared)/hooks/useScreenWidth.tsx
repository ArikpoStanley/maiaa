'use client'

import { useState, useEffect } from 'react';

export const useScreenWidth = () => {
  const [screenWidth, setScreenWidth] = useState(0); // Start with 0 to avoid SSR issues

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);

    setScreenWidth(window.innerWidth); // Set actual width after mount
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return screenWidth;
};
