export const fitStyles = `
  :host {
    --ink: #263b47;
    --muted: #4e6574;
    --accent: #315871;
    --line: #d6e1e8;
    --paper: #f5f8fa;
    display: block;
    min-inline-size: 0;
    color: var(--ink);
    line-height: 1.6;
    overflow-wrap: anywhere;
    container-type: inline-size;
  }
  * { box-sizing: border-box; }
  h3, h4, h5, p, ul, ol { margin: 0; }
  h3, h4, h5 { line-height: 1.35; }
  h3 { font-size: 1.35rem; color: var(--accent); }
  h4 { font-size: 1.1rem; }
  h5 { font-size: 1rem; }
  small { font-size: .8rem; color: var(--muted); }
  a { color: var(--accent); text-underline-offset: .18em; }
  :focus-visible { outline: 2px solid #527d98; outline-offset: 3px; }
  .intro { margin-block: .45rem 1rem; max-inline-size: 65ch; color: var(--muted); }
  .line { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: .3rem .8rem; }
  .panel { padding: clamp(.75rem, 2.6cqw, 1.25rem); border: 1px solid var(--line); border-radius: .75rem; }
  .profile { background: var(--paper); }
  .profile-summary { margin-block-start: .5rem; }
  .proofs { display: grid; gap: .75rem; margin-block-start: .9rem; padding: 0; list-style: none; }
  .proofs li { padding-block-start: .6rem; border-block-start: 1px solid var(--line); }
  .proofs p { margin-block-start: .25rem; color: var(--muted); font-size: .9rem; }
  .id, .equation, .points { font: 650 .88rem/1.4 ui-monospace, Menlo, monospace; font-variant-numeric: tabular-nums; }
  .id { color: var(--accent); margin-inline-end: .4rem; }
  .section-title { margin-block: 1.35rem .55rem; }
  .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .55rem; scroll-margin-block-start: .75rem; }
  button { color: inherit; background: white; cursor: pointer; font: inherit; }
  .job {
    display: flex; flex-direction: column; justify-content: space-between; gap: .6rem;
    min-inline-size: 0; padding: .65rem .75rem; text-align: start;
    border: 1px solid #bdceda; border-radius: .65rem;
  }
  .job strong { font-size: .95rem; line-height: 1.35; }
  .job:hover, .next:hover { border-color: var(--accent); background: var(--paper); }
  .job[aria-pressed="true"] { color: white; background: #315871; border-color: #315871; }
  .job[aria-pressed="true"] :is(.tier, small) { color: inherit; }
  .job .line { gap: .15rem .45rem; }
  .score { font-size: 1.55rem; font-weight: 750; line-height: 1.2; font-variant-numeric: tabular-nums; }
  .tier { font-size: .8rem; color: var(--muted); font-weight: 650; }
  .track { display: block; position: relative; block-size: .3rem; margin-block-start: .45rem; background: #e2ebf1; border-radius: 8px; }
  .track::before { content: ""; display: block; inline-size: var(--score); block-size: 100%; border-radius: inherit; background: #59839d; }
  .track::after { content: ""; position: absolute; inset: -.16rem auto -.16rem var(--cutoff); border-inline-start: 2px solid #465c69; }
  .job[aria-pressed="true"] .track { background: #ffffff38; }
  .job[aria-pressed="true"] .track::before { background: #b4ead6; }
  .job[aria-pressed="true"] .track::after { border-color: white; }
  .hint { margin-block-start: .55rem; color: var(--muted); font-size: .86rem; }
  .jd { margin-block-start: .8rem; display: grid; gap: 1rem; }
  .requirements { margin-block-start: .5rem; list-style: none; padding: 0; font-size: .91rem; }
  .requirements li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: baseline; margin-block-start: .3rem; }
  .requirements .id { min-inline-size: 1.35em; }
  .condition { margin-block-start: .75rem; padding-block-start: .55rem; border-block-start: 1px dashed var(--line); font-size: .85rem; color: var(--muted); }
  .condition strong { display: block; }
  summary { color: var(--accent); cursor: pointer; font-size: .86rem; padding-block: .4rem; min-block-size: 44px; align-content: center; }
  details { margin-block-start: .4rem; }
  .scorecard { padding: .8rem .95rem; background: #ebf3f8; color: #29495e; border-radius: .55rem; align-self: start; }
  .scorecard .score { font-size: 2.4rem; }
  .scorecard p { margin-block-start: .5rem; font-size: .88rem; }
  .equation { margin-block-start: .25rem; }
  .legend { display: flex; flex-wrap: wrap; gap: .35rem; }
  .tag { display: inline-block; padding: .15rem .42rem; border-radius: .3rem; font-size: .82rem; font-weight: 650; }
  .direct { color: #075848; background: #e4f4ed; }
  .transferable { color: #735015; background: #faf0d9; }
  .none { color: #813e58; background: #f5eaf0; }
  .breakdown { overflow: hidden; padding: 0; }
  table { width: 100%; border-collapse: collapse; text-align: start; font-size: .9rem; table-layout: fixed; }
  td, th { padding: .65rem; border-block-end: 1px solid var(--line); text-align: start; vertical-align: top; }
  thead th { background: #edf3f7; color: var(--muted); font-size: .81rem; }
  thead .requirement { width: 27%; }
  thead .match { width: 18%; }
  thead .reason { width: 41%; }
  .points { text-align: end; white-space: nowrap; }
  thead .points { width: 14%; font: inherit; font-size: .81rem; font-weight: 650; white-space: normal; }
  .requirement small { display: block; margin-block-start: .2rem; font-weight: 400; }
  .evidence { display: block; margin-block-end: .16rem; color: var(--accent); font-size: .84rem; }
  .sum { padding: .65rem .8rem; background: #f5f8fa; font-size: .88rem; }
  .sum strong { color: var(--accent); }
  .next { min-block-size: 44px; padding: .35rem .7rem; color: var(--accent); border: 1px solid #bdceda; border-radius: .45rem; font-size: .88rem; }
  .actions { margin-block-start: .65rem; }
  .design { display: grid; gap: .75rem; }
  .design p { margin-block-start: .3rem; color: var(--muted); font-size: .9rem; }
  .source { margin-block-start: 1rem; padding-block-start: .7rem; border-block-start: 1px solid var(--line); color: var(--muted); font-size: .82rem; }
  .source p + p { margin-block-start: .45rem; }
  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden;
    clip-path: inset(50%); white-space: nowrap;
  }
  @container (min-width: 32rem) {
    .proofs, .design { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @container (min-width: 41rem) {
    .cards { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .jd { grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr); }
  }
  @container (max-width: 40.99rem) {
    table, tbody { display: block; }
    thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    tbody tr { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .4rem .6rem; padding: .65rem .8rem; border-block-end: 1px solid var(--line); }
    tbody td, tbody th { padding: 0; border: 0; }
    tbody .match, tbody .reason { grid-column: 1 / -1; }
    tbody .points { grid-area: 1 / 2; }
  }
  @media (forced-colors: active) {
    .track::before { background: CanvasText; }
    .track::after { border-color: CanvasText; }
    .job[aria-pressed="true"] { border: 2px solid Highlight; }
    .job[aria-pressed="true"] .track::before { background: Highlight; }
    .job[aria-pressed="true"] .track::after { border-color: CanvasText; }
  }
`;
