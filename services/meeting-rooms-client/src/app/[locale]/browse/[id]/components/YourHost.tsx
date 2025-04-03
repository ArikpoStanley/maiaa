import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';

export const YourHost = () => {
  return (
    <>
      <div className="desktop:hidden">
        <YourHostMobile />
      </div>
      <div className="hidden desktop:block">
        <YourHostDesktop />
      </div>
    </>
  );
};

const YourHostDesktop = () => {
  const { t } = useTranslation();

  return (
    <div className=" bg-slate-50">
      <div className="grid grid-cols-2 p-16 max-w-screen-wide mx-auto">
        <div className="col-span-1">
          <img className="w-[570px] h-[800px]" src="/images/mocks/details-page-img-host.png" alt="host_img" />
        </div>

        <div className="col-span-1 flex flex-col justify-center">
          <p className="text-display-lg font-medium mb-2 text-strong">{t('browse:details.yourHost')}</p>
          <div className="bg-slate-50 w-[570px]">
            <p className="text-body-xl text-default font-light">
              I’m Jane, and I’m here to ensure that our meeting space is as effective and comfortable as possible. I’ve
              designed this environment to foster creativity, collaboration, and clear communication.
            </p>
            <p className="text-body-xl text-default font-light my-6">
              The layout of this room has been thoughtfully arranged to encourage interaction, with all the tools you
              might need at your fingertips—from state-of-the-art technology to simple, comfortable seating. I believe
              that the right setting can make all the difference, and I’m here to help you make the most of it.
            </p>
            <p className="text-body-xl text-default font-light">
              Whether you’re here for a brainstorming session, a strategic planning meeting, or anything in between, my
              goal is to provide an environment where ideas can flow freely and everyone can contribute effectively. If
              there’s anything you need to enhance your experience in this space, just let me know.
            </p>
            <div className="my-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
              <p className="text-strong text-label-sm font-medium">
                {t('browse:details.averageResponseTime', { hours: 6 })}
              </p>
            </div>
            <Button buttonType="primary" label={t('browse:details.messageHost')} />
          </div>
        </div>
      </div>
    </div>
  );
};

const YourHostMobile = () => {
  const { t } = useTranslation();

  return (
    <>
      <img src="/images/mocks/details-page-img-host.png" alt="map" />
      <div className="bg-slate-50 px-5 py-8 tablet:px-6">
        <p className="text-display-sm font-medium mb-4">{t('browse:details.yourHost')}</p>
        <p className="text-body-md text-default">
          I’m Jane, and I’m here to ensure that our meeting space is as effective and comfortable as possible. I’ve
          designed this environment to foster creativity, collaboration, and clear communication.
        </p>
        <p className="text-body-md text-default my-6">
          The layout of this room has been thoughtfully arranged to encourage interaction, with all the tools you might
          need at your fingertips—from state-of-the-art technology to simple, comfortable seating. I believe that the
          right setting can make all the difference, and I’m here to help you make the most of it.
        </p>
        <p className="text-body-md text-default">
          Whether you’re here for a brainstorming session, a strategic planning meeting, or anything in between, my goal
          is to provide an environment where ideas can flow freely and everyone can contribute effectively. If there’s
          anything you need to enhance your experience in this space, just let me know.
        </p>
        <div className="my-6 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
          <p className="text-strong text-label-sm font-medium">
            {t('browse:details.averageResponseTime', { hours: 6 })}
          </p>
        </div>
        <Button size="lg" buttonType="primary" label={t('browse:details.messageHost')} />
      </div>
    </>
  );
};
