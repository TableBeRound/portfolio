// All page copy lives here, so content changes never touch component code.
// Anything in [[double brackets]] is a placeholder waiting for real content.

export type Project = {
  name: string
  kind: string // company and year, shown small above the description
  description: string
}

export type SkillGroup = { label: string; items: string[] }

export type ContactLink = {
  label: string
  value: string // what the visitor sees
  href: string
  external?: boolean // opens in a new tab
  download?: boolean
}

export const site = {
  name: 'Tucker Lavell',
  title: 'Senior QA Analyst',
  // Value statement, shown large under the title card, with five topics below it.
  // Lead rewritten from the owner's summary with unslop: same facts, no hype words, no trailing period.
  statement: {
    lead: 'I test software for federal government contracts, from business requirements to release',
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
    resume: '[[RESUME_PDF_URL]]',
  },

  about: {
    heading: '[[About heading]]',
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

  contact: {
    heading: '[[Contact heading]]',
    links: [
      { label: 'Email', value: '[[EMAIL]]', href: 'mailto:[[EMAIL]]' },
      {
        label: 'LinkedIn',
        value: '[[linkedin.com/in/…]]',
        href: '[[LINKEDIN_URL]]',
        external: true,
      },
      {
        label: 'GitHub',
        value: '[[github.com/…]]',
        href: '[[GITHUB_URL]]',
        external: true,
      },
      {
        label: 'Résumé',
        value: 'Download PDF',
        href: '[[RESUME_PDF_URL]]',
        download: true,
      },
    ] satisfies ContactLink[],
  },
} as const
