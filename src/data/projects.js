// ============================================================================
// PROJECT DATA. Only facts you provided are stated as facts.
// Anything starting with "EDIT:" is a placeholder shown in a dashed note.
// No revenue, users, volumes or team sizes are claimed anywhere.
// Screenshots: replace files in src/assets/projects/<id>/ (see ProjectPage.jsx).
// ============================================================================
export const projects = [
  {
    id: 'mybond',
    index: '01',
    title: 'mybond.in',
    url: 'https://mybond.in',
    category: 'FinTech',
    chapter: 'Financial transactions · Bonds · API integrations',
    tagline: 'A platform for dealing in secondary-market bonds.',
    technologies: ['ASP.NET', '.NET', 'C#', 'REST APIs', 'JavaScript'],
    integrations: ['NSE', 'NSDL', 'CDSL', 'Digio'],
    theme: { bg: '#2b4bff', fg: '#f3ede0', accent: '#ffc400' },
    caseStudy: [
      ['The product', 'A platform for dealing in secondary-market bonds. One of my major FinTech development projects.'],
      ['The problem', 'EDIT: Describe the problem this product solves, in your own words.'],
      ['My role', 'I worked on the development and implementation of the platform, including integrations with NSE, NSDL, CDSL and Digio as part of the product.'],
      ['Development', 'EDIT: How you approached the build — modules you owned, how you worked with the team.'],
      ['Challenges', 'EDIT: A challenge you are comfortable sharing. Avoid confidential implementation details.'],
      ['Product experience', 'EDIT: The experience a user goes through.'],
      ['Key learnings', 'Working with complex third-party financial APIs inside a real product teaches you to design for things you do not control.'],
    ],
    // conceptual bond journey (not a claim about exact product screens)
    journey: ['Discover bond', 'Evaluate', 'Select', 'Invest', 'Transaction', 'Confirmation'],
    journeyDetail: [
      'Browse what is available.',
      'Look closely at the details.',
      'Pick the one that fits.',
      'Commit to it.',
      'Systems talk to each other.',
      'Done. A confirmation lands.',
    ],
    stack: ['Frontend', 'Backend', 'API integrations', 'Financial data', 'Database', 'User experience'],
  },
  {
    id: 'rrfinance',
    index: '02',
    title: 'rrfinance.com',
    url: 'https://rrfinance.com',
    category: 'Financial Products',
    chapter: 'Financial products · Digital ecosystem',
    tagline: 'A platform where different financial products are available.',
    technologies: [],
    integrations: [],
    theme: { bg: '#ffc400', fg: '#1b1b1f', accent: '#2b4bff' },
    caseStudy: [
      ['Project overview', 'A platform where different financial products are available — my experience of working on a broader financial-product ecosystem.'],
      ['My role', 'EDIT: Describe your role on this project.'],
      ['Technologies', 'EDIT: List the technologies you used.'],
      ['Key features', 'EDIT: List the key features you worked on.'],
      ['Technical challenges', 'EDIT: Challenges you are comfortable sharing.'],
      ['My contribution', 'EDIT: Describe your contribution.'],
      ['Learnings', 'EDIT: What did this project teach you?'],
    ],
    // placeholder product cards for the swipe deck (EDIT names)
    products: ['Product 01', 'Product 02', 'Product 03', 'Product 04', 'Product 05'],
  },
  {
    id: 'rrbuddy',
    index: '03',
    title: 'rrbuddy.com',
    url: 'https://rrbuddy.com',
    category: 'Partner Operations',
    chapter: 'Partners · Operations · Sub-broker management',
    tagline: 'A platform used to handle and manage sub-brokers.',
    technologies: [],
    integrations: [],
    theme: { bg: '#ff4f79', fg: '#1b1b1f', accent: '#f3ede0' },
    caseStudy: [
      ['Project overview', 'A platform used to handle and manage sub-brokers — the operational and management side of the financial ecosystem.'],
      ['My role', 'EDIT: Describe your role on this project.'],
      ['Technologies', 'EDIT: List the technologies you used.'],
      ['Features', 'EDIT: List the features you worked on.'],
      ['Challenges', 'EDIT: Challenges you are comfortable sharing.'],
      ['My contribution', 'EDIT: Describe your contribution.'],
      ['Learnings', 'EDIT: What did this project teach you?'],
    ],
    flow: ['People', 'Partners', 'Operations', 'Technology'],
  },
]

export const getProject = (id) => projects.find((p) => p.id === id)
