const copy = {
  en: {
    title: 'An action on every tick',
    rate: 'Game-loop requirement',
    loop: [
      { title: 'Observe', detail: 'Read the game state.' },
      { title: 'Choose locally', detail: 'The PPO policy selects an action.' },
      { title: 'Advance', detail: 'Apply the action and update the state.' },
    ],
    localNote: 'The opponent needs a fresh decision on every tick. Local inference keeps the decision inside the loop and avoids a network round trip.',
    compare: 'Test from both starting positions',
    mapTitle: 'Illustrative held-out map',
    startingPositions: 'Starting positions',
    starts: { a: 'Current at A', b: 'Current at B' },
    modeTitle: 'Action selection',
    modes: {
      likely: { label: 'Most likely', detail: 'Choose the action with the highest probability.' },
      sample: { label: 'Sample', detail: 'Draw an action from the policy’s probability distribution.' },
    },
    current: 'Current policy',
    candidate: 'New checkpoint',
    mapDescription: (current, candidate) => `Illustrative maze. Current policy at ${current}, new checkpoint at ${candidate}.`,
    decision: 'Keep the current policy',
    reason: 'The head-to-head evaluation swapped the starts on maps held out for comparison. The new checkpoint showed no consistent advantage with either action selection method.',
  },
  zh: {
    title: '每一步都要选一个动作',
    rate: '游戏循环频率要求',
    loop: [
      { title: '观察', detail: '读取游戏状态。' },
      { title: '本地决策', detail: 'PPO 策略选择动作。' },
      { title: '推进', detail: '执行动作并更新状态。' },
    ],
    localNote: '对手在每一步都需要重新决策。本地推理在循环内完成决策，省去网络往返。',
    compare: '交换起点后再比较',
    mapTitle: '留出地图示意',
    startingPositions: '双方起点',
    starts: { a: '现有策略从 A 出发', b: '现有策略从 B 出发' },
    modeTitle: '动作选择方式',
    modes: {
      likely: { label: '最高概率', detail: '选择概率最高的动作。' },
      sample: { label: '按概率采样', detail: '从策略给出的概率分布中抽取一个动作。' },
    },
    current: '现有策略',
    candidate: '新检查点',
    mapDescription: (current, candidate) => `迷宫示意。现有策略从 ${current} 出发，新检查点从 ${candidate} 出发。`,
    decision: '保留现有策略',
    reason: '双方在留出的地图上对战并交换起点。两种动作选择方式下，新检查点都未显示出稳定优势。',
  },
};

const styles = `
  :host{display:block;container-type:inline-size;color:#303b42}
  *,*::before,*::after{box-sizing:border-box}
  h3,h4,p,figure,ol,ul{margin:0}
  h3,h4{color:#355365;line-height:1.45}
  h3{font-size:clamp(18px,3.6cqi,20px);font-weight:650}
  h4{font-size:15px}
  p{font-size:13px;line-height:1.6}
  .cycle{display:grid;grid-template-columns:auto minmax(0,1fr);margin-top:13px;border:1px solid #bfced9;border-radius:10px;overflow:hidden}
  .rate{display:grid;align-content:center;padding:10px 16px;background:#2f4d61;color:#fff;line-height:1.45}
  .rate strong{font-size:28px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
  .rate span{font-size:12px;color:#e1eff5}
  .loop{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:0;background:#f5f8fa;list-style:none}
  .loop li{display:grid;align-content:center;position:relative;padding:9px 15px;color:#476170;font-size:12px;line-height:1.5}
  .loop li+li{border-left:1px solid #cfdae2}
  .loop li+li::before{
    content:'';position:absolute;left:-4px;top:calc(50% - 4px);width:7px;height:7px;
    border-top:1px solid #7693a4;border-right:1px solid #7693a4;background:inherit;transform:rotate(45deg)
  }
  .loop b{color:#2f5062;font-size:13px}
  .loop .inference{background:#e7f2f5}
  .local-note{margin:8px 0 22px;color:#435a69}
  .comparison{border:1px solid #c8d7e0;border-radius:10px;background:#f6f9fb;padding:13px}
  .comparison h4{margin-bottom:9px}
  .comparison-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:12px}
  figure{min-width:0;color:#435b68;font-size:12px}
  figcaption{margin-bottom:5px}
  .map{
    display:grid;position:relative;width:100%;min-height:135px;aspect-ratio:16 / 7;
    grid-template:repeat(7,minmax(0,1fr))/repeat(16,minmax(0,1fr));isolation:isolate;
    overflow:hidden;border:1px solid #9db5c5;border-radius:8px;background-color:#e9f1f6;
    background-image:linear-gradient(#cedeE8 1px,transparent 1px),linear-gradient(90deg,#cedeE8 1px,transparent 1px);
    background-size:calc(100% / 16) calc(100% / 7)
  }
  .wall{background:#90a9b7;border:1px solid #829ba9;border-radius:2px}
  .wall:nth-child(1){grid-area:1 / 5 / 4 / 6}
  .wall:nth-child(2){grid-area:3 / 6 / 4 / 9}
  .wall:nth-child(3){grid-area:1 / 12 / 3 / 13}
  .wall:nth-child(4){grid-area:5 / 1 / 6 / 5}
  .wall:nth-child(5){grid-area:5 / 7 / 8 / 8}
  .wall:nth-child(6){grid-area:5 / 8 / 6 / 10}
  .wall:nth-child(7){grid-area:4 / 11 / 5 / 15}
  .wall:nth-child(8){grid-area:6 / 11 / 8 / 12}
  .start{
    --marker:#385e74;display:grid;place-items:center;position:absolute;z-index:1;
    width:30px;height:30px;border:2px solid #fff;border-radius:50%;background:var(--marker);
    color:#fff;box-shadow:0 0 0 1px var(--marker);font-size:14px;font-weight:750
  }
  .start[data-policy=candidate]{--marker:#865921;border-radius:5px}
  .start-a{left:10%;top:18%}
  .start-b{right:9%;bottom:16%}
  .map-legend{display:flex;flex-wrap:wrap;gap:4px 16px;list-style:none;padding:7px 0 0;line-height:1.5}
  .map-legend li{display:flex;gap:5px;align-items:baseline}
  .map-legend b{color:#345e76}
  .map-legend li+li b{color:#7b521f}
  .controls{min-width:0;padding:7px 10px 9px;border:1px solid #d4dfe6;border-radius:8px;background:white}
  fieldset{min-width:0;margin:0;padding:0;border:0}
  fieldset+fieldset{margin-top:8px}
  legend{margin-bottom:4px;padding:0;color:#345568;font-size:12px;font-weight:700}
  .options{display:flex;gap:5px;flex-wrap:wrap}
  .options label{position:relative}
  .options input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
  .options span{
    display:flex;align-items:center;gap:6px;min-height:40px;padding:5px 9px;border:1px solid #bccdd6;
    border-radius:6px;background:#fff;color:#38566a;font-size:12px;font-weight:650;line-height:1.35
  }
  .options span::before{content:'';width:9px;height:9px;flex:none;border:1px solid #597687;border-radius:50%}
  .options input:checked+span{color:#fff;background:#375d73;border-color:#375d73}
  .options input:checked+span::before{border:3px solid #fff}
  .options input:not(:checked):hover+span{background:#f1f7f9}
  .options input:focus-visible+span{outline:2px solid #527d98;outline-offset:2px}
  .controls p{margin-top:5px;color:#435a69;font-size:12px}
  .decision{margin-top:13px;padding:10px 13px;border-left:2px solid #8fa9b9;background:#edf4f7}
  .decision h4{margin-bottom:2px}
  .decision p{color:#435a69}
  @container(max-width:580px){
    .comparison-grid{grid-template-columns:1fr}
    .rate{grid-auto-flow:column;justify-content:start;align-items:center;gap:9px;padding:6px 11px}
    .rate strong{font-size:22px}
    .cycle{grid-template-columns:1fr}
    .loop li{padding:7px 9px}
  }
  @media(forced-colors:active){
    .options input:checked+span{outline:1px solid Highlight}
    .options input:checked+span::before{background:Highlight}
    .map{forced-color-adjust:none}
  }
`;

let currentStart = 'a';
let actionMode = 'likely';

function radioOptions(name, options, selected) {
  return Object.entries(options).map(([value, label]) => `
    <label>
      <input type="radio" name="${name}" value="${value}" ${value === selected ? 'checked' : ''}>
      <span>${label}</span>
    </label>`).join('');
}

class TankAnalysis extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const content = this.lang === 'zh' ? copy.zh : copy.en;
    const { shadowRoot } = this;
    const modeOptions = Object.fromEntries(Object.entries(content.modes).map(([key, mode]) => [key, mode.label]));

    shadowRoot.innerHTML = `
      <style>${styles}</style>
      <h3>${content.title}</h3>
      <div class="cycle">
        <div class="rate"><strong>60 Hz</strong><span>${content.rate}</span></div>
        <ol class="loop" role="list">
          ${content.loop.map(({ title, detail }, index) => `
            <li ${index === 1 ? 'class="inference"' : ''}><b>${title}</b> ${detail}</li>`).join('')}
        </ol>
      </div>
      <p class="local-note">${content.localNote}</p>
      <div class="comparison">
        <h4>${content.compare}</h4>
        <div class="comparison-grid">
          <figure>
            <figcaption>${content.mapTitle}</figcaption>
            <div class="map" role="img">
              ${'<div class="wall" aria-hidden="true"></div>'.repeat(8)}
              <span class="start start-a" aria-hidden="true">A</span>
              <span class="start start-b" aria-hidden="true">B</span>
            </div>
            <ul class="map-legend" role="list" aria-live="polite" aria-atomic="true">
              <li><b data-current></b> ${content.current}</li>
              <li><b data-candidate></b> ${content.candidate}</li>
            </ul>
          </figure>
          <div class="controls">
            <fieldset data-start>
              <legend>${content.startingPositions}</legend>
              <div class="options">${radioOptions('start', content.starts, currentStart)}</div>
            </fieldset>
            <fieldset data-mode>
              <legend>${content.modeTitle}</legend>
              <div class="options">${radioOptions('mode', modeOptions, actionMode)}</div>
            </fieldset>
            <p class="mode-description" aria-live="polite"></p>
          </div>
        </div>
      </div>
      <div class="decision">
        <h4>${content.decision}</h4>
        <p>${content.reason}</p>
      </div>`;

    const updateMap = () => {
      const aIsCurrent = currentStart === 'a';
      const current = aIsCurrent ? 'A' : 'B';
      const candidate = aIsCurrent ? 'B' : 'A';
      shadowRoot.querySelector('.map').setAttribute('aria-label', content.mapDescription(current, candidate));
      shadowRoot.querySelector('.start-a').dataset.policy = aIsCurrent ? 'current' : 'candidate';
      shadowRoot.querySelector('.start-b').dataset.policy = aIsCurrent ? 'candidate' : 'current';
      shadowRoot.querySelector('[data-current]').textContent = current;
      shadowRoot.querySelector('[data-candidate]').textContent = candidate;
    };
    const updateMode = () => {
      shadowRoot.querySelector('.mode-description').textContent = content.modes[actionMode].detail;
    };
    shadowRoot.querySelector('[data-start]').addEventListener('change', event => {
      currentStart = event.target.value;
      updateMap();
    });
    shadowRoot.querySelector('[data-mode]').addEventListener('change', event => {
      actionMode = event.target.value;
      updateMode();
    });
    updateMap();
    updateMode();
  }
}

customElements.define('tank-analysis', TankAnalysis);
