import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze } from './analyze.mjs';
test('empty sample resets every field', () => assert.deepEqual(analyze(''), { length: 0, verdict: 'Choose or type a sample', signals: [] }));
test('Unicode code points and the 15-character boundary', () => {
  assert.equal(analyze('🌵'.repeat(14)).length, 14);
  assert.match(analyze('🌵'.repeat(14)).signals.join(' '), /Shorter/);
  assert.doesNotMatch(analyze('🌵'.repeat(15)).signals.join(' '), /Shorter/);
});
test('normalizes familiar base inside a decorated sample', () => assert.match(analyze('ＰＡＳＳＷＯＲＤ123!').signals.join(' '), /familiar/));
test('whole block repetition and reversed key runs', () => {
  assert.match(analyze('pondpondpondpond').signals.join(' '), /Repeats/);
  assert.match(analyze('xxfdsa').signals.join(' '), /run/);
  assert.doesNotMatch(analyze('pondpondx').signals.join(' '), /Repeats/);
});
test('a clean sample gets a limited verdict', () => assert.deepEqual(analyze('drift cobble lantern'), { length: 20, verdict: 'No listed pattern found', signals: [] }));
