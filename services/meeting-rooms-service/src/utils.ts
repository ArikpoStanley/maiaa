// Helper function to find all and delete each item
export const findAllAndDelete = async (repository: any) => {
  const items = await repository.find(); // Find all items
  for (const item of items) {
    await repository.remove(item); // Remove each item individually
  }
};

export const getDayOfWeek = (date: Date, timeZone: string = 'en-US') => {
  const dayOfWeek = date.toLocaleDateString(timeZone, { weekday: 'long' });
  return dayOfWeek;
};

export const convertTo24Hour = (timeStr: string): number => {
  const [time, modifier] = timeStr.split(/(am|pm)/i); // Split into time and AM/PM
  let [hours, minutes] = time.split(':').map(Number); // Split hours and minutes

  if (!minutes) minutes = 0; // Default to 0 minutes if not provided

  if (modifier?.toLowerCase() === 'pm' && hours !== 12) {
    hours += 12; // Convert PM times except 12 PM
  } else if (modifier?.toLowerCase() === 'am' && hours === 12) {
    hours = 0; // Convert 12 AM to 00:00
  }

  return hours * 60 + minutes; // Convert to total minutes
};

export const createDateObject = (day: string, startTime: string): Date => {
  const [time, modifier] = startTime.split(/(am|pm)/i); // Extract time and AM/PM
  let [hours, minutes] = time.split(':').map(Number); // Extract hours and minutes

  if (!minutes) minutes = 0; // Default minutes to 0 if not provided

  if (modifier?.toLowerCase() === 'pm' && hours !== 12) {
    hours += 12; // Convert PM times except 12 PM
  } else if (modifier?.toLowerCase() === 'am' && hours === 12) {
    hours = 0; // Convert 12 AM to 00:00
  }

  return new Date(
    `${day}T${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00Z`,
  );
};

export const formatDateToYMD = (date = new Date()) => {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

export const formatTimeTo12Hour = (date = new Date()) => {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'pm' : 'am';

  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'

  return `${hours}:${minutes}${ampm}`;
};
