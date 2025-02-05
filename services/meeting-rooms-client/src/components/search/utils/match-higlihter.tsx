import { ReactElement } from 'react';

// Function to escape special regex characters
const escapeRegExp = (string: string): string => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
};

export const matchHighlihter = (matcher: string, text: string): ReactElement => {
  if (!matcher) return <>{text}</>;

  const escapedMatcher = escapeRegExp(matcher);
  const regex = new RegExp(`(${escapedMatcher})`, 'i');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === matcher.toLowerCase() ? (
          <strong key={index} className="font-semibold">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
};
