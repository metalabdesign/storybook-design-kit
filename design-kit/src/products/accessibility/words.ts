// Accessibility: every word it shows, in one place.
import { MIN_TARGET } from './shared.ts';

export const W = {
  simulate: 'Simulate',
  highlight: 'Highlight on the screen',
  worksOn: 'Works on a screen, a map or a component',
  singleScreen: 'Works on a single screen',
  vision: 'Vision',
  visionItems: [
    ['none', 'Normal'],
    ['protanopia', 'Protanopia'],
    ['deuteranopia', 'Deuteranopia'],
    ['tritanopia', 'Tritanopia'],
    ['achromatopsia', 'Achromatopsia'],
    ['blurred', 'Blurred']
  ] as const,
  textSize: 'Text size',
  reflow: 'Smallest screen',
  reflowOffThree: 'Off while 3 sizes is on',
  invert: 'Smart invert',
  spacing: 'Text spacing',
  motion: 'Reduced motion',
  forced: 'Forced colours',
  tap: `Tap targets under ${MIN_TARGET} px`,
  order: 'Focus order',
  ring: 'No focus ring',
  // on the screen
  tapTip: `Tap target under ${MIN_TARGET} × ${MIN_TARGET} px`,
  cantReach: "Can't reach",
  cantReachTip: "Looks pressable, but the Tab key can't reach it: no tabindex, and not a button, link or field",
  ringTip: 'Focused with the keyboard, nothing about its outline, shadow or border changes',
  // Accessibility issues
  problems: 'Accessibility issues',
  outlineProblems: 'Outline issues on the screen',
  checking: 'Checking the screen',
  noProblems: 'No issues found',
  seeAll: 'See all',
  seeFewer: 'See fewer',
  statesPart: 'States',
  notesPart: 'Stricter notes',
  advicePart: 'Advice: stricter notes and the kit’s own checks',
  stopped: (why: string) => `The check stopped: ${why}`,
};
