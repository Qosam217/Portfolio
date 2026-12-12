# Personal CV Portfolio --- Design & Development Specification

**Document type:** Product / UI / Development Specification\
**Status:** Ready for implementation\
**Design direction:** Dark Technical Portfolio\
**Primary identity:** Software Developer / Software Engineer\
**Page structure:** Single-page, four full-screen-oriented sections\
**Last updated:** 2026-12-13

------------------------------------------------------------------------

## 1. Project Overview

Build a personal CV and portfolio website that presents the owner's
professional profile, experience, selected software projects, and
education.

The website must feel like a polished interactive portfolio rather than
a conventional CV template. It uses a dark technical visual identity, a
single-page structure, and controlled section-to-section scrolling.

The four primary sections must remain in this order:

1.  Summary
2.  Experience
3.  Projects
4.  Education

There is **no conventional header or top navigation bar**. A fixed
vertical dot indicator provides section navigation. Contact links are
placed in the footer area at the end of the Education section.

The website must be responsive and comfortable to use on desktop and
mobile.

## 2. Goals and Non-goals

### Goals

-   Present professional information clearly to recruiters and hiring
    managers.
-   Establish a software-development-focused personal brand.
-   Make experience and projects easy to scan.
-   Use short project videos as demonstrations, including for private
    repositories.
-   Provide a downloadable PDF CV.
-   Provide a dark/light theme switcher.
-   Deliver a polished, accessible, responsive experience.
-   Keep content maintainable through structured data rather than
    hardcoding it into large UI components.

### Non-goals

-   No backend or database is required for the initial version.
-   No user accounts or authentication.
-   No admin dashboard or CMS.
-   No requirement to expose private source-code repositories.
-   No fabricated metrics, achievements, work dates, qualifications, or
    project capabilities.

## 3. Design Direction

### 3.1 Visual concept

**Dark Technical Portfolio**: clean, modern, software-oriented, and
professional.

The visual language may use subtle technical details, grid patterns,
geometric shapes, and restrained motion. It must not resemble an admin
dashboard or monitoring application.

Design principles:

-   Content first: important information must be easy to find.
-   Technical but professional: technical styling is an accent, not
    visual noise.
-   Project-driven: projects demonstrate practical capabilities.
-   Consistent: typography, spacing, borders, and interaction patterns
    must be coherent.
-   Restrained: avoid excessive animation, glow effects, particles, and
    decorative code snippets.

### 3.2 Default theme and colors

Default theme: **Dark**.

Suggested dark palette:

  Token                Value       Usage
  -------------------- ----------- --------------------------------------
  `background`         `#0B0F14`   Main page background
  `surface`            `#121923`   Cards and modal surfaces
  `surface-elevated`   `#1B2633`   Elevated cards and controls
  `text-primary`       `#E6EDF3`   Main text
  `text-secondary`     `#8B9BAE`   Supporting text
  `border`             `#263342`   Dividers and borders
  `accent`             `#38BDF8`   Links, active indicators, highlights

Suggested light palette:

  Token                Suggested value   Usage
  -------------------- ----------------- --------------------------
  `background`         `#F5F7FA`         Main page background
  `surface`            `#FFFFFF`         Cards and modal surfaces
  `surface-elevated`   `#E9EEF4`         Elevated elements
  `text-primary`       `#17212B`         Main text
  `text-secondary`     `#596B7D`         Supporting text
  `border`             `#D5DEE8`         Dividers and borders
  `accent`             `#0284C7`         Links and highlights

Use semantic CSS variables/design tokens so both themes can be
maintained without duplicating component styles.

### 3.3 Typography

Recommended fonts:

-   **Space Grotesk** --- headings and prominent titles.
-   **Inter** --- body text and general UI.
-   **JetBrains Mono** --- section labels, dates, metadata, and
    technical labels.

Use monospace sparingly. Body paragraphs must remain easy to read.

### 3.4 Shape and visual treatment

-   Use restrained corner radii, generally 8--16px.
-   Use subtle borders rather than heavy shadows.
-   Avoid excessive gradients and neon glow.
-   Use consistent spacing and alignment.
-   Use rectangular portrait imagery rather than a circular avatar.
-   Maintain adequate contrast in both themes.

## 4. Global Page Structure

The page contains four primary sections and no conventional header:

``` text
App
├── Main / Scroll Container
│   ├── Summary Section
│   ├── Experience Section
│   ├── Projects Section
│   └── Education Section
├── Fixed Vertical Section Indicator
├── Floating Theme Toggle
└── Project Detail Modal
```

The contact/footer area is integrated at the bottom of Education. It is
not a fifth primary section.

### 4.1 Section sizing

-   Each primary section should target at least one viewport in height
    on desktop.
-   Use `min-height: 100svh` or an equivalent viewport-safe strategy.
-   Do not force content into a fixed height if it would clip or hide
    information.
-   A section may grow beyond one viewport when its content requires it.
-   Use consistent horizontal page gutters and a centered maximum
    content width.
-   Account for mobile browser UI and safe areas.

### 4.2 No header

Do not implement a conventional navbar or header.

The fixed vertical section indicator is the primary page navigation
control.

## 5. Scroll Behavior --- Hybrid Snap

Use CSS Scroll Snap as the foundation. Do not implement scroll locking
through custom wheel-event interception.

Suggested implementation direction:

``` css
html {
  scroll-behavior: smooth;
}

.main-scroll-container {
  height: 100svh;
  overflow-y: auto;
  scroll-snap-type: y proximity;
  overscroll-behavior-y: contain;
}

.page-section {
  min-height: 100svh;
  scroll-snap-align: start;
  scroll-snap-stop: always;
}
```

The exact snap strictness may be adjusted after testing. The intended
behavior is hybrid:

-   When a section fits comfortably within the viewport, scrolling
    should settle at the section boundary.
-   When a section is taller than the viewport, users must be able to
    read and scroll through all of its content.
-   Never trap users inside a section.
-   Do not prevent normal touch, trackpad, keyboard, or scrollbar
    interaction.
-   Modal scrolling must be independent of the page scroll.
-   When a project modal is open, prevent the background page from
    scrolling.
-   Restore the previous page scroll position when the modal closes.

If a nested scroll container creates usability or accessibility
problems, prefer a simpler document-level scrolling implementation with
snap applied to the main sections. The visible behavior matters more
than forcing a particular DOM structure.

## 6. Section Navigation --- Fixed Vertical Dots

Implement a fixed vertical indicator on the right side of the viewport.

It contains four dots corresponding to:

1.  Summary
2.  Experience
3.  Projects
4.  Education

Requirements:

-   Fixed position on desktop, vertically centered or slightly below
    center.
-   Active dot uses the accent color and is visually distinguishable.
-   Inactive dots use a muted neutral color.
-   Each dot is clickable and navigates to its corresponding section.
-   Provide accessible labels, e.g. `Go to Summary section`.
-   Use Intersection Observer or an equivalent reliable mechanism to
    determine the active section.
-   Avoid showing the indicator over important content; reserve
    sufficient right-side spacing.
-   On small screens, move the indicator to a less intrusive location or
    hide its text labels. It must not obstruct project controls or
    content.
-   The indicator must remain usable with keyboard navigation.

No separate text-based navbar is required.

## 7. Section 01 --- Summary

### Purpose

Introduce the person, communicate the professional positioning, show a
portrait, and provide a concise overview of technical skills.

### Desktop layout

Use a two-column layout, approximately 40:60:

-   Left: portrait photo.
-   Right: name, professional title, personal statement, CV download
    button, and categorized skills.

### Content order

1.  Small section label: `01 / ABOUT ME`.
2.  Profile photo.
3.  Name.
4.  Professional title focused on software development.
5.  Personal statement (approximately 2--3 sentences).
6.  Download CV PDF button.
7.  Technical skills grouped by category.

### Suggested skill categories

The final list must be verified by the owner. Potential categories:

-   Programming Languages
-   Backend & Frameworks
-   Frontend
-   Database
-   Tools & Platforms
-   Engineering / Computational Skills (only if relevant to the intended
    positioning)

Use skill chips or categorized lists. Do not use arbitrary percentage
proficiency bars.

### CV download

-   Place the Download CV button in Summary.
-   Store the PDF as a static public asset, for example
    `public/assets/resume.pdf`.
-   Use a clear filename for the downloaded PDF.
-   Ensure the link works on desktop and mobile.
-   Do not create a fake or placeholder CV file and present it as final.
-   If the final PDF is not supplied, implement the link target as a
    clearly documented pending asset.

### Portrait

-   Use a rectangular portrait with subtle rounded corners.
-   Do not generate or invent a personal portrait.
-   If no photo is supplied, use a neutral placeholder during
    development and mark it for replacement.
-   Ensure the image has appropriate dimensions and optimized file size.

### Content integrity

Do not invent the user's name, email, personal statement, or skill
proficiency. Use clearly marked content placeholders where information
is missing.

## 8. Section 02 --- Experience

### Purpose

Present professional and relevant research experience in a timeline that
can be scanned quickly.

### Layout

Use a vertical timeline:

-   Left side: date range.
-   Center: vertical line and point/dot.
-   Right side: role, organization, description,
    responsibilities/contributions, and relevant technologies.

### Visual behavior

-   The timeline line is muted.
-   The active or emphasized point uses the accent color.
-   Each timeline item may reveal subtly as it enters the viewport.
-   Dates should be visually secondary to role titles.
-   Newest experience appears first.
-   Keep spacing consistent between timeline entries.

### Content structure per item

``` text
Date range
Role / Position
Organization
Short overview
Selected responsibilities or contributions
Relevant technologies (optional)
```

Use approximately 3--5 concise bullets per substantial role. Avoid long
paragraphs.

### Accuracy requirements

-   Use verified employment dates and titles.
-   Do not imply the owner is currently employed at a previous employer.
-   Do not invent quantified impact or confidential company information.
-   If dates or descriptions are not confirmed, mark them as content to
    be supplied by the owner.

## 9. Section 03 --- Projects

### Purpose

Show selected projects visually. Some repositories are private, so short
demonstration videos are the primary evidence of the work.

### Main section layout

Use a horizontal project showcase / carousel.

-   Display one active project prominently.
-   Show other project thumbnails or selection controls nearby.
-   Users can select another project from the showcase.
-   Do not open a second project detail while another project modal is
    open.
-   Project selection and modal details must be separate interactions.

### Project card content

Each project should have:

-   Project thumbnail / poster image.
-   Project name.
-   Short category or subtitle.
-   Optional short one-line summary.
-   Clear visual affordance that the project can be opened.

### Project detail modal --- desktop

The modal is a central requirement.

**Dimensions and layout:**

-   Approximately 80% of viewport width (`80vw`).
-   Centered horizontally and vertically.
-   Maximum width may be applied on very wide screens.
-   Two columns, approximately 50:50.
-   Left column: video preview.
-   Right column: project information.
-   No internal vertical scrolling in the desktop modal.
-   All required information must fit in the modal at supported desktop
    viewport sizes.

**Left column:**

-   Video player.
-   Poster/thumbnail before playback.
-   Play/pause controls.
-   Video must not autoplay when the modal opens.
-   Use a responsive video aspect ratio, normally 16:9.
-   Preserve the video aspect ratio; do not stretch the video.
-   Provide a graceful fallback if a video is unavailable.

**Right column:**

1.  Project name.
2.  Project purpose / problem it addresses.
3.  Key features.
4.  Technology stack.
5.  Repository status (Public / Private), where useful.
6.  Optional external links, such as live demo or public repository.

**Modal controls:**

-   Visible close button.
-   Escape key closes the modal.
-   Clicking the backdrop may close the modal, provided accidental
    closure is avoided.
-   Lock background page scrolling while open.
-   Stop playback and release/pause media when closing.
-   Restore focus to the project card or control that opened the modal.
-   Ensure keyboard accessibility and sensible focus management.

**Important modal constraint:**

The desktop modal must not become a scrolling content panel. The
information must be concise enough to fit. If content is too long, edit
the content or simplify its presentation; do not silently add a vertical
scrollbar to the desktop modal.

### Project navigation rule

To view another project's details:

1.  Close the currently open modal.
2.  Return to the project showcase.
3.  Select another project.
4.  Open the new project's modal.

Do not place previous/next project navigation inside the modal.

### Mobile modal behavior

The desktop 50:50 layout cannot be preserved on narrow screens.

Use a mobile-specific adaptation:

-   Modal width should use nearly the full available viewport width,
    accounting for safe-area margins.
-   Stack video above project information.
-   Keep close control visible.
-   The modal may use a constrained scrollable content area on mobile if
    required to avoid clipping.
-   The no-scroll requirement applies to the desktop modal; mobile
    usability and access to all content take priority.
-   Ensure the video remains usable and the close button is reachable.
-   Prevent background page scrolling while the modal is open.

### Video performance

-   Use poster images.
-   Do not preload every project video.
-   Load video metadata or the video itself only when needed.
-   Prefer optimized MP4 (H.264) and/or WebM.
-   Do not autoplay project videos.
-   Use lazy loading where supported.
-   Avoid placing large video files directly in the source bundle.
-   Use an appropriate static asset host or object storage if the video
    files become large.

### Potential project entries

These are candidates, not claims that every project is complete or ready
to publish:

-   Atelier --- personal worldbuilding application.
-   QMPlayer --- native Android music player.
-   Crab News --- Indonesian news crawler and keyword aggregation.
-   C++ Physics Engine --- computational physics simulation project.

The owner must verify each project's current status, description,
features, technology stack, and video before publication. Mark
unfinished work as `In Progress` where appropriate.

## 10. Section 04 --- Education

### Purpose

Present academic background and relevant training in a compact
card/block layout.

### Layout

-   Use separate cards for each education or training entry.
-   The primary academic degree should receive greater visual emphasis.
-   Additional bootcamps or training can use smaller cards.
-   Avoid unnecessary timeline complexity.

### Card content

``` text
Institution / Provider
Degree / Program
Field of study
Completion year or date range
Optional relevant coursework or topics
```

Potential entries to verify:

-   Universitas Gadjah Mada --- Nuclear Engineering.
-   Xsis Java Full Stack Programmer Bootcamp.

Do not invent grades, honors, certificates, or completion dates.

### Integrated footer

Place the contact/footer area at the bottom of the Education section.

Include:

-   Email link.
-   LinkedIn link.
-   GitHub link.
-   Copyright line.
-   Optional short closing statement.

Do not create a fifth primary section just for contact.

## 11. Floating Theme Toggle

Implement a floating theme toggle button.

Requirements:

-   Fixed at the bottom-right corner of the viewport.
-   Remains visible while scrolling between sections.
-   Default theme is Dark.
-   Clicking toggles between Dark and Light.
-   Use an icon appropriate to the current/next theme (sun/moon).
-   Provide an accessible name such as `Switch to light theme` or
    `Switch to dark theme`.
-   Persist the user's selection in local storage.
-   On first visit, use Dark by default. Do not override the explicit
    default with the operating-system theme.
-   Apply the theme consistently to all sections, cards, modal,
    indicator, and controls.
-   Ensure it does not overlap the section indicator, modal close
    button, or important mobile controls.
-   Respect safe-area insets on mobile.
-   Use a subtle color transition; avoid flashing during initial render.

When a modal is open, the theme toggle may remain visible only if it
does not overlap the modal or interfere with modal controls. It is
acceptable to place it behind the modal overlay.

## 12. Responsive Design

Responsive behavior is a required feature, not a later enhancement.

### Desktop

-   Two-column Summary.
-   Experience timeline with dates on the left and details on the right.
-   Horizontal project showcase.
-   80vw two-column project modal.
-   Vertical dots on the right.
-   Floating theme toggle at bottom-right.

### Tablet

-   Reduce horizontal gutters and gaps.
-   Preserve readable typography.
-   Summary may use a narrower two-column layout or transition to
    stacked layout when needed.
-   Experience date and detail columns may become more compact.
-   Project showcase must remain touch-friendly.
-   Modal may use a slightly larger viewport proportion.

### Mobile

-   Summary becomes a stacked layout. Keep the profile photo prominent
    but not excessively tall.
-   Personal statement and skills remain readable.
-   Experience timeline becomes compact; dates may appear above role
    details or in a narrow column.
-   Project showcase supports touch swipe and visible selection
    controls.
-   Project detail modal becomes vertically stacked and may scroll
    internally.
-   Education cards stack vertically.
-   Section indicator must not cover content; move or simplify it.
-   Floating theme toggle must remain reachable without obscuring
    content.
-   Buttons and interactive targets should be comfortably touch-sized.
-   Respect safe-area insets.
-   Do not force desktop full-page snap behavior if it harms mobile
    usability. Use more flexible scrolling on small screens.

### Accessibility and reduced motion

-   Use semantic section headings and landmarks.
-   Provide alt text for meaningful images.
-   Ensure keyboard access to all controls.
-   Provide visible focus indicators.
-   Maintain sufficient text/background contrast.
-   Use accessible labels for icon-only buttons.
-   Support `prefers-reduced-motion: reduce`.
-   Avoid motion that prevents reading or causes discomfort.
-   Do not rely on color alone to communicate active states.

## 13. Motion and Interaction

Use subtle animation only.

Suggested motion:

  Element               Behavior
  --------------------- -------------------------------------------------
  Section content       Gentle fade-in and small upward reveal
  Experience timeline   Subtle reveal as entries enter viewport
  Project card          Small lift or border/accent transition on hover
  Project modal         Short fade and scale transition
  Theme toggle          Smooth color transition
  Section indicator     Active dot transition
  Scroll navigation     Smooth movement where supported

Suggested duration: approximately 200--500ms for UI transitions.

Avoid:

-   Cursor-following effects.
-   Excessive parallax.
-   Continuous typing animations.
-   Text scrambling.
-   Constant background particles.
-   Large or distracting entrance animations.

## 14. Suggested Technology Stack

Use the following stack unless the owner explicitly changes it:

-   React
-   Vite
-   TypeScript
-   Tailwind CSS
-   Motion for React (formerly Framer Motion) for subtle animations, if
    needed
-   Lucide icons
-   Vercel for deployment

No backend or database is required for the initial implementation.

Keep project and experience content in structured TypeScript data files.

## 15. Suggested Repository Structure

``` text
portfolio/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── profile/
│   │   │   └── projects/
│   │   ├── videos/
│   │   └── resume.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SectionIndicator.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── sections/
│   │   │   ├── SummarySection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   └── EducationSection.tsx
│   │   ├── projects/
│   │   │   ├── ProjectShowcase.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   └── ProjectDetailModal.tsx
│   │   └── ui/
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   └── education.ts
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   └── useTheme.ts
│   ├── styles/
│   │   ├── globals.css
│   │   └── themes.css
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── README.md
```

The exact structure may be refined during implementation, but preserve
separation between data, layout, sections, and reusable components.

## 16. Content Data Model

Use structured data rather than embedding all content directly in JSX.

Example shapes:

``` ts
export interface Project {
  id: string;
  name: string;
  subtitle: string;
  purpose: string;
  features: string[];
  technologies: string[];
  thumbnail: string;
  video?: string;
  repositoryVisibility: "public" | "private" | "none";
  repositoryUrl?: string;
  liveUrl?: string;
  status?: "completed" | "in-progress";
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  startDate: string;
  endDate?: string;
  description: string;
  contributions: string[];
  technologies?: string[];
}

export interface Education {
  id: string;
  institution: string;
  program: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}
```

Add appropriate types for profile and skills. Keep optional fields
optional and do not render empty labels or empty sections.

## 17. Performance and SEO

-   Optimize portrait and project thumbnails.
-   Use modern image formats where practical.
-   Lazy-load below-the-fold images.
-   Avoid preloading all project videos.
-   Use descriptive page title and meta description.
-   Add social sharing metadata.
-   Use semantic HTML.
-   Avoid unnecessary dependencies.
-   Prevent layout shifts by reserving image/video aspect ratios.
-   Test production build before deployment.

## 18. Implementation Phases

### Phase 1 --- Project setup

-   Initialize React + Vite + TypeScript.
-   Configure Tailwind CSS.
-   Configure fonts and design tokens.
-   Establish the base responsive layout.

### Phase 2 --- Core page and navigation

-   Build the four section containers.
-   Implement hybrid scroll behavior.
-   Implement the fixed vertical section indicator.
-   Verify section navigation and active-state detection.

### Phase 3 --- Summary and Experience

-   Build portrait/profile layout.
-   Build categorized skills.
-   Add CV download action.
-   Build the experience timeline.
-   Add subtle reveal interactions.

### Phase 4 --- Projects

-   Build the horizontal project showcase.
-   Build project selection behavior.
-   Build the desktop 80vw two-column modal.
-   Build mobile modal adaptation.
-   Implement video loading and playback lifecycle.
-   Verify that another project can only be opened after closing the
    current modal.

### Phase 5 --- Education and footer

-   Build education cards.
-   Add contact and social links at the bottom.
-   Verify the final section's scroll behavior.

### Phase 6 --- Theme and responsive polish

-   Implement floating theme toggle.
-   Persist theme selection.
-   Test dark and light themes.
-   Test desktop, tablet, and mobile layouts.
-   Test keyboard navigation and reduced-motion behavior.

### Phase 7 --- QA and deployment

-   Verify all links and downloadable assets.
-   Verify all project videos and thumbnails.
-   Test modal open/close behavior.
-   Test scroll snap with mouse wheel, trackpad, keyboard, and touch.
-   Test mobile browser viewport behavior.
-   Check accessibility and contrast.
-   Run lint, type checks, and production build.
-   Deploy to Vercel.

## 19. Acceptance Criteria

The implementation is considered ready when:

### Page structure

-   [ ] Exactly four primary sections exist in the specified order.
-   [ ] No conventional header/navbar is present.
-   [ ] Contact links appear at the end of Education.
-   [ ] Each section has a clear visual identity while remaining
    consistent with the overall theme.

### Scroll and navigation

-   [ ] Hybrid section snapping works on desktop.
-   [ ] Long content is never clipped or trapped.
-   [ ] Mobile scrolling remains comfortable.
-   [ ] Four-dot indicator reflects the active section.
-   [ ] Clicking a dot navigates to the correct section.
-   [ ] Keyboard and touch navigation work.

### Summary

-   [ ] Profile photo area is present.
-   [ ] Name, professional title, and personal statement are displayed.
-   [ ] Skills are categorized.
-   [ ] CV download button works when the final PDF is supplied.

### Experience

-   [ ] Experience is displayed as a vertical timeline.
-   [ ] Dates are on the left and role details are on the right on
    desktop.
-   [ ] Entries are ordered newest to oldest.
-   [ ] Dates and descriptions are verified by the owner.

### Projects

-   [ ] Main project showcase supports project selection.
-   [ ] Selecting a project opens its detail modal.
-   [ ] Desktop modal is approximately 80vw and has two columns.
-   [ ] Video is on the left; project information is on the right.
-   [ ] Desktop modal has no internal vertical scrollbar.
-   [ ] Video does not autoplay.
-   [ ] Closing the modal stops or pauses playback.
-   [ ] A different project can be opened only after closing the current
    modal.
-   [ ] Mobile modal stacks content and allows all information to be
    accessed.
-   [ ] Private repository URLs are not exposed.

### Education and footer

-   [ ] Education entries use separate blocks/cards.
-   [ ] Contact links are present at the bottom of Education.
-   [ ] No fifth primary section is introduced.

### Theme and responsive behavior

-   [ ] Dark is the default theme.
-   [ ] Floating theme toggle remains available while scrolling.
-   [ ] Theme preference persists after reload.
-   [ ] Light theme has complete styling, not just a changed background.
-   [ ] Layout works on desktop, tablet, and mobile.
-   [ ] No fixed control obscures important content.

### Quality

-   [ ] No fabricated personal or project information is published.
-   [ ] All controls have accessible names and keyboard support.
-   [ ] Reduced-motion preferences are respected.
-   [ ] Images and videos are optimized.
-   [ ] Type checks, lint, and production build pass.

## 20. Instructions to the AI Developer

Treat this document as the source of truth for product behavior and
design direction.

Before implementation:

1.  Inspect the existing repository and identify its current stack and
    conventions.
2.  If the repository already exists, preserve working configuration and
    avoid unnecessary rewrites.
3.  Identify missing personal content and assets.
4.  Create a concise implementation plan mapped to the phases above.
5.  Do not fabricate content, dates, achievements, project features,
    links, photos, or CV files.
6.  Use placeholders only where required, and make them obvious and easy
    to replace.

During implementation:

-   Build reusable components.
-   Keep data separate from presentation.
-   Use semantic and accessible markup.
-   Test scroll behavior and modal behavior early, because they are
    central to the design.
-   Do not compromise desktop modal constraints without documenting the
    reason.
-   Do not add unrequested sections or major visual features.
-   Keep the design consistent with the Dark Technical direction.

At completion:

-   Run type checking, linting, and production build.
-   Report completed phases.
-   Report any missing content/assets that still require owner input.
-   Report known limitations and how to test the key interactions.
