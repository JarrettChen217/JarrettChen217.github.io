export const evidence = [
  {
    id: 'E1',
    title: { en: 'Online store', zh: '线上商店' },
    description: {
      en: 'Built REST APIs with Spring Boot, handled cart transactions and session authentication, and used Docker Compose to start the service and PostgreSQL.',
      zh: '用 Spring Boot 提供 REST 接口，处理购物车事务与会话鉴权，用 Docker Compose 启动服务和 PostgreSQL。',
    },
  },
  {
    id: 'E2',
    title: { en: 'Retrieval and tool calls', zh: '检索与工具调用' },
    description: {
      en: 'Built PDF question answering with retrieval and MCP search. In a separate travel-planning exercise, used a mock model to test routing and tool execution.',
      zh: '开发 PDF 检索问答，接入 MCP 搜索。另在旅行规划练习中用模拟模型测试路由和工具执行。',
    },
  },
  {
    id: 'E3',
    title: { en: 'Offline evaluation', zh: '离线评测' },
    description: {
      en: 'Designed fixed route-planning test cases to compare model and rule-based policies, and recorded when the fallback was used.',
      zh: '为路线规划设计固定测试场景，对比模型与规则策略，单独记录使用备用方案的情况。',
    },
  },
  {
    id: 'E4',
    title: { en: 'Data archiving and analysis', zh: '数据归档与分析' },
    description: {
      en: 'Designed and verified batch Parquet archiving and stale input checks, and specified regression cases. Separately, built a star schema in Power BI, defined quality measures in DAX, and checked them independently.',
      zh: '设计并验证 Parquet 批量归档和过期输入检查，指定回归用例。另在 Power BI 建星型模型，用 DAX 定义质量指标并独立核对。',
    },
  },
];

// Requirements are weighted as written, then annotated against the synthetic profile.
export const roles = [
  {
    id: 'backend',
    title: { en: 'Backend Engineer', zh: '后端开发' },
    condition: {
      en: 'Hybrid, two days on site each week.',
      zh: '混合办公，每周到岗两天。',
    },
    rows: [
      {
        importance: 'critical', match: 'direct', evidence: 'E1',
        name: { en: 'Java REST APIs', zh: 'Java REST 接口' },
        requirement: {
          en: 'You must be able to build REST APIs in Java with Spring Boot.',
          zh: '必须能用 Java 和 Spring Boot 构建 REST 接口。',
        },
        reason: {
          en: 'The store used the same stack for its product and cart APIs.',
          zh: '商城项目用同一套技术提供商品和购物车接口。',
        },
      },
      {
        importance: 'high', match: 'direct', evidence: 'E1',
        name: { en: 'Transactional consistency', zh: '事务一致性' },
        requirement: {
          en: 'Keep cart updates consistent with database transactions.',
          zh: '用数据库事务保证购物车更新的一致性。',
        },
        reason: {
          en: 'Cart writes ran in transactions, which directly meets this requirement.',
          zh: '用事务包装购物车写入，直接对应这项要求。',
        },
      },
      {
        importance: 'high', match: 'direct', evidence: 'E1',
        name: { en: 'Session authentication', zh: '会话鉴权' },
        requirement: {
          en: 'Protect order endpoints with session-based authentication.',
          zh: '用会话鉴权保护订单接口。',
        },
        reason: {
          en: 'Spring Security sessions protected the order and cart APIs.',
          zh: '用 Spring Security 会话保护订单和购物车接口。',
        },
      },
      {
        importance: 'meaningful', match: 'none',
        name: { en: 'Distributed tracing', zh: '分布式追踪' },
        requirement: {
          en: 'Use distributed traces to investigate slow requests across services.',
          zh: '用分布式追踪排查跨服务慢请求。',
        },
        reason: {
          en: 'The candidate investigated page requests. The profile has no evidence of tracing across services.',
          zh: '排查过页面请求问题，但没有跨服务追踪记录。',
        },
      },
      {
        importance: 'meaningful', match: 'direct', evidence: 'E1',
        name: { en: 'Relational storage', zh: '关系型存储' },
        requirement: {
          en: 'Persist product and cart data in PostgreSQL.',
          zh: '用 PostgreSQL 持久化商品和购物车数据。',
        },
        reason: {
          en: 'The store wrote business data to PostgreSQL with Spring Data JDBC.',
          zh: '商城服务使用 Spring Data JDBC 将业务数据写入 PostgreSQL。',
        },
      },
      {
        importance: 'preferred', match: 'direct', evidence: 'E1',
        name: { en: 'Local container setup', zh: '本地容器环境' },
        requirement: {
          en: 'Experience with Docker Compose is a plus.',
          zh: '有 Docker Compose 使用经验优先。',
        },
        reason: {
          en: 'The candidate wrote Compose configurations that start the backend after the database passes a health check.',
          zh: '编写过 Compose 配置，在数据库健康检查通过后再启动后端。',
        },
      },
    ],
  },
  {
    id: 'evaluation',
    title: { en: 'AI Agent Evaluation Engineer', zh: '智能体评测' },
    condition: {
      en: 'Remote, with overlap during Eastern working hours.',
      zh: '远程办公，需与美国东部工作时间有重叠。',
    },
    rows: [
      {
        importance: 'critical', match: 'direct', evidence: 'E3',
        name: { en: 'Offline baseline comparison', zh: '离线基线对比' },
        requirement: {
          en: 'You must design repeatable offline evaluations against a rule-based baseline.',
          zh: '必须能设计可重复的离线评测，与规则基线进行对比。',
        },
        reason: {
          en: 'The candidate designed fixed test cases to compare two policies and distinguished model outputs from fallbacks. The requirement is about evaluation design.',
          zh: '设计固定用例，对比两种策略，区分模型输出和回退。这里考查评测设计。',
        },
      },
      {
        importance: 'high', match: 'transferable', evidence: 'E3',
        name: { en: 'Customer support test cases', zh: '客服评测集' },
        requirement: {
          en: 'Create test cases for customer support conversations.',
          zh: '为客服对话编写测试用例。',
        },
        reason: {
          en: 'The fixed test case design carries over. Route planning and multi-turn support conversations have different failure modes.',
          zh: '有固定场景设计经验，但路线规划与多轮客服对话的失败模式不同。',
        },
      },
      {
        importance: 'high', match: 'direct', evidence: 'E2',
        name: { en: 'Tool call testing', zh: '工具调用测试' },
        requirement: {
          en: 'Test tool routing with mocked model responses.',
          zh: '用模拟的模型响应测试工具路由。',
        },
        reason: {
          en: 'In the travel-planning exercise, the candidate used a mock model to test routing, plan execution, and tools.',
          zh: '在旅行规划练习中替换真实模型，测试路由、计划执行和工具。',
        },
      },
      {
        importance: 'meaningful', match: 'none',
        name: { en: 'Live experiments', zh: '线上实验' },
        requirement: {
          en: 'Analyze live A/B experiments on user conversations.',
          zh: '分析真实用户对话上的线上 A/B 实验。',
        },
        reason: {
          en: 'Fixed offline scenarios provide no evidence of running controlled experiments on live traffic.',
          zh: '离线固定场景无法证明做过真实流量上的对照实验。',
        },
      },
      {
        importance: 'preferred', match: 'direct', evidence: 'E2',
        name: { en: 'Retrieval-based QA', zh: '检索问答' },
        requirement: {
          en: 'Experience with retrieval over uploaded documents is a plus.',
          zh: '有上传文档上的检索经验优先。',
        },
        reason: {
          en: 'The candidate worked on PDF chunking, vector retrieval, and question answering.',
          zh: '做过 PDF 分块、向量检索与问答。',
        },
      },
    ],
  },
  {
    id: 'analytics',
    title: { en: 'Analytics Engineer', zh: '数据分析工程' },
    condition: {
      en: 'On site, Monday through Friday.',
      zh: '周一至周五现场办公。',
    },
    rows: [
      {
        importance: 'critical', match: 'direct', evidence: 'E4',
        name: { en: 'Dimensional modeling', zh: '维度建模' },
        requirement: {
          en: 'A core requirement is designing star schemas for manufacturing reports.',
          zh: '一项核心要求是为制造业报表设计星型模型。',
        },
        reason: {
          en: 'The candidate built a star schema for manufacturing test data. Both the task and the domain match.',
          zh: '为制造测试数据建立过星型模型，场景和工作都直接对应。',
        },
      },
      {
        importance: 'high', match: 'none',
        name: { en: 'Warehouse dimension history', zh: '数据仓库变更' },
        requirement: {
          en: 'Maintain slowly changing dimensions in a warehouse.',
          zh: '在数据仓库中维护缓慢变化维。',
        },
        reason: {
          en: 'The star schema provides no evidence of maintaining historical versions of dimensions.',
          zh: '星型模型不能证明做过维度历史版本管理。',
        },
      },
      {
        importance: 'high', match: 'transferable', evidence: 'E4',
        name: { en: 'Financial metric reconciliation', zh: '财务指标校验' },
        requirement: {
          en: 'Reconcile financial measures against an independent reporting system.',
          zh: '用独立报表系统核对财务指标。',
        },
        reason: {
          en: 'The candidate cross-checked quality metrics with a separate analysis. That method transfers, and the profile shows no experience with financial definitions.',
          zh: '用独立分析实例核对过质量指标，可以迁移校验方法，缺少财务口径经验。',
        },
      },
      {
        importance: 'meaningful', match: 'direct', evidence: 'E4',
        name: { en: 'Quality reporting', zh: '质量报表' },
        requirement: {
          en: 'Write DAX measures for production quality dashboards.',
          zh: '为生产质量看板编写 DAX 度量。',
        },
        reason: {
          en: 'The candidate wrote DAX measures for quality metrics such as scrap rate.',
          zh: '写过 DAX 度量，报表展示报废率等质量指标。',
        },
      },
    ],
  },
  {
    id: 'streaming',
    title: { en: 'Streaming Data Engineer', zh: '流式数据工程' },
    condition: {
      en: 'Hybrid, three days on site each week.',
      zh: '混合办公，每周到岗三天。',
    },
    rows: [
      {
        importance: 'critical', match: 'transferable', evidence: 'E4',
        name: { en: 'Streaming data publication', zh: '流式数据发布' },
        requirement: {
          en: 'The core task is to design safe publication of continuously arriving event data.',
          zh: '核心任务是设计安全的发布机制，处理持续到达的事件数据。',
        },
        reason: {
          en: 'The candidate designed atomic publication for batch archives. The approach to output integrity transfers, and the profile has no evidence of publishing a continuous event stream.',
          zh: '设计过批量归档的原子发布。保护输出完整性的思路可迁移，尚无连续事件流的发布证据。',
        },
      },
      {
        importance: 'high', match: 'none',
        name: { en: 'Late events', zh: '迟到事件' },
        requirement: {
          en: 'Handle late events using event-time watermarks.',
          zh: '使用事件时间水位线处理迟到事件。',
        },
        reason: {
          en: 'Checking file modification times provides no evidence of working with event time and watermarks in stream processing.',
          zh: '文件修改时间检查无法证明掌握流式计算中的事件时间和水位线。',
        },
      },
      {
        importance: 'high', match: 'direct', evidence: 'E4',
        name: { en: 'Stale input checks', zh: '过期输入检查' },
        requirement: {
          en: 'Detect stale source files before publishing backfills.',
          zh: '发布回填数据前检测已过期的源文件。',
        },
        reason: {
          en: 'The candidate designed and verified file size and modification-time checks to avoid publishing from stale inputs.',
          zh: '设计并验证过文件大小和修改时间检查，避免使用过期输入发布。',
        },
      },
      {
        importance: 'meaningful', match: 'direct', evidence: 'E4',
        name: { en: 'Regression case design', zh: '回归场景设计' },
        requirement: {
          en: 'Specify regression cases for changed source files.',
          zh: '为源文件发生变化的情况制定回归用例。',
        },
        reason: {
          en: 'The candidate specified separate regression cases for a size-only change and a modification-time-only change.',
          zh: '分别指定只改大小和只改修改时间的回归用例。',
        },
      },
      {
        importance: 'preferred', match: 'direct', evidence: 'E4',
        name: { en: 'Columnar files', zh: '列式文件' },
        requirement: {
          en: 'Familiarity with Parquet is a plus.',
          zh: '熟悉 Parquet 优先。',
        },
        reason: {
          en: 'The archive tool the candidate designed and verified published results in Parquet.',
          zh: '设计并验证的归档工具以 Parquet 发布结果。',
        },
      },
    ],
  },
];
