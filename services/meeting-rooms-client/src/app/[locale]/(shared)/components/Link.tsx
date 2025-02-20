import NextLink from 'next/link';
import React from 'react';

interface IProps {
  text: string;
  to: string;
}

export const Link = ({ text, to }: IProps) => {
  return (
    <NextLink href={to} target="_blank" className="cursor-pointer underline text-link hover:text-midnight-400">
      {text}
    </NextLink>
  );
};
