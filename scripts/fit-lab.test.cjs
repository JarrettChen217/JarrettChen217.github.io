const test = require('node:test');
const assert = require('node:assert/strict');

test('Fit Lab scores each synthetic JD once using that JD’s total weight', async () => {
  const { fitBatch } = await import('../assets/projects/job-search-workflow/fit-scoring.mjs');
  assert.deepEqual(
    fitBatch.jobs.map(({ id, rows, earned, total, score, tier }) => (
      [id, earned, total, score, tier, rows.map(row => row.points)]
    )),
    [
      ['backend', 9.5, 10.5, 90, 'A', [4, 2, 2, 0, 1, 0.5]],
      ['evaluation', 7.5, 9.5, 79, 'B', [4, 1, 2, 0, 0.5]],
      ['analytics', 6, 9, 67, 'B', [4, 0, 1, 1]],
      ['streaming', 5.5, 9.5, 58, null, [2, 0, 2, 1, 0.5]],
    ],
  );
  assert.equal(fitBatch.eligibleCount, 3);
  assert.equal(fitBatch.tierACount, 1);
  assert.deepEqual(fitBatch.jobs.map(job => job.gaps.map(row => row.id)), [
    ['R4'], ['R2', 'R4'], ['R2'], ['R1', 'R2'],
  ]);
});

test('Fit Lab breaks ties by critical coverage then original order and includes 60', async () => {
  const { scoreBatch } = await import('../assets/projects/job-search-workflow/fit-scoring.mjs');
  const row = (importance, match) => ({ importance, match });
  const partial = [
    row('critical', 'transferable'), row('high', 'direct'), row('high', 'direct'), row('high', 'none'),
  ];
  const full = [
    row('critical', 'direct'), row('high', 'direct'), row('high', 'none'), row('high', 'none'),
  ];
  const result = scoreBatch([
    { id: 'partial', rows: partial },
    { id: 'full-first', rows: full },
    { id: 'full-second', rows: full },
    { id: 'full-third', rows: full },
  ]);
  assert.equal(result.eligibleCount, 4);
  assert.equal(result.tierACount, 2);
  assert.deepEqual(result.jobs.map(({ id, score, tier }) => [id, score, tier]), [
    ['full-first', 60, 'A'],
    ['full-second', 60, 'A'],
    ['full-third', 60, 'B'],
    ['partial', 60, 'B'],
  ]);
});
