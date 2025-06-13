import Link from 'next/link';
import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from './SocialMediaIcons';
import { showCurrentYear } from '../utils/date-utils';

const FooterMobile = () => {
  return (
    <div className="p-6 border-t border-nebula-100">
      <div className="space-y-6 flex flex-col items-start text-strong text-body-sm">
        <Link href={'#'}>About</Link>
        <Link href={'#'}>Disclaimer</Link>
        <Link href={'#'}>Terms</Link>
        <Link href={'#'}>Privacy</Link>
        <Link href={'#'}>Contact us</Link>
        <Link href={'#'}>Cancel booking</Link>
        <Link href={'#'}>FAQ</Link>
      </div>

      <div className="mt-12">
        <div className="flex items-center justify-center mb-6 gap-6">
          <Facebook />
          <Linkedin />
          <Instagram />
          <Twitter />
        </div>

        <div className="text-strong text-body-sm text-center">&copy; {showCurrentYear()} maiaa</div>
      </div>
    </div>
  );
};

export default FooterMobile;
