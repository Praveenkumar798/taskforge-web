import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitize } from '../src/utils/sanitize.js';

test('trims whitespace and preserves ordinary text', () => {
  assert.equal(sanitize('  Buy groceries  '), 'Buy groceries');
});
test('rejects non-string values', () => {
  for (const value of [null, undefined, 42, {}]) assert.equal(sanitize(value), '');
});
test('removes raw script blocks', () => {
  assert.equal(sanitize('<script>alert(1)</script>Task'), 'Task');
});
test('removes raw HTML tags', () => {
  assert.equal(sanitize('<b>Task</b>'), 'Task');
});
test('removes javascript protocol text', () => {
  assert.equal(sanitize('javascript:alert(1)'), 'alert(1)');
});
