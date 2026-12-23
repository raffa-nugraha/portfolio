import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const MOTION_SAFE_QUERY = '(prefers-reduced-motion: no-preference)';
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export const SNAP_EASE = 'power3.out';
export const SHARP_EASE = 'expo.out';

export { gsap, ScrollTrigger };
