// Every replaceable image. `key` = path inside src/assets (always saved as .jpg).
const art = Array.from({ length: 8 }, (_, i) => ({ key: `art/art-0${i + 1}.jpg`, label: `Artwork ${i + 1}`, group: 'Art — sketches', hint: 'Shown on the Art desk and Home' }))
export const SLOTS = [
  { key: 'profile/profile.jpg', label: 'Profile photo', group: 'You', hint: 'About page, portrait 4:5 works best' },
  { key: 'hero/sketch.jpg', label: 'Hero sketch', group: 'You', hint: 'Revealed when visitors rub the home hero (landscape or portrait)' },
  ...art,
  { key: 'projects/mybond/screenshot-01.jpg', label: 'mybond.in screenshot', group: 'Projects', hint: 'Landscape, about 14:9' },
  { key: 'projects/rrfinance/screenshot-01.jpg', label: 'rrfinance.com screenshot', group: 'Projects', hint: 'Landscape, about 14:9' },
  { key: 'projects/rrbuddy/screenshot-01.jpg', label: 'rrbuddy.com screenshot', group: 'Projects', hint: 'Landscape, about 14:9' },
]
