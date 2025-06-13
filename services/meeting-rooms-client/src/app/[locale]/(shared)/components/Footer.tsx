'use client';

import Link from 'next/link';
import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from './SocialMediaIcons';
import { showCurrentYear } from '../utils/date-utils';
import { useIsDesktop } from '../hooks/useIsDesktop';
import FooterDesktop from './FooterDesktop';
import FooterMobile from './FooterMobile';

const Footer = () => {
  const isDesktop = useIsDesktop();

  return <>{isDesktop ? <FooterDesktop /> : <FooterMobile />}</>;
};

export default Footer;
