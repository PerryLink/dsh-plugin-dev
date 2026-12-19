export const V2_SCAFFOLD_BASELINE = {
  dshVersion: '0.3.0-rc.3',
  cordisVersion: '4.2.1',
  moduleFormat: 'esm',
  volatileSettings: true,
  readmeLocales: ['zh', 'en', 'es', 'pt', 'hi'],
  includesWaiverTemplate: true,
  includesClinicCi: true,
};

/**
 * Verifies the 4 mandatory guardrails before running `dsh-dev migrate --apply`.
 */
export function verifyMigrateApplyGuardrails(state) {
  const missing = [];
  if (!state?.cleanGitWorktree) missing.push('clean_git_worktree_check');
  if (!state?.rollbackPatchGenerated) missing.push('rollback_patch_generation');
  if (!state?.tscNoEmitPassed) missing.push('post_apply_tsc_no_emit');
  if (!state?.idempotentSecondPassZeroDiff) missing.push('idempotent_second_pass_zero_diff');
  return {
    safeToCommit: missing.length === 0,
    missingGuardrails: missing,
  };
}
