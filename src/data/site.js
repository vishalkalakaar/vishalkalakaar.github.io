// SITE CONFIG — add your GitHub / LinkedIn URLs here (left empty on purpose).
export const site = {
  name: 'Vishal Shakya',
  monogram: 'VS', // swap for a real logo in components/Brand.jsx later
  title: 'Vishal Shakya — Software Developer & Artist',
}

export const socials = {
  instagram: { label: 'Instagram', handle: '@vishal_kalakaar', url: 'https://www.instagram.com/vishal_kalakaar/' },
  github: { label: 'GitHub', handle: '', url: '' }, // TODO: add your GitHub URL
  linkedin: { label: 'LinkedIn', handle: '', url: '' }, // TODO: add your LinkedIn URL
}

export const nav = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/art', label: 'Art' },
  { to: '/contact', label: 'Contact' },
]

// Profile photo placeholder — replace src/assets/profile/profile.jpg
import _profile from '../assets/profile/profile.jpg'
import _hero from '../assets/hero/sketch.jpg'
import { ov } from '../lib/overrides'
export const profileImage = ov('profile/profile.jpg', _profile)
// Hero sketch placeholder (the one you rub away) — replace src/assets/hero/sketch.jpg
export const heroSketch = ov('hero/sketch.jpg', _hero)
