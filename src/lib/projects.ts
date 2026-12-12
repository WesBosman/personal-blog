import type { ImageMetadata } from 'astro';
import simpleSolitaire from '../images/projects/simple-solitaire.png';
import clockOfClocks from '../images/projects/clock-of-clocks.png';
import matrixRain from '../images/projects/matrix-rain.png';
import memorySnapped from '../images/projects/memory-snapped.png';

export type Project = {
  name: string;
  description: string;
  image: ImageMetadata;
  /** An animated version to show instead of the still image (served from public/). */
  animation?: string;
  alt: string;
  /** Show the whole image on this background instead of cropping it to fit. */
  letterbox?: string;
  tech: string[];
  /** Public source code. Leave out for private repos. */
  repo?: string;
  /** Where to play with it: its own site, or a demo built into this one (npm run demos). */
  live?: string;
};

// Add a project here and it appears on /projects.
export const projects: Project[] = [
  {
    name: 'Memory Snapped',
    description:
      'A 90s memory matching game for 1 to 4 players: mall food courts, mixtape card backs, neon arcade carpet and lots of confetti. Coming to iPhone, and playable in the browser now.',
    image: memorySnapped,
    alt: 'A two player game of Memory Snapped at the roller rink with mixtape card backs',
    tech: ['Svelte', 'TypeScript', 'Canvas', 'SwiftUI', 'Cloudflare'],
    live: 'https://memorysnapped.com/play/',
  },
  {
    name: 'Simple Solitaire',
    description:
      'Klondike solitaire in plain JavaScript: drag and drop, Draw 1 or Draw 3, undo, statistics and a game clock. A small Hono API on Cloudflare Workers counts every game played.',
    image: simpleSolitaire,
    alt: 'A game of Simple Solitaire in progress on a green table',
    tech: ['JavaScript', 'Hono', 'Cloudflare Workers', 'D1'],
    repo: 'https://github.com/WesBosman/simple-solitaire',
    live: 'https://simplesolitaire.app',
  },
  {
    name: 'Matrix Rain',
    description:
      'The falling green code from The Matrix, drawn with plain JavaScript and the canvas API.',
    image: matrixRain,
    animation: '/projects/matrix-rain.webp',
    alt: 'Columns of green characters raining down a black screen',
    tech: ['JavaScript', 'Canvas', 'Vite'],
    repo: 'https://github.com/WesBosman/matrix-rain',
    live: '/projects/matrix-rain/',
  },
  {
    name: 'Clock of Clocks',
    description:
      'A digital clock made of dozens of little analog clocks whose hands sweep into place to spell out the time.',
    image: clockOfClocks,
    letterbox: '#0a0e27',
    alt: 'Small analog clocks arranged to show the time in hours, minutes and seconds',
    tech: ['React', 'Canvas', 'Vite'],
    repo: 'https://github.com/WesBosman/clock-of-clocks',
    live: '/projects/clock-of-clocks/',
  },
];
