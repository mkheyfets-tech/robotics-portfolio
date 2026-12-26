import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Keep the public PDF address stable and refresh cached links when its bytes change.
const version = createHash('sha256').update(readFileSync('public/resume.pdf')).digest('hex').slice(0, 12);
export const resumeUrl = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/resume.pdf?v=${version}`;
