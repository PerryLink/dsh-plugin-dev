import test from 'node:test';
import assert from 'node:assert/strict';
import { V2_SCAFFOLD_BASELINE, verifyMigrateApplyGuardrails } from '../src/v2-template-refresh.mjs';

test('V2_SCAFFOLD_BASELINE targets dsh 0.3.0-rc.3 and Cordis 4.2.1', () => {
  assert.equal(V2_SCAFFOLD_BASELINE.dshVersion, '0.3.0-rc.3');
  assert.equal(V2_SCAFFOLD_BASELINE.cordisVersion, '4.2.1');
  assert.equal(V2_SCAFFOLD_BASELINE.volatileSettings, true);
});

test('verifyMigrateApplyGuardrails requires all 4 guardrails', () => {
  assert.equal(
    verifyMigrateApplyGuardrails({
      cleanGitWorktree: true,
      rollbackPatchGenerated: true,
      tscNoEmitPassed: true,
      idempotentSecondPassZeroDiff: true,
    }).safeToCommit,
    true,
  );
  const partial = verifyMigrateApplyGuardrails({ cleanGitWorktree: true });
  assert.equal(partial.safeToCommit, false);
  assert.equal(partial.missingGuardrails.length, 3);
});
