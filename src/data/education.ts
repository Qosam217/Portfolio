import type { ContactLinks, Education } from '../types/portfolio';

/**
 * TODO (Owner Input Required):
 * Verify completion dates, degree titles, and optional coursework.
 * Do not invent grades, honors, certificates, or completion dates.
 */
export const educationData: Education[] = [
  {
    id: 'ugm-nuclear-engineering',
    institution: 'Universitas Gadjah Mada',
    program: 'Bachelor Degree [Verify exact degree title]',
    field: 'Nuclear Engineering',
    endDate: '[Verify Year / Date Range]',
    description:
      '[Optional: verified relevant coursework or computational/engineering focus.]',
    emphasis: 'primary',
    isPlaceholder: true,
  },
  {
    id: 'xsis-java-bootcamp',
    institution: 'Xsis Academy',
    program: 'Java Full Stack Programmer Bootcamp',
    endDate: '[Verify Year / Date Range]',
    description:
      '[Optional: verified focus areas covered during the bootcamp.]',
    emphasis: 'secondary',
    isPlaceholder: true,
  },
];

/**
 * TODO (Owner Input Required):
 * Replace with your verified contact links.
 */
export const contactData: ContactLinks = {
  email: undefined, // Example: 'you@example.com'
  linkedinUrl: undefined, // Example: 'https://linkedin.com/in/your-handle'
  githubUrl: undefined, // Example: 'https://github.com/your-handle'
  copyrightOwner: '[Your Full Name]',
  closingStatement: 'Open to software engineering opportunities and technical collaborations.',
};
