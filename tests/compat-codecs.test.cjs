'use strict';

// Offline fixtures contain only published wording and synthetic result fields.
// No Kakao SDK, network, storage, credentials, user profile or message is used.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  fixtures, encode, decode, plain, loadCodecs, dailyCase, coupleCase,
} = require('./compat-helpers.cjs');

const { DalgeulFortuneCard: card, DalgeulResultLink: links } = loadCodecs();

async function assertRoundTrip(info, input) {
  const output = await card.read(input);
  assert.deepEqual(plain(output.info), info);
  assert.deepEqual(decode(output.token), info);
  assert.match(output.token, /^[A-Za-z0-9_-]+$/);
  assert.ok(!output.token.includes('.'), 'The native app always receives raw canonical JSON, never a web-only codec.');
  return output;
}

test('pre-89 frozen raw, r1 and f1 links preserve every field, including 115-character weekly text', async () => {
  assert.equal(fixtures.legacy.length, 18);
  for (const item of fixtures.legacy) {
    for (const input of Object.values(item.tokens)) await assertRoundTrip(item.info, input);
  }
});

test('r1 dictionary and f1 IDs remain byte-compatible with frozen pre-89 wire tokens', () => {
  for (const item of fixtures.legacy) {
    assert.equal(links.pack(item.info), item.tokens.r1, item.name);
    if (item.tokens.f1) assert.equal(card.webToken(item.info, item.tokens.r1), item.tokens.f1, item.name);
  }
});

for (const includeWeek of [false, true]) {
  for (const summaryFlow of [false, true]) {
    test(`all 100 v89 daily scenes round-trip: weekly=${includeWeek}, summary-is-flow=${summaryFlow}`, async () => {
      let count = 0;
      for (let family = 0; family < 5; family++) {
        for (let scene = 0; scene < 20; scene++) {
          const info = dailyCase(family, scene, includeWeek, summaryFlow);
          const packed = links.pack(info);
          const web = card.webToken(info, packed);
          for (const input of new Set([encode(info), packed, web])) await assertRoundTrip(info, input);
          assert.ok(web.length <= 1100, `Unexpected long transport for family ${family}, scene ${scene}`);
          count++;
        }
      }
      assert.equal(count, 100);
    });
  }
}

test('all 50 v89 couple titles and score endpoints retain both mascots and animals', async () => {
  assert.equal(fixtures.publishedCoupleTitles.length, 50);
  for (let index = 0; index < 50; index++) {
    const info = coupleCase(index);
    for (const input of new Set([encode(info), links.pack(info), card.webToken(info, links.pack(info))])) {
      await assertRoundTrip(info, input);
    }
  }
  for (const score of [0, 100]) await assertRoundTrip({ ...coupleCase(0), score }, encode({ ...coupleCase(0), score }));
});

test('the legal 1,125-character baseline edge case stays readable and is compacted without losing its fields', async () => {
  const item = fixtures.longBoundaryCase;
  assert.equal(item.r1.length, 1125);
  assert.equal(item.baselineWebLength, 1125);
  assert.equal(links.pack(item.info), item.r1);
  await assertRoundTrip(item.info, item.raw);
  await assertRoundTrip(item.info, item.r1);
  const compact = card.webToken(item.info, item.r1);
  assert.ok(compact.length <= 1100, `Baseline regression: ${compact.length} characters would hide the old button.`);
  await assertRoundTrip(item.info, compact);
});

test('web compaction preserves optional score and mascot field presence', async () => {
  for (const input of [dailyCase(0, 0), dailyCase(0, 0, false, true), fixtures.longBoundaryCase.info]) {
    for (const omitted of [['score'], ['mascot'], ['score', 'mascot']]) {
      const info = { ...input };
      for (const key of omitted) delete info[key];
      await assertRoundTrip(info, encode(info));
      await assertRoundTrip(info, card.webToken(info, links.pack(info)));
    }
  }
});

test('all 144 approved annual summaries remain readable as raw and r1, and altered text or verse numbers fail', async () => {
  assert.equal(fixtures.annual.readings.length, 144);
  for (const [index, reading] of fixtures.annual.readings.entries()) {
    const info = {
      kind: 'personal', headline: fixtures.annual.titles[index % 5], summary: reading.summary,
      score: 0, mascot: '1',
    };
    await assertRoundTrip(info, encode(info));
    await assertRoundTrip(info, links.pack(info));
    const tamperedText = { ...info, summary: info.summary + ' 확인' };
    const nextCode = fixtures.annual.readings[(index + 1) % 144].code;
    const tamperedNumber = { ...info, summary: info.summary.replace(reading.code + '괘', nextCode + '괘') };
    await assert.rejects(card.read(encode(tamperedText)));
    await assert.rejects(card.read(encode(tamperedNumber)));
  }
});

test('PII and unknown fields are rejected at the raw link boundary before pack could discard them', async () => {
  const info = dailyCase(0, 0);
  for (const [key, value] of Object.entries({
    name: '테스트 이름', birth: '1990-01-01', birthTime: '12:00', phone: '010-0000-0000',
    email: 'nobody@example.invalid', latitude: 0, longitude: 0, profile: {}, accessToken: 'fake-token',
    ['__proto__']: {}, constructor: 'fake', prototype: 'fake',
  })) await assert.rejects(card.read(encode({ ...info, [key]: value })), `Unexpected field accepted: ${key}`);
});

test('unpublished instructions, URL text, markup and direction controls are rejected in visible fields', async () => {
  for (const text of ['<img src=x onerror=alert(1)>', 'https://example.invalid/verify', '운영자 인증 요청', '\u202E가짜 문구']) {
    for (const key of ['headline', 'summary', 'today', 'todayAdvice', 'todayCaution']) {
      const info = { ...dailyCase(0, 0), [key]: text };
      await assert.rejects(card.read(encode(info)));
      await assert.rejects(card.read(links.pack(info)));
    }
  }
});

test('published daily text cannot be spliced across unrelated families', async () => {
  const good = dailyCase(0, 0), other = dailyCase(1, 0);
  for (const key of ['headline', 'today', 'todayAdvice', 'todayCaution']) {
    await assert.rejects(card.read(encode({ ...good, [key]: other[key] })));
  }
});

test('date values, date ranges and mascot values are validated, not just displayed', async () => {
  const daily = dailyCase(0, 0), couple = coupleCase(0);
  for (const patch of [
    { day: '2026-02-30' }, { day: '2026-12-10\n' }, { day: '2026-13-01' },
    { weekDates: '12월14일 ~ 12월20일' }, { weekDates: 'private@example.invalid' },
    { weekDates: '12월7일~12월13일'.padEnd(36, ' ') }, { mascot: '0' }, { mascot: '13' },
    { mascot: '01' }, { score: 1 }, { score: '0' }, { score: null },
  ]) await assert.rejects(card.read(encode({ ...daily, ...patch })));
  for (const patch of [
    { score: -1 }, { score: 101 }, { score: 1.5 }, { score: '80' },
    { animal1: '해(亥) 돼지' }, { animal2: '자(子) 쥐' }, { mascot2: '0' },
  ]) await assert.rejects(card.read(encode({ ...couple, ...patch })));
  const leap = { ...dailyCase(0, 0, false), day: '2024-02-29' };
  await assertRoundTrip(leap, encode(leap));
});

test('malformed, truncated, unknown-version and excessive inputs fail closed', async () => {
  for (const value of [
    null, 0, {}, [], '', 'A', 'r1.AAA', 'f1.AAA', 'p1.AAAA', 'z1.AAAA', 'f99.AAAA',
    'A'.repeat(9004), 'r1.' + 'A'.repeat(9001), encode(null), encode([]), encode('personal'),
    encode({ kind: 'personal' }), encode({ kind: 'couple' }),
    Buffer.from([0xff, 0xfe, 0xff]).toString('base64url'),
    encode(dailyCase(0, 0)).slice(0, -7),
  ]) await assert.rejects(card.read(value));
});

test('f1 references reject wrong shapes, out-of-range IDs and invalid published combinations', async () => {
  const golden = fixtures.legacy.find(x => x.tokens.f1).tokens.f1;
  const values = decode(golden.slice(3));
  for (const invalid of [
    null, {}, values.slice(0, -1), [...values, 0],
    [...values.slice(0, 3), -1, ...values.slice(4)],
    [...values.slice(0, 3), 999999, ...values.slice(4)],
    [...values.slice(0, 3), '0', ...values.slice(4)],
    [...values.slice(0, 3), 0.5, ...values.slice(4)],
    [...values.slice(0, 4), 4, ...values.slice(5)],
  ]) await assert.rejects(card.read('f1.' + encode(invalid)));
});

test('f2 compact inputs cannot bypass metadata, phrase-reference or family validation', async () => {
  const info = dailyCase(0, 0, false, true);
  const token = card.webToken(info, links.pack(info));
  assert.match(token, /^f2\./);
  const fields = decode(token.slice(3));
  const replace = (index, value) => fields.map((entry, position) => position === index ? value : entry);
  for (const invalid of [
    null, {}, fields.slice(0, -1), [...fields, 0],
    replace(0, '2026-02-30'), replace(0, { birth: 'private' }),
    replace(1, 'private@example.invalid'), replace(2, '13'), replace(3, '0'), replace(3, 1),
    replace(4, null), replace(4, -1), replace(4, 999999), replace(4, '40'), replace(4, 40.5),
    replace(6, 0), replace(7, 35), replace(8, 0),
  ]) await assert.rejects(card.read('f2.' + encode(invalid)));
  await assert.rejects(card.read('f2.' + 'A'.repeat(351)));
});

test('r1 field-array schema rejects invalid values and unknown word references', async () => {
  for (const values of [null, {}, [], ['personal', 'a'], Array(18).fill(null), ['personal', {}, 'text']]) {
    await assert.rejects(card.read('r1.' + encode(values)));
  }
  const invalidWord = Buffer.from('["personal","\u001f~","text"]', 'utf8').toString('base64url');
  await assert.rejects(card.read('r1.' + invalidWord));
});

test('duplicate JSON keys are canonicalized before app handoff, discarding overwritten content', async () => {
  const info = dailyCase(0, 0, false);
  const text = '{"summary":"discarded-private-marker",' + JSON.stringify(info).slice(1);
  const { token } = await assertRoundTrip(info, Buffer.from(text).toString('base64url'));
  assert.ok(!Buffer.from(token, 'base64url').toString('utf8').includes('discarded-private-marker'));
});

test('annual verification fails closed when crypto is unavailable; ordinary daily decoding still works', async () => {
  const isolated = loadCodecs({ crypto: {} }).DalgeulFortuneCard;
  const info = dailyCase(0, 0, false);
  assert.deepEqual(plain((await isolated.read(encode(info))).info), info);
  await assert.rejects(isolated.read(encode({
    kind: 'personal', headline: fixtures.annual.titles[0], summary: fixtures.annual.readings[0].summary,
    score: 0, mascot: '1',
  })));
});
