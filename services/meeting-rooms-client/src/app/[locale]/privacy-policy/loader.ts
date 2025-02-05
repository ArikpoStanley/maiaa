import fs from 'fs';
import path from 'path';

export async function getPrivacyPolicyData() {
  const filePath = path.join('public', 'legal', 'privacy-policy.txt');
  return { privacyPolicy: fs.readFileSync(filePath, 'utf-8') };
}
