import assert from 'node:assert/strict';
import test from 'node:test';
import { isAllowed } from '../dist/server/auth/authorization.js';

test('authorization denies absent permissions and resources outside granted scope', () => {
  const grants = [{ action: 'attendance:mark', groupIds: ['9a'] }];

  assert.equal(isAllowed(grants, 'attendance:mark', '9a'), true);
  assert.equal(isAllowed(grants, 'attendance:mark', '9b'), false);
  assert.equal(isAllowed(grants, 'finance:collect', '9a'), false);
  assert.equal(isAllowed([], 'attendance:mark', '9a'), false);
});
