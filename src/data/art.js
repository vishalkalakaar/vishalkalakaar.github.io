// ============================================================================
// ARTWORK DATA — replace images by overwriting src/assets/art/art-01.jpg …
// (same names), or edit entries here. `ratio` = width / height (layout hint).
// The Desk and Viewer read only this file.
// ============================================================================
import art01 from '../assets/art/art-01.jpg'
import art02 from '../assets/art/art-02.jpg'
import art03 from '../assets/art/art-03.jpg'
import art04 from '../assets/art/art-04.jpg'
import art05 from '../assets/art/art-05.jpg'
import art06 from '../assets/art/art-06.jpg'
import art07 from '../assets/art/art-07.jpg'
import art08 from '../assets/art/art-08.jpg'
import art09 from '../assets/art/art-09.jpg'
import { ov } from '../lib/overrides'

export const artworks = [
  { id: 1, title: 'Shushant Singh Rajput', image: ov('art/art-01.jpg', art01), year: '', description: 'Some smiles stay with us forever. A pencil portrait of SSR.', ratio: 0.75 },
  { id: 2, title: 'Robert Downey Jr.', image: ov('art/art-02.jpg', art02), year: '', description: '"I am Iron Man." — Hand-drawn graphite tribute to Robert Downey Jr.', ratio: 1 },
  { id: 3, title: 'Quiet Face', image: ov('art/art-03.jpg', art03), year: '', description: 'Charcoal based monochrome showing sadness.', ratio: 0.8 },
  { id: 4, title: 'Game of Lights', image: ov('art/art-04.jpg', art04), year: '', description: 'Is it real or drawn? Totally graphite....', ratio: 1.25 },
  { id: 5, title: 'Cuteness on its peak', image: ov('art/art-05.jpg', art05), year: '', description: 'I always love playing and spending time with dogs so i made one to keep him with me..', ratio: 0.75 },
  { id: 6, title: 'My world on a paper', image: ov('art/art-06.jpg', art06), year: '', description: 'My Mom, My little effort to make her happy.', ratio: 0.9 },
  { id: 7, title: 'Held Gaze - Shiv Shakti', image: ov('art/art-07.jpg', art07), year: '', description: 'Truely divine, Feel the energy.', ratio: 1 },
  { id: 8, title: 'Pen, Paper & Strokes - Subhman Gill', image: ov('art/art-08.jpg', art08), year: '', description: 'Tried to make something different so that i can get used to of it..', ratio: 0.8 },
  { id: 9, title: 'Customized Portrait', image: ov('art/art-09.jpg', art09), year: '', description: 'A4 sized customized portrait made on order..', ratio: 0.8 },	
]
