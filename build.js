// Merge data/bank.json (course bank) and data/new.json into questions.js.
'use strict';
const fs = require('fs');
const path = require('path');

const out = [];
const short = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'short.json'), 'utf8')));
for (const source of ['bank', 'new', 'merged']) {
  for (const q of JSON.parse(fs.readFileSync(path.join(__dirname, 'data', `${source}.json`), 'utf8'))) {
    if (q.options.length !== 4 || new Set(q.options).size !== 4) throw new Error(`${q.id}: needs 4 different options`);
    if (q.answer.length !== 1 || !(q.answer[0] >= 0 && q.answer[0] < 4)) throw new Error(`${q.id}: bad answer`);
    out.push({
      id: q.id, week: q.module, n: q.n, type: 'mcq',
      source, short: short.has(q.id), topic: q.topic || '', q: q.q,
      options: q.options, answer: q.answer,
      explanation: q.concept
        ? [{ h: 'The concept', b: q.concept }, { h: 'Why this answer', b: q.why }]
        : [{ h: 'Explanation', b: q.explanation }],
    });
  }
}
if (new Set(out.map(q => q.id)).size !== out.length) throw new Error('duplicate ids');
fs.writeFileSync(path.join(__dirname, 'questions.js'), `window.QUESTIONS = ${JSON.stringify(out)};\n`);
console.log(`${out.length} questions`);
