// Repertoire helpers shared by Openings, Today and Progress: built-in courses plus your own, with spaced-repetition state.
import { S } from './store.js';
import { COURSES, parseLine } from '../content/repertoire.js';
import { isDue, mastered } from './data.js';

export function courses() {
  const custom = (S.openings.custom || []).map(c => ({ ...c, custom: true, ideas: c.ideas || [], blurb: c.blurb || 'Your own lines.' }));
  return [...COURSES, ...custom].map(c => ({ ...c, lines: c.lines.map(l => ({ ...l, course: c.id, side: c.side, steps: l.steps || parseLine(l.moves) })) }));
}
export const courseById = id => courses().find(c => c.id === id);
export function lineById(id) { for (const c of courses()) { const l = c.lines.find(x => x.id === id); if (l) return l; } return null; }
export const card = id => S.openings.lines[id];
export const learned = id => !!card(id);

export function courseStats(c) {
  const n = c.lines.length;
  const lrn = c.lines.filter(l => learned(l.id)).length;
  const mas = c.lines.filter(l => mastered(card(l.id))).length;
  const due = c.lines.filter(l => learned(l.id) && isDue(card(l.id))).length;
  return { n, learned: lrn, mastered: mas, due, fresh: n - lrn };
}
// Everything due across the courses you have switched on (a course is on once you learn a line from it).
export function dueLines() {
  return courses().filter(c => S.openings.active[c.id]).flatMap(c => c.lines.filter(l => learned(l.id) && isDue(card(l.id))));
}
export function nextNewLine() {
  for (const c of courses().filter(c => S.openings.active[c.id])) {
    const l = c.lines.find(x => !learned(x.id));
    if (l) return l;
  }
  return null;
}
