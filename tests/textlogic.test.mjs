import test from 'node:test';
import assert from 'node:assert/strict';
import { joinHeard, mentioned } from '../app/js/textlogic.js';

test('speech given again with corrections is kept once', () => {
  const a = 'так вот гидрофильное масло оно изготовлено 2026.05.16 а истекает 2028 11';
  const b = 'так вот гидрофильное масло оно изготовлено 2026.05.16 а истекает 2028 11/15 у него наверное не написано';
  assert.equal(joinHeard([a, a, b]), b);
});
test('a first word that disappears in the next result does not keep the old copy', () => {
  const a = 'прости Добавь пожалуйста в ванную тоник для лица от 02.2027';
  const b = 'Добавь пожалуйста в ванную тоник для лица от 02.2027 а также сыворотку';
  assert.equal(joinHeard([a, b]), b);
});
test('what was kept before a pause is not repeated by the words still being heard', () => {
  assert.equal(joinHeard(['купили молоко и хлеб', '', 'купили молоко и хлеб и сыр']), 'купили молоко и хлеб и сыр');
});
test('different sentences all stay, in order', () => {
  assert.equal(joinHeard(['купили молоко', 'годно до пятницы', 'и ещё хлеб']), 'купили молоко годно до пятницы и ещё хлеб');
  assert.equal(joinHeard(['milk', 'milk and bread']), 'milk and bread');
  assert.equal(joinHeard(['да', 'да']), 'да');
});
test('the question names the item, in another grammatical form', () => {
  const q = 'Подскажите, пожалуйста, полную дату производства или срок годности гидрофильного масла?';
  const names = ['Гидрофильное масло Pure Cleansing Oil', 'SOS тоник для лица', 'Сыворотка ART&FACT с азелаиновой кислотой 10% и ниацинамидом 2%'];
  assert.deepEqual(names.map((n) => mentioned(n, q, names)), [true, false, false]);
  assert.equal(mentioned('Pure Cleansing Oil', 'What is the expiry date of the cleansing oil?', ['Face tonic', 'Pure Cleansing Oil']), true);
  assert.equal(mentioned('Milk', 'What date is on the milk?'), true);
  assert.equal(mentioned('우유', '우유의 유통기한은 언제인가요?'), true);
  assert.equal(mentioned('Milk', 'Which date should I record?'), false);
});
test('a word that two items share does not point at either', () => {
  const names = ['Face tonic', 'Face serum'];
  assert.deepEqual(names.map((n) => mentioned(n, 'When was the face serum opened?', names)), [false, true]);
});
