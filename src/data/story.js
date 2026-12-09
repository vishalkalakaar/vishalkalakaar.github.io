// STORY + TECH DATA — everything here comes from your brief.

export const journey = [
  { key: 'design', label: 'Design', text: 'I started with pixels. First job: web designer.' },
  { key: 'laravel', label: 'Laravel', text: 'Hired to design, I ended up carrying the whole Laravel project — frontend, backend, database, delivery.' },
  { key: 'software', label: 'Software', text: 'Knowing how complete products get built pulled me deeper into software development.' },
  { key: 'dotnet', label: 'ASP.NET / .NET', text: 'C# and .NET became my main stack.' },
  { key: 'apis', label: 'APIs', text: 'I consume APIs, and I build them — including for Android apps.' },
  { key: 'fintech', label: 'FinTech', text: 'Financial platforms, where the details are never optional.' },
  { key: 'products', label: 'Products', text: 'Real products: mybond.in, rrfinance.com, rrbuddy.com.' },
  { key: 'ai', label: 'AI', text: 'I actively use and explore modern AI tools to move faster and think wider.' },
  { key: 'art', label: 'Art', text: 'And through all of it, I kept drawing.' },
]

export const groups = {
  dev: { label: 'Development', color: 'a', line: 'The core of how I build.' },
  frontend: { label: 'Frontend', color: 'b', line: 'Where interfaces come to life.' },
  api: { label: 'APIs & Integrations', color: 'c', line: 'Consumed and built — used inside real products.' },
  cms: { label: 'CMS', color: 'd', line: 'Content-driven sites.' },
  ai: { label: 'AI', color: 'e', line: 'Actively explored. Leverage, not magic.' },
  art: { label: 'Art (the fun group)', color: 'fg', line: 'The non-negotiable extras.' },
}

const raw = [
  ['Nt', '.NET', 'dev'], ['As', 'ASP.NET', 'dev'], ['C#', 'C#', 'dev'], ['Lv', 'Laravel', 'dev'],
  ['Ht', 'HTML', 'frontend'], ['Cs', 'CSS', 'frontend'], ['Bs', 'Bootstrap', 'frontend'], ['Tw', 'Tailwind CSS', 'frontend'],
  ['Js', 'JavaScript', 'frontend'], ['jQ', 'jQuery', 'frontend'], ['Re', 'React', 'frontend'],
  ['Rs', 'REST APIs', 'api'], ['Ac', 'API consumption', 'api'], ['Ad', 'API development', 'api'],
  ['Ns', 'NSE', 'api'], ['Nd', 'NSDL', 'api'], ['Cd', 'CDSL', 'api'], ['Dg', 'Digio', 'api'],
  ['Wp', 'WordPress', 'cms'],
  ['Ai', 'Modern AI tools', 'ai'], ['Aa', 'AI-assisted development', 'ai'], ['Aw', 'AI productivity workflows', 'ai'],
  ['Pn', 'Pencil', 'art'], ['Gr', 'Graphite', 'art'], ['Pp', 'Paper', 'art'],
]
export const elements = raw.map(([sym, name, group], i) => ({ n: i + 1, sym, name, group }))

export const aiPoints = [
  'Move faster on development',
  'Research solutions',
  'Experiment with ideas',
  'Improve workflows',
  'Speed up repetitive tasks',
  'Explore creative possibilities',
]

// A short scripted pair-programming exchange (illustrative, not a claim).
export const aiChat = [
  { who: 'me', text: 'Need to turn a messy third-party response into something sane.' },
  { who: 'ai', text: 'First draft of the mapper is ready — plus a few edge cases worth checking.' },
  { who: 'me', text: 'Good start. I’ll review it, break it, and fix what it missed.' },
  { who: 'ai', text: 'Want test cases for the failure paths?' },
  { who: 'me', text: 'Yes. Then I ship it.' },
]

export const devWords = ['.NET', 'C#', 'ASP.NET', 'APIs', 'FinTech', 'React', 'REST', 'Laravel', 'Tailwind', 'NSE', 'NSDL', 'CDSL', 'Digio']
export const artWords = ['pencil', 'graphite', 'portraits', 'faces', 'paper', 'shading', 'stories', 'sketch', 'eraser', 'lines']

export const philosophy = [
  'I build software for systems that don’t always fit inside a simple box.',
  'When the screen goes quiet, I draw.',
  'Some problems need code. Some need a pencil.',
]
