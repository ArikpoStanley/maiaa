import fs from 'fs';
import path from 'path';

export async function getTermsAndConditionsData() {
  const filePath = path.join('public', 'legal', 'terms-and-conditions.txt');
  return { terms: fs.readFileSync(filePath, 'utf-8') };
}
