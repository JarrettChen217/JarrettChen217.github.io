const copy = {
  en: {
    finale: 'Caught on the last night. Did I still win?',
    finding: 'Three deliveries win the heist. Four make it perfect. When the December player got caught after three deliveries, even I had trouble telling they had won. I put the overall result first and the final encounter underneath. Try the three endings covered by the browser tests.',
    choose: 'What happens on night four?',
    night: n => `Night ${n}`,
    home: 'Delivered',
    victory: 'Victory',
    perfect: 'Perfect heist',
    endings: {
      caught: { label: 'Caught', detail: 'The farmer caught you on night four. The three gnomes already home still count.' },
      empty: { label: 'Returned empty-handed', detail: 'You came back empty-handed. The first three deliveries secured the win.' },
      fourth: { label: 'Delivered a fourth', detail: 'You brought home a gnome every night, earning a perfect result.' },
    },
    title: 'Where will the farmer defend?',
    caseName: 'Fictional farm',
    clues: 'Visible clues',
    places: [
      { name: 'West fence', clue: 'A gap in the fence' },
      { name: 'Orchard path', clue: 'Fresh tracks' },
      { name: 'Locked shed', clue: 'The door is barred' },
    ],
    defense: 'The playtest used the rule-based farmer. In this example, a language model can also propose a defense. Change its response to see when the rules take over.',
    switchLabel: 'Model response',
    model: 'Model proposal',
    rule: 'Rule alternative',
    final: 'Final action',
    ruleReason: 'The rules favor a known opening in the fence.',
    modelSource: 'Model plan',
    ruleSource: 'Rule fallback',
    action: place => `Defend the ${place.toLowerCase()}.`,
    call: 'Model call',
    applied: 'Decision applied',
    offlineTitle: 'Compare both plans on the same input',
    offline: 'Keep the map, clues and board state fixed. Compare the candidate plan with the rule plan for that input, and record missing replies, invalid replies and fallbacks separately.',
    outcomes: {
      valid: {
        label: 'Valid plan',
        proposal: 'Orchard path',
        explanation: 'The path is accessible, and the tracks suggest a likely entry.',
        call: 'Valid reply',
        decision: 'The model’s position passes validation.',
      },
      timeout: {
        label: 'Timeout',
        proposal: 'No plan before the deadline',
        explanation: 'The response window closes.',
        call: 'Timed out',
        decision: 'The rules select a position so the game can continue.',
      },
      invalid: {
        label: 'Invalid action',
        proposal: 'Locked shed',
        explanation: 'The farmer cannot defend from inside the barred shed.',
        call: 'Invalid reply',
        decision: 'Validation rejects the proposed position and the rules select one.',
      },
    },
  },
  zh: {
    finale: '第四晚被抓，整局还算赢吗？',
    finding: '带回三个地精就赢，四个才是完美通关。12 月的试玩中，玩家前三晚各带回一个，第四晚被抓。那一刻，连我都没看出来这局已经赢了。于是我把整局结果放到最上面，再解释最后一晚的遭遇。下方可以切换浏览器测试覆盖的三种结局。',
    choose: '第四晚发生了什么？',
    night: n => `第 ${n} 晚`,
    home: '已带回',
    victory: '胜利',
    perfect: '完美通关',
    endings: {
      caught: { label: '被抓', detail: '第四晚被农夫抓住，前三晚带回的三个地精依然计分。' },
      empty: { label: '空手返回', detail: '第四晚空手而归，前三晚带回的三个地精已经足够获胜。' },
      fourth: { label: '带回第四个', detail: '四晚各带回一个地精，达成完美通关。' },
    },
    title: '农夫会在哪里布防？',
    caseName: '虚构农场',
    clues: '可见线索',
    places: [
      { name: '西侧围栏', clue: '围栏留有缺口' },
      { name: '果园小路', clue: '有新鲜的脚印' },
      { name: '上锁的棚屋', clue: '门已闩上' },
    ],
    defense: '那次诱敌试玩用的是规则版农夫。在这个示例里，语言模型也可以提出防守方案。切换模型响应，看看何时会由规则接手。',
    switchLabel: '模型响应',
    model: '模型提议',
    rule: '规则备选',
    final: '最终行动',
    ruleReason: '规则策略优先选择围栏上已知的缺口。',
    modelSource: '模型方案',
    ruleSource: '规则回退',
    action: place => `在${place}布防。`,
    call: '模型调用',
    applied: '生效决策',
    offlineTitle: '同一输入的离线对照',
    offline: '固定地图、可见线索和棋盘状态。将候选方案与相同输入下的规则方案对照，分别记录缺失响应、无效响应和规则回退。',
    outcomes: {
      valid: {
        label: '有效方案',
        proposal: '果园小路',
        explanation: '小路可以到达，脚印提示这里可能是入口。',
        call: '有效响应',
        decision: '模型提出的防守位置通过验证。',
      },
      timeout: {
        label: '超时',
        proposal: '截止前没有收到方案',
        explanation: '已超过模型的响应时限。',
        call: '调用超时',
        decision: '规则策略选出防守位置，游戏得以继续。',
      },
      invalid: {
        label: '无效行动',
        proposal: '上锁的棚屋',
        explanation: '农夫无法进入闩上的棚屋布防。',
        call: '无效响应',
        decision: '模型提议的位置未通过验证，改由规则策略选出防守位置。',
      },
    },
  },
};

const styles = `
  :host{display:block;container-type:inline-size;color:#303b42}
  *,*::before,*::after{box-sizing:border-box}
  h3,h4,p,dl,dd,figure,ul{margin:0}
  h3,h4{color:#355365;line-height:1.45}
  h3{font-size:clamp(18px,3.6cqi,20px);font-weight:650}
  h4{font-size:14px}
  p{line-height:1.6}
  .ending{margin-bottom:30px}
  .ending>p{margin:8px 0 14px;color:#435a69;font-size:14px}
  .verdict{padding:15px;border:1px solid #c9d9dd;border-radius:10px;background:#f5f9fa}
  .verdict h4{font-size:18px;color:#275c52}
  .verdict p{font-size:13px;color:#435a69;margin:4px 0 12px}
  .nights{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
  .nights div{border-top:3px solid #598b80;padding:6px 9px;background:#e3f0ec;color:#275c52;font-size:12px;line-height:1.5}
  .nights dd{font-weight:650}
  .nights [data-result=caught]{border-color:#b28640;background:#f8eedb;color:#724708}
  .nights [data-result=empty]{border-color:#8ca6b6;background:#e8eff4;color:#355365}
  @container(max-width:500px){.nights{grid-template-columns:repeat(2,1fr)}}
  .scene{margin:13px 0 7px;border:1px solid #c9d9dd;border-radius:10px;overflow:hidden;background:#f5f9fa}
  .scene figcaption{display:flex;gap:4px 15px;justify-content:space-between;flex-wrap:wrap;padding:9px 14px;background:#edf4f5;color:#435b68;font-size:12px;border-bottom:1px solid #c9d9dd}
  .scene figcaption strong{color:#355365;font-weight:650}
  .clues{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:0;list-style:none}
  .clues li{min-width:0}
  .clues li+li{border-left:1px solid #d9e4e6}
  .terrain{display:grid;place-items:center;height:68px;border-bottom:1px solid #ceddE0}
  .clues li:nth-child(1) .terrain{
    background:
      linear-gradient(90deg,transparent 45%,#c3d0b5 0 55%,transparent 0) center/100% 7px no-repeat,
      repeating-linear-gradient(90deg,#768e77 0 3px,transparent 3px 14px) center/100% 17px no-repeat,
      #e4eadb
  }
  .clues li:nth-child(2) .terrain{
    background:
      linear-gradient(105deg,transparent 43%,#d7ceb6 44% 55%,transparent 56%),
      radial-gradient(circle,#b5c7a9 3px,#dbe5d3 4px 6px,transparent 7px) center/21px 20px,
      #e4eadb
  }
  .clues li:nth-child(3) .terrain{
    background:
      linear-gradient(#789099,#789099) center/49% 3px no-repeat,
      repeating-linear-gradient(90deg,#a5bac0 0 9px,#adbec4 9px 10px) center/45% 39px no-repeat,
      repeating-linear-gradient(135deg,#e0eaeb 0 3px,#e6eff0 3px 9px)
  }
  .marker{display:grid;place-items:center;width:29px;height:29px;border:1px solid #8ea4a7;border-radius:50%;background:#fcfefe;color:#345365;font-size:12px;font-weight:750;box-shadow:0 1px 3px #243c4623}
  .clue-text{padding:8px 14px 10px;color:#455b69;font-size:13px;line-height:1.5}
  .clue-text strong{display:block;color:#2e4e60}
  .defense{margin-bottom:15px;color:#435a69;font-size:13px}
  fieldset{min-width:0;margin:0 0 12px;padding:0;border:0}
  legend{margin-bottom:6px;padding:0;color:#355365;font-size:13px;font-weight:700}
  .options{display:flex;gap:6px;flex-wrap:wrap}
  .options label{position:relative}
  .options input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
  .options span{display:flex;align-items:center;gap:7px;min-height:42px;padding:5px 11px;border:1px solid #bccdd6;border-radius:6px;background:#fff;color:#38566a;font-size:13px;font-weight:650;line-height:1.35}
  .options span::before{content:'';width:10px;height:10px;flex:none;border:1px solid #597687;border-radius:50%}
  .options input:checked+span{color:#fff;background:#375d73;border-color:#375d73}
  .options input:checked+span::before{border:3px solid #fff}
  .options input:not(:checked):hover+span{background:#f1f7f9}
  .options input:focus-visible+span{outline:2px solid #527d98;outline-offset:2px}
  .plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .plan{min-width:0;padding:11px 13px;border:1px solid #cedbe2;border-radius:8px;background:#f7fafb}
  .plan p{font-size:13px;color:#435a69}
  .plan h4{font-size:12px;font-weight:700}
  .plan .proposal{margin:4px 0 3px;color:#29485d;font-size:15px;font-weight:700}
  .plan.final{border-color:#91adaf;background:#eaf3ef}
  .plan.final[data-fallback=true]{border-color:#c3aa7b;background:#f9f2e4}
  .records{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:9px 0 19px}
  .records div{padding:8px 12px;border-top:2px solid #c3d4dd;background:#f0f5f7;color:#40596a;font-size:13px;line-height:1.55}
  .records dt{font-weight:700;color:#345568}
  .offline{border-left:2px solid #9db4c0;padding-left:12px}
  .offline p{margin-top:4px;color:#435a69;font-size:13px}
  .announcement{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  @container(max-width:540px){
    .scene figcaption{padding:7px 10px}
    .terrain{height:56px}
    .clue-text{padding:7px 8px 9px;font-size:12px}
    .plans{grid-template-columns:1fr}
  }
  @media(forced-colors:active){
    .options input:checked+span{outline:1px solid Highlight}
    .options input:checked+span::before{background:Highlight}
  }
`;

let selectedOutcome = 'valid';
let selectedEnding = 'caught';

function choices(name, options, selected) {
  return Object.entries(options).map(([value, option]) => `
    <label>
      <input type="radio" name="${name}" value="${value}" ${value === selected ? 'checked' : ''}>
      <span>${option.label}</span>
    </label>`).join('');
}

class GnomeAnalysis extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const content = this.lang === 'zh' ? copy.zh : copy.en;
    const rulePlace = content.places[0].name;
    const { shadowRoot } = this;

    shadowRoot.innerHTML = `
      <style>${styles}</style>
      <section class="ending">
        <h3>${content.finale}</h3>
        <p>${content.finding}</p>
        <fieldset>
          <legend>${content.choose}</legend>
          <div class="options">${choices('ending', content.endings, selectedEnding)}</div>
        </fieldset>
        <div class="verdict" aria-live="polite" aria-atomic="true">
          <h4></h4>
          <p></p>
          <dl class="nights">
            ${[1,2,3,4].map(n => `<div><dt>${content.night(n)}</dt><dd>${content.home}</dd></div>`).join('')}
          </dl>
        </div>
      </section>
      <h3>${content.title}</h3>
      <figure class="scene" role="group" aria-labelledby="clues-name">
        <figcaption>
          <strong id="clues-name">${content.clues}</strong>
          <span>${content.caseName}</span>
        </figcaption>
        <ul class="clues" role="list">
          ${content.places.map(({ name, clue }, index) => `
            <li>
              <div class="terrain" aria-hidden="true"><span class="marker">${'ABC'[index]}</span></div>
              <div class="clue-text"><strong>${name}</strong> ${clue}</div>
            </li>`).join('')}
        </ul>
      </figure>
      <p class="defense">${content.defense}</p>
      <fieldset class="response">
        <legend>${content.switchLabel}</legend>
        <div class="options">${choices('response', content.outcomes, selectedOutcome)}</div>
      </fieldset>
      <div class="plans">
        <div class="plan" role="group" aria-labelledby="model-name">
          <h4 id="model-name">${content.model}</h4>
          <p class="proposal" data-proposal></p>
          <p data-explanation></p>
        </div>
        <div class="plan" role="group" aria-labelledby="rule-name">
          <h4 id="rule-name">${content.rule}</h4>
          <p class="proposal">${rulePlace}</p>
          <p>${content.ruleReason}</p>
        </div>
        <div class="plan final" role="group" aria-labelledby="final-name">
          <h4 id="final-name">${content.final}</h4>
          <p class="proposal" data-source></p>
          <p data-action></p>
        </div>
      </div>
      <dl class="records">
        <div><dt>${content.call}</dt><dd data-call></dd></div>
        <div><dt>${content.applied}</dt><dd data-decision></dd></div>
      </dl>
      <p class="announcement" aria-live="polite" aria-atomic="true"></p>
      <div class="offline">
        <h4>${content.offlineTitle}</h4>
        <p>${content.offline}</p>
      </div>`;

    const populate = (announce = false) => {
      const outcome = content.outcomes[selectedOutcome];
      const fallback = selectedOutcome !== 'valid';
      const source = fallback ? content.ruleSource : content.modelSource;
      const place = fallback ? rulePlace : content.places[1].name;
      shadowRoot.querySelector('[data-proposal]').textContent = outcome.proposal;
      shadowRoot.querySelector('[data-explanation]').textContent = outcome.explanation;
      shadowRoot.querySelector('[data-source]').textContent = source;
      shadowRoot.querySelector('[data-action]').textContent = content.action(place);
      shadowRoot.querySelector('.final').dataset.fallback = fallback;
      shadowRoot.querySelector('[data-call]').textContent = outcome.call;
      shadowRoot.querySelector('[data-decision]').textContent = outcome.decision;
      if (announce) {
        shadowRoot.querySelector('.announcement').textContent = `${outcome.call}. ${source}. ${content.action(place)}`;
      }
    };

    const updateEnding = () => {
      const ending = content.endings[selectedEnding];
      const last = shadowRoot.querySelector('.nights div:last-child');
      last.dataset.result = selectedEnding;
      last.querySelector('dd').textContent = ending.label;
      shadowRoot.querySelector('.verdict h4').textContent = selectedEnding === 'fourth' ? content.perfect : content.victory;
      shadowRoot.querySelector('.verdict p').textContent = ending.detail;
    };
    shadowRoot.querySelector('.ending fieldset').addEventListener('change', event => {
      selectedEnding = event.target.value;
      updateEnding();
    });
    updateEnding();
    shadowRoot.querySelector('.response').addEventListener('change', event => {
      selectedOutcome = event.target.value;
      populate(true);
    });
    populate();
  }
}

customElements.define('gnome-analysis', GnomeAnalysis);
