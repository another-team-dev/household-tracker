// Korean particles after a name: the right one is kept when the name ends in Hangul or a digit.
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {} };
Object.defineProperty(globalThis, 'navigator', { value: { language: 'ko' }, configurable: true });
const { josa } = await import('../app/js/i18n.js');

test('picks 를 or 을 by the last sound', () => {
  assert.equal(josa('“우유”을(를) 추가'), '“우유”를 추가');
  assert.equal(josa('“물”을(를) 추가'), '“물”을 추가');
});
test('이(가), 은(는), (으)로', () => {
  assert.equal(josa('사과이(가)'), '사과가');
  assert.equal(josa('책은(는)'), '책은');
  assert.equal(josa('“서울”(으)로'), '“서울”로');
  assert.equal(josa('“집”(으)로'), '“집”으로');
});
test('digits are read as Korean numbers', () => {
  assert.equal(josa('3을(를)'), '3을');
  assert.equal(josa('2을(를)'), '2를');
});
test('after Latin letters both stay', () => {
  assert.equal(josa('“Milk”을(를) 추가'), '“Milk”을(를) 추가');
});
