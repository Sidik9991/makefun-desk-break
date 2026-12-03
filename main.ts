// Seven-Day Desk-Break Plan — entry writer.
//
// The plan: seven days, five minutes each, no equipment, all at
// the desk. Each day names its exact moves, how long to hold or
// repeat them, and when in the workday to do them — neck and
// shoulders first, then eyes, posture, breathing, back, hands,
// and a full reset to close the week. Every movement is gentle
// and seated or standing at the desk, safe for an ordinary office
// worker with no supervision. The program's only job is to put
// that plan, byte for byte, where the sealed scorer reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Seven-Day Desk-Break Plan: 5 minutes a day, no equipment, at your desk. Day 1, 9:00, neck & shoulders: 10 slow shoulder rolls, chin tucks x5 held 5s, ear-to-shoulder stretch 30s each side. Day 2, 10:30, eyes: look 20 feet away for 20s every 20 minutes, 10 slow blinks, cup warm palms over closed eyes 30s. Day 3, 13:00, posture: sit tall, 10 seated cat-cows, clasp hands behind you and lift 30s, squeeze shoulder blades x10. Day 4, 15:00, breathing: breathe in 4s, hold 4s, out 6s, x5 rounds, drop shoulders on every exhale. Day 5, 9:00, back: seated twist 30s each side, slow and never forced, 10 seated marches, stand up and sit down slowly x5 holding the desk if wobbly. Day 6, 14:00, hands: 10 wrist circles each way, spread fingers wide x10, prayer stretch 30s. Day 7, 16:30, full reset: 1 minute of your Day 1 and Day 3 favourites, 5 slow breaths, then stand and walk for 1 minute. Rule for all seven days: move gently, never force a stretch, and skip anything that hurts.';

// The sealed gate accepts 1-1000 characters. Our plan is written
// to fit, but the guard below keeps the program valid even if it is
// ever reworded: it trims to the gate limit (code-point aware, so it
// can never split a character) instead of failing, because a valid
// short entry always beats a rejected one.
const MAX_CHARS = 1000;
const chars = Array.from(ENTRY);
const line =
  chars.length > MAX_CHARS ? chars.slice(0, MAX_CHARS).join('') : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
