// All page copy lives here, so content changes never touch component code.
// Anything in [[double brackets]] is a placeholder waiting for real content.

export type Project = {
  name: string
  kind: string // company and year, shown small above the description
  description: string
}

export type SkillGroup = { label: string; items: string[] }

export const site = {
  name: 'Tucker Lavell',
  title: 'Senior QA Analyst',
  status: 'Looking for work', // in the fixed bar, next to the briefcase

  // Impact statement: "I BREAK software, / then tell you how". The word is animated.
  hero: {
    before: 'I',
    word: 'BREAK',
    after: 'software,',
    line2: 'then tell you how',
    // Testing focus areas, worded by the owner
    topics: [
      'Section 508 (A11Y)',
      'Manual (UI)',
      'Regression',
      'User Acceptance',
      'API Unit',
    ],
  },

  links: {
    email: 'mailto:[[EMAIL]]', // "Get in touch"
    resume: '[[RESUME_PDF_URL]]',
    linkedin: '[[LINKEDIN_URL]]',
    github: '[[GITHUB_URL]]',
  },

  about: {
    heading: 'How I break it',
    paragraphs: ['[[3–4 sentences about you, in plain language]]'],
  },

  skills: {
    heading: '[[Skills heading]]',
    groups: [
      {
        label: '[[Group, e.g. Test strategy]]',
        items: ['[[Skill]]', '[[Skill]]'],
      },
      {
        label: '[[Group, e.g. Automation]]',
        items: ['[[Skill]]', '[[Skill]]'],
      },
      { label: '[[Group, e.g. CI/CD]]', items: ['[[Skill]]', '[[Skill]]'] },
      { label: '[[Group, e.g. Tools]]', items: ['[[Skill]]', '[[Skill]]'] },
    ] satisfies SkillGroup[],
  },

  projects: {
    heading: '[[Project section heading]]',
    items: [
      {
        name: '[[Project name]]',
        kind: '[[Company · Year]]',
        description: '[[What you did and what changed, with the figure]]',
      },
      {
        name: '[[Project name]]',
        kind: '[[Company · Year]]',
        description: '[[What you did and what changed, with the figure]]',
      },
    ] satisfies Project[],
  },
} as const
