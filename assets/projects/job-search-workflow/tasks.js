const taskTypes = ['read', 'check', 'notes'];
const hosts = ['browser', 'workbench'];
const models = ['compact', 'general'];
const efforts = ['light', 'balanced', 'deep'];

const phases = [
  { read: 'running', check: 'running', notes: 'waiting' },
  { read: 'review', check: 'complete', notes: 'waiting' },
  { read: 'resumed', check: 'complete', notes: 'waiting' },
  { read: 'complete', check: 'complete', notes: 'complete' },
];

const defaults = {
  read: { model: 'compact', effort: 'light' },
  check: { model: 'general', effort: 'balanced' },
  notes: { model: 'compact', effort: 'balanced' },
};
const existingRun = { task: 'read', host: 'browser', ...defaults.read };

// Keep sample choices when the site remounts the component to change languages.
const visit = {
  phase: 0,
  activeTab: 'read',
  task: 'read',
  host: 'browser',
  settings: new Map(),
  latestRun: null,
};

const copy = {
  en: {
    parallel: 'Parallel tasks',
    intro: 'Step through three fictional tasks in a local browser simulation.',
    tabs: 'Sample browser tabs',
    tasks: { read: 'Read posting', check: 'Check criteria', notes: 'Draft notes' },
    statuses: { running: 'Running', waiting: 'Waiting', review: 'Needs review', resumed: 'Resumed', complete: 'Complete' },
    details: {
      read: {
        running: 'Read a saved posting and extract its requirements.',
        review: 'The reader paused when it found a missing part of the sample posting.',
        resumed: 'The reader picks up from the confirmed excerpt.',
        complete: 'The confirmed requirement is ready for the notes.',
      },
      check: {
        running: 'Check sample requirements against a saved checklist in parallel.',
        complete: 'The checklist is ready. This tab finished while the reader waited for confirmation.',
      },
      notes: {
        waiting: 'The draft needs both the confirmed posting and the checklist.',
        complete: 'The draft combines the confirmed requirement and the checklist.',
      },
    },
    updates: [
      'The reader and the checklist start together.',
      'The checklist is complete. Confirm the saved excerpt “Spreadsheet formulas required” to resume the reader.',
      'The reader resumed from its saved point. Drafting waits for the reader to finish.',
      'All three sample tasks are complete.',
    ],
    actions: ['Simulate interruption', 'Confirm text and resume', 'Finish sample tasks', 'Reset task simulation'],
    routing: 'Choose a model and reasoning effort',
    routingIntro: 'Choose settings for each task and host. Changes apply when a new sample task starts.',
    fields: { task: 'Task type', host: 'Host', model: 'Model', effort: 'Reasoning effort' },
    hosts: { browser: 'Browser session', workbench: 'Local workbench' },
    models: { compact: 'Compact', general: 'General' },
    efforts: { light: 'Light', balanced: 'Balanced', deep: 'Deep' },
    tradeoffs: { time: 'Wait time', context: 'Context reuse', resources: 'Resource use' },
    time: {
      light: 'Light effort can shorten routine passes.',
      balanced: 'Balanced effort leaves time for an extra check.',
      deep: 'Deep effort allows more checks and can take longer.',
    },
    context: {
      browser: 'The browser session can reuse notes already in that session.',
      workbench: 'The local workbench can reuse notes you pass to it.',
    },
    resources: {
      compact: 'A compact model uses fewer resources for routine tasks.',
      general: 'A general model can use more resources for detailed work.',
    },
    start: 'Start sample task',
    existing: 'Already running',
    latest: 'Latest start',
    empty: 'Start a sample task to compare its settings.',
    profile: (model, effort) => `${model} model, ${effort.toLowerCase()} reasoning`,
  },
  zh: {
    parallel: '并行任务',
    intro: '这里用虚构素材做本地演示。每个模拟浏览器标签显示一项任务及其状态。',
    tabs: '模拟浏览器标签',
    tasks: { read: '读取示例职位', check: '核对要求', notes: '起草笔记' },
    statuses: { running: '进行中', waiting: '等待中', review: '待确认', resumed: '已恢复', complete: '已完成' },
    details: {
      read: {
        running: '读取一份保存的示例职位描述，提取其中的要求。',
        review: '读取任务发现示例职位描述有内容缺失，于是暂停。',
        resumed: '读取任务从已确认的片段继续。',
        complete: '已确认的要求可用于整理笔记。',
      },
      check: {
        running: '同时对照保存的清单核对示例要求。',
        complete: '清单已核对完毕。读取任务等待确认期间，这个标签已完成工作。',
      },
      notes: {
        waiting: '起草笔记需等待已确认的职位要求和核对完毕的清单。',
        complete: '笔记草稿包含已确认的要求和核对后的清单。',
      },
    },
    updates: [
      '读取职位与核对清单同时开始。',
      '清单已核对完毕。请确认已保存的片段「须掌握电子表格公式」，让读取任务继续。',
      '读取任务已从保存的位置恢复。起草笔记仍需等待读取完成。',
      '三项示例任务均已完成。',
    ],
    actions: ['模拟中断', '确认文本并恢复', '完成示例任务', '重置任务模拟'],
    routing: '选择模型和推理强度',
    routingIntro: '按任务类型和宿主选择设置。新设置只在启动新任务时生效。',
    fields: { task: '任务类型', host: '宿主', model: '模型', effort: '推理强度' },
    hosts: { browser: '浏览器会话', workbench: '本地工作台' },
    models: { compact: '轻量', general: '通用' },
    efforts: { light: '低', balanced: '均衡', deep: '深入' },
    tradeoffs: { time: '等待时间', context: '上下文复用', resources: '资源占用' },
    time: {
      light: '低推理强度可缩短常规任务的等待。',
      balanced: '均衡强度为额外核对留出时间。',
      deep: '深入推理允许更多核对，等待时间可能更长。',
    },
    context: {
      browser: '浏览器会话可以复用该会话已有的笔记。',
      workbench: '本地工作台可以复用你传给它的笔记。',
    },
    resources: {
      compact: '轻量模型处理常规任务时所需资源较少。',
      general: '通用模型处理细致的任务时可能占用更多资源。',
    },
    start: '启动示例任务',
    existing: '已有任务',
    latest: '最近启动',
    empty: '启动一项示例任务，即可比较设置。',
    profile: (model, effort) => `${model}模型，推理强度${effort}`,
  },
};

const styles = `
  :host {
    display: block;
    container-type: inline-size;
    color: #303b42;
    font-size: 14px;
    line-height: 1.65;
    --border: #cedbe2;
    --surface: #f4f7f9;
    --ink-blue: #35566b;
    --quiet: #4d626f;
  }
  * { box-sizing: border-box; }
  h3, h4, p, dl, dd { margin: 0; }
  h3 { color: var(--ink-blue); font-size: 1.1rem; line-height: 1.45; }
  h4 { color: var(--ink-blue); font-size: 1rem; line-height: 1.45; }
  h3 + p { max-width: 72ch; color: var(--quiet); margin-block: .35rem .8rem; }
  section + section { margin-block-start: 2rem; }
  button, select { min-height: 44px; font: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 2px solid #416d87; outline-offset: 3px; }
  .browser, .routing { border: 1px solid var(--border); border-radius: 7px; }
  .tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    background: #e8eef2;
    border-radius: 6px 6px 0 0;
  }
  [role="tab"] {
    display: grid;
    align-content: start;
    gap: .3rem;
    border: 0;
    border-bottom: 1px solid var(--border);
    border-inline-end: 1px solid var(--border);
    background: transparent;
    color: var(--ink-blue);
    min-height: 64px;
    padding: .5rem clamp(.3rem, 1.6cqi, .85rem);
    text-align: start;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  [role="tab"]:first-child { border-start-start-radius: 6px; }
  [role="tab"]:last-child { border-start-end-radius: 6px; border-inline-end: 0; }
  [role="tab"][aria-selected="true"] {
    background: white;
    border-bottom-color: transparent;
    box-shadow: inset 0 3px #527d98;
  }
  [role="tab"]:focus-visible { outline-offset: -4px; }
  .tab-name { font-size: .87rem; font-weight: 650; }
  .tab-status {
    display: flex;
    align-items: baseline;
    gap: .3em;
    color: var(--quiet);
    font-size: .79rem;
  }
  .tab-status::before {
    content: "";
    flex: none;
    width: .45em;
    height: .45em;
    border-radius: 50%;
    background: currentColor;
    transform: translateY(-.11em);
  }
  [data-status="review"] .tab-status { color: #805611; }
  [data-status="complete"] .tab-status { color: #306048; }
  .tab-panel { min-height: 7rem; padding: .85rem 1rem; }
  .tab-panel:focus-visible { outline-offset: -4px; }
  .tab-panel h4 { margin-block-end: .3rem; }
  .tab-panel p { max-width: 62ch; }
  .step {
    display: flex;
    flex-wrap: wrap;
    gap: .65rem 1rem;
    align-items: center;
    justify-content: space-between;
    padding: .65rem 1rem;
    background: var(--surface);
    border-top: 1px solid var(--border);
    border-radius: 0 0 6px 6px;
  }
  .step p { flex: 1 1 18rem; color: var(--quiet); }
  .action {
    padding: .4rem .85rem;
    background: #375d73;
    color: white;
    border: 1px solid #375d73;
    border-radius: 4px;
    font-weight: 650;
    max-width: 100%;
  }
  .action:hover { background: #29485b; }
  .routing { padding: .85rem 1rem 1rem; }
  .fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .55rem .85rem; }
  label { display: grid; gap: .2rem; min-width: 0; color: var(--quiet); font-weight: 600; }
  select {
    width: 100%;
    padding: .25rem .5rem;
    background: white;
    border: 1px solid #a7bac5;
    border-radius: 4px;
    color: #303b42;
    font-weight: 400;
  }
  .tradeoffs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
    gap: .6rem 1rem;
    padding-block: .8rem .9rem;
  }
  .tradeoffs dt { color: var(--ink-blue); font-weight: 650; }
  .tradeoffs dd { color: var(--quiet); }
  .runs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: .6rem;
    margin-block-start: .85rem;
  }
  .run { padding: .7rem .8rem; background: var(--surface); border-inline-start: 2px solid #a7bac5; }
  .run h4 { margin-block-end: .23rem; font-size: .88rem; }
  .run p { color: var(--quiet); }
  .run strong { color: #303b42; }
  @container (max-width: 30rem) {
    .fields { grid-template-columns: 1fr; }
  }
  @media (forced-colors: active) {
    [role="tab"][aria-selected="true"] { border-bottom: 3px solid Highlight; }
  }
`;

function settingsKey() {
  return `${visit.task}:${visit.host}`;
}

function sampleRun(run, t) {
  if (!run) return `<p>${t.empty}</p>`;
  return `<p><strong>${t.tasks[run.task]}</strong></p>
    <p>${t.hosts[run.host]}</p>
    <p>${t.profile(t.models[run.model], t.efforts[run.effort])}</p>`;
}

function field(name, labels, values, t) {
  return `<label>${t.fields[name]}<select id="${name}">
    ${values.map(value => `<option value="${value}">${labels[value]}</option>`).join('')}
  </select></label>`;
}

customElements.define('workflow-tasks', class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const root = this.shadowRoot;
    const t = this.lang === 'zh' ? copy.zh : copy.en;
    root.innerHTML = `<style>${styles}</style>
      <section aria-labelledby="parallel-heading">
        <h3 id="parallel-heading">${t.parallel}</h3>
        <p>${t.intro}</p>
        <div class="browser">
          <div class="tabs" role="tablist" aria-label="${t.tabs}">
            ${taskTypes.map(task => `<button type="button" role="tab" id="tab-${task}" aria-controls="panel-${task}">
              <span class="tab-name">${t.tasks[task]}</span>
              <span class="tab-status"></span>
            </button>`).join('')}
          </div>
          ${taskTypes.map(task => `<div class="tab-panel" id="panel-${task}" role="tabpanel" aria-labelledby="tab-${task}" tabindex="0">
            <h4>${t.tasks[task]}</h4><p></p>
          </div>`).join('')}
          <div class="step">
            <p id="update" role="status"></p>
            <button id="advance" class="action" type="button" aria-describedby="update"></button>
          </div>
        </div>
      </section>
      <section aria-labelledby="routing-heading">
        <h3 id="routing-heading">${t.routing}</h3>
        <p>${t.routingIntro}</p>
        <div class="routing">
          <div class="fields">
            ${field('task', t.tasks, taskTypes, t)}
            ${field('host', t.hosts, hosts, t)}
            ${field('model', t.models, models, t)}
            ${field('effort', t.efforts, efforts, t)}
          </div>
          <dl class="tradeoffs">
            <div><dt>${t.tradeoffs.time}</dt><dd id="time"></dd></div>
            <div><dt>${t.tradeoffs.context}</dt><dd id="context"></dd></div>
            <div><dt>${t.tradeoffs.resources}</dt><dd id="resources"></dd></div>
          </dl>
          <button id="start" type="button" class="action">${t.start}</button>
          <div class="runs">
            <div class="run" role="group" aria-labelledby="existing">
              <h4 id="existing">${t.existing}</h4>${sampleRun(existingRun, t)}
            </div>
            <div class="run" role="group" aria-labelledby="latest">
              <h4 id="latest">${t.latest}</h4>
              <div id="latest-settings" role="status">${sampleRun(visit.latestRun, t)}</div>
            </div>
          </div>
        </div>
      </section>`;

    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const panels = [...root.querySelectorAll('[role="tabpanel"]')];
    const update = root.getElementById('update');
    const advance = root.getElementById('advance');
    function showActiveTab() {
      taskTypes.forEach((task, index) => {
        const selected = task === visit.activeTab;
        tabs[index].setAttribute('aria-selected', selected);
        tabs[index].tabIndex = selected ? 0 : -1;
        panels[index].hidden = !selected;
      });
    }
    function showPhase() {
      const phase = phases[visit.phase];
      taskTypes.forEach((task, index) => {
        const status = phase[task];
        tabs[index].dataset.status = status;
        tabs[index].querySelector('.tab-status').textContent = t.statuses[status];
        panels[index].querySelector('p').textContent = t.details[task][status];
      });
      update.textContent = t.updates[visit.phase];
      advance.textContent = t.actions[visit.phase];
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        visit.activeTab = taskTypes[index];
        showActiveTab();
      });
      tab.addEventListener('keydown', event => {
        const destinations = new Map([
          ['ArrowRight', (index + 1) % tabs.length],
          ['ArrowLeft', (index + tabs.length - 1) % tabs.length],
          ['Home', 0],
          ['End', tabs.length - 1],
        ]);
        const target = destinations.get(event.key);
        if (target === undefined) return;
        event.preventDefault();
        visit.activeTab = taskTypes[target];
        showActiveTab();
        tabs[target].focus();
      });
    });
    advance.addEventListener('click', () => {
      visit.phase = (visit.phase + 1) % phases.length;
      showPhase();
    });
    showActiveTab();
    showPhase();

    const task = root.getElementById('task');
    const host = root.getElementById('host');
    const model = root.getElementById('model');
    const effort = root.getElementById('effort');
    const time = root.getElementById('time');
    const context = root.getElementById('context');
    const resources = root.getElementById('resources');
    const latest = root.getElementById('latest-settings');
    function showSettings() {
      const selected = visit.settings.get(settingsKey()) ?? defaults[visit.task];
      model.value = selected.model;
      effort.value = selected.effort;
      time.textContent = t.time[selected.effort];
      context.textContent = t.context[visit.host];
      resources.textContent = t.resources[selected.model];
    }
    task.value = visit.task;
    host.value = visit.host;
    for (const control of [task, host]) {
      control.addEventListener('change', () => {
        visit[control.id] = control.value;
        showSettings();
      });
    }
    for (const control of [model, effort]) {
      control.addEventListener('change', () => {
        visit.settings.set(settingsKey(), { model: model.value, effort: effort.value });
        showSettings();
      });
    }
    root.getElementById('start').addEventListener('click', () => {
      visit.latestRun = { task: visit.task, host: visit.host, model: model.value, effort: effort.value };
      latest.innerHTML = sampleRun(visit.latestRun, t);
    });
    showSettings();
  }
});
