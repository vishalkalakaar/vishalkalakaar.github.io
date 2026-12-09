// Internal (UI-side) lead shapes. Not coupled to any backend format —
// see services/api/leadService.js for the mapping.

export const emptySketchLead = {
  leadType: 'sketch',
  name: '',
  email: '',
  phone: '',
  company: '',
  projectType: 'Sketch',
  description: '',
  subjects: '',
  size: '',
  style: '',
  budget: '',
  timeline: '',
  requirements: '',
  referenceFiles: [],
}

export const emptyWebLead = {
  leadType: 'web',
  name: '',
  email: '',
  phone: '',
  company: '',
  projectType: '',
  websiteUrl: '',
  description: '',
  features: [],
  technology: '',
  budget: '',
  timeline: '',
  requirements: '',
  referenceFiles: [],
}

// What are you looking for? `type` is also the ?type= value in /contact URLs.
export const inquiryOptions = [
  { id: 'sketch', label: 'Sketch', lead: 'sketch', projectType: 'Sketch' },
  { id: 'website', label: 'Website', lead: 'web', projectType: 'Website' },
  { id: 'web', label: 'Web app', lead: 'web', projectType: 'Web Application' },
  { id: 'api', label: 'API', lead: 'web', projectType: 'API Development' },
  { id: 'fintech', label: 'FinTech', lead: 'web', projectType: 'FinTech Development' },
  { id: 'other', label: 'Other', lead: 'web', projectType: 'Other' },
]

// Extra software categories from the brief (shown as a refine step for web leads).
export const softwareCategories = [
  'Website',
  'Web Application',
  'API Development',
  'API Integration',
  'FinTech Development',
  'Custom Software',
  'Other',
]

export const featureOptions = ['User accounts', 'Payments', 'Dashboard', 'Admin panel', 'Third-party APIs', 'Reports']
