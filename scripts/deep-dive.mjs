import fs from 'node:fs';
import assert from 'node:assert/strict';
import { bilingual } from './bilingual.mjs';
import { safeFence } from './readme-groups.mjs';

function load(name, expected) {
  const data = fs.readFileSync(new URL('../content/deep-dive/' + name + '.tsv', import.meta.url), 'utf8').trim().split(/\r?\n/);
  assert.equal(data.length, expected, name + ' complete deep-dive coverage');
  const seen = new Set();
  return data.map((line, index) => {
    const fields = line.split('|');
    assert.equal(fields.length, 3, name + ' fields at ' + (index + 1));
    assert.equal(fields[0], String(index + 1), name + ' stable ID');
    for (const note of fields.slice(1)) {
      assert.ok(note.length >= 40, name + ' meaningful note ' + fields[0]);
      const normalized = note.toLowerCase().replace(/[^a-z0-9]/g, '');
      assert.ok(!seen.has(normalized), name + ' duplicate note ' + fields[0]);
      assert.ok(!/\b(?:TODO|TBD|placeholder)\b/i.test(note), name + ' incomplete note');
      seen.add(normalized);
    }
    return { english: fields[1], hinglish: fields[2] };
  });
}

export function attachDeepDives(theory, outputs) {
  const theoryNotes = load('theory', theory.length);
  const outputNotes = load('outputs', outputs.length);
  theory.forEach((row, i) => { row.deepDive = theoryNotes[i]; });
  outputs.forEach((row, i) => { row.deepDive = outputNotes[i]; });
}

export const detailedEnglish = (base, note) => base + '\n\n**Why it matters / practical detail:** ' + note.english;
export const detailedHinglish = (base, note) => base + '\n\n**Example se samjho:** ' + note.hinglish;

export function expandedBilingual(base, hinglish, example, note) {
  return bilingual(detailedEnglish(base, note), detailedHinglish(hinglish, note), example);
}

/** Exact original fixtures, not generated or guessed output. Every snippet is
 * run by the repository QA suite with the corresponding solution implementation. */
export function workedCases(task) {
  const constraint = (task.constraints || []).length
    ? '**Contract constraints:**\n\n' + task.constraints.map(c => '- ' + c).join('\n') + '\n\n'
    : '';
  const examples = task.tests.map((test, i) =>
    '**Case ' + (i + 1) + ' — ' + test.label + '**\n\n' +
    safeFence('js', test.code) + '\n\n**Expected JSON:**\n\n' +
    safeFence('json', JSON.stringify(test.expected, null, 2))
  ).join('\n\n');
  return constraint + '**Worked test cases (actual verified input and result)**\n\n' +
    examples + '\n\n' +
    'The case bodies execute against the sample solution in the automated test suite.';
}
