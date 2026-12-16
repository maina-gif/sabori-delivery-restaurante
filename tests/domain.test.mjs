import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEMO_CREDENTIALS,
  advanceStatus,
  calculateOrder,
  generateOrderNumber,
  menuItems,
  validateCredentials,
} from '../src/domain.js';

test('aceita a credencial demonstrativa e rejeita credenciais inválidas', () => {
  assert.equal(validateCredentials(DEMO_CREDENTIALS.email, DEMO_CREDENTIALS.password), true);
  assert.equal(validateCredentials('outra@pessoa.com', DEMO_CREDENTIALS.password), false);
  assert.equal(validateCredentials(DEMO_CREDENTIALS.email, 'errada'), false);
});

test('aplica taxa de R$ 8,00 quando o subtotal é menor que R$ 50,00', () => {
  const prato = menuItems.find((item) => item.id === 'brasa-couve');
  const summary = calculateOrder({ [prato.id]: 1 });
  assert.equal(summary.subtotal, 32.9);
  assert.equal(summary.deliveryFee, 8);
  assert.equal(summary.total, 40.9);
  assert.equal(summary.freeShipping, false);
});

test('aplica frete grátis a partir de R$ 50,00', () => {
  const summary = calculateOrder({ 'brasa-couve': 1, 'mate-citrico': 2 });
  assert.equal(summary.subtotal, 54.9);
  assert.equal(summary.deliveryFee, 0);
  assert.equal(summary.total, 54.9);
  assert.equal(summary.freeShipping, true);
});

test('calcula quantidade, linhas e total corretamente', () => {
  const summary = calculateOrder({ 'arroz-crocante': 2, 'soda-ginger': 1 });
  assert.equal(summary.lines.length, 2);
  assert.equal(summary.lines.find((line) => line.id === 'arroz-crocante').quantity, 2);
  assert.equal(summary.subtotal, 49.5);
  assert.equal(summary.deliveryFee, 8);
  assert.equal(summary.total, 57.5);
});

test('gera número de pedido com prefixo Sabori e quatro dígitos', () => {
  assert.equal(generateOrderNumber(7), 'SB-0007');
  assert.match(generateOrderNumber(4821), /^SB-\d{4}$/);
});

test('avança status sem ultrapassar o último estágio', () => {
  assert.equal(advanceStatus(0), 1);
  assert.equal(advanceStatus(2), 3);
  assert.equal(advanceStatus(3), 3);
});
