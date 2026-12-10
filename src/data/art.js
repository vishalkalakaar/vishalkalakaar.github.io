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
import art10 from '../assets/art/art-10.jpg'
import art11 from '../assets/art/art-11.jpg'
import art12 from '../assets/art/art-12.jpg'
import art13 from '../assets/art/art-13.jpg'
import art14 from '../assets/art/art-14.jpg'
import art15 from '../assets/art/art-15.jpg'
import art16 from '../assets/art/art-16.jpg'
import art17 from '../assets/art/art-17.jpg'
import art18 from '../assets/art/art-18.jpg'
import art19 from '../assets/art/art-19.jpg'
import art20 from '../assets/art/art-20.jpg'
import art21 from '../assets/art/art-21.jpg'
import art22 from '../assets/art/art-22.jpg'
import art23 from '../assets/art/art-23.jpg'
import art24 from '../assets/art/art-24.jpg'
import art25 from '../assets/art/art-25.jpg'
import art26 from '../assets/art/art-26.jpg'
import art27 from '../assets/art/art-27.jpg'
import art28 from '../assets/art/art-28.jpg'
import art29 from '../assets/art/art-29.jpg'
import art30 from '../assets/art/art-30.jpg'
import art31 from '../assets/art/art-31.jpg'

import { ov } from '../lib/overrides'

export const artworks = [
  { id: 1, title: 'Shushant Singh Rajput', image: ov('art/art-01.jpg', art01), year: '', description: 'Some smiles stay with us forever. A pencil portrait of SSR.', ratio: 0.75 },
  { id: 2, title: 'Robert Downey Jr.', image: ov('art/art-02.jpg', art02), year: '', description: '"I am Iron Man." — Hand-drawn graphite tribute to Robert Downey Jr.', ratio: 0.8 },
  { id: 3, title: 'Quiet Face', image: ov('art/art-03.jpg', art03), year: '', description: 'Charcoal based monochrome showing sadness.', ratio: 0.8 },
  { id: 4, title: 'Game of Lights', image: ov('art/art-04.jpg', art04), year: '', description: 'Is it real or drawn? Totally graphite....', ratio: 0.9 },
  { id: 5, title: 'Cuteness on its peak', image: ov('art/art-05.jpg', art05), year: '', description: 'I always love playing and spending time with dogs so i made one to keep him with me..', ratio: 0.75 },
  { id: 6, title: 'My world on a paper', image: ov('art/art-06.jpg', art06), year: '', description: 'My Mom, My little effort to make her happy.', ratio: 0.9 },
  { id: 7, title: 'Held Gaze - Shiv Shakti', image: ov('art/art-07.jpg', art07), year: '', description: 'Truely divine, Feel the energy.', ratio: 1 },
  { id: 8, title: 'Pen, Paper & Strokes - Subhman Gill', image: ov('art/art-08.jpg', art08), year: '', description: 'Tried to make something different so that i can get used to of it..', ratio: 0.8 },
  { id: 9, title: 'Customized Portrait', image: ov('art/art-09.jpg', art09), year: '', description: 'A4 sized customized portrait made on order..', ratio: 0.8 },	
  { id: 10, title: 'Dr. BR Ambedkar', image: ov('art/art-10.jpg', art10), year: '', description: 'Pen, Paper and strokes.. A tributr to Dr. Bhimrao Ambedkar', ratio: 0.8 },	
  { id: 11, title: 'Lord Hanuman', image: ov('art/art-11.jpg', art11), year: '', description: 'Pen, Pencil, Paper and colour shades... Truely divine', ratio: 0.8 },	
  { id: 12, title: 'Magic of Charcoal', image: ov('art/art-12.jpg', art12), year: '', description: 'Realistic cat with eyes you feel amazing..', ratio: 1.5 },	
  { id: 13, title: 'The Lion’s Stare', image: ov('art/art-13.jpg', art13), year: '', description: 'A hand-drawn pen portrait of a lion’s face on paper, capturing raw strength and detail with every ink stroke.', ratio: 0.8 },	
  { id: 14, title: 'Portrait of Innocence', image: ov('art/art-14.jpg', art14), year: '', description: 'Hand-drawn child portrait in pencil on paper—soft shading and fine detail.', ratio: 0.7 },	
  { id: 15, title: 'Commissioned Pencil Portrait', image: ov('art/art-15.jpg', art15), year: '', description: 'Custom hand-drawn portrait of a boy in graphite on paper.', ratio: 0.8 },	
  { id: 16, title: 'Two Hearts, One Frame', image: ov('art/art-16.jpg', art16), year: '', description: 'Bringing a young couple’s shared smile to life on paper through soft graphite strokes and realistic detail.', ratio: 0.7 },	
  { id: 17, title: 'Timeless Bond in Color', image: ov('art/art-17.jpg', art17), year: '', description: 'A hand-drawn color pencil portrait of a couple in their mid-forties, bringing their warmth and years of togetherness to life with rich, layered tones.', ratio: 0.7 },	
  { id: 18, title: 'Graphite Study', image: ov('art/art-18.jpg', art18), year: '', description: 'Hand-drawn pencil portrait of a young boy on paper—pure detail and contrast.', ratio: 0.7 },	
  { id: 19, title: 'Portrait in Graphite', image: ov('art/art-19.jpg', art19), year: '', description: 'A hand-drawn pencil portrait of a man on paper, capturing strength, depth, and lifelike detail through fine shading.', ratio: 0.8 },	
  { id: 20, title: 'Graphite Study', image: ov('art/art-20.jpg', art20), year: '', description: 'Hand-drawn pencil portrait of a young boy on paper—pure detail and contrast.', ratio: 0.7 },	
  { id: 21, title: 'Together in Graphite: A Family Portrait', image: ov('art/art-21.jpg', art21), year: '', description: '• A hand-drawn landscape pencil portrait of a family of four, capturing the bond between parents and their two sons through soft shading and lifelike detail.', ratio: 1.6 },	
  { id: 22, title: 'Grace & Togetherness in Graphite', image: ov('art/art-22.jpg', art22), year: '', description: 'A hand-drawn graphite and charcoal portrait of a couple on paper, capturing their gentle smiles, rich clothing textures, and warm bond in lifelike detail.', ratio: 0.8 },	
  { id: 23, title: 'Serenity in Shade', image: ov('art/art-23.jpg', art23), year: '', description: 'A bespoke hand-drawn portrait crafted with delicate shading, crisp jewelry details, and bold dark tones.', ratio: 0.7 },	
  { id: 24, title: 'A Smile Worth Sketching', image: ov('art/art-24.jpg', art24), year: '', description: 'Drawing my nephew’s cheerful smile on paper—bringing his lively spirit to life through soft graphite shading and deep charcoal tones.', ratio: 0.8 },	
  { id: 25, title: 'Light in the Dark', image: ov('art/art-25.jpg', art25), year: '', description: 'Hand-drawn Gothic arch window on paper—deep charcoal shadows, textured brick, and glowing light.', ratio: 0.8 },	
  { id: 26, title: 'The Mastermind in Graphite', image: ov('art/art-26.jpg', art26), year: '', description: 'A hand-drawn graphite and charcoal portrait of Álvaro Morte as The Professor from Money Heist, capturing his calm smirk, iconic glasses, and textured suit on paper.', ratio: 0.7 },	
  { id: 27, title: 'The Hitman Sharma', image: ov('art/art-27.jpg', art27), year: '', description: 'Bringing the Hitman’s quiet determination to life on paper with deep charcoal beard textures, soft skin shading, and crisp cap details.', ratio: 0.8 },	
  { id: 28, title: 'Natural Grace', image: ov('art/art-28.jpg', art28), year: '', description: 'A hand-drawn graphite and charcoal portrait of a girl, capturing her calm expression, flowing hair, and textured shirt details on paper.', ratio: 0.8 },	
  { id: 29, title: 'The Smile Queen in Shade', image: ov('art/art-29.jpg', art29), year: '', description: 'Bringing Sai Pallavi’s effortless warmth and candid joy to life on paper with smooth skin shading, fine hair strands, and deep charcoal contrast.', ratio: 0.7 },	
  { id: 30, title: 'Fearless Tokyo', image: ov('art/art-30.jpg', art30), year: '', description: 'A hand-drawn graphite and charcoal portrait of Úrsula Corberó as Tokyo from Money Heist, capturing her bold gaze, signature bob cut, and iconic choker on paper.', ratio: 0.8 },	
  { id: 31, title: 'The Rising Star: Yashasvi Jaiswal', image: ov('art/art-31.jpg', art31), year: '', description: 'A hand-drawn graphite and charcoal portrait of Yashasvi Jaiswal in his Indian cricket jersey, capturing his bright smile and youthful energy on paper.', ratio: 0.8 },	
]
