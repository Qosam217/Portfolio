import type { Profile } from '../types/portfolio';

/**
 * TODO (Owner Input Required):
 * Replace all placeholder fields below with your verified personal information.
 * Upload your portrait image to Supabase Storage (`portfolio-media/profile/portrait.webp`)
 * and your final PDF CV to (`portfolio-media/resume/resume.pdf`), then set the paths below.
 */
export const profileData: Profile = {
  name: '[Your Full Name]',
  title: 'Software Engineer',
  statement:
    '[Owner personal statement — replace with 2–3 concise sentences describing your software engineering focus, engineering strengths, and the types of systems you build.]',
  portraitPath: undefined, // Example: 'profile/portrait.webp'
  portraitAlt: 'Portrait photo placeholder — replace with owner portrait',
  resumePath: undefined, // Example: 'resume/resume.pdf'
  resumeDownloadFilename: 'CV_Resume.pdf',
  isPlaceholder: true,
};
