import React from 'react';
import { HeaderDark } from '../../(shared)/components/DarkHeader';
import { SavedSpacesPageSubHeader } from './MyBookingsPageSubHeader';
import { DarkHeaderMobile } from './DarkHeaderMobile';

const SavedSpacesPageHeader = () => {
  return (
    <div className={`z-10 sticky top-0 bg-white`}>
    <div className="block xl:hidden">
      <DarkHeaderMobile />
    </div>
    <div className="hidden xl:block">
      <HeaderDark />
    </div>
      <SavedSpacesPageSubHeader />
    </div>
  );
};

export default SavedSpacesPageHeader;
