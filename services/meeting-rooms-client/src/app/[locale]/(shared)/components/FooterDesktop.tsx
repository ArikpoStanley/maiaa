'use client';

import Link from 'next/link';
import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from './SocialMediaIcons';
import { showCurrentYear } from '../utils/date-utils';

const FooterDesktop = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="desktop:w-[1312px] flex desktop:h-[158px] border-t border-nebula-100 pt-6 ">
        <div className="text-strong text-body-sm">&copy; {showCurrentYear()} maiaa</div>

        <div className="text-strong text-body-sm desktop:ml-[198px] flex ">
          <div className="space-y-6 flex flex-col items-start">
            <Link href={'#'}>About</Link>
            <Link href={'#'}>Disclaimer</Link>
          </div>
          <div className="space-y-6 flex flex-col ml-[74px] mr-[98px] items-start">
            <Link href={'#'}>Terms</Link>
            <Link href={'#'}>Privacy</Link>
          </div>
          <div className="space-y-6 flex flex-col items-start">
            <Link href={'#'}>Contact us</Link>
            <Link href={'#'}>Cancel booking</Link>
            <Link href={'#'}>FAQ</Link>
          </div>
        </div>

        <div className="ml-auto">
          <div className="flex gap-6">
            <Facebook />
            <Linkedin />
            <Instagram />
            <Twitter />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterDesktop;
