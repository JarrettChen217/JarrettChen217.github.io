import { evidence } from './fit-content.mjs';
import { cutoff, fitBatch, matchCredits } from './fit-scoring.mjs';
import { fitStyles } from './fit-style.js';

const { jobs, eligibleCount, tierACount } = fitBatch;
const inspiration = 'https://github.com/career-ops-hq/career-ops/tree/eb0a0bf0d4251ba35da1721f527ffc56621d6cc7';

const copy = {
  en: {
    title: 'Fit Lab',
    intro: 'How far can one profile go across four job descriptions? Weight each requirement first, then check the evidence. Choose a role to see its fixed score and how it was earned.',
    profile: 'Candidate profile',
    fictional: 'Fictional candidate',
    profileSummary: 'Lin has worked on an online store backend, document question answering, and data archiving exercises. For an offline evaluation, Lin used fixed scenarios to compare a model with a rule-based baseline.',
    compare: 'Compare anonymous roles',
    group: 'Anonymous roles',
    scale: `The marker shows the ${cutoff}-point cutoff.`,
    batch: `${eligibleCount} of ${jobs.length} roles meet the ${cutoff}-point cutoff. The top third of eligible roles, rounded up, puts ${tierACount} in Tier A and ${eligibleCount - tierACount} in Tier B.`,
    tier: tier => tier ? `Tier ${tier}` : 'Below cutoff',
    points: 'points',
    requirements: count => `${count} requirements`,
    rank: (rank, tier) => `Ranked ${rank} of ${eligibleCount} eligible roles. Preparation Tier ${tier}.`,
    below: points => `Below the cutoff by ${points} points. No preparation tier.`,
    gap: 'Largest gaps',
    noGap: 'All requirements are covered.',
    condition: 'Separate condition, excluded from scoring',
    breakdown: 'Score breakdown',
    columns: ['Requirement and weight', 'Match', 'Evidence and rationale', 'Earned / possible'],
    rowHint: 'R identifies the requirement in the JD and E identifies its source in the profile. Missing evidence means this profile cannot substantiate the requirement.',
    importance: { critical: 'Critical', high: 'Core', meaningful: 'General', preferred: 'Preferred' },
    weight: 'weight',
    match: { direct: 'Direct match', transferable: 'Transferable', none: 'Missing evidence' },
    earned: points => `${points} earned`,
    final: (total, score) => `Out of ${total}. Convert to a percentage and round to get ${score} points.`,
    next: title => `Show ${title}`,
    design: 'Design decisions',
    normalize: 'Does a longer JD help?',
    normalizeCopy: 'Each role divides its earned points by its own total weight. Critical requirements weigh 4, core work 2, general requirements 1, and preferred qualifications 0.5. Separate requirements by the work involved, and count repeated descriptions of the same requirement once. Transferability still calls for judgment.',
    preparation: 'How does the score guide preparation?',
    preparationCopy: title => `Among eligible roles, rank by score, break ties by coverage of critical requirements, then use the original role order. ${title} ranks first here and enters Tier A for line-by-line polishing and independent review. Tier B allows up to four edits, including the option to make zero edits. Both tiers get a fact and layout check.`,
    credit: 'Design inspiration',
    creditCopy: 'This demo borrows the idea of comparing roles with a sortable score. The requirement weights, evidence multipliers, and percentage formula were designed for this project.',
    limits: 'The candidate and all four JDs are fictional. Each role is scored once from pre-annotated evidence. Changing roles shows an existing result. Scores measure evidence coverage only. Interview and offer probabilities are outside the scope of the score. The example assumes eligibility is already checked and assigns tiers by the stated rules, with zero extra stretch slots or manual tier changes. The demo uses no account or personal inputs.',
  },
  zh: {
    title: '岗位匹配实验室',
    intro: '同一份经历，四个岗位能得多少分？先读 JD 确定每项要求的权重，再核对经历证据。选择岗位可查看已确定的分数和给分理由。',
    profile: '候选人简介',
    fictional: '虚构候选人',
    profileSummary: '小林做过线上商店后端、文档问答和数据归档练习。设计离线评测时，小林用固定场景对比模型与规则基线。',
    compare: '比较匿名岗位',
    group: '匿名岗位',
    scale: `竖线标出 ${cutoff} 分入围线。`,
    batch: `本批 ${jobs.length} 岗中有 ${eligibleCount} 岗达到 ${cutoff} 分。按入围岗位的前三分之一向上取整，${tierACount} 岗进入 A 档，${eligibleCount - tierACount} 岗进入 B 档。`,
    tier: tier => tier ? `${tier} 档` : '未入围',
    points: '分',
    requirements: count => `${count} 项能力`,
    rank: (rank, tier) => `入围排名第 ${rank} / ${eligibleCount}，准备建议为 ${tier} 档。`,
    below: points => `低于入围线 ${points} 分，本次不分档。`,
    gap: '主要缺口',
    noGap: '已有证据覆盖全部要求。',
    condition: '单列条件，不计分',
    original: '查看英文 JD 原文',
    breakdown: '评分明细',
    columns: ['岗位要求与权重', '匹配判断', '个人证据与给分理由', '实得 / 满分'],
    rowHint: 'R 对应 JD 要求，E 对应候选人经历。缺少证据只表示这份简介无法证明该项。',
    importance: { critical: '关键', high: '核心', meaningful: '一般', preferred: '加分' },
    weight: '权重',
    match: { direct: '直接匹配', transferable: '可迁移', none: '缺少证据' },
    earned: points => `实得 ${points} 分`,
    final: (total, score) => `满分 ${total}，换算为百分制后四舍五入，得 ${score} 分。`,
    next: title => `切换到${title}`,
    design: '设计取舍',
    normalize: '长 JD 会更占便宜吗？',
    normalizeCopy: '每个岗位都用实得分除以自己的总权重。关键要求权重为 4，核心工作为 2，一般要求为 1，加分项为 0.5。按工作内容拆项，重复描述的同一要求只计一次。哪些经验可以迁移，仍需判断。',
    preparation: '匹配分怎样影响准备时间？',
    preparationCopy: title => `过线后按分数排名，同分先看关键要求覆盖率，再按原编号排序。这组岗位中，${title}排第一，进入 A 档，逐句打磨并独立复核。B 档最多改四条，也可以不改。两档都核对事实和版面。`,
    credit: '设计灵感',
    creditCopy: '本演示借鉴了用一个可排序分数比较岗位的想法。逐项权重、证据折算和百分制公式由本项目设计。',
    limits: '候选人和四份 JD 均为虚构。证据已预先标注，每个岗位只评一次，切换岗位展示已有结果。分数仅衡量证据覆盖程度。面试和录用概率超出本评分的范围。示例假设资格已核对，统一按规则分档，额外冲刺名额和人工调档均为零。演示无需账号或个人信息。',
  },
};

let selectedRole = 0;

function requirementList(job, language) {
  return `<ol class="requirements" role="list" lang="${language}">
    ${job.rows.map(row => `<li><span class="id">${row.id}</span><span>${row.requirement[language]}</span></li>`).join('')}
  </ol>`;
}

function jobDetails(job, language, labels, result) {
  const roleNumber = String(job.order + 1).padStart(2, '0');
  const gaps = job.gaps.map(row => row.name[language]).join(language === 'zh' ? '、' : ', ');
  const gap = gaps ? `${gaps}${language === 'zh' ? '。' : '.'}` : labels.noGap;
  const original = language === 'zh' ? `<details>
    <summary>${labels.original}</summary>
    ${requirementList(job, 'en')}
    <p class="condition" lang="en">${job.condition.en}</p>
  </details>` : '';

  return `<div>
    <h4 id="jd-heading"><span class="id">JD ${roleNumber}</span>${job.title[language]}</h4>
    ${requirementList(job, language)}
    <p class="condition"><strong>${labels.condition}</strong><span>${job.condition[language]}</span></p>
    ${original}
  </div>
  <div class="scorecard">
    <div class="line"><span class="score">${job.score}<small> / 100</small></span><span class="tier">${labels.requirements(job.rows.length)}</span></div>
    <div class="equation">${job.earned} ÷ ${job.total} × 100 ≈ ${job.score}</div>
    <p>${result}</p>
    <p><strong>${labels.gap}</strong>${language === 'zh' ? '　' : ' · '}${gap}</p>
  </div>`;
}

function scoreBreakdown(job, language, labels) {
  const columns = ['requirement', 'match', 'reason', 'points'];
  return `<table role="table" aria-labelledby="breakdown-heading">
    <thead role="rowgroup"><tr role="row">${columns.map((className, index) => (
      `<th class="${className}" role="columnheader" scope="col">${labels.columns[index]}</th>`
    )).join('')}</tr></thead>
    <tbody role="rowgroup">${job.rows.map(row => {
      const proof = evidence.find(item => item.id === row.evidence);
      return `<tr role="row">
        <th class="requirement" role="rowheader" scope="row"><span class="id">${row.id}</span>${row.name[language]}
          <small>${labels.importance[row.importance]} · ${labels.weight} ${row.weight}</small>
        </th>
        <td class="match" role="cell"><span class="tag ${row.match}">${labels.match[row.match]}</span></td>
        <td class="reason" role="cell">
          ${proof ? `<strong class="evidence"><span class="id">${proof.id}</span>${proof.title[language]}</strong>` : ''}
          ${row.reason[language]}
        </td>
        <td class="points" role="cell">${row.points} / ${row.weight}</td>
      </tr>`;
    }).join('')}</tbody>
  </table>
  <p class="sum"><strong>${labels.earned(job.earned)}</strong> · ${job.rows.map(row => row.points).join(' + ')} = ${job.earned}. ${labels.final(job.total, job.score)}</p>`;
}

class FitLab extends HTMLElement {
  static observedAttributes = ['lang'];

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  render() {
    const language = this.getAttribute('lang') === 'zh' ? 'zh' : 'en';
    const labels = copy[language];
    const root = this.shadowRoot;

    root.innerHTML = `<style>${fitStyles}</style>
      <h3>${labels.title}</h3>
      <p class="intro">${labels.intro}</p>
      <section class="panel profile" aria-labelledby="profile-heading">
        <div class="line"><h4 id="profile-heading">${labels.profile}</h4><small>${labels.fictional}</small></div>
        <p class="profile-summary">${labels.profileSummary}</p>
        <ul class="proofs" role="list">${evidence.map(item => `<li>
          <strong><span class="id">${item.id}</span>${item.title[language]}</strong>
          <p>${item.description[language]}</p>
        </li>`).join('')}</ul>
      </section>
      <div class="line section-title"><h4>${labels.compare}</h4><small>${labels.scale}</small></div>
      <div class="cards" role="group" aria-label="${labels.group}" id="choices" style="--cutoff:${cutoff}%">
        ${jobs.map(job => `<button class="job" type="button" aria-controls="jd breakdown" aria-pressed="false">
          <strong>${job.title[language]}</strong>
          <span>
            <span class="line"><span class="score">${job.score} <small>${labels.points}</small></span><span class="tier">${labels.tier(job.tier)}</span></span>
            <span class="track" aria-hidden="true" style="--score:${job.score}%"></span>
          </span>
        </button>`).join('')}
      </div>
      <p class="hint">${labels.batch}</p>
      <p class="sr-only" role="status" aria-atomic="true" id="selected"></p>
      <section class="panel jd" id="jd" aria-labelledby="jd-heading"></section>
      <div class="line section-title">
        <h4 id="breakdown-heading">${labels.breakdown}</h4>
        <div class="legend">${Object.entries(matchCredits).map(([match, credit]) => (
          `<span class="tag ${match}">${labels.match[match]} × ${credit}</span>`
        )).join('')}</div>
      </div>
      <div class="panel breakdown" id="breakdown"></div>
      <div class="line actions">
        <p class="hint">${labels.rowHint}</p>
        <button class="next" type="button" id="next"></button>
      </div>
      <h4 class="section-title">${labels.design}</h4>
      <div class="panel design">
        <div><h5>${labels.normalize}</h5><p>${labels.normalizeCopy}</p></div>
        <div><h5>${labels.preparation}</h5><p>${labels.preparationCopy(jobs[0].title[language])}</p></div>
      </div>
      <div class="source">
        <p><strong>${labels.credit}</strong> · ${labels.creditCopy}
          <a href="${inspiration}" target="_blank" rel="noopener noreferrer">career-ops</a>
        </p>
        <p>${labels.limits}</p>
      </div>`;

    const choices = root.getElementById('choices');
    const buttons = [...choices.querySelectorAll('button')];
    const next = root.getElementById('next');
    const followingRole = () => (selectedRole + 1) % jobs.length;
    const showJob = (index, announce = false) => {
      selectedRole = index;
      const job = jobs[index];
      const result = job.tier ? labels.rank(index + 1, job.tier) : labels.below(cutoff - job.score);
      buttons.forEach((button, key) => button.setAttribute('aria-pressed', String(key === index)));
      root.getElementById('jd').innerHTML = jobDetails(job, language, labels, result);
      root.getElementById('breakdown').innerHTML = scoreBreakdown(job, language, labels);
      next.innerHTML = `${labels.next(jobs[followingRole()].title[language])} <span aria-hidden="true">→</span>`;
      if (announce) root.getElementById('selected').textContent = `${job.title[language]} · ${job.score} ${labels.points}. ${result}`;
    };

    buttons.forEach((button, index) => button.addEventListener('click', () => {
      if (index !== selectedRole) showJob(index, true);
    }));
    next.addEventListener('click', () => {
      const index = followingRole();
      showJob(index, true);
      buttons[index].focus({ preventScroll: true });
      choices.scrollIntoView({ block: 'start' });
    });
    showJob(selectedRole);
  }
}

customElements.define('fit-lab', FitLab);
