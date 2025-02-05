export const getDateButtonLabel = (placeholder: string, date?: Date, isShort?: boolean): string => {
  if (!date) {
    return placeholder;
  }

  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  };

  if (isShort) {
    options.weekday = 'short';
    options.month = 'short';
  }

  return new Date(date).toLocaleDateString('en-US', options);
};
