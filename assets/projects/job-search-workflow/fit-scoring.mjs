import { roles } from './fit-content.mjs';

const weights = { critical: 4, high: 2, meaningful: 1, preferred: 0.5 };
export const matchCredits = { direct: 1, transferable: 0.5, none: 0 };
export const cutoff = 60;

export function scoreBatch(roles) {
  const jobs = roles.map((role, order) => {
    const rows = role.rows.map((row, index) => {
      const weight = weights[row.importance];
      const points = weight * matchCredits[row.match];
      return { ...row, id: `R${index + 1}`, weight, points, gap: weight - points };
    });
    const earned = rows.reduce((sum, row) => sum + row.points, 0);
    const total = rows.reduce((sum, row) => sum + row.weight, 0);
    const score = Math.round(100 * earned / total);
    const critical = rows.filter(row => row.importance === 'critical');
    const criticalEarned = critical.reduce((sum, row) => sum + row.points, 0);
    const criticalWeight = critical.reduce((sum, row) => sum + row.weight, 0);
    const criticalCoverage = criticalWeight ? criticalEarned / criticalWeight : 0;
    const maxGap = Math.max(...rows.map(row => row.gap));
    const gaps = rows.filter(row => row.gap > 0 && row.gap === maxGap);
    return { ...role, order, rows, earned, total, score, criticalCoverage, gaps };
  }).sort((a, b) => b.score - a.score || b.criticalCoverage - a.criticalCoverage || a.order - b.order);

  const eligibleCount = jobs.filter(job => job.score >= cutoff).length;
  const tierACount = Math.ceil(eligibleCount / 3);
  jobs.forEach((job, index) => {
    job.tier = job.score < cutoff ? null : index < tierACount ? 'A' : 'B';
  });
  return { jobs, eligibleCount, tierACount };
}

// Both languages and every role selection share this single pre-annotated batch.
export const fitBatch = scoreBatch(roles);
