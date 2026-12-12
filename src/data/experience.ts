import type { Experience } from '../types/portfolio';

/**
 * TODO (Owner Input Required):
 * Replace with verified employment & research experience ordered newest to oldest.
 * Do not imply current employment at a previous employer or fabricate metrics/dates.
 */
export const experienceData: Experience[] = [
  {
    id: 'exp-1',
    role: '[Role / Position Title — To Be Verified]',
    organization: '[Organization Name]',
    startDate: '[YYYY-MM]',
    endDate: '[YYYY-MM]',
    description:
      '[Short verified overview of your role and primary engineering domain.]',
    contributions: [
      '[Verified responsibility or technical contribution #1]',
      '[Verified responsibility or technical contribution #2]',
      '[Verified responsibility or technical contribution #3]',
    ],
    technologies: ['TypeScript', 'React', 'PostgreSQL'],
    isPlaceholder: true,
  },
  {
    id: 'exp-2',
    role: '[Previous Role / Research Position — To Be Verified]',
    organization: '[Previous Organization / Lab]',
    startDate: '[YYYY-MM]',
    endDate: '[YYYY-MM]',
    description:
      '[Short verified overview of your previous software development or research role.]',
    contributions: [
      '[Verified responsibility or technical contribution #1]',
      '[Verified responsibility or technical contribution #2]',
      '[Verified responsibility or technical contribution #3]',
    ],
    technologies: ['Java', 'Spring Boot', 'SQL'],
    isPlaceholder: true,
  },
];
