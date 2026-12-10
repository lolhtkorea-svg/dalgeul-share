'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');

const repoRoot = path.resolve(__dirname, '..');
const fixtures = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/compat-cards.json'), 'utf8'));
const encode = value => Buffer.from(JSON.stringify(value), 'utf8').toString('base64url');
const decode = token => JSON.parse(Buffer.from(token, 'base64url').toString('utf8'));
const plain = value => JSON.parse(JSON.stringify(value));

function loadCodecs(options = {}) {
  const context = vm.createContext({
    window: { crypto: options.crypto === undefined ? webcrypto : options.crypto },
    TextEncoder, TextDecoder, Uint8Array, btoa, atob,
  });
  for (const file of ['result-link-v1.js', 'fortune-card-v1.js']) {
    vm.runInContext(fs.readFileSync(path.join(repoRoot, file), 'utf8'), context, { filename: file });
  }
  return { ...context.window, context };
}

function dailyCase(familyIndex, sceneIndex, includeWeek = true, summaryFlow = false) {
  const family = fixtures.publishedDays[familyIndex];
  const [headline, today] = family.scenes[sceneIndex];
  const result = {
    kind: 'personal', headline, summary: summaryFlow ? today : headline, mascot: '3', score: 0,
    day: '2026-12-10', today, todayAdvice: family.advice[sceneIndex % family.advice.length],
    todayCaution: family.avoid[sceneIndex % family.avoid.length],
  };
  if (includeWeek) {
    const week = sceneIndex % 5;
    Object.assign(result, {
      week: fixtures.legacyPhrases[15 + week], weekDates: '12월7일 ~ 12월13일',
      weekSummary: fixtures.legacyPhrases[week * 3 + 2],
      weekAdvice: fixtures.legacyPhrases[35 + week],
      weekCaution: fixtures.legacyPhrases[30 + week],
    });
  }
  return result;
}

function coupleCase(index) {
  return {
    kind: 'couple', headline: '우리의 커플 궁합', summary: fixtures.publishedCoupleTitles[index],
    score: index * 2, mascot: '1', mascot2: '12', animal1: '자(子) 쥐', animal2: '해(亥) 돼지',
  };
}

module.exports = { repoRoot, fixtures, encode, decode, plain, loadCodecs, dailyCase, coupleCase };
