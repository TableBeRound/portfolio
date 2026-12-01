// All page copy lives here, so content changes never touch component code.
// Anything in [[double brackets]] is a placeholder waiting for real content.

export type Job = { years: string; company: string; role: string }

export type Contribution = { name: string; description: string }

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
  },

  // Violet footer band
  contact: {
    heading: ["Let's start breaking", 'something together'],
  },

  links: {
    // The PDF in the repo's Supporting Docs folder, shown by GitHub once it is pushed to main
    resume:
      'https://github.com/TableBeRound/portfolio/blob/main/Supporting%20Docs/TuckerLavell-Resume-Portfolio.pdf',
    linkedin: 'https://www.linkedin.com/in/tucker-lavell',
    github: 'https://github.com/TableBeRound?tab=repositories',
  },

  // Lead worded exactly by the owner (2026-12-01). Lead in ink, rest in lighter grey on its own line.
  about: {
    lead: "I'm Tucker, a senior quality analyst. I've worked as a business analyst, a quality analyst, and a developer.",
    // [before, word in violet italic, after]
    rest: [
      "My last project wrapped up, and I'm looking for my ",
      'next',
      ' team.',
    ],
  },

  // Owner's history (2026-12-01), newest first
  experience: [
    {
      years: 'Apr 2024 – May 2026',
      company: 'Take2 / Dept. of Veterans Affairs',
      role: 'QA Lead',
    },
    {
      years: 'Sep 2021 – Apr 2024',
      company: 'Take2 / Dept. of Veterans Affairs',
      role: 'Quality Assurance Analyst',
    },
    {
      years: 'Jul 2020 – Sep 2021',
      company: 'Keywords Studios',
      role: 'Game Tester',
    },
  ] satisfies Job[],

  // Owner's skills, regrouped with unslop and approved by the owner (2026-12-01)
  skills: [
    {
      label: 'Testing',
      items: [
        'Manual',
        'Functional',
        'Regression',
        'Integration',
        'Smoke',
        'Unit',
        'UAT',
        'API testing',
        'Section 508',
        'Accessibility',
      ],
    },
    {
      label: 'Process and domain',
      items: [
        'Formal test plans',
        'Defect lifecycle',
        'Claims-based healthcare systems',
        'HIPAA',
      ],
    },
    {
      label: 'Tools',
      items: [
        'Jira',
        'Xray',
        'JAWS',
        'Postman',
        'SoapUI',
        'Swagger / OpenAPI',
        'Playwright',
        'Git',
        'GitHub',
        'GitHub Copilot',
      ],
    },
    {
      label: 'Languages and web',
      items: [
        'C',
        'C++',
        'C#',
        'SQL',
        'JavaScript',
        'Node.js',
        'Express.js',
        'npm',
        'HTML',
        'CSS',
        'JSON',
        'XML',
        'REST',
        'SOAP',
        'OOP',
      ],
    },
    {
      label: 'Cloud and systems',
      items: ['AWS (EC2, EKS)', 'Linux', 'Command line and CLI tools'],
    },
  ] satisfies SkillGroup[],

  // Owner's wording (2026-12-01); hyphens and sentence case fixed only
  contributions: {
    heading: 'Professional Growth and Contributions',
    items: [
      {
        name: 'AWS server migration',
        description:
          'Led a project-wide testing effort across multiple environment upgrades from self-hosted servers to AWS cloud infrastructure.',
      },
      {
        name: 'Digitizing application',
        description:
          'Created test plans to execute on-site testing of a desktop app that securely scanned documents according to IRS standards.',
      },
      {
        name: 'EKS upgrades',
        description:
          'Organized a team migration plan for our containerized services from self-hosted Kubernetes clusters to AWS EKS.',
      },
      {
        name: 'Java 11 upgrades',
        description:
          'Created a team-wide strategy and process for testing our internal monolithic applications as we upgraded from Java 8 to Java 11.',
      },
    ] satisfies Contribution[],
  },
} as const
