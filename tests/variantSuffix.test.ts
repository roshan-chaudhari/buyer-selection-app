import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextVariantIndex, alphaSuffixToIndex } from '../src/services/plmStyleCopyPayload';

test('alpha suffix round trip', () => {
  assert.equal(alphaSuffixToIndex('A'), 0);
  assert.equal(alphaSuffixToIndex('Z'), 25);
  assert.equal(alphaSuffixToIndex('AA'), 26);
});

test('next variant continues from existing PLM codes', () => {
  assert.equal(nextVariantIndex('ST100', []), 0);                              // none → A
  assert.equal(nextVariantIndex('ST100', ['ST100-A', 'ST100-B']), 2);          // → C
  assert.equal(nextVariantIndex('ST100', ['ST100-C', 'ST100-A']), 3);          // highest wins → D
  assert.equal(nextVariantIndex('ST100', ['ST100-1', 'ST100-A-X', 'ST1000-A']), 0); // non-letter / other styles ignored
});
