import {
  Body,
  Container,
  Font,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Tailwind,
  Text
} from '@react-email/components';
import * as React from 'react';
import { colors } from './design-system/_colors';
import { typography } from './design-system/_typography';

interface MaiaaConfirmationEmailProps {
  validationCode?: string;
}

export const MaiaaConfirmationEmail = ({
  validationCode
}: MaiaaConfirmationEmailProps) => (
  <Html>
    <Head />
    <Preview>Confirm your email address</Preview>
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
          <div className="mb-6 mt-[60px]">
            <Heading className="text-strong text-2xl font-bold">
              Confirm your email address
            </Heading>
            <Text
              className="text-strong text-base !mb-6"
              style={{ lineHeight: '150%' }}
            >
              Your confirmation code is below - enter it in your open browser
              window and we'll help you get signed up.
            </Text>
          </div>

          <Section className="bg-slate-100 py-14 px-[160px]">
            <Text className="text-strong text-[40px] text-center font-bold">
              {validationCode}
            </Text>
          </Section>

          <Text
            className="text-strong text-base !mt-6"
            style={{ lineHeight: '150%' }}
          >
            If you didn't request this email, there's nothing to worry about -
            you can safely ignore it.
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

export default MaiaaConfirmationEmail;
