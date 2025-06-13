import React from 'react';
import { HeaderDark } from '../../(shared)/components/DarkHeader';
import { SavedSpacesPageSubHeader } from './SavedSpacesPageSubHeader';

const SavedSpacesPageHeader = () => {
  return (
    <div className={`z-10 sticky top-0 bg-white`}>
      <HeaderDark />
      <SavedSpacesPageSubHeader />
    </div>
  );
};

export default SavedSpacesPageHeader;
