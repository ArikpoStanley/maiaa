export const formatDateToDisplay = (date: Date, showYear?: boolean): string => {
  if (!date || isNaN(date.getTime())) {
    return 'Invalid Date';
  }

  if (showYear) {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }

  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });
};

export const showCurrentYear = (): string => {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric'
  });
};

export const formatDateToISO = (date: Date): string => {
  if (!date || isNaN(date.getTime())) {
    return 'invalid-date';
  }
  return date.toISOString().split('T')[0];
};

export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};
