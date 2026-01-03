import test from 'node:test';
import assert from 'node:assert/strict';

import { HawasiumInvariantError } from '../errors/index.js';
import { invariant } from './invariant.js';

void test('invariant throws HawasiumInvariantError on falsy condition', () => {
  assert.throws(
    () => invariant(false, 'expected failure'),
    (err: unknown) =>
      err instanceof HawasiumInvariantError &&
      err.message === 'expected failure' &&
      err.code === 'INVARIANT_VIOLATION'
  );
});

void test('invariant does not throw on truthy condition', () => {
  invariant(true, 'should not throw');
});

