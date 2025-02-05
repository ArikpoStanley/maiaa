import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Button,
  Preview,
  Text,
  Img,
  Tailwind,
  Font,
  Section,
  Hr
} from '@react-email/components';
import * as React from 'react';
import { colors } from './design-system/_colors';
import { typography } from './design-system/_typography';

interface MaiaaResetPasswordEmailProps {
  resetLink?: string;
}

export const MaiaaResetPasswordEmail = ({
  resetLink
}: MaiaaResetPasswordEmailProps) => (
  <Html>
    <Head />
    <Preview>Reset your password</Preview>
    <Body className={'bg-white'}>
      <Tailwind
        config={{
          theme: {
            extend: {
              colors,
              fontSize: typography
            }
          }
        }}
      >
        <Font fontFamily="Poppins" fallbackFontFamily="sans-serif" />
        <Container className={'mt-20 w-[540px]'}>
          <Img
            alt="Logo"
            height={24}
            src="https://maiaa-public.s3.eu-central-1.amazonaws.com/email-templates/logo.png"
          />
          <div className="mt-[60px] !mb-6">
            <Heading className="text-strong text-2xl font-bold">
              Reset your password
            </Heading>
            <Text
              className="text-strong text-base"
              style={{ lineHeight: '150%' }}
            >
              We’re sending this email because you requested a password reset.
              Click on the button below to create a new password:
            </Text>
          </div>

          <div className="flex justify-center items-center">
            <Button
              className="py-4 px-5 bg-nebula text-white text-[14px] text-center font-medium rounded-full"
              href={resetLink}
            >
              Set a new password
            </Button>
          </div>

          <Text
            className="text-strong text-base !mt-6"
            style={{ lineHeight: '150%' }}
          >
            If you didn’t request a password reset, you can simply ignore this
            email - your password will not be changed.
          </Text>

          <Hr className="my-6 border-t-2 border-slate-300" />

          <Section className="mt-8 text-strong text-center">
            <Text className="m-0 text-[12px]">Copyright © maiaa</Text>
            <Text className="m-0 text-[12px]">All rights reserved</Text>
          </Section>
        </Container>
      </Tailwind>
    </Body>
  </Html>
);

export default MaiaaResetPasswordEmail;
