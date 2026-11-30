// All page copy lives here, so content changes never touch component code.
// Anything in [[double brackets]] is a placeholder waiting for real content.

export type Project = {
  name: string
  kind: string // company and year, shown small above the description
  description: string
}

export const site = {
  name: 'Tucker Lavell',
  title: 'Senior QA Analyst',
  availability: 'Open to senior QA roles',
  location: '[[Remote · City]]',
  valueStatement: '[[One-line value statement, in your own words]]',

  links: {
    email: 'mailto:[[EMAIL]]',
    resume: '[[RESUME_PDF_URL]]',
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
