import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcularIva, TIPOS_IVA } from '../dist/calculadora.js';

test('aplica el tipo general (21 %) por defecto', () => {
  const r = calcularIva(100);
  assert.equal(r.porcentaje, 21);
  assert.equal(r.cuota, 21);
  assert.equal(r.total, 121);
});

test('aplica los tipos reducido y superreducido', () => {
  assert.equal(calcularIva(50, 'reducido').total, 55);
  assert.equal(calcularIva(10, 'superreducido').total, 10.4);
});

test('redondea a dos decimales', () => {
  assert.equal(calcularIva(19.99).total, 24.19);
});

test('rechaza bases negativas o no numéricas', () => {
  assert.throws(() => calcularIva(-1), /mayor o igual que 0/);
  assert.throws(() => calcularIva(Number('abc')), /mayor o igual que 0/);
});

test('rechaza tipos de IVA desconocidos', () => {
  assert.throws(() => calcularIva(100, 'inventado'), /Tipo de IVA desconocido/);
});

test('los tipos de IVA no se pueden modificar', () => {
  assert.ok(Object.isFrozen(TIPOS_IVA));
});
