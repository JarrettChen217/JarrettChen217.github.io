// Generated from projects.yml. Do not edit; run npm run build.
const PROJECTS = {
  "selected": [
    {
      "id": "agent-ai",
      "description": [
        "Ask a question about your study notes and compare a PDF-based answer with a separate web-search answer.",
        "针对学习笔记提问，分别查看基于 PDF 原文和网页搜索的回答。"
      ]
    },
    {
      "id": "social-ai"
    },
    {
      "id": "online-ordering"
    },
    {
      "id": "vitalguard"
    },
    {
      "id": "avl-visualisation"
    },
    {
      "id": "midas-curse-unity"
    },
    {
      "id": "mur-simulation"
    },
    {
      "id": "dance-xr",
      "description": [
        "An immersive Meta Quest 3 dance-practice prototype combining floor guidance, rhythm feedback and optional Vive Tracker ankle tracking.",
        "面向 Meta Quest 3 的沉浸式舞蹈练习原型，结合地面引导、节奏反馈与可选的 Vive Tracker 脚踝追踪。"
      ]
    }
  ],
  "projects": [
    {
      "id": "gnome-heist",
      "name": [
        "Gnome Heist",
        "Gnome Heist（地精夜袭）"
      ],
      "date": [
        "Nov – Dec 2026",
        "2026年11–12月"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "TypeScript, Cloudflare Workers, LLM evaluation",
      "summary": [
        "You have four nights to steal garden gnomes. Each morning, the farmer studies the tracks you left and decides where to defend the next night.",
        "你有四个夜晚潜入农场，偷走花园里的地精。每天清晨，农夫会根据你留下的脚印决定下一晚在哪里布防。"
      ],
      "background": [
        "I wanted players to fear a lamp on the first night and set it off on purpose by the fourth. For my individual COMS E6998 final, I kept the same farm across all four nights so players could learn its layout and spot new defenses. I directed the game design, chose how the farmer should react and reviewed the builds. Coding agents implemented the game.",
        "我希望玩家第一晚看见警报灯会绕开它，到了第四晚却会故意触发它。这是我在 COMS E6998 的个人期末项目。四晚都在同一座农场里，玩家有机会记住路线，也能发现农夫新增的防守设施。我负责游戏设计、农夫的决策规则和版本验收，编程智能体负责实现。"
      ],
      "work": [
        [
          "I specified 12 fixed inputs covering three mornings in each of four scenarios. The model and the rule baseline get the same map, visible clues and board state each time.",
          "我设计了四组情境，每组取三个清晨，共 12 个固定输入。每次对照时，模型和规则基线看到相同的地图、线索和棋盘状态。"
        ],
        [
          "I separated the model’s response from the action the Cloudflare Worker applies. Counting a fallback as a model decision would give the model credit for a move the rules chose.",
          "我把模型回复与 Cloudflare Worker 最终采用的行动分开记录。如果把回退也算作模型决策，就会把规则选出的行动归功于模型。"
        ],
        [
          "In a separate technical check, the rules chose a lamp and the model added a camera to that plan. The game applied both. The next playtest needs to establish whether a player notices the camera and changes course.",
          "在一次单独的技术验证里，规则方案只买了一盏灯，模型方案还多买了一台摄像头。游戏按模型方案装上了两样设施。下一轮试玩要观察的是，玩家能否注意到新增的摄像头，又会不会因此改道。"
        ]
      ],
      "context": [
        "Columbia University",
        "哥伦比亚大学"
      ],
      "course": "COMS E6998",
      "workHeading": [
        "Which defense actually reached the player?",
        "玩家真正遇到的是哪套防守？"
      ],
      "mda": {
        "heading": [
          "The night a player set off the alarm on purpose",
          "玩家故意踩进灯光的那一晚"
        ],
        "mechanics": [
          "In the December 11 playtest, the rule-based farmer put a lamp beside the southwest tracks at dawn. At night, each new alarm sent him toward the latest light.",
          "12 月 11 日试玩时，按规则行动的农夫在清晨沿着脚印找到西南角，装了一盏灯。夜里每响一次警报，他都会转向刚被触发的那盏灯。"
        ],
        "dynamics": [
          "On night four, a player wanted the northwest gnome. They told me they stepped into the southwest beam to draw the farmer away. On the way back through the courtyard they tripped another lamp twice. He turned back and caught them.",
          "第四晚，一位玩家想偷西北角的地精。事后玩家告诉我，故意踩进西南角的灯光，是想把农夫引走。折返时，玩家又两次触发庭院的灯，农夫掉头把人抓住了。"
        ],
        "aesthetics": [
          "I chose Challenge from the course’s Motivation Atlas. I wanted the mischief of fooling the farmer and the relief of seeing him turn away. The player confirmed the trick was deliberate. I didn’t ask how it felt.",
          "我从课程的 Motivation Atlas 中选了「挑战」。我希望玩家既有捉弄农夫的乐趣，也会在他转身时松一口气。玩家确认了诱敌的意图，当时我没追问感受。"
        ],
        "atlasFocus": "challenge"
      },
      "process": {
        "heading": [
          "From the first pitch to the Gold build",
          "从概念提案到 Gold 版本"
        ],
        "intro": [
          "I led design and production through four course milestones. We reviewed the prototype and production plan together, so I could use the first playtest to decide what to build next.",
          "我负责设计和制作，按课程的四个阶段推进。原型和制作计划在同一次评审中提交，我可以根据首次外部试玩，决定下一版要做什么。"
        ],
        "stages": [
          {
            "id": "g1",
            "label": [
              "G1 · Concept",
              "G1 · 概念提案"
            ],
            "title": [
              "Would a player leave a false trail?",
              "玩家会故意留下假脚印吗？"
            ],
            "body": [
              "In my pitch and game design document, I gave the farmer a limited budget and a partial view of last night’s tracks. I wanted to see whether a player would cross a flowerbed just to make him guard the wrong place.",
              "在提案和游戏设计文档里，我限制了农夫的布防预算，也只让他看到昨夜留下的部分线索。我想观察玩家会不会特意踩过花坛，骗他把钱花在错误的地方。"
            ]
          },
          {
            "id": "g2",
            "label": [
              "G2 · Playable prototype",
              "G2 · 可玩原型"
            ],
            "title": [
              "A four-night test on one farm",
              "在同一座农场连玩四晚"
            ],
            "body": [
              "I kept entering from the west. When I spotted a new lamp in the southwest, I tried the east entrance. My first external player got stuck earlier, with a gnome in hand and no idea where to take it.",
              "我连续几次从西边进入，看到西南角多了一盏灯，才改走东边。首位外部试玩者却卡在了更早的一步，已经拿到地精，却不知道该往哪儿送。"
            ]
          },
          {
            "id": "g3",
            "label": [
              "G3 · Production",
              "G3 · 确定制作范围"
            ],
            "title": [
              "Keeping the farm familiar",
              "留下玩家能记住的地图"
            ],
            "body": [
              "For this review I held the scope to one layout and four nights. I deferred a second farm and the kennel encounter. A familiar hedge gave players a landmark, so a new light beside it could change their plans. The dog joined the game later.",
              "这次评审我把范围定在一张地图、四个夜晚，暂缓第二张地图和犬舍遭遇。玩家记得树篱在哪儿，才容易发现旁边多出的灯，进而考虑改道。狗在之后的版本里才登场。"
            ]
          },
          {
            "id": "g4",
            "label": [
              "G4 · Gold review",
              "G4 · 发布前验收"
            ],
            "title": [
              "Checking the whole run",
              "验收完整的四夜流程"
            ],
            "body": [
              "I reviewed the four-night build with the playtest log in hand. The automated run in the video shows a retry and four deliveries against the rule-based farmer. The December playtest gave me a second ending to check, a win after capture.",
              "我对照试玩记录验收完整的四夜流程。上方录像用规则驱动的农夫演示了一次自动对局，重试后送出了四个地精。12 月的外部试玩还让我多验了一种结局，最后被抓，整局仍然获胜。"
            ]
          }
        ],
        "kicker": [
          "Game development pipeline",
          "游戏开发流程"
        ]
      },
      "journey": [
        {
          "title": [
            "Showing the way home",
            "让玩家看懂回程路线"
          ],
          "body": [
            "The three entrances looked like three different maps. I paused play when the first map opens so players can see all three exits together. Carrying a gnome now brings up the instruction to press E at an open hedge.",
            "三个入口看起来像三张不同的地图。我让游戏在第一次展开地图时暂停，方便玩家看清三个出口的位置。拿到地精后，提示会引导玩家到树篱缺口按 E。"
          ]
        },
        {
          "title": [
            "Caught on the last night",
            "最后一晚被抓，整局仍然获胜"
          ],
          "body": [
            "Three deliveries win the game. A fourth makes it a perfect heist. That gives players a last chance to take a risk. The player who set off the lamp had already banked three, yet the capture dominated the screen. We put the overall result first and added a browser test for that ending. I kept the gate timing because the log couldn’t tell me when the player started opening it.",
            "送出三个地精就赢，四个才算完美通关。这样玩家在第四晚还有冒险的余地。用灯诱敌的玩家已经送出三个，结算画面却只让人注意到被抓。我们把整局结果放在最前面，并为这个结局补了浏览器测试。记录里看不出玩家何时开始按键开门，我暂时保留了原来的开门时长。"
          ]
        },
        {
          "title": [
            "Teaching the escape before changing the difficulty",
            "先让玩家学会脱身，再考虑降低难度"
          ],
          "body": [
            "At the classroom showcase I stayed quiet and watched. It was easy to go straight to Play and miss the tutorial. When an Easy mode came up, I chose to keep the detection ranges and teach the available moves first. New players now start in five skippable practice rooms. At the kennel they tap Space four times to escape the dog, then press F to throw a bone. Browser tests cover both actions. I still want to see a newcomer use the bone without a hint.",
            "课堂展示时，我在旁边观察，没有出声提示。玩家很容易直接点「开始」，错过教程。有人建议加简单模式，我担心缩短侦测距离会改变潜行路线，于是先保留原有难度，把五关可跳过的练习放到首次进入游戏时。犬舍关让玩家连按四次空格挣脱，再按 F 扔骨头引开狗。浏览器测试验证了这两个操作，新玩家能否在无人提示时主动用上骨头，还要再观察。"
          ]
        }
      ],
      "journeyHeading": [
        "What changed after playtesting",
        "试玩之后，我改了什么"
      ],
      "youtubeDemo": {
        "videoId": "aJv4QYbh3c8",
        "embedUrl": "https://www.youtube.com/embed/aJv4QYbh3c8",
        "url": "https://youtu.be/aJv4QYbh3c8",
        "title": [
          "Gnome Heist four-night gameplay demo",
          "Gnome Heist 四夜潜行演示"
        ],
        "linkLabel": [
          "Watch on YouTube",
          "在 YouTube 观看"
        ],
        "caption": [
          "At 2:44, watch how the rule-based farmer reacts to the tracks. I kept this earlier recording so you can compare it with the changes below. The map pause and five-room tutorial came later.",
          "从 2:44 开始，看看按规则行动的农夫如何根据脚印布防。我保留了这段较早的录屏，方便对照下文的改动。查看地图时暂停游戏和五关教程都是后来才加的。"
        ]
      },
      "boundary": [
        "The examples illustrate the end screen and a fictional morning. The original evaluation cases remain private. The hosted playtest requires a Columbia email address.",
        "交互示例展示结算逻辑和一个虚构的清晨场景，原始评测样例不公开。在线试玩需使用哥大邮箱验证。"
      ],
      "sectionOrder": [
        "background",
        "youtube",
        "mda",
        "process",
        "journey",
        "workflow",
        "contributions",
        "credits",
        "scope"
      ],
      "credits": [
        {
          "title": [
            "G2 and G3 prototype review",
            "G2 与 G3 原型评审录像"
          ],
          "body": [
            "In the November build, watch the new lamp on the west side and my choice of entrance the following night.",
            "这段 11 月的原型录像里，可以对照西侧新装的灯和我下一晚选择的入口。"
          ],
          "url": "https://youtu.be/UXAGXYkpaY0"
        }
      ],
      "keywords": [
        "MDA",
        "Motivation Atlas",
        "challenge",
        "G1",
        "G2",
        "G3",
        "G4",
        "game design",
        "游戏设计",
        "挑战",
        "生产流程",
        "browser game",
        "playtesting",
        "onboarding",
        "tutorial",
        "alarm",
        "diversion",
        "victory",
        "farmer",
        "model call",
        "invalid action",
        "timeout",
        "rule-based fallback",
        "offline evaluation",
        "浏览器游戏",
        "试玩",
        "新手引导",
        "教程",
        "警报",
        "诱饵",
        "结算",
        "农夫",
        "模型调用",
        "无效行动",
        "超时",
        "规则回退",
        "离线评测"
      ],
      "linkPlacement": "top",
      "links": [
        {
          "label": [
            "YouTube · 5:00",
            "YouTube · 5:00"
          ],
          "url": "https://youtu.be/aJv4QYbh3c8"
        },
        {
          "label": [
            "Playtest (Columbia email required)",
            "在线试玩（需哥大邮箱）"
          ],
          "url": "https://gnome-heist-playtest.jarrett-chen217.workers.dev/?farmer=agent"
        }
      ]
    },
    {
      "id": "tank-maze",
      "name": [
        "Tank Maze",
        "Tank Maze（坦克迷宫）"
      ],
      "date": [
        "Oct – Nov 2026",
        "2026年10–11月"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "Reinforcement learning, PPO, local inference",
      "summary": [
        "Drive a tank through a maze and dodge shells that bounce off walls. Your opponent runs a reinforcement learning policy locally, choosing a move on every tick.",
        "驾驶坦克穿过迷宫，躲开从墙面反弹的炮弹。对手在本地运行强化学习策略，游戏循环的每一步都要选出一个动作。"
      ],
      "background": [
        "For my individual COMS E6998 midterm, I reconstructed the two-tank duel from Tank Trouble and asked whether a learned opponent could beat Laika, a planner that aims bank shots and dodges shells. My PPO policy won 96 of 100 rounds against Laika, averaging 0.24 ms per local decision in that test. I chose the rules, playtested the Mac build and selected the policy. Coding agents implemented the game and ran the experiments.",
        "在 COMS E6998 的个人期中项目里，我重建了 Tank Trouble 的双坦克对决，想看看强化学习对手能否打赢会预判反弹、躲避炮弹的规划型对手 Laika。期中评测对阵 Laika 的 100 局里，我的 PPO 策略赢了 96 局，本地推理每次决策平均耗时 0.24 毫秒。我负责确定规则、试玩 Mac 版和选择策略，编程智能体负责实现和运行实验。"
      ],
      "work": [
        [
          "The newer policy, u33457, lost more games than it won when both sides picked their most likely action. Sampling reversed that result. I wanted an improvement that held up under both ways of choosing actions.",
          "双方都选概率最高的动作时，新策略 u33457 输多赢少。改成按概率采样，结果又反了过来。我希望看到的提升能经得起这两种选法的检验。"
        ],
        [
          "In a separate 400-game comparison against Laika on matched held-out maps, u33457 fired earlier on average but won 345 of 400 games. The existing u19588 won 371 of 400. I kept u19588, which had already replaced the external v17b baseline.",
          "另一次对照使用相同的留出地图，每版各打 400 局。对阵 Laika 时，u33457 平均开火更早，但 400 局赢了 345 局，现有的 u19588 则赢了 371 局。因此我保留了此前已替代外部基线 v17b 的 u19588。"
        ]
      ],
      "context": [
        "Columbia University",
        "哥伦比亚大学"
      ],
      "course": "COMS E6998",
      "workHeading": [
        "Why I kept u19588 in the game",
        "为什么游戏最终保留了 u19588"
      ],
      "mda": {
        "heading": [
          "When is it worth firing around a corner?",
          "什么时候值得隔墙打一发反弹炮？"
        ],
        "mechanics": [
          "You can have five shells in flight. A ricochet can hit your own tank. After the first kill, shells keep moving for five seconds and can still destroy the survivor.",
          "每辆坦克最多同时有五发炮弹在场，反弹后也会击中自己。第一辆坦克被击毁后，炮弹还会飞五秒，幸存的一方也可能中弹。"
        ],
        "dynamics": [
          "In a peer playtest, one player waited behind a wall for the opponent to approach. In more complex mazes they stayed close to cover and worked out a bank shot from farther away.",
          "同学试玩时，在简单地图上会躲在墙后等对手靠近。迷宫复杂起来后，玩家留在掩体附近，观察对手的位置，计算远距离反弹的角度。"
        ],
        "aesthetics": [
          "The player enjoyed the challenge of steering and felt a sense of accomplishment on Simple. On Hard, the opponent often fired before they could react. The same duel felt frustrating.",
          "玩家喜欢转向带来的挑战，在 Simple 模式中打赢会有成就感。切到 Hard 后，对手经常抢在玩家反应过来前开火，体验就变成了挫败。"
        ]
      },
      "process": {
        "heading": [
          "Preserving the pace of a duel at 60 Hz",
          "在 60 Hz 下保留原来的对战节奏"
        ],
        "intro": [
          "I started with the parts of the duel that determine whether you can line up a shot and still get out of its way.",
          "重建时，我先看玩家能不能瞄准一发反弹炮，再赶在炮弹折返前躲开。"
        ],
        "stages": [
          {
            "id": "timing",
            "label": [
              "Physics · 25 Hz to 60 Hz",
              "物理模拟 · 从 25 Hz 到 60 Hz"
            ],
            "title": [
              "More updates at the same speed",
              "提高更新频率，保留车速和弹速"
            ],
            "body": [
              "The Killfield reference engine ran at 25 Hz. We multiplied movement, turning and shell travel per tick by 25/60, then tested how far each moved in a second. That kept the time available to dodge a rebound while giving the controller 60 decisions per second.",
              "参考引擎 Killfield 每秒更新 25 次。我们把每步的移动距离、转角和炮弹位移都乘以 25/60，再测试一秒内的总位移和转角。这样每秒能决策 60 次，玩家躲开反弹炮的时间仍和原来一样。"
            ]
          },
          {
            "id": "controls",
            "label": [
              "Controls · 18 actions",
              "操作 · 18 种动作"
            ],
            "title": [
              "Aiming means turning the tank",
              "想瞄准，就得转动车身"
            ],
            "body": [
              "A and D rotate the tank. The policy has the same choices a player has on the keyboard, with three throttle states, three steering states and a fire button. I kept the map seed, the other player’s buttons and Laika’s plan out of its observations.",
              "A 和 D 控制车身转向。策略和玩家用同一套操作，前进、停下或倒退，配合左转、直行或右转，再决定是否开火。策略看不到地图种子、对手按键和 Laika 的计划。"
            ]
          }
        ],
        "kicker": [
          "Reconstructing Tank Trouble",
          "重建 Tank Trouble 的对战玩法"
        ]
      },
      "journey": [
        {
          "title": [
            "Show the clock and keep Hard fast",
            "把时间摆上屏幕，保留 Hard 的开火速度"
          ],
          "body": [
            "The player spent a round looking for a firing angle and was surprised when time ran out. I wanted Hard to reward quick reactions. I kept its firing speed and made the 30-second limit visible above the maze. We added a time-up draw message, explained that rounds continue until you quit and switched to a more legible tutorial font. I checked the changes on Mac and in the browser.",
            "玩家花了一整局找射击角度，时间到了才发现有时限。我希望 Hard 考验临场反应，所以保留了对手的开火速度，把 30 秒倒计时放到迷宫上方。我们补上超时平局提示，说明游戏会一直开新局，直到玩家退出，也换了更易读的教程字体。我在 Mac 和浏览器里都试玩了改版。"
          ]
        },
        {
          "title": [
            "Testing the learned opponent on 100 unseen maps",
            "单独评测强化学习对手"
          ],
          "body": [
            "Simple and Hard are scripted opponents. For the midterm I froze 100 unseen maps and tested the same learned policy, u19588, against each opponent from a fixed seat. It won 96 rounds against its training partner Laika and 78 each against Simple and Hard. Against Simple, 18 rounds ran out of time.",
            "Simple 和 Hard 都由脚本控制。期中评测前，我固定了 100 张未见过的地图，让同一版强化学习策略 u19588 从固定一侧分别迎战各个对手。对训练时的陪练 Laika 赢了 96 局，对 Simple 和 Hard 各赢 78 局。其中对 Simple 有 18 局超时。"
          ]
        },
        {
          "title": [
            "Learning from simulated matches",
            "在模拟对局中生成训练数据"
          ],
          "body": [
            "Each training round generated fresh experience. One network head chose among 18 combinations of movement, steering and firing. The other estimated the expected return from that position. Proximal Policy Optimization (PPO) used the difference between outcomes and expectations to favor better moves. A clipped objective (ε = 0.2) limited the incentive to change action probabilities too sharply in one update.",
            "训练数据来自模拟器里不断产生的新对局。网络有两个输出头。策略头从移动、转向和开火组成的 18 种动作中采样，价值头估计从当前局面出发能获得的回报。近端策略优化（PPO）根据实际表现与预期的差距调整动作概率。训练时对目标函数中的概率比做裁剪（ε = 0.2），减少一次更新把策略改得过猛的风险。"
          ]
        },
        {
          "title": [
            "A tank that never fired back",
            "静止靶暴露了什么问题？"
          ],
          "body": [
            "The game’s Hybrid policy, u19588, accumulated 96.5 million training decisions against Laika, a planner that pursues the player, aims bank shots and dodges shells. Against a stationary target, the same policy timed out in 7 of 20 test games without firing once. Giving stationary targets a 20% chance of appearing in training cut those silent games to 4, but wins against Laika fell from 20 to 15 in a separate 20-game check.",
            "游戏里的 Hybrid 策略 u19588 一直和 Laika 对练，累计做了约 9,653 万次训练决策。Laika 会追击、瞄准反弹路径并躲避炮弹。可换成一动不动的靶子后，u19588 在 20 局诊断中有 7 局直到超时都没开一炮。把训练中遇到静止靶的概率提到 20% 后，同一组测试里没开炮的对局降到 4 局，但另一组对阵 Laika 的 20 局测试中，胜场从 20 降到了 15。"
          ]
        }
      ],
      "journeyHeading": [
        "From a peer playtest to policy evaluation",
        "从同学试玩到策略评测"
      ],
      "youtubeDemo": {
        "videoId": "Jfh3qYhDdbU",
        "embedUrl": "https://www.youtube.com/embed/Jfh3qYhDdbU",
        "url": "https://youtu.be/Jfh3qYhDdbU",
        "title": [
          "Tank Maze gameplay and reinforcement learning demo",
          "Tank Maze 对战与强化学习演示"
        ],
        "linkLabel": [
          "Watch on YouTube",
          "在 YouTube 观看"
        ],
        "caption": [
          "Watch how the opponent navigates the maze. Then swap the starting positions below to see how I checked whether one policy had an advantage from the start.",
          "先看对手如何在迷宫里走位，再在下方交换双方起点，看看我怎样区分策略优势和起点优势。"
        ]
      },
      "sectionOrder": [
        "background",
        "youtube",
        "process",
        "mda",
        "journey",
        "workflow",
        "contributions",
        "credits"
      ],
      "credits": [
        {
          "title": [
            "Killfield reference",
            "Killfield 参考项目"
          ],
          "body": [
            "The course project drew on Killfield for the engine, Laika opponent and reference trainer. The original diagrams here illustrate the evaluation method.",
            "课程项目的引擎、Laika 对手和参考训练器借鉴了 Killfield。本页使用原创示意图说明评测方法。"
          ]
        }
      ],
      "keywords": [
        "MDA",
        "playtest",
        "reconstruction",
        "game design",
        "ricochet",
        "试玩",
        "重建",
        "游戏设计",
        "反弹",
        "Tank Trouble",
        "Killfield",
        "Laika",
        "Proximal Policy Optimization",
        "self-play",
        "frozen opponents",
        "league",
        "u19588",
        "u33457",
        "checkpoint",
        "held-out maps",
        "starting positions",
        "60 Hz",
        "强化学习",
        "近端策略优化",
        "自博弈",
        "对手配比",
        "静止靶",
        "冻结策略",
        "本地推理",
        "留出地图",
        "交换起点",
        "策略选型",
        "检查点"
      ],
      "linkPlacement": "top",
      "links": [
        {
          "label": [
            "Play in browser",
            "在线试玩"
          ],
          "url": "https://jarrettchen217.github.io/tank-trouble-reconstruction/"
        },
        {
          "label": [
            "YouTube · 4:45",
            "YouTube · 4:45"
          ],
          "url": "https://youtu.be/Jfh3qYhDdbU"
        },
        {
          "label": [
            "GitHub (access required)",
            "GitHub（需权限）"
          ],
          "url": "https://github.com/JarrettChen217/tank-trouble-reconstruction"
        }
      ]
    },
    {
      "id": "job-search-workflow",
      "name": [
        "Job Search Workflow",
        "求职流水线（Job Search Workflow）"
      ],
      "date": [
        "Dec 2026",
        "2026年12月"
      ],
      "region": null,
      "type": "personal",
      "tech": "JavaScript, evidence scoring, task scheduling",
      "summary": [
        "Compare four job descriptions against one fictional profile, then use the task simulator to resume a waiting tab or choose a model for the next task.",
        "用一份虚构简介对照四份岗位描述，查看每一分的依据。切到任务模拟，恢复等待中的标签页，或为下一项任务选择模型。"
      ],
      "background": [
        "I designed the scoring rules and preparation tiers to decide where to spend review time. Coding agents implemented the interactive examples. Fit Lab runs the scoring formula locally. The task simulator illustrates how a reviewer could manage several tasks at once.",
        "我设计了评分规则和准备分档，用来决定如何分配复核时间。编程智能体负责实现交互示例。Fit Lab 在本地运行评分公式，任务模拟则展示一种可以同时跟进多项任务的设计。"
      ],
      "work": [],
      "context": [
        "Web prototype",
        "网页原型"
      ],
      "boundary": [
        "All examples are synthetic. This page uses no accounts, collects no applicant data and submits no applications.",
        "全部示例均为虚构。本页不接入账号、不收集求职者资料，也不执行投递。"
      ],
      "sectionOrder": [
        "workflow",
        "background",
        "scope"
      ],
      "keywords": [
        "Fit Lab",
        "JD",
        "career-ops",
        "resume",
        "task simulator",
        "browser tabs",
        "pause",
        "host",
        "model selection",
        "reasoning effort",
        "岗位匹配",
        "简历",
        "证据",
        "评分",
        "分档",
        "标签页",
        "等待",
        "恢复",
        "任务模拟",
        "宿主",
        "模型选择",
        "推理强度"
      ]
    },
    {
      "id": "zooxr",
      "name": [
        "ZooXR",
        "ZooXR（跨设备动物园）"
      ],
      "date": [
        "Feb – Apr 2026",
        "2026年2–4月"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "Unity, ARKit, iOS, JSON, Meta Quest 3",
      "summary": [
        "Lay out a zoo in augmented reality on an iPad or iPhone, then put on a Quest 3 and visit the zoo you just designed.",
        "先在 iPad 或 iPhone 的增强现实画面里搭一座动物园，再戴上 Quest 3，走进自己刚刚布置的园区。"
      ],
      "background": [
        "ZooXR began as a Columbia University 3D user interfaces assignment. It gives the designer and the visitor different views of one place. The phone shows the layout against the real surroundings while the headset puts the visitor inside it.",
        "ZooXR 是哥伦比亚大学三维用户界面课程的作业。设计者和游客看到的是同一座园区的两个视角。拿起手机时，可以对照眼前的真实空间安排布局；戴上头显后，就能从游客的视角看这座动物园。"
      ],
      "work": [],
      "context": [
        "Columbia University",
        "哥伦比亚大学"
      ],
      "course": "COMS W4172",
      "process": {
        "heading": [
          "How the phone-built zoo reaches the headset",
          "手机里搭的动物园怎样进入头显"
        ],
        "intro": [
          "Two Unity applications share a layout file. The iOS builder writes it when the design is ready. The Quest explorer reads it to open that design in VR.",
          "两个 Unity 应用通过一份布局文件交接。园区搭好后，iOS 搭建器把布局写入文件，Quest 游览器再读取它，让这座园区出现在 VR 里。"
        ],
        "stages": [
          {
            "id": "build",
            "label": [
              "iOS · ARKit",
              "iOS · ARKit"
            ],
            "title": [
              "Lay out the zoo on iPad",
              "在 iPad 上布置园区"
            ],
            "body": [
              "The builder runs on iOS. Looking through the iPad camera, the designer places enclosures and animals in AR and can see where they sit relative to each other before saving.",
              "搭建器运行在 iOS 上。透过 iPad 摄像头，设计者可以在增强现实画面里摆放围栏和动物，保存前就能看到它们彼此的位置。"
            ],
            "gallery": [
              {
                "src": "assets/projects/zooxr/layout.webp",
                "thumbnail": "assets/projects/zooxr/layout-thumb.webp",
                "width": 960,
                "height": 1320,
                "thumbnailWidth": 480,
                "alt": [
                  "Dogs inside a grassy enclosure in the iPad AR builder",
                  "iPad 的 AR 搭建画面中，几只狗位于草地围栏内"
                ],
                "caption": [
                  "Start at one enclosure. The placement grid shows where the builder can position objects in the camera view.",
                  "从一处围栏开始看。草地上的狗和画面里的定位点，让人能看清搭建时物体放在哪里。"
                ]
              },
              {
                "src": "assets/projects/zooxr/path-edit.webp",
                "thumbnail": "assets/projects/zooxr/path-edit-thumb.webp",
                "width": 940,
                "height": 744,
                "thumbnailWidth": 600,
                "alt": [
                  "The iPad builder in path-editing mode",
                  "iPad 搭建器中的道路编辑画面"
                ],
                "caption": [
                  "Once all three enclosures are in place, the designer can lay path tiles between them. The enclosure floors stay fixed during this step.",
                  "三个围区就位后，可以在它们之间铺设路面。编辑道路时，围区地板会锁定，避免铺路过程中把围区挪走。"
                ]
              },
              {
                "src": "assets/projects/zooxr/builder.webp",
                "thumbnail": "assets/projects/zooxr/builder-thumb.webp",
                "width": 1280,
                "height": 960,
                "thumbnailWidth": 640,
                "alt": [
                  "iOS AR view of a deer with a green checklist and the layout menu open",
                  "iOS 增强现实画面里的一头鹿、绿色检查表和打开的布局菜单"
                ],
                "caption": [
                  "The builder shows the placement checks in green. With the layout ready, the designer can choose “Export layout (share)” from the open menu.",
                  "搭建检查表上的项目已变绿。在打开的菜单中点「Export layout (share)」，就能分享搭好的布局。"
                ]
              }
            ]
          },
          {
            "id": "transfer",
            "label": [
              "JSON",
              "JSON"
            ],
            "title": [
              "Pass the layout from one device to the other",
              "把园区布局交给另一台设备"
            ],
            "body": [
              "The iOS share sheet exports the layout as JSON. A Mac copies the file into the Quest app’s storage with Android Debug Bridge (ADB). Each record identifies an object and gives its position, rotation and scale relative to the zoo. One animal in the saved layout is a deer in enclosure 1. The headset can place that deer without knowing where the phone was in the room.",
              "通过 iOS 分享面板导出 JSON 布局后，在 Mac 上用 Android 调试桥（ADB）把文件传入 Quest 应用的存储目录。文件逐项记录物体的类型，以及相对于园区的位置、朝向和缩放。实际保存的布局里有一头鹿属于 1 号围栏。有了这条记录，头显就能把鹿放回园区里的位置，无需知道当时手机在房间的哪一处。"
            ],
            "gallery": [
              {
                "src": "assets/projects/zooxr/layout-map.webp",
                "thumbnail": "assets/projects/zooxr/layout-map-thumb.webp",
                "width": 1200,
                "height": 900,
                "thumbnailWidth": 600,
                "alt": [
                  "Plan of the three enclosures drawn from the exported layout",
                  "根据导出布局绘制的俯视图，标出了三个围区"
                ],
                "caption": [
                  "The saved X/Z coordinates seen from above. Numbers identify enclosures, red dots mark animals, blue diamonds mark gates, green lines mark fences and brown tiles trace the path.",
                  "这张俯视图根据导出文件中的 X/Z 坐标绘制。数字对应围区编号，红点是动物，蓝色菱形是门，绿线是围栏，棕色短条标出游览路径。"
                ]
              }
            ]
          },
          {
            "id": "explore",
            "label": [
              "Meta Quest 3",
              "Meta Quest 3"
            ],
            "title": [
              "Step inside the saved design",
              "走进刚才保存的动物园"
            ],
            "body": [
              "On startup, the Quest app reads each record, looks up the matching Unity prefab and places an instance at the saved pose. It restores the deer’s enclosure assignment, then rebuilds the navigation mesh around the placed enclosures and obstacles. The visitor can approach the enclosure in VR and see it from the gate.",
              "Quest 应用启动时逐条读取布局，按标识找到对应的 Unity 预制件，在保存的位置和朝向上放置实例，并恢复鹿与 1 号围栏的关联。围栏和障碍物全部就位后，应用再重建标示可行走区域的导航网格。游客可以走近围栏，从门边向里看。"
            ],
            "gallery": [
              {
                "src": "assets/projects/zooxr/explorer.webp",
                "thumbnail": "assets/projects/zooxr/explorer-thumb.webp",
                "width": 1280,
                "height": 720,
                "thumbnailWidth": 640,
                "alt": [
                  "First-person Quest view through a wooden gate towards a dog standing on sand",
                  "Quest 第一人称视角，透过木栏门可以看到站在沙地上的狗"
                ],
                "caption": [
                  "From the gate, the visitor can see a dog inside the enclosure and the fences of other enclosures in the distance.",
                  "从门边望进去，能看到围栏里的一只狗，远处还有其他围栏。"
                ]
              },
              {
                "src": "assets/projects/zooxr/feeding.webp",
                "thumbnail": "assets/projects/zooxr/feeding-thumb.webp",
                "width": 1280,
                "height": 720,
                "thumbnailWidth": 640,
                "alt": [
                  "A dog approaches food held by the visitor in VR",
                  "VR 画面中，一只狗靠近游客手里的食物"
                ],
                "caption": [
                  "Inside the enclosure, the visitor holds food out to the dog.",
                  "进到围区后，游客把手里的食物递向狗。"
                ]
              }
            ]
          }
        ],
        "kicker": [
          "Across two devices",
          "跨设备体验"
        ],
        "diagram": {
          "src": [
            "assets/projects/zooxr/pipeline-en.svg",
            "assets/projects/zooxr/pipeline-zh.svg"
          ],
          "alt": [
            "Sequence diagram showing the designer placing zoo objects on iOS, exporting their layout as JSON, transferring the file to Quest 3 and opening the reconstructed zoo in VR.",
            "时序图从上到下展示设计者在 iOS 摆放园区物体、导出 JSON 布局、将文件传到 Quest 3，以及游览器读取布局并在 VR 中还原园区的过程。"
          ],
          "caption": [
            "Follow a layout from the moment the designer saves it on the phone to the moment a visitor sees it in the headset.",
            "从设计者在手机上保存布局，到游客在头显里看到园区，图中的箭头标出每一步由谁完成。"
          ]
        }
      },
      "featuredVideo": {
        "youtubeId": "cUG-zWmE-2E",
        "watchUrl": "https://www.youtube.com/watch?v=cUG-zWmE-2E",
        "embedUrl": "https://www.youtube-nocookie.com/embed/cUG-zWmE-2E",
        "poster": "assets/projects/zooxr/explorer.webp",
        "width": 1280,
        "height": 720,
        "caption": [
          "Full course demo, from laying out the zoo in AR to visiting the enclosures in VR. If YouTube is unavailable, the walkthrough above covers both devices in stills.",
          "完整课程演示记录了从 AR 搭建到 VR 入园的过程。如果无法播放 YouTube，可以通过上方的实机图和园区地图看完整个流程。"
        ]
      },
      "sectionOrder": [
        "background",
        "process",
        "video",
        "credits"
      ],
      "credits": [
        {
          "title": [
            "Course project screenshots",
            "课程项目截图"
          ],
          "body": [
            "Captured by Hao Chen. The deer and dog models are from Animals FREE by ithappy.",
            "截图由 Hao Chen 提供。鹿和狗的模型出自 ithappy 的 Animals FREE 素材包。"
          ]
        }
      ],
      "keywords": [
        "AR",
        "VR",
        "XR",
        "zoo",
        "augmented reality",
        "virtual reality",
        "动物园",
        "增强现实",
        "虚拟现实"
      ]
    },
    {
      "id": "meeting-transcribe",
      "name": [
        "Meeting Transcribe — LLM Transcription and Minutes Pipeline",
        "Meeting Transcribe（大模型转录与纪要流程）"
      ],
      "date": [
        "Jun – Oct 2026",
        "2026年6–10月"
      ],
      "region": "ny",
      "type": "personal",
      "tech": "Python, uv, Claude Code, Codex",
      "summary": [
        "An agent skill that turns meeting, lecture, and interview recordings into original-language transcripts and minutes.",
        "一套将会议、课程和访谈录音整理成原语言转录稿与纪要的 Agent Skill。"
      ],
      "background": [
        "I designed the workflow and output formats and worked with a coding agent to set the review states and thresholds. I designed the model-selection experiments and verified the results. Coding agents wrote most of the code and ran the experiments.",
        "我设计了工作流程和输出格式，与编程 Agent 一起确定复核状态和判断阈值，也负责设计模型选型实验并核验结果。主要代码和实验执行由编程 Agent 完成。"
      ],
      "work": [],
      "context": [
        "Agent skill",
        "智能体技能"
      ],
      "journey": [
        {
          "title": [
            "Choosing a model for formal transcription",
            "正式转录的模型选型"
          ],
          "body": [
            "I evaluated candidates for the transcription task, then chose the lowest-cost option that produced acceptable output.",
            "我先评估候选模型是否适合转录任务，再从输出效果可接受的选项中选成本最低的一个。"
          ]
        },
        {
          "title": [
            "What the structural checks measure",
            "结构检查的判断依据"
          ],
          "body": [
            "Each chunk is classified as usable-unverified, needs-review, or unusable. For example, an empty response is unusable.",
            "每段输出标为「可用但未经核实」（usable-unverified）、「需复核」（needs-review）或「不可用」（unusable）。例如，空输出会被判为不可用。"
          ]
        },
        {
          "title": [
            "A fabricated continuation",
            "一段编造的后续对话"
          ],
          "body": [
            "One chunk passed the structural checks even though it invented dialogue after the audio ended. I spotted the anomaly by comparing the output length with a cheaper reference transcript and the neighboring chunks. The revised prompt added a stop rule for each audio slice and supplied vocabulary as an unordered list.",
            "有一段转录通过了结构检查，却在录音结束后编出了后续对话。我将输出长度与低成本参照转录和相邻片段对照，才发现异常。修改后的提示词为每个音频片段加入停止规则，并改用无序词表。"
          ]
        },
        {
          "title": [
            "One skill for Claude Code and Codex",
            "同一套 Skill 用于 Claude Code 和 Codex"
          ],
          "body": [
            "Both agents use the same skill, with Python tools running in a uv-locked environment. I ran the installers on macOS and Windows.",
            "两个 Agent 共用同一套 Skill，Python 工具在由 uv 锁定依赖的环境中运行。我在 macOS 和 Windows 上都运行过安装器。"
          ]
        }
      ],
      "gallery": [
        {
          "src": "assets/projects/meeting-transcribe/sample-transcript.webp",
          "thumbnail": "assets/projects/meeting-transcribe/sample-transcript-thumb.webp",
          "width": 1510,
          "height": 528,
          "thumbnailWidth": 640,
          "group": "product",
          "alt": [
            "Transcript of a synthetic exchange about taking photographs",
            "合成摄影对话转录稿中的两段发言"
          ],
          "caption": [
            "In this 17-second synthetic recording the speakers agree to meet at the library entrance at ten on Saturday and photograph the reading room if it rains. The text shown is the transcriber’s normalized output.",
            "这段约 17 秒的合成录音中，两人约定周六十点在图书馆入口碰面，下雨就改拍阅览室。图中是转录工具整理输出的原文。"
          ]
        },
        {
          "src": "assets/projects/meeting-transcribe/sample-check.webp",
          "thumbnail": "assets/projects/meeting-transcribe/sample-check-thumb.webp",
          "width": 1510,
          "height": 868,
          "thumbnailWidth": 640,
          "group": "product",
          "alt": [
            "Selected response and structural-check fields for the same sample",
            "同一次样例请求返回的状态与结构检查字段"
          ],
          "caption": [
            "The transcription request returned HTTP 200. The checker found two speakers and no structural warnings. Its usable_unverified status leaves content verification to a reader. This run covered transcription, parsing and checks.",
            "同次转录请求返回 HTTP 200，检查识别到两个说话人，没有结构告警。usable_unverified 表示文本可用，内容仍待人工核实。本次实测覆盖转录、解析和检查。"
          ]
        }
      ],
      "sectionOrder": [
        "workflow",
        "background",
        "product",
        "journey"
      ],
      "keywords": [
        "LLM",
        "transcription",
        "agent skill",
        "audio",
        "录音",
        "转录",
        "纪要"
      ]
    },
    {
      "id": "dance-xr",
      "name": [
        "Dance XR — VR Dance Practice System",
        "Dance XR（VR 舞蹈练习系统）"
      ],
      "date": [
        "Apr – May 2026",
        "2026年4–5月"
      ],
      "region": "ny",
      "type": "team",
      "tech": "Unity 6.3.6f1, C#, Meta XR SDK, OpenXR, Meta Quest 3, SteamVR, HTC Vive Tracker, UDP, JSON, RenderTexture",
      "summary": [
        "An immersive dance-practice prototype for Meta Quest 3 that combines floor-based step guidance, rhythm scoring, a configurable minimap, and optional Vive Tracker ankle tracking.",
        "面向 Meta Quest 3 的沉浸式舞蹈练习原型，通过地面脚步引导、节奏评分、可配置小地图与可选的 Vive Tracker 脚踝追踪帮助用户按自己的节奏练习。"
      ],
      "background": [
        "Dance XR explores how a standalone VR experience can provide spatial step guidance and playback control without requiring learners to keep watching an instructor. Users choose a style, difficulty and song, then follow virtual footprints while viewing score and position feedback. A floating control panel provides playback, discrete speed changes, footprint scaling, and minimap or camera options.",
        "Dance XR 探索如何让一套独立运行的 VR 体验在不要求用户持续注视真人教练的情况下，提供空间脚步引导与练习节奏控制。用户可选择舞种、难度与歌曲，再跟随虚拟脚印练习，并查看得分与位置反馈。悬浮控制面板提供播放控制、离散倍速调整、脚印大小设置，以及小地图与相机模式切换。"
      ],
      "work": [
        [
          "Led the initial project architecture and Unity 6.3 / Meta XR scaffolding, then maintained core application state and integration work.",
          "主导项目初期架构与 Unity 6.3 / Meta XR 工程搭建，并持续维护核心应用状态与系统集成。"
        ],
        [
          "Implemented the floating interaction menu and minimap system, including top-down rendering, drag and two-hand scaling, foot markers, follow/orientation modes, and camera controls.",
          "实现悬浮交互菜单与小地图系统，包括俯视渲染、拖动与双手缩放、双脚标记、跟随/朝向模式和相机控制。"
        ],
        [
          "Built the Quest-side Vive Tracker receiver and calibration pipeline: packet decoding, receiver states, two-point yaw-and-translation calibration, foot binding, telemetry, and lost-tracking warnings.",
          "实现 Quest 端 Vive Tracker 接收与校准管线，包括数据包解析、接收状态机、双点偏航角与平移校准、左右脚绑定、遥测及丢失追踪提示。"
        ],
        [
          "Supported repeated merges, device builds, and integration fixes as the prototype iterated toward the final demonstration.",
          "在原型迭代至最终演示的过程中承担多次合并、设备构建与集成修复。"
        ]
      ],
      "context": [
        "Columbia University",
        "哥伦比亚大学"
      ],
      "course": "COMS W4172",
      "workHeading": [
        "My contribution",
        "我的贡献"
      ],
      "journey": [
        {
          "title": [
            "A practice flow that stays in the learner’s space",
            "让练习始终发生在用户的空间中"
          ],
          "body": [
            "The session starts with a choice of dance style, difficulty and song. During practice, floor footprints provide the next spatial cue while score and position feedback remain available without asking the learner to follow a continuously visible instructor.",
            "练习从选择舞种、难度与歌曲开始。过程中，地面虚拟脚印提供下一步的空间提示，得分与位置反馈也始终可见，用户无需持续注视真人教练。"
          ]
        },
        {
          "title": [
            "Controls that adapt the routine to the learner",
            "让用户按自己的节奏调整练习"
          ],
          "body": [
            "The floating panel brings playback controls, discrete speed choices, footprint scaling, and minimap or camera modes into reach. The minimap adds a top-down view of the practice space and foot positions without displacing the primary guidance.",
            "悬浮面板将播放控制、离散倍速选择、脚印缩放，以及小地图或相机模式集中在可触及的位置。小地图以俯视图呈现练习空间与双脚位置，同时不干扰主要引导。"
          ]
        },
        {
          "title": [
            "AI-assisted development",
            "大量使用 AI 工具，但核心仍是设备集成"
          ],
          "body": [
            "This was a project where I used AI tools extensively for Unity experimentation and presentation work. The essential work remained adapting suggestions to the existing project, connecting unfamiliar VR packages and hardware, and iterating on real devices until the demonstration worked.",
            "这是我首次在 Unity 实验与演示材料制作中大量使用 AI 工具的项目。关键工作仍然是将建议适配到已有工程，连接陌生的 VR 软件包与硬件，并在真实设备上持续迭代直至完成演示。"
          ]
        }
      ],
      "architecture": [
        {
          "title": [
            "Vive ankle trackers",
            "Vive 脚踝追踪器"
          ],
          "body": [
            "HTC Vive Trackers mounted at the ankles provide the optional foot-pose input for the practice experience.",
            "佩戴在脚踝上的 HTC Vive Tracker 为练习体验提供可选的脚部姿态输入。"
          ]
        },
        {
          "title": [
            "Windows companion to local network packets",
            "Windows 伴随应用到局域网数据包"
          ],
          "body": [
            "A companion Unity application on Windows reads tracker poses through SteamVR and sends them over the local network as UDP/JSON packets.",
            "Windows 上运行的伴随 Unity 应用通过 SteamVR 读取追踪器姿态，并以 UDP/JSON 数据包通过局域网发送。"
          ]
        },
        {
          "title": [
            "Quest receiver",
            "Quest 接收、校准与脚部锚点"
          ],
          "body": [
            "The Quest Unity application receives packets, calibrates the two coordinate spaces, binds left and right foot anchors, and handles stale or lost tracking states.",
            "Quest Unity 应用接收数据包、校准两个坐标空间、绑定左右脚锚点，并处理追踪过期或丢失状态。"
          ]
        }
      ],
      "gallery": [
        {
          "src": "assets/projects/dance-xr/dance-xr-minimap-controls-1600.webp",
          "thumbnail": "assets/projects/dance-xr/dance-xr-minimap-controls-800.webp",
          "width": 1600,
          "height": 900,
          "thumbnailWidth": 800,
          "group": "product",
          "alt": [
            "In-headset minimap with score",
            "头显内的小地图、得分、音乐速度与脚印大小控制"
          ],
          "caption": [
            "The in-headset view combines a configurable minimap and score feedback with controls for music speed and footprint size.",
            "头显内视图将可配置小地图与得分反馈结合，并提供音乐速度和脚印大小控制。"
          ]
        },
        {
          "src": "assets/projects/dance-xr/dance-xr-session-menu-1600.webp",
          "thumbnail": "assets/projects/dance-xr/dance-xr-session-menu-800.webp",
          "width": 1600,
          "height": 900,
          "thumbnailWidth": 800,
          "group": "product",
          "alt": [
            "Dance XR session menu for style",
            "用于选择舞种、难度、歌曲与校准的 Dance XR 练习菜单"
          ],
          "caption": [
            "The session menu gathers style, difficulty, song and calibration choices before a practice run begins.",
            "练习开始前，菜单集中呈现舞种、难度、歌曲与校准选项。"
          ]
        },
        {
          "src": "assets/projects/dance-xr/dance-xr-vive-trackers-1600.webp",
          "thumbnail": "assets/projects/dance-xr/dance-xr-vive-trackers-800.webp",
          "width": 1600,
          "height": 1200,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Two HTC Vive Trackers with ankle straps",
            "两个配有脚踝绑带的 HTC Vive Tracker"
          ],
          "caption": [
            "Optional ankle-mounted Vive Trackers supplied the foot-pose input carried through the companion and Quest applications.",
            "可选的脚踝 Vive Tracker 提供脚部姿态输入，并由伴随应用传递至 Quest 应用。"
          ]
        },
        {
          "src": "assets/projects/dance-xr/dance-xr-minimap-sketch-1600.webp",
          "thumbnail": "assets/projects/dance-xr/dance-xr-minimap-sketch-800.webp",
          "width": 1600,
          "height": 963,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Team design sketch for a minimap and floating control panel",
            "团队为小地图与悬浮控制面板绘制的设计草图"
          ],
          "caption": [
            "A team design sketch exploring the relationship between the minimap and floating controls.",
            "一张团队设计草图，探索小地图与悬浮控制面板之间的关系。"
          ]
        }
      ],
      "youtubeDemo": {
        "videoId": "eip1ze0U0Ns",
        "embedUrl": "https://www.youtube.com/embed/eip1ze0U0Ns?si=-dlLqAk-GLLG2Q_H",
        "url": "https://youtu.be/eip1ze0U0Ns",
        "title": [
          "Dance XR five-minute demo",
          "Dance XR 五分钟演示"
        ],
        "linkLabel": [
          "Watch on YouTube",
          "在 YouTube 观看"
        ]
      },
      "boundary": [
        "Educational prototype. Current public build availability was not verified; this page does not present hand tracking, an instructor avatar, multiplayer, or a downloadable Quest build as completed features.",
        "教学原型。当前公开构建的可用性尚未核实；本页不将手部追踪、教练虚拟形象、多人功能或可下载的 Quest 构建描述为已完成特性。"
      ],
      "members": [
        {
          "name": [
            "Yihe An",
            "Yihe An"
          ],
          "url": "https://github.com/YihAn011"
        },
        {
          "name": [
            "Hao Chen",
            "Hao Chen"
          ],
          "url": "https://github.com/JarrettChen217"
        },
        {
          "name": [
            "Hiroyuki Akiyama",
            "Hiroyuki Akiyama"
          ],
          "url": "https://github.com/Hi-ak"
        },
        {
          "name": [
            "John Mitnik",
            "John Mitnik"
          ],
          "url": "https://github.com/johnmitnik2"
        }
      ],
      "keywords": [
        "VR",
        "Unity",
        "Meta Quest 3",
        "Vive Tracker",
        "UDP",
        "C#",
        "virtual reality",
        "虚拟现实",
        "舞蹈"
      ]
    },
    {
      "id": "agent-ai",
      "name": [
        "Agent AI",
        "Agent AI（文档问答助手）"
      ],
      "date": [
        "2026 – Present",
        "2026年至今"
      ],
      "region": "ny",
      "type": "personal",
      "tech": "React, Node.js, LangChain, MCP, SerpAPI",
      "summary": [
        "A personal study prototype for asking questions about a PDF and seeing how an answer drawn from the notes compares with one drawn from the web.",
        "为复习做的个人问答原型。上传一份学习笔记，再针对同一问题分别查看依据笔记和网页资料生成的回答。"
      ],
      "background": [
        "I wanted a way to revise for finals with my own notes. With a physics handout open, I might remember a conclusion but forget the conditions under which it holds. A plausible explanation is hard to trust if I cannot tell whether the handout supports it. I built this personal prototype in a course repository to try grounding the answer in passages from the PDF. The web answer appears alongside it, so I can see what a separate search brings to the question.",
        "期末复习时，我想直接拿自己的 PDF 笔记来提问。比如翻物理讲义，我可能记得一个结论，却忘了它在什么条件下才成立。回答即使听起来很像那么回事，我还是想知道讲义里有没有依据。我在课程仓库里做了这个个人原型，希望先找回笔记中的相关段落，再让模型据此回答，减少没有依据的猜测。同一个问题还会单独拿去搜网页，方便比较两种来源各自能说清什么。"
      ],
      "work": [
        [
          "My goal was to get a question from upload to answer. I wrote the MCP search server that exposes SerpAPI as a tool. Express can pass the user’s question to that tool over standard input and output, then use the returned web results to generate a separate answer.",
          "我当时想跑通从上传文件到提问、回答的流程。我编写了 MCP 搜索服务器，把 SerpAPI 封装成工具。Express 可以通过标准输入输出把问题交给它，再用返回的网页结果单独生成回答。"
        ]
      ],
      "context": [
        "Study assistant",
        "学习助手"
      ],
      "workHeading": [
        "My contribution",
        "我的贡献"
      ],
      "process": {
        "heading": [
          "One question and two sources",
          "一个问题，两种资料来源"
        ],
        "intro": [
          "Follow a question through the main implementation, check which physics passages retrieval brings back, then see what happened in an earlier browser run.",
          "先看两路资料怎样进入模型，再用物理笔记检验段落检索，最后回看演示分支的一次浏览器记录。"
        ],
        "stages": [
          {
            "id": "study-question",
            "label": [
              "From the study notes",
              "从复习笔记出发"
            ],
            "title": [
              "Does adding mass change the period?",
              "增加质量，周期就一定变长吗？"
            ],
            "body": [
              "Compare a small-angle pendulum with a cart on a spring. This question needs two passages from the physics notes. In the recorded retrieval trial, the pendulum passage ranked first and the spring passage second.",
              "把小角度单摆和弹簧小车放在一起比较，这道题需要笔记里两处不同的依据。本地检索试跑中，单摆段落排第一，弹簧小车排第二。"
            ],
            "gallery": [
              {
                "src": "assets/projects/agent-ai/study-question.webp",
                "thumbnail": "assets/projects/agent-ai/study-question-thumb.webp",
                "width": 1012,
                "height": 553,
                "thumbnailWidth": 640,
                "alt": [
                  "Physics question beside the expanded pendulum and spring passages",
                  "左侧为复习题，右侧展开了单摆与弹簧振子两段笔记原文"
                ],
                "caption": [
                  "Q08 in the local MiniLM retrieval replay. Both highlighted passages match the reference labels.",
                  "本地 MiniLM 检索回放第 8 题。展开的两段原文都命中了预先标注的依据。"
                ]
              }
            ]
          },
          {
            "id": "architecture",
            "label": [
              "System architecture",
              "系统架构"
            ],
            "title": [
              "What each answer can draw on",
              "两个回答各自依据什么"
            ],
            "body": [
              "The main implementation extracts the PDF’s text layer and splits it into passages of up to 500 characters with zero overlap. In a check using two visually identical versions of a one-page physics note, the PDF loader and splitter produced one passage from selectable text and zero from an image-only scan. A scan needs OCR first. For each question, LangChain builds an in-memory vector index and retrieves passages to send with the question. The prompt asks the model to say when it does not know. The separate web path supplies the same question and the results from the MCP search tool.",
              "主分支提取 PDF 文字层，每块最多 500 个字符，相邻块不重叠。拿外观相同的一页物理笔记测试，有可选文字的 PDF 提取并切出一段，纯图片版本为零段。所以只有扫描图像的讲义需要先做文字识别。每次提问时，LangChain 建立内存向量索引，把检索到的段落连同问题交给模型；提示词要求模型在无法回答时说不知道。网页一路则把同一个问题和 MCP 搜索工具返回的资料交给模型。"
            ],
            "gallery": [
              {
                "src": "assets/projects/agent-ai/architecture.webp",
                "thumbnail": "assets/projects/agent-ai/architecture-thumb.webp",
                "width": 1330,
                "height": 2029,
                "thumbnailWidth": 660,
                "englishImage": {
                  "src": "assets/projects/agent-ai/architecture-en.webp",
                  "thumbnail": "assets/projects/agent-ai/architecture-en-thumb.webp",
                  "width": 1330,
                  "height": 1808,
                  "thumbnailWidth": 660
                },
                "alt": [
                  "React, Express, PDF retrieval and the MCP web-search service",
                  "React、Express、PDF 检索和 MCP 网页搜索服务"
                ],
                "caption": [
                  "Both paths start with the same question. The document path retrieves passages from the uploaded notes, while the web path retrieves search results.",
                  "两路从同一句提问出发。文档一路检索笔记中的段落，网页一路获取搜索结果。"
                ]
              }
            ]
          },
          {
            "id": "sequence",
            "label": [
              "Request sequence",
              "请求时序"
            ],
            "title": [
              "From Ask to the two answer fields",
              "从点击 Ask 到两个回答区"
            ],
            "body": [
              "In the main branch, Express processes the document question first, then invokes the web search with the same question. After both steps succeed, the response carries ragAnswer and mcpAnswer back to React.",
              "在主分支中，Express 先处理文档问答，再用同一问题调用网页搜索。两步成功后，接口用 ragAnswer 和 mcpAnswer 两个字段把结果交给 React。"
            ],
            "gallery": [
              {
                "src": "assets/projects/agent-ai/sequence.webp",
                "thumbnail": "assets/projects/agent-ai/sequence-thumb.webp",
                "width": 1330,
                "height": 1299,
                "thumbnailWidth": 660,
                "englishImage": {
                  "src": "assets/projects/agent-ai/sequence-en.webp",
                  "thumbnail": "assets/projects/agent-ai/sequence-en-thumb.webp",
                  "width": 1330,
                  "height": 1476,
                  "thumbnailWidth": 660
                },
                "alt": [
                  "Sequence diagram of the successful main-branch request",
                  "主分支成功路径的 UML 时序图"
                ],
                "caption": [
                  "The sequence follows the source code. The browser run below used a separate demo branch.",
                  "时序图按主分支源码绘制。下方实机画面来自单独的演示分支。"
                ]
              }
            ]
          },
          {
            "id": "retrieval-evaluation",
            "label": [
              "Physics notes · Retrieval check",
              "物理笔记 · 检索评测"
            ],
            "title": [
              "Did the search find the passages needed to answer?",
              "检索找回了解题所需的段落吗？"
            ],
            "body": [
              "For this portfolio check, twelve original physics passages were paired with twelve questions. Reference passages were marked before the run. Two questions needed two passages each, and one had no supporting passage. The PDF loader, splitter and in-memory store followed the project code. The first OpenAI call returned HTTP 401, so the initial trial used local MiniLM embeddings. After the credential was updated, the same questions ran against both OpenAI configurations, text-embedding-3-small (Docker demo) and text-embedding-ada-002 (main default). All three runs used the same 12 passages and returned four per question.",
              "这次为作品集准备了十二段原创物理笔记和十二道题，在运行前标出每题需要的原文。其中两题各需两段，有一题在笔记中找不到依据。PDF 提取、切分和内存向量库沿用项目实现。首次 OpenAI 请求返回 HTTP 401，当时单独用本地 MiniLM 完成基线试跑。更新凭据后，同一组题分别用 Docker 演示的 text-embedding-3-small 和主分支默认的 text-embedding-ada-002 重跑。三轮实际切出的 12 段完全一致，每题均取前四段。"
            ],
            "findings": [
              [
                "One question asks how adding mass affects a small-angle pendulum and a cart on a spring. The search found both required passages. The pendulum passage says the bob’s mass leaves its period unchanged. The spring passage says the period grows with the square root of the cart’s mass at fixed stiffness.",
                "有一题问，增加质量对小角度单摆和弹簧小车的周期分别有什么影响。前四段里找到了两处依据：单摆一段写明摆锤质量不改变周期，弹簧一段则说明劲度不变时，周期随小车质量的平方根增大。"
              ],
              [
                "Across the twelve questions, 13 of the 48 retrieved question–passage pairs were relevant (precision@4, 27.08%). All 13 marked pairs appeared in the results (micro recall@4, 100%). With just 13 relevant pairs and 48 slots to fill, 27.08% is the highest possible precision on this set. Across all 144 pairs, 109 agreed with the labels (75.69% pairwise accuracy).",
                "十二题共返回 48 个「问题 × 段落」配对，13 个与题目相关，前四条的精确率为 27.08%。预先标记的 13 个相关配对全部被找到，汇总召回率为 100%。由于总共只有 13 个相关配对，而返回位置固定有 48 个，27.08% 已是这组题在该设置下的精确率上限。全部 144 个配对中判断与标注一致的有 109 个，配对准确率为 75.69%。"
              ],
              [
                "Asked how temperature changes a copper wire’s resistance, the search still returned four passages, including one about a series circuit. None covered the question. This run scored only the selected passages. It produced no model answers from which to measure answer correctness or hallucinations.",
                "另一题问温度怎样影响铜线电阻，笔记没有涉及。检索仍返回了串联电路等四段，均无法回答这道题。这次实验只对照了段落选择，没有生成答案，因而也无法据此判断答题正确率或幻觉是否减少。"
              ]
            ],
            "gallery": [
              {
                "src": "assets/projects/agent-ai/retrieval-matrix.webp",
                "thumbnail": "assets/projects/agent-ai/retrieval-matrix-thumb.webp",
                "width": 1100,
                "height": 736,
                "thumbnailWidth": 640,
                "englishImage": {
                  "src": "assets/projects/agent-ai/retrieval-matrix-en.webp",
                  "thumbnail": "assets/projects/agent-ai/retrieval-matrix-en-thumb.webp",
                  "width": 1100,
                  "height": 675,
                  "thumbnailWidth": 640
                },
                "alt": [
                  "Retrieval matrix for 144 question–passage pairs. Retrieved and relevant 13, retrieved and unrelated 35, missed relevant 0, correctly excluded 96.",
                  "144 个问题与段落配对的检索四格图。找回相关段落 13 对，带入无关段落 35 对，漏掉相关段落 0 对，正确排除无关段落 96 对。"
                ],
                "caption": [
                  "All three runs gave the same four counts. For each OpenAI run, 11 of the 12 ranked lists differed from MiniLM. Recomputing cosine similarities from the returned vectors reproduced every top-four list.",
                  "三轮的四格计数相同。两次 OpenAI 重跑与 MiniLM 分别对照，各有 11 道题的排序列表发生变化。用返回的向量重新计算余弦相似度，逐题都复现了前四段的顺序。"
                ]
              }
            ]
          },
          {
            "id": "walkthrough",
            "label": [
              "Browser walkthrough",
              "浏览器实测"
            ],
            "title": [
              "How did the two answers compare?",
              "同一题，两路回答说了什么？"
            ],
            "body": [
              "In Chrome I uploaded the twelve-page physics notes and asked how adding mass affects each oscillator. Both panels returned an answer. The document answer matched the notes on mass dependence, and the web answer included both period formulas and links to its sources. The notes qualify the pendulum formula as a small-angle result. Neither answer mentioned that condition.",
              "在 Chrome 上传十二页物理笔记，再问增加质量会怎样影响两种振子的周期。文档回答与笔记对质量的判断一致；网页回答还列出了两个周期公式及来源链接。回头核对讲义，单摆一节明确写了「小角度」，两路回答都漏掉了这个适用条件。"
            ],
            "gallery": [
              {
                "src": "assets/projects/agent-ai/physics-answers.webp",
                "thumbnail": "assets/projects/agent-ai/physics-answers-thumb.webp",
                "width": 908,
                "height": 498,
                "thumbnailWidth": 640,
                "alt": [
                  "One physics question followed by the document answer in blue and the web answer in green",
                  "同一物理题下方，蓝色区域为文档回答，绿色区域为附来源的网页回答"
                ],
                "caption": [
                  "Live answers from the local Docker demo branch, developed with a coding agent. PDF upload returned HTTP 201 and the question returned HTTP 200.",
                  "与编码助手共同完成的本地 Docker 演示分支实录。PDF 上传返回 HTTP 201，问答返回 HTTP 200。"
                ]
              }
            ]
          }
        ],
        "kicker": [
          "Document and web search",
          "文档检索与网页搜索"
        ]
      },
      "journey": [
        {
          "title": [
            "Which source should answer a study question?",
            "一道复习题，该用哪份资料回答？"
          ],
          "body": [
            "When I revise for an exam, I want to know what my lecturer said and what I can find elsewhere. I kept the PDF and web answers side by side. Both use an OpenAI chat model, but each receives different evidence. On the PDF side, an embedding model first finds passages with a similar meaning. On the web side, the MCP search server I wrote sends the question to a search tool. I can then read each answer against the material that went into it.",
            "期末复习时，我既想知道老师在讲义里怎么讲，也想看看其他资料怎么解释。所以我把讲义回答和网页回答并排放在页面上。两边都用 OpenAI 对话模型整理答案，给它的依据各不相同。讲义这边先用嵌入模型找语义相近的段落；网页这边由我编写的 MCP 搜索服务把同一道题交给搜索工具。读答案时，我能分清它各自依据哪一份材料。"
          ]
        },
        {
          "title": [
            "What would justify changing the embedding model?",
            "有什么证据值得我换一个嵌入模型？"
          ],
          "body": [
            "I compared the local MiniLM baseline with text-embedding-3-small and text-embedding-ada-002 on the same twelve physics questions. At four passages per question, all three found every marked passage, although their rankings differed. That left me with a more useful question than which model ranked first overall. When the notes said nothing about copper wire resistance, all three still filled four slots. For a study assistant, recognizing that gap matters as much as finding a passage when one exists.",
            "我用同一组十二道物理题，对照了本地 MiniLM、text-embedding-3-small 和 text-embedding-ada-002。每题取四段时，三者都找齐了预先标出的依据，段落的先后次序却有差别。有一道题问铜线电阻，笔记里根本没有答案，三个模型还是都交出了四段。对复习助手来说，这个例子比选出一个总分第一更有意义：找得到依据时要找全，找不到时也要能提醒我。"
          ]
        },
        {
          "title": [
            "What still needs checking after retrieval?",
            "找齐依据以后，还要检查什么？"
          ],
          "body": [
            "The prototype builds an in-memory index for the question. That kept the course setup small, at the cost of embedding the notes again on a later question. I also checked an actual answer. The document and web replies both explained how mass affects the oscillators, yet both omitted the small-angle condition on the pendulum formula. Passage recall and the accuracy of the final explanation need separate checks.",
            "原型在内存里建索引，课程演示少了一项需要部署的服务，代价是下次提问还要重新为讲义计算嵌入。我也核对了实际答案：讲义和网页两路都解释了质量怎样影响振子的周期，却都漏掉了单摆公式的「小角度」前提。检索有没有找全、回答有没有把条件讲全，需要分开检查。"
          ]
        }
      ],
      "journeyHeading": [
        "Design decisions",
        "设计取舍"
      ],
      "boundary": [
        "The main prototype uses a shared upload path and rebuilds its in-memory document index with each question.",
        "主分支原型使用共享上传路径，每次提问都会重建文档的内存索引。"
      ],
      "play": {
        "url": "play/agent-ai-retrieval/index.html",
        "label": [
          "Explore the 12 retrieval questions",
          "查看 12 道题的检索结果"
        ]
      },
      "sectionOrder": [
        "background",
        "journey",
        "contributions",
        "process",
        "scope"
      ],
      "keywords": [
        "RAG",
        "AI agent",
        "文档问答",
        "语音",
        "retrieval"
      ]
    },
    {
      "id": "social-ai",
      "name": [
        "SocialAI",
        "SocialAI（AI 社交平台）"
      ],
      "date": [
        "Dec 2025 – Mar 2026",
        "2025年12月 – 2026年3月"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "React, Go, Elasticsearch, Google Cloud Storage, Docker",
      "summary": [
        "Describe a reaction image to go with a post, preview it, and choose whether to publish. To find an image someone has already posted, search Collection for a word you remember.",
        "想给帖子配张表情图，可以用一句话描述画面，预览后再决定是否发布。想找回看过的配图，也可以在 Collection 里搜一个记得的词。"
      ],
      "background": [
        "People often know exactly what they want to say but cannot think of the right reaction image. Sometimes they can picture the meme and still cannot find it. Take “Finally finished.” A cat slumped over a keyboard adds something the words leave open — exhaustion and relief at the same time. SocialAI explores that idea in Create, where the author describes a scene and decides whether the generated preview fits the post. Collection addresses a different moment. Someone looking for a garden bridge photo can find it again by searching for “bridge” in the post text.",
        "发帖时，常常已经知道自己要说什么，却想不到哪张表情包最贴切。有时脑子里明明有那张图，翻了半天也找不到。比如一句「终于写完了」，配上一只瘫在键盘上的猫，读者就能体会到那种累得够呛、又松了口气的心情。在 SocialAI 的 Create 页面，发帖的人可以把想到的画面描述出来，看过生成的预览再决定是否发布。Collection 用在另一个场景：以前看过一张花园小桥的配图，只要记得帖子里写过 bridge，就能用这个词找回来。"
      ],
      "work": [
        [
          "I wrote the Go endpoints for creating and searching posts from the React app and indexed the posts in Elasticsearch so they could be retrieved by keyword or author.",
          "我为 React 应用编写了发帖和搜索的 Go 接口，并将帖子索引到 Elasticsearch，支持按正文关键词或作者检索。"
        ]
      ],
      "context": [
        "Social platform",
        "社交平台"
      ],
      "workHeading": [
        "My contribution during the course",
        "我在课程项目中的工作"
      ],
      "process": {
        "heading": [
          "Create a reaction image and find a saved photo",
          "生成一张表情包，再找回一张配图"
        ],
        "intro": [
          "In Create, I described the feeling of finishing an assignment and opened the generated image. In a separate Collection demo, I searched three sample posts for a photo I remembered.",
          "在 Create 里，我把写完作业时的心情描述成一个画面，生成后点开看效果。另一次 Collection 演示则用了三条示例帖子，试着用记得的关键词找回一张照片。"
        ],
        "stages": [
          {
            "id": "create",
            "label": [
              "Create",
              "创作"
            ],
            "title": [
              "Give “Finally finished” a face",
              "给「终于写完了」配张图"
            ],
            "body": [
              "I pictured a tired cat resting on a keyboard beside its finished homework. I entered that scene in Create, then opened the preview to see whether the picture conveyed the relief I had in mind.",
              "我想到一只累瘫在键盘上的猫，旁边就是刚写完的作业。我在 Create 里描述这个场景，再点开预览，看它有没有画出那种终于能松口气的感觉。"
            ],
            "gallery": [
              {
                "src": "assets/projects/social-ai/create-prompt.webp",
                "thumbnail": "assets/projects/social-ai/create-prompt-thumb.webp",
                "width": 1100,
                "height": 435,
                "thumbnailWidth": 640,
                "alt": [
                  "Scene description entered in the SocialAI Create form",
                  "SocialAI 的 Create 表单中填入了想生成的画面"
                ],
                "caption": [
                  "The prompt in the original Create form before generation.",
                  "生成前，原版 Create 页面中的画面描述。"
                ]
              },
              {
                "src": "assets/projects/social-ai/create-preview.webp",
                "thumbnail": "assets/projects/social-ai/create-preview-thumb.webp",
                "width": 1100,
                "height": 900,
                "thumbnailWidth": 640,
                "alt": [
                  "Generated orange cat resting on a keyboard beside finished homework in warm light",
                  "暖光下，橘猫趴在键盘上，身旁放着写完的作业"
                ],
                "caption": [
                  "The generated image opened for review before posting.",
                  "点开本次实际生成的图，在发布前查看效果。"
                ]
              }
            ]
          },
          {
            "id": "keyword",
            "label": [
              "Collection",
              "图片集合"
            ],
            "title": [
              "Start with a word from the post",
              "从正文中的一个词开始"
            ],
            "body": [
              "Collection opens here with All selected. To narrow the gallery, switch to Keyword, enter “bridge” and choose Search.",
              "画面中选中的是 All，可以看到搜索前的全部图片。切换到 Keyword，输入 bridge，再点 Search 缩小范围。"
            ],
            "gallery": [
              {
                "src": "assets/projects/social-ai/keyword.webp",
                "thumbnail": "assets/projects/social-ai/keyword-thumb.webp",
                "width": 1102,
                "height": 720,
                "thumbnailWidth": 640,
                "alt": [
                  "Collection with All selected and three sample thumbnails showing a bridge, a sailboat and buildings",
                  "Collection 中选中了 All，可见桥梁、帆船和楼群三张示例图"
                ],
                "caption": [
                  "Local frontend demo with sample data. Before the search, all three thumbnails are visible.",
                  "本地前端演示，使用示例数据。搜索前，三张缩略图全部可见。"
                ]
              }
            ]
          },
          {
            "id": "result",
            "label": [
              "Search result",
              "搜索结果"
            ],
            "title": [
              "See which photo matches",
              "看哪张图匹配"
            ],
            "body": [
              "The Images tab now shows a single thumbnail. “Garden bridge” matches because its post contains the search word.",
              "搜索后，Images 页只剩一张缩略图。「Garden bridge」这条帖子的正文含有搜索词，因此它的配图被保留下来。"
            ],
            "gallery": [
              {
                "src": "assets/projects/social-ai/result.webp",
                "thumbnail": "assets/projects/social-ai/result-thumb.webp",
                "width": 1102,
                "height": 1464,
                "thumbnailWidth": 640,
                "alt": [
                  "Collection with Keyword selected and a single bridge thumbnail under Images",
                  "Collection 中选中了 Keyword，Images 下只有一张桥梁缩略图"
                ],
                "caption": [
                  "Local frontend demo with sample data. The matching bridge post remains after searching.",
                  "本地前端演示，使用示例数据。提交搜索后，画面只显示匹配的桥梁帖子。"
                ]
              }
            ]
          },
          {
            "id": "open",
            "label": [
              "Image viewer",
              "大图查看器"
            ],
            "title": [
              "Open the bridge photo",
              "点开桥梁图片"
            ],
            "body": [
              "Select the remaining thumbnail to inspect the bridge in the image viewer. The search has taken the reader from a remembered word to the image attached to that post.",
              "点击剩下的缩略图，大图查看器便会展开桥梁图片。从一个记得的词，读者找到了那条帖子的配图。"
            ],
            "gallery": [
              {
                "src": "assets/projects/social-ai/open.webp",
                "thumbnail": "assets/projects/social-ai/open-thumb.webp",
                "width": 1102,
                "height": 1114,
                "thumbnailWidth": 640,
                "alt": [
                  "Image viewer displaying the garden bridge illustration",
                  "大图查看器中展开的花园小桥示意图"
                ],
                "caption": [
                  "Local frontend demo with sample data. The selected thumbnail opens in the image viewer.",
                  "本地前端演示，使用示例数据。点开搜索结果后，桥梁图片在查看器里展开。"
                ]
              }
            ]
          },
          {
            "id": "architecture",
            "label": [
              "System architecture",
              "系统架构"
            ],
            "title": [
              "Where the words and the image go",
              "正文和图片分别存在哪里"
            ],
            "body": [
              "Create sends the author’s scene description to Go. The image-generation interface, which I designed and verified with coding-agent assistance during June 2026 maintenance, calls the configured provider and returns an image for preview. If the author publishes a post, Go stores its media in Google Cloud Storage and indexes its text, author and media URL in Elasticsearch. Collection can then search the index and load a matching image by URL. The bridge walkthrough starts with an existing sample post.",
              "Create 将作者的画面描述提交给 Go。2026年6月维护时，我在编码助手协助下设计并验证了图像生成接口，由它调用配置的服务商，将图片返回给作者预览。作者决定发布后，Go 把媒体存入 Google Cloud Storage，并将正文、作者和媒体 URL 写入 Elasticsearch 索引。Collection 可以检索这个索引，再按 URL 加载匹配的图片。桥梁搜图演示从一条已有的示例帖子开始。"
            ],
            "gallery": [
              {
                "src": "assets/projects/social-ai/architecture.webp",
                "thumbnail": "assets/projects/social-ai/architecture-thumb.webp",
                "width": 1330,
                "height": 1030,
                "thumbnailWidth": 660,
                "englishImage": {
                  "src": "assets/projects/social-ai/architecture-en.webp",
                  "thumbnail": "assets/projects/social-ai/architecture-en-thumb.webp",
                  "width": 1330,
                  "height": 1072,
                  "thumbnailWidth": 660
                },
                "alt": [
                  "Create previews a generated image before publication. Collection searches indexed posts and loads their media by URL.",
                  "Create 在发布前预览生成的配图。Collection 从帖子索引中搜索，再按 URL 加载图片。"
                ],
                "caption": [
                  "The search result carries the media URL. The browser makes a separate request for the image itself.",
                  "搜索结果带回媒体 URL。图片文件由浏览器另行请求。"
                ]
              }
            ]
          },
          {
            "id": "sequence",
            "label": [
              "Request sequence",
              "请求时序"
            ],
            "title": [
              "Follow one search request",
              "跟进一次搜索请求"
            ],
            "body": [
              "React sends a GET request to /search?keywords=bridge with a bearer token. After JWT validation, the handler calls the post service in the same Go process. The service runs an Elasticsearch match query on the message field. Go returns JSON to React, which filters the posts by media type and displays the matching thumbnail.",
              "React 向 /search?keywords=bridge 发出带 Bearer 令牌的 GET 请求。JWT 校验通过后，处理函数调用同一 Go 进程中的帖子服务，由它对 Elasticsearch 索引的 message 字段执行 match 查询。Go 把帖子列表以 JSON 返回，React 按媒体类型筛选，在图片页显示匹配的缩略图。"
            ],
            "gallery": [
              {
                "src": "assets/projects/social-ai/sequence.webp",
                "thumbnail": "assets/projects/social-ai/sequence-thumb.webp",
                "width": 1330,
                "height": 1212,
                "thumbnailWidth": 660,
                "englishImage": {
                  "src": "assets/projects/social-ai/sequence-en.webp",
                  "thumbnail": "assets/projects/social-ai/sequence-en-thumb.webp",
                  "width": 1330,
                  "height": 1156,
                  "thumbnailWidth": 660
                },
                "alt": [
                  "Sequence of a keyword search, from the React request through JWT validation and an Elasticsearch match query to a bridge thumbnail and the open image viewer",
                  "关键词查询时序，从 React 请求、JWT 校验和 Elasticsearch 匹配，到桥梁缩略图和展开的大图查看器"
                ],
                "caption": [
                  "The diagram follows the backend success path in code. The local walkthrough used a sample response to exercise the frontend.",
                  "图中后端部分依据源码的成功路径绘制。本地演示使用示例响应来验证前端交互。"
                ]
              }
            ]
          }
        ],
        "kicker": [
          "Walkthrough",
          "操作演示"
        ]
      },
      "journey": [
        {
          "title": [
            "Why use the search index as the post store?",
            "为什么直接把帖子存在搜索索引里？"
          ],
          "body": [
            "The course app needed to answer two everyday questions: which posts mention “bridge”, and what has this author posted? Each post fit in one document with its text, author and media URL. I used Elasticsearch for both storage and search. Go writes the document directly to the post index and queries its message or user field. That kept the prototype small: there was no separate SQL post table to keep in sync. It also made the index essential. If it is unavailable, the app cannot look up posts, even when the photos are still in Cloud Storage.",
            "课程原型里，读者最常问的是两件事：哪些帖子提到了 bridge？这个人发过什么？一篇帖子的正文、作者和媒体地址就能放进一份文档，这两种查询也用不着跨表关联。所以我让 Elasticsearch 同时负责存帖和搜帖：Go 把文档直接写进帖子索引，搜索时按 message 字段查正文，或按 user 字段查作者。这样省去了维护 SQL 帖子表、再把变更同步到索引的工作。代价是帖子查询依赖这个索引；即使照片还在对象存储里，索引不可用时，页面也找不回对应的帖子。"
          ]
        },
        {
          "title": [
            "Where does the photo live?",
            "帖子找到以后，照片从哪里来？"
          ],
          "body": [
            "A search result includes the media URL. React loads the photo from Google Cloud Storage, so the search response can stay small. Splitting the file from the post has a cost when publishing: Go uploads the file before writing the index entry. If that second write fails, the photo can exist without a searchable post.",
            "搜索结果里带着媒体地址，React 据此向 Google Cloud Storage 加载照片，搜索响应只需传回帖子信息。文件和帖子分开存，也留下了一个发布时要处理的问题：Go 先上传照片，再写入索引。如果第二步失败，照片已经存好了，却还没有能搜到的帖子。"
          ]
        },
        {
          "title": [
            "Who checks the reader’s identity?",
            "用户带着令牌，谁来核验身份？"
          ],
          "body": [
            "React sends a bearer token with a protected search request. The Go middleware verifies the JWT before the handler runs. This gives the API a way to check identity on each request while the browser handles presenting the token. Loading the image is a separate request to the media URL. A search token and permission to read a storage object are two different decisions.",
            "React 向受保护的搜索接口发请求时会带上 Bearer 令牌。Go 中间件先核验 JWT，请求才进入搜索处理函数。浏览器负责出示令牌，身份是否可信仍由服务端判断。随后浏览器按媒体地址取图，是另一次请求；搜索接口认可用户身份，与对象存储是否允许读取那张图，是两件事。"
          ]
        },
        {
          "title": [
            "How did image generation change providers?",
            "为什么把生图模型做成可替换的？"
          ],
          "body": [
            "I first deployed image generation with DALL·E, then tried Google’s Nano Banana. In the later portfolio run, I used the OpenAI model configured as gpt-image-2.6-sunburst to generate the cat pictured below. Across those changes, the author’s decision stayed the same: describe a scene, inspect the preview, then decide whether to post. In June 2026, with help from a coding agent, I designed and checked a Go provider interface so that changing the configured provider would preserve that interaction. I also checked invalid prompts and provider errors.",
            "最早部署生图时，我用的是 DALL·E，后来试过 Google 的 Nano Banana。这次复现时，我用配置名为 gpt-image-2.6-sunburst 的 OpenAI 模型，生成了下方截图里趴在键盘上的猫。换了几次模型，发帖的人要做的决定始终一样：描述画面，看过预览，再决定发不发。2026 年 6 月维护时，我在编码助手协助下设计并验证了 Go 的生图接口，让后台能通过配置切换提供方，前端仍沿用这套操作。我也检查了提示词无效和提供方报错时的处理。"
          ]
        }
      ],
      "journeyHeading": [
        "Design decisions",
        "设计取舍"
      ],
      "sectionOrder": [
        "background",
        "journey",
        "contributions",
        "process"
      ],
      "keywords": [
        "search",
        "keyword",
        "author",
        "image generation",
        "搜索",
        "关键词",
        "作者",
        "图像生成"
      ]
    },
    {
      "id": "online-ordering",
      "name": [
        "Online Food Ordering",
        "Online Food Ordering（在线订餐系统）"
      ],
      "date": [
        "Dec 2025 – Feb 2026",
        "2025年12月 – 2026年2月"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "Java, Spring Boot, Spring Security, Spring Data JDBC, PostgreSQL, Caffeine, React, Docker Compose",
      "summary": [
        "Add an item from a restaurant menu and open the cart to see what you ordered. Behind the plus button, a Spring service updates both the line item and the total.",
        "在餐厅菜单上选一道菜，点加号，再打开购物车就能看到刚点的菜和总价。点一次加号，背后的 Spring 服务要完成两处相关的写入。"
      ],
      "background": [
        "I built this ordering app during a full-stack development course. A React client handles menu browsing and the cart. The Java backend uses Spring Security sessions to identify each diner and Spring Data JDBC to store cart data in PostgreSQL.",
        "我在全栈开发课程中搭建了这款点餐应用。顾客通过 React 界面浏览菜单、查看购物车。Java 后端以 Spring Security 会话识别登录顾客，并通过 Spring Data JDBC 将购物车数据写入 PostgreSQL。"
      ],
      "work": [
        [
          "I connected the React menu and cart to Spring Boot endpoints that resolve the customer from the signed-in session.",
          "我把 React 菜单和购物车接到 Spring Boot 接口上，后端根据登录会话确定这是谁的购物车。"
        ],
        [
          "I put the line-item update and the total-price update in one transaction. A successful write also evicts the customer’s cached cart so the next read returns the updated contents.",
          "我把菜品明细和总价的修改放进同一个事务。写入成功后，服务会使该顾客的购物车缓存失效，让下一次读取拿到更新后的内容。"
        ]
      ],
      "context": [
        "Full-stack web app",
        "全栈网页应用"
      ],
      "workHeading": [
        "My work on the cart",
        "我的购物车实现"
      ],
      "process": {
        "heading": [
          "Add one order of Chicken Fries",
          "加购一份 Chicken Fries"
        ],
        "intro": [
          "This walkthrough follows a signed-in diner in the local app. Chrome recorded the cart requests and responses. The two diagrams explain the server-side behavior from the source code.",
          "这次在本地应用中用已登录账号走了一遍加购流程。Chrome 记录了购物车的请求和响应，后面两张图依据源码说明服务端怎样处理它们。"
        ],
        "stages": [
          {
            "id": "menu",
            "label": [
              "Restaurant menu",
              "餐厅菜单"
            ],
            "title": [
              "Pick Chicken Fries from the Burger King menu",
              "在 Burger King 菜单里找到 Chicken Fries"
            ],
            "body": [
              "Find Chicken Fries - 9 Pc, priced at $4.89. The plus button beside that item adds one serving to the signed-in diner’s cart.",
              "找到标价 $4.89 的 Chicken Fries - 9 Pc，点它右侧的「＋」，把一份菜品加入当前顾客的购物车。"
            ],
            "gallery": [
              {
                "src": "assets/projects/online-ordering/menu.webp",
                "thumbnail": "assets/projects/online-ordering/menu-thumb.webp",
                "width": 1100,
                "height": 760,
                "thumbnailWidth": 640,
                "alt": [
                  "Burger King menu listing Chicken Fries - 9 Pc at 4.89 beside an add button",
                  "Burger King 菜单列出标价 4.89 的 Chicken Fries - 9 Pc，右侧有加号按钮"
                ],
                "caption": [
                  "The Chicken Fries row has its own plus button. The local menu shows text in place of the food photos.",
                  "Chicken Fries 这一行右侧有加号。本地菜单的菜图位置显示替代文字。"
                ]
              }
            ]
          },
          {
            "id": "added",
            "label": [
              "Add to cart",
              "加购"
            ],
            "title": [
              "Get confirmation on the menu",
              "在菜单上看到加购反馈"
            ],
            "body": [
              "React sends POST /cart with the selected menu item’s ID. In the recorded run the server returned HTTP 200, and the menu displayed “Add to cart successfully.”",
              "React 通过 POST /cart 提交所选菜品的 ID。本次操作中，服务端返回 HTTP 200，菜单上方随即出现加购成功提示。"
            ],
            "gallery": [
              {
                "src": "assets/projects/online-ordering/added.webp",
                "thumbnail": "assets/projects/online-ordering/added-thumb.webp",
                "width": 1100,
                "height": 760,
                "thumbnailWidth": 640,
                "alt": [
                  "Restaurant menu with an “Add to cart successfully” confirmation",
                  "餐厅菜单上方显示「Add to cart successfully」提示"
                ],
                "caption": [
                  "The menu stays open after POST /cart succeeds.",
                  "POST /cart 成功后，顾客仍停留在菜单上。"
                ]
              }
            ]
          },
          {
            "id": "cart",
            "label": [
              "Cart drawer",
              "购物车抽屉"
            ],
            "title": [
              "Open Cart and check the total",
              "打开 Cart 核对总价"
            ],
            "body": [
              "Opening Cart triggers a separate GET /cart request. The response returned HTTP 200 with one line item and a total of 4.89. The drawer shows the same item and $4.89 total.",
              "点击 Cart 会另外发出 GET /cart。此次响应状态为 HTTP 200，内容包含一条明细，总价为 4.89。购物车抽屉也显示了同一份菜品和 $4.89 的总价。"
            ],
            "gallery": [
              {
                "src": "assets/projects/online-ordering/cart.webp",
                "thumbnail": "assets/projects/online-ordering/cart-thumb.webp",
                "width": 1100,
                "height": 760,
                "thumbnailWidth": 640,
                "alt": [
                  "Open cart drawer showing Chicken Fries - 9 Pc and a total price of $4.89",
                  "购物车抽屉内有一份 Chicken Fries - 9 Pc，总价为 $4.89"
                ],
                "caption": [
                  "One serving appears in the drawer. Its subtotal matches the $4.89 total.",
                  "抽屉里有一份菜品，菜品小计与底部总价均为 $4.89。"
                ]
              }
            ]
          },
          {
            "id": "architecture",
            "label": [
              "Local system architecture",
              "本地系统架构"
            ],
            "title": [
              "From the browser to the customer’s cart",
              "从浏览器找到顾客的购物车"
            ],
            "body": [
              "In the local Docker Compose setup, Nginx serves the React app and proxies API calls to Spring Boot. Spring Security supplies the signed-in identity, and the controller resolves the customer through CustomerService. CartService uses Spring Data JDBC to reach PostgreSQL and keeps a Caffeine cart cache keyed by customer ID in the backend process.",
              "本地通过 Docker Compose 启动应用。Nginx 提供 React 静态资源，并把 API 请求转发到 Spring Boot。Spring Security 提供登录身份，控制器再通过 CustomerService 找到顾客。CartService 通过 Spring Data JDBC 读写 PostgreSQL，并在后端进程内使用 Caffeine 按顾客 ID 缓存购物车。"
            ],
            "gallery": [
              {
                "src": "assets/projects/online-ordering/architecture.webp",
                "thumbnail": "assets/projects/online-ordering/architecture-thumb.webp",
                "width": 1330,
                "height": 1665,
                "thumbnailWidth": 660,
                "englishImage": {
                  "src": "assets/projects/online-ordering/architecture-en.webp",
                  "thumbnail": "assets/projects/online-ordering/architecture-en-thumb.webp",
                  "width": 1330,
                  "height": 1666,
                  "thumbnailWidth": 660
                },
                "alt": [
                  "React reaches Spring Boot through Nginx. The cart service uses PostgreSQL via Spring Data JDBC and a per-customer Caffeine cache.",
                  "React 通过 Nginx 访问 Spring Boot。购物车服务经 Spring Data JDBC 读写 PostgreSQL，并在 Caffeine 中按顾客缓存购物车。"
                ],
                "caption": [
                  "The diagram shows the local deployment used for the walkthrough. The course app was also deployed on AWS App Runner with managed PostgreSQL on AWS.",
                  "图中是本次演示使用的本地部署。这款课程应用也曾部署到 AWS App Runner，并使用 AWS 托管的 PostgreSQL。"
                ]
              }
            ]
          },
          {
            "id": "sequence",
            "label": [
              "Request sequence",
              "请求时序"
            ],
            "title": [
              "Save an item",
              "写入菜品，再读回购物车"
            ],
            "body": [
              "On a write, CartService reads the menu price and any matching cart line. It inserts the line or increments its quantity, then updates the total in the same transaction. After a successful write, the customer’s cache entry is evicted. On the next cache miss, the service reads the cart, its lines and menu details from PostgreSQL and caches the assembled result.",
              "加购时，CartService 读取菜品价格并查找对应明细。它新增一条明细或增加已有数量，接着在同一事务中更新总价。写入成功后，该顾客的缓存条目失效。下次读取未命中缓存时，服务从 PostgreSQL 取出购物车、明细和菜品资料，组装结果并重新缓存。"
            ],
            "gallery": [
              {
                "src": "assets/projects/online-ordering/sequence.webp",
                "thumbnail": "assets/projects/online-ordering/sequence-thumb.webp",
                "width": 1330,
                "height": 1382,
                "thumbnailWidth": 660,
                "englishImage": {
                  "src": "assets/projects/online-ordering/sequence-en.webp",
                  "thumbnail": "assets/projects/online-ordering/sequence-en-thumb.webp",
                  "width": 1330,
                  "height": 1424,
                  "thumbnailWidth": 660
                },
                "alt": [
                  "A POST updates the cart and evicts its cache entry. A subsequent GET reads the cart and returns its single item and total.",
                  "POST 更新购物车并使其缓存失效，随后的 GET 读取购物车并返回一条明细和总价。"
                ],
                "caption": [
                  "Chrome recorded both HTTP responses. The database transaction and cache operations shown between them follow the service implementation.",
                  "两次 HTTP 响应由 Chrome 实测记录，其间的数据库事务和缓存操作依据服务实现绘制。"
                ]
              }
            ]
          }
        ],
        "kicker": [
          "Menu to cart",
          "从菜单到购物车"
        ]
      },
      "journey": [
        {
          "title": [
            "What happens when a diner taps +?",
            "顾客点一下「＋」，这次请求走哪三层？"
          ],
          "body": [
            "React sends the menu item to a single Spring Boot backend. Spring Security identifies the diner from the session. CartController resolves the customer and passes the request to CartService, which decides whether to add a line or increase its quantity. The repository layer uses Spring Data JDBC to save the line and update the total in PostgreSQL. This division let me put the rule about what must change together in one service method.",
            "React 把选中的菜品发给一个 Spring Boot 后端。Spring Security 从会话识别顾客；控制器 CartController 找到对应的顾客，把请求交给服务层 CartService，由它决定新增一行还是给已有菜品加一份。最后是数据访问层 Repository，通过 Spring Data JDBC 把明细和总价写进 PostgreSQL。这样一来，哪些修改必须一起完成，就能在同一个服务方法里说清楚。"
          ]
        },
        {
          "title": [
            "Why keep one database for the cart?",
            "为什么购物车共用一个数据库？"
          ],
          "body": [
            "If I add the $4.89 Chicken Fries, the item and the extra $4.89 should appear together. I kept both records in one PostgreSQL database and updated them in one transaction. If either write fails, the transaction can roll back both. With separate writable databases per region, I would first need a rule for where a returning diner’s cart lives and how to reconcile changes. For this course app, one place to commit a cart update was a better fit.",
            "一份 Chicken Fries 是 4.89 美元。点完「＋」，明细多一份，总价也应同时多 4.89 美元。我把两项都放在同一个 PostgreSQL 数据库里，用一个事务更新；任何一步写入失败，都可以一起回滚。我们也讨论过按地区分库存储：顾客出差后再登录，该去哪里找原来的购物车？如果两地都允许修改，回来又以哪份为准？对这个课程项目，把一次加购集中在一处提交，更贴合当时的需要。"
          ]
        },
        {
          "title": [
            "What if two diners want the last serving?",
            "两位顾客同时点最后一份，会怎样？"
          ],
          "body": [
            "Limited stock was a design question we discussed. A shared database gives a restaurant one place to record how many servings remain. To accept an order for the last serving, a checkout would still have to check and reserve it atomically and handle a retried request. The implemented transaction covers cart items and totals. The course checkout clears the cart, so the demo demonstrates cart consistency and leaves stock reservation as a separate design problem.",
            "餐厅的菜会售罄，这是我们讨论过的设计问题。共用一个数据库，让餐厅有一处记录剩余份数。真要卖出最后一份，结账时仍得把「检查余量、扣减库存」作为一次不可分开的操作，还要处理顾客重复提交的请求。这个项目实际做的是购物车明细与总价的事务，课程版结账会清空购物车；最后一份菜归谁，是往真实订单系统再走一步时要解决的问题。"
          ]
        }
      ],
      "journeyHeading": [
        "Design decisions",
        "设计取舍"
      ],
      "sectionOrder": [
        "background",
        "journey",
        "contributions",
        "process"
      ],
      "keywords": [
        "cart",
        "transaction",
        "backend",
        "REST",
        "SQL",
        "购物车",
        "事务",
        "订餐",
        "后端"
      ]
    },
    {
      "id": "vitalguard",
      "name": [
        "VitalGuard AI",
        "VitalGuard AI（AIoT 可穿戴健康洞察原型）"
      ],
      "date": [
        "Sep – Dec 2025",
        "2025年9–12月"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "ESP32, MicroPython, MAX30102, HDC1080, ADXL345, FSR402, Flask, OpenAI API",
      "summary": [
        "A Columbia AIoT course prototype that connects an ESP32 wearable sensor assembly to a Flask service, a structured LLM-report path, and a mobile-friendly web dashboard.",
        "一个 Columbia AIoT 课程原型：将 ESP32 可穿戴传感器组件连接到 Flask 服务、结构化 LLM 报告链路与适配手机的 Web 仪表板。"
      ],
      "background": [
        "VitalGuard AI was developed for Columbia EECS E4764 Artificial Intelligence of Things in Fall 2025. The project moved from an early course proposal into a working sensor-to-dashboard prototype, with the embedded firmware, Flask service, and browser interface kept as separate parts of the system.",
        "VitalGuard AI 是 Columbia EECS E4764 Artificial Intelligence of Things 2025 年秋季课程项目。团队从早期课程方案逐步完成传感器到仪表板的原型，并将嵌入式固件、Flask 服务与浏览器界面作为独立部分开发。"
      ],
      "work": [
        [
          "Cloud backend, frontend, and data pipeline.",
          "云端后端、前端与数据管道。"
        ],
        [
          "Built the ESP32 sensor prototype with a hardware teammate and wrote the device-side MicroPython that reads the sensors and uploads batches over Wi-Fi HTTP.",
          "与硬件队友一起完成 ESP32 传感器原型，并编写设备端 MicroPython：读取传感器、通过 Wi-Fi HTTP 批量上传。"
        ],
        [
          "Worked on the ESP32-to-Flask path and the browser-facing service workflow.",
          "参与 ESP32 到 Flask 的数据链路与面向浏览器的服务流程。"
        ]
      ],
      "context": [
        "Columbia University",
        "哥伦比亚大学"
      ],
      "course": "EECS E4764",
      "workHeading": [
        "Hao Chen’s contribution",
        "Hao Chen 的贡献"
      ],
      "process": {
        "heading": [
          "From course proposal to a working prototype",
          "从课程方案到可运行原型"
        ],
        "intro": [
          "The October proposal framed the use case and an ambitious system map. The implementation then narrowed that scope into a sensor-connected ESP32 prototype, an HTTP backend path, and a browser dashboard that the team could demonstrate.",
          "10 月的提案先界定使用场景并绘制了较完整的系统设想；之后团队将范围收敛为可连接传感器的 ESP32 原型、HTTP 后端链路与可演示的浏览器仪表板。"
        ],
        "stages": [
          {
            "id": "proposal",
            "label": [
              "Proposal",
              "方案阶段"
            ],
            "title": [
              "Course framing and the first system map",
              "课程定位与第一版系统图"
            ],
            "body": [
              "The initial presentation from 20 October 2025 set out a wearable-to-cloud-to-user concept and a list of possible sensors and interfaces. It is shown here as design-stage context. Its AWS, socket, Bluetooth, OLED, native-app, and emergency-alert items were proposals, not final implementation claims.",
              "2025 年 10 月 20 日的初始展示提出了从可穿戴设备到云端再到用户端的构想，以及候选传感器与界面。这里将其作为设计阶段背景展示；其中 AWS、Socket、蓝牙、OLED、原生 App 与紧急通知均属方案内容，不作为最终实现主张。"
            ],
            "gallery": [
              {
                "src": "assets/projects/vitalguard/vitalguard-proposal-flow-1024.webp",
                "thumbnail": "assets/projects/vitalguard/vitalguard-proposal-flow-512.webp",
                "width": 1024,
                "height": 389,
                "thumbnailWidth": 512,
                "alt": [
                  "Early proposal graphic showing device",
                  "早期提案中展示设备、云端与手机的示意图"
                ],
                "caption": [
                  "Original proposal graphic: an early device-to-cloud-to-user framing, not evidence of the final transport or app implementation.",
                  "原始提案图：早期的设备到云端再到用户端构想，不代表最终传输方式或 App 实现。"
                ]
              },
              {
                "src": "assets/projects/vitalguard/vitalguard-proposal-map-1400.webp",
                "thumbnail": "assets/projects/vitalguard/vitalguard-proposal-map-700.webp",
                "width": 1400,
                "height": 1096,
                "thumbnailWidth": 700,
                "alt": [
                  "Early VitalGuard proposal block diagram",
                  "VitalGuard 早期提案框图"
                ],
                "caption": [
                  "The October proposal’s broad system map. The later prototype used the verified ESP32, Wi-Fi HTTP, Flask, and browser-dashboard path described on this page.",
                  "10 月提案中的完整系统图。后续原型采用了本页所述、经核对的 ESP32、Wi-Fi HTTP、Flask 与浏览器仪表板链路。"
                ]
              }
            ]
          },
          {
            "id": "hardware",
            "label": [
              "Hardware build",
              "硬件制作"
            ],
            "title": [
              "A glove-mounted sensor assembly",
              "手套式传感器组件"
            ],
            "body": [
              "The team assembled a glove-mounted prototype around an ESP32, battery, breakout boards, and wired sensors. The physical build made the sensor placement, power, and cabling constraints visible before the software path could be demonstrated.",
              "团队围绕 ESP32、电池、扩展板与有线传感器搭建了手套式原型。实体制作让传感器位置、供电与布线限制在软件链路演示之前就变得可见。"
            ],
            "gallery": [
              {
                "src": "assets/projects/vitalguard/vitalguard-circuit-diagram-768.webp",
                "thumbnail": "assets/projects/vitalguard/vitalguard-circuit-diagram-384.webp",
                "width": 768,
                "height": 1152,
                "thumbnailWidth": 384,
                "alt": [
                  "ESP32 circuit diagram with pressure",
                  "包含压力传感器、I²C 多路复用器和传感器连接的 ESP32 电路图"
                ],
                "caption": [
                  "ESP32 wiring reference: the pressure divider feeds an ADC input, while the temperature/humidity, PPG, and accelerometer modules share a TCA9548A I²C multiplexer.",
                  "ESP32 接线参考：压力分压电路接入 ADC 输入；温湿度、PPG 与加速度计模块经 TCA9548A I²C 多路复用器连接。"
                ]
              },
              {
                "src": "assets/projects/vitalguard/vitalguard-prototype-tabletop-960.webp",
                "thumbnail": "assets/projects/vitalguard/vitalguard-prototype-tabletop-480.webp",
                "width": 960,
                "height": 1280,
                "thumbnailWidth": 480,
                "alt": [
                  "Tabletop view of the glove-mounted VitalGuard prototype",
                  "桌面上的 VitalGuard 手套式原型"
                ],
                "caption": [
                  "The working assembly combines the glove, ESP32 board, battery, breakout modules, and wired sensors.",
                  "可工作的组件结合了手套、ESP32 开发板、电池、扩展模块与有线传感器。"
                ]
              },
              {
                "src": "assets/projects/vitalguard/vitalguard-prototype-worn-960.webp",
                "thumbnail": "assets/projects/vitalguard/vitalguard-prototype-worn-480.webp",
                "width": 960,
                "height": 1280,
                "thumbnailWidth": 480,
                "alt": [
                  "VitalGuard prototype worn on a hand",
                  "佩戴在手上的 VitalGuard 原型"
                ],
                "caption": [
                  "The worn prototype makes the placement and cabling of the hand-mounted assembly visible.",
                  "佩戴状态展示了手部组件的放置方式与布线。"
                ]
              }
            ]
          },
          {
            "id": "pipeline",
            "label": [
              "Data path",
              "数据链路"
            ],
            "title": [
              "Wiring the sensor path to the backend",
              "将传感器链路接入后端"
            ],
            "body": [
              "The final firmware maps the HDC1080, MAX30102, ADXL345, FSR402, and TCA9548A connections into one ESP32 program. It then packages readings for Wi-Fi HTTP upload to the Flask service.",
              "最终固件将 HDC1080、MAX30102、ADXL345、FSR402 与 TCA9548A 的连接整合至一个 ESP32 程序，并将读数打包后经 Wi-Fi HTTP 上传至 Flask 服务。"
            ],
            "gallery": [
              {
                "src": "assets/projects/vitalguard/vitalguard-connection-map-1600.webp",
                "thumbnail": "assets/projects/vitalguard/vitalguard-connection-map-800.webp",
                "width": 1600,
                "height": 251,
                "thumbnailWidth": 800,
                "alt": [
                  "Sensor connection map for the VitalGuard ESP32 prototype",
                  "VitalGuard ESP32 原型的传感器连接图"
                ],
                "caption": [
                  "Connection notes for the temperature and humidity, PPG, force, accelerometer, and I²C multiplexer modules.",
                  "温湿度、PPG、压力、加速度计与 I²C 多路复用器模块的连接说明。"
                ]
              }
            ]
          },
          {
            "id": "interface",
            "label": [
              "Interface and report",
              "界面与报告"
            ],
            "title": [
              "Making the system legible on a phone-sized screen",
              "在手机尺寸界面中呈现系统状态"
            ],
            "body": [
              "The browser dashboard groups prototype readings and heuristic labels into a compact mobile-friendly interface. The code also defines a structured LLM-report path, while the page avoids presenting the UI as a medical diagnosis or a validated live clinical system.",
              "浏览器仪表板将原型读数与启发式标签组织成适配手机的紧凑界面。代码也定义了结构化 LLM 报告链路；本页不会将该界面描述为医疗诊断或经验证的临床实时系统。"
            ],
            "gallery": [
              {
                "src": "assets/projects/vitalguard/vitalguard-dashboard-874.webp",
                "thumbnail": "assets/projects/vitalguard/vitalguard-dashboard-437.webp",
                "width": 874,
                "height": 1068,
                "thumbnailWidth": 437,
                "alt": [
                  "VitalGuard mobile-friendly browser dashboard",
                  "VitalGuard 适配手机的浏览器仪表板"
                ],
                "caption": [
                  "The dashboard layout exposes sensor visualisation, status labels, and the report entry point on a phone-sized browser.",
                  "仪表板在手机尺寸浏览器中呈现传感器可视化、状态标签与报告入口。"
                ]
              }
            ]
          }
        ]
      },
      "architecture": [
        {
          "title": [
            "Wearable sensing",
            "可穿戴传感"
          ],
          "body": [
            "The final firmware reads a MAX30102 PPG module, HDC1080 temperature and humidity sensor, ADXL345 accelerometer, and FSR402 force sensor. These are prototype readings, not clinical measurements.",
            "最终固件读取 MAX30102 PPG 模块、HDC1080 温湿度传感器、ADXL345 加速度计与 FSR402 力传感器。所有读数均为原型读数，并非临床测量。"
          ]
        },
        {
          "title": [
            "ESP32 and I²C expansion",
            "ESP32 与 I²C 扩展"
          ],
          "body": [
            "MicroPython firmware uses the ESP32 as the controller and a TCA9548A I²C multiplexer to connect sensor modules alongside the ADC-based force input.",
            "MicroPython 固件以 ESP32 为控制核心，并通过 TCA9548A I²C 多路复用器连接传感器模块，同时读取基于 ADC 的压力输入。"
          ]
        },
        {
          "title": [
            "Wi-Fi upload",
            "Wi-Fi 上传"
          ],
          "body": [
            "The device batches JSON sensor payloads and sends them through Wi-Fi HTTP requests to the Flask API. No Bluetooth transport is claimed for the final reviewed firmware.",
            "设备将传感器数据打包为 JSON，通过 Wi-Fi HTTP 请求发送至 Flask API。经核对的最终固件不主张使用蓝牙传输。"
          ]
        },
        {
          "title": [
            "Flask service and status labels",
            "Flask 服务与状态标签"
          ],
          "body": [
            "The backend accepts recent data, provides browser endpoints, and derives heuristic status labels for a dashboard. No performance, accuracy, or latency metric is claimed.",
            "后端接收近期数据、提供浏览器接口，并生成用于仪表板的启发式状态标签。页面不主张性能、准确率或延迟指标。"
          ]
        },
        {
          "title": [
            "Structured report path",
            "结构化报告链路"
          ],
          "body": [
            "The reviewed code includes an OpenAI gpt-4o-mini integration that can send structured statuses and recent history for a conservative report. The source does not independently prove a live API response at a specific demo moment.",
            "经核对的代码包含 OpenAI gpt-4o-mini 集成，可将结构化状态与近期历史发送以生成谨慎的报告。现有资料未独立证明某个演示时刻的实时 API 返回。"
          ]
        }
      ],
      "youtubeDemo": {
        "videoId": "b8C_5I-G9is",
        "embedUrl": "https://www.youtube.com/embed/b8C_5I-G9is",
        "url": "https://youtu.be/b8C_5I-G9is",
        "title": [
          "VitalGuard project demo",
          "VitalGuard 项目演示"
        ],
        "linkLabel": [
          "Watch on YouTube",
          "在 YouTube 观看"
        ]
      },
      "boundary": [
        "Columbia AIoT course prototype. The proposal graphics document the design process, while the page distinguishes them from the final reviewed firmware and service path. The prototype does not claim clinical validation, medical-device capability, diagnosis, emergency dispatch, or measured real-time performance.",
        "Columbia AIoT 课程原型。提案图用于记录设计过程，本页将其与经核对的最终固件和服务链路区分开来。该原型不主张临床验证、医疗器械能力、诊断、紧急调度或可量化的实时性能。"
      ],
      "team": [
        "Group 19",
        "第19组"
      ],
      "members": [
        {
          "name": [
            "Daolin Li",
            "Daolin Li"
          ],
          "url": "https://github.com/dl3832"
        },
        {
          "name": [
            "Hao Chen",
            "Hao Chen"
          ],
          "url": "https://github.com/JarrettChen217"
        },
        {
          "name": [
            "Sripad Karne",
            "Sripad Karne"
          ],
          "url": "https://github.com/Sripadkarne"
        },
        {
          "name": [
            "Yizheng Tang",
            "Yizheng Tang"
          ]
        }
      ],
      "sectionOrder": [
        "background",
        "contributions",
        "architecture",
        "process",
        "youtube",
        "resources",
        "scope"
      ],
      "keywords": [
        "AIoT",
        "IoT",
        "wearable",
        "ESP32",
        "Flask",
        "LLM",
        "物联网",
        "可穿戴"
      ],
      "links": [
        {
          "label": [
            "Project source on GitHub",
            "GitHub 项目源码"
          ],
          "url": "https://github.com/JarrettChen217/EECS-E4764-2025-Fall-Final-Project-vitalguard-ai"
        }
      ]
    },
    {
      "id": "spiresight",
      "name": [
        "SpireSight",
        "SpireSight（桌面截图助手）"
      ],
      "date": [
        "May – Jun 2026",
        "2026年5–6月"
      ],
      "region": "ny",
      "type": "personal",
      "tech": "Python",
      "summary": [
        "SpireSight is a desktop assistant that sends screenshots to a vision model and displays the answer as it streams in. Claude Code and Cursor wrote nearly all the code.",
        "SpireSight 是一款桌面助手，将截图发给视觉模型，并实时显示模型陆续返回的回答。代码几乎全部由 Claude Code 和 Cursor 编写。"
      ],
      "background": [
        "I specified a single interface for sending screenshots to models from OpenAI, Anthropic and Gemini. I ran the app to check its streamed answers against the specification and used the CI results when deciding whether to accept a release.",
        "我在规格中要求通过同一个接口把截图发给 OpenAI、Anthropic 和 Gemini 的模型。我运行应用，对照规格验收流式回答，再结合 CI 结果决定是否接受发布。"
      ],
      "work": [],
      "context": [
        "Desktop assistant",
        "桌面助手"
      ],
      "process": {
        "heading": [
          "Why Sword Boomerang fits this deck",
          "这副牌为什么选飞剑回旋镖？"
        ],
        "intro": [
          "In this Slay the Spire run, I used Inspect to capture my deck before asking for help at a card reward. SpireSight carried the deck summary into the next prompt, so the answer could refer to cards I already held.",
          "这局《杀戮尖塔》里，我先用 Inspect 记录牌库，再问三张奖励牌该选哪一张。SpireSight 会把牌库摘要放进后续提示词，回答时就能结合我手里已经有的牌。"
        ],
        "stages": [
          {
            "id": "inspect-deck",
            "label": [
              "Inspect",
              "记录牌库"
            ],
            "title": [
              "From the deck screen to Run State",
              "从牌库画面到本局摘要"
            ],
            "body": [
              "With the deck open, I used the Inspect controls in the lower left of SpireSight. In Run State I could check what it had picked up. It listed five Strikes and four Defends and identified Bash as my only source of Vulnerable.",
              "我打开游戏里的牌库，用 SpireSight 左下角的 Inspect 控件捕获画面，再到 Run State 核对识别结果。摘要里有五张打击、四张防御，还指出 Bash（痛击）是这副牌里唯一能施加易伤的牌。"
            ],
            "gallery": [
              {
                "src": "assets/projects/spiresight/deck.webp",
                "thumbnail": "assets/projects/spiresight/deck-thumb.webp",
                "width": 1440,
                "height": 588,
                "thumbnailWidth": 680,
                "alt": [
                  "Ironclad deck open in the game with rows of attack and skill cards",
                  "游戏中展开的铁甲战士牌库，攻击牌和技能牌分行排列"
                ],
                "caption": [
                  "The deck I captured during the run.",
                  "我在这一局里捕获的牌库画面。"
                ]
              },
              {
                "src": "assets/projects/spiresight/run-state.webp",
                "thumbnail": "assets/projects/spiresight/run-state-thumb.webp",
                "width": 870,
                "height": 570,
                "thumbnailWidth": 680,
                "alt": [
                  "SpireSight Run State showing Bash above the Strike and Defend counts",
                  "SpireSight 的 Run State 在打击和防御的数量上方单独列出了 Bash"
                ],
                "caption": [
                  "Run State highlights Bash and explains what it contributes to the deck.",
                  "Run State 把 Bash 单独列出，并说明它在这副牌里的作用。"
                ]
              }
            ]
          },
          {
            "id": "card-reward",
            "label": [
              "Card selection",
              "选牌建议"
            ],
            "title": [
              "A recommendation that refers back to Bash",
              "把新牌和已有的痛击连起来"
            ],
            "body": [
              "At the reward screen, the assistant recommended the middle card, Sword Boomerang. Its reasoning referred back to Bash. With three energy I could play Bash first to apply Vulnerable, then spend the last energy on Sword Boomerang. It also pointed out the drawback of random targeting against several enemies.",
              "三选一时，助手推荐了中间的飞剑回旋镖。理由接上了刚才的牌库：有三点能量时，可以先用痛击施加易伤，再花最后一点打出飞剑回旋镖。回答也提醒我，面对多个敌人时，随机攻击很难集中在想击倒的目标上。"
            ],
            "gallery": [
              {
                "src": "assets/projects/spiresight/rewards.webp",
                "thumbnail": "assets/projects/spiresight/rewards-thumb.webp",
                "width": 1008,
                "height": 608,
                "thumbnailWidth": 680,
                "alt": [
                  "Three reward cards with Sword Boomerang in the middle",
                  "三张奖励牌，中间是飞剑回旋镖"
                ],
                "caption": [
                  "The three choices on screen when I asked for a recommendation.",
                  "我询问选牌建议时，游戏给出的三个选项。"
                ]
              }
            ],
            "demo": {
              "src": "assets/projects/spiresight/shop-advice.mp4",
              "poster": "assets/projects/spiresight/shop-poster.webp",
              "width": 876,
              "height": 568,
              "caption": [
                "The clip opens on the Sword Boomerang answer. At the next shop request, watch the new answer appear line by line in the same chat.",
                "录屏开头保留了飞剑回旋镖的推荐理由。接着我在商店再次提问，可以看到同一聊天窗口里逐步出现新的建议。"
              ]
            }
          },
          {
            "id": "settings",
            "label": [
              "Settings",
              "设置"
            ],
            "title": [
              "What goes into the next request?",
              "下一次追问会带上什么？"
            ],
            "body": [
              "In Providers, I can configure a service and refresh its list of models. In General, I can choose which screenshots accompany a follow-up. With “Latest only”, earlier chat messages keep their text and only the current message can include an image. The deck summary from Inspect still goes into the prompt as text. That lets me ask about a new reward screen while keeping the same deck in context.",
              "我可以在 Providers 里配置服务、刷新可选模型，再到 General 里决定追问时带哪些截图。选「Latest only」时，之前的聊天保留文字，只有本次消息可以附图。Inspect 整理出的牌库摘要仍然以文字放进提示词。这样换到新的奖励画面时，模型既能看眼前的选项，也能参考刚才那副牌。"
            ],
            "gallery": [
              {
                "src": "assets/projects/spiresight/settings-providers.webp",
                "thumbnail": "assets/projects/spiresight/settings-providers.webp",
                "width": 597,
                "height": 397,
                "thumbnailWidth": 597,
                "alt": [
                  "Providers tab with the OpenAI service selected and a Refresh models button",
                  "Providers 页选中了 OpenAI 服务，下方有刷新模型列表的按钮"
                ],
                "caption": [
                  "Each provider has its own settings tab. Refresh models updates the list for the selected service.",
                  "每个模型服务都有独立的设置页。「Refresh models」刷新当前服务的模型列表。"
                ]
              },
              {
                "src": "assets/projects/spiresight/settings-general.webp",
                "thumbnail": "assets/projects/spiresight/settings-general.webp",
                "width": 597,
                "height": 397,
                "thumbnailWidth": 597,
                "alt": [
                  "General tab showing the screenshot hotkey and Latest only follow-up policy",
                  "General 页显示截图快捷键和追问时的 Latest only 选项"
                ],
                "caption": [
                  "The capture shortcut here is Ctrl + Shift + S. The follow-up screenshot policy is the last control in the same window.",
                  "图中设置的截图快捷键是 Ctrl + Shift + S。同一窗口最下面一项控制追问时携带的截图。"
                ]
              }
            ]
          }
        ],
        "kicker": [
          "Gameplay walkthrough",
          "实机演示"
        ]
      },
      "journey": [
        {
          "title": [
            "How I specified request logging",
            "我如何定义请求日志的规格"
          ],
          "body": [
            "To investigate unexpected answers, I specified one log entry per request. The entry records the prompt, request settings and image metadata when the call starts. When it ends, the same entry records the answer or error.",
            "为了排查不符合预期的回答，我要求每次请求对应一条日志。调用开始时，日志记录提示词、请求设置和图像元数据。调用结束后，再在同一条日志中补上回答或错误信息。"
          ]
        },
        {
          "title": [
            "How I checked the streamed response",
            "我如何验收流式回答"
          ],
          "body": [
            "I ran the desktop app and checked its streamed answers against the specification, including whether the response appeared on screen as the model returned it.",
            "我亲自运行桌面应用，把流式回答与规格逐项对照，检查模型返回的内容是否随生成过程逐步显示在屏幕上。"
          ]
        },
        {
          "title": [
            "How I accepted a release",
            "我如何决定是否接受发布"
          ],
          "body": [
            "Before accepting a tagged release, I checked the GitHub Actions results for Ruff linting, mypy type checking and pytest.",
            "接受带版本标签的发布前，我在 GitHub Actions 中查看 Ruff 代码检查、mypy 类型检查和 pytest 测试的结果。"
          ]
        }
      ],
      "sequence": {
        "actors": [
          [
            "Player",
            "玩家"
          ],
          [
            "SpireSight",
            "桌面助手"
          ],
          [
            "Run State",
            "牌库摘要"
          ],
          [
            "Card index",
            "卡牌索引"
          ],
          [
            "Vision model",
            "视觉模型"
          ]
        ],
        "phases": [
          {
            "title": [
              "Before the question · Inspect the deck",
              "提问之前 · 用 Inspect 记录牌库"
            ],
            "messages": [
              {
                "from": 0,
                "to": 1,
                "label": [
                  "Capture the deck screen and finish Inspect.",
                  "捕获牌库画面，完成 Inspect。"
                ]
              },
              {
                "from": 1,
                "to": 4,
                "label": [
                  "Send the captured frames and the JSON extraction instructions.",
                  "发送牌库截图和 JSON 提取指令。"
                ]
              },
              {
                "from": 4,
                "to": 1,
                "label": [
                  "Return card names, counts, relics and an assessment of the deck.",
                  "返回牌名、数量、遗物和牌库评估。"
                ]
              },
              {
                "from": 1,
                "to": 2,
                "label": [
                  "Validate the JSON and save the current run. Bash is among the key cards.",
                  "校验 JSON，保存本局状态。这副牌的关键牌里有痛击。"
                ]
              }
            ]
          },
          {
            "title": [
              "At the reward screen · Ask for a recommendation",
              "来到奖励界面 · 询问三张牌怎么选"
            ],
            "messages": [
              {
                "from": 0,
                "to": 1,
                "label": [
                  "Click Card Selection Guide with the reward screen open.",
                  "打开奖励界面，点击「选牌建议」。"
                ]
              },
              {
                "from": 1,
                "to": 2,
                "label": [
                  "Read the most recent Inspect summary, if available.",
                  "读取最近一次 Inspect 保存的本局摘要（如有）。"
                ]
              },
              {
                "from": 2,
                "to": 1,
                "label": [
                  "Supply the known deck as text alongside the strategy instructions.",
                  "把已知牌库作为文字上下文附在策略指令后。"
                ]
              },
              {
                "from": 1,
                "to": 3,
                "label": [
                  "Optional lookup: match the question text against local card data.",
                  "可选检索：用本轮问题的文字匹配本地卡牌资料。"
                ]
              },
              {
                "from": 3,
                "to": 1,
                "label": [
                  "On a match, add card facts and their source. Otherwise continue without them.",
                  "命中时附上卡牌资料和出处；未命中则继续请求。"
                ]
              },
              {
                "from": 1,
                "to": 4,
                "label": [
                  "The provider adapter sends the instructions, available context, question and reward screenshot.",
                  "服务适配器发送策略指令、已有上下文、本轮问题和奖励截图。"
                ]
              },
              {
                "from": 4,
                "to": 1,
                "label": [
                  "Stream the recommendation and its reasons in text fragments.",
                  "逐段返回推荐和理由。"
                ]
              },
              {
                "from": 1,
                "to": 0,
                "label": [
                  "Display each fragment. In this run: play Bash, then Sword Boomerang; its random targeting matters against groups.",
                  "收到一段就显示一段。这局的建议是先打痛击，再用飞剑回旋镖；遇到多个敌人时要考虑随机目标。"
                ]
              }
            ]
          }
        ]
      },
      "prompts": [
        {
          "title": [
            "Inspect · read the deck",
            "Inspect · 读牌库"
          ],
          "why": [
            "Overlapping screenshots can show the same card twice. The extraction rules explicitly address duplicates and require JSON that the app can validate before saving the run state.",
            "滚动截图可能两次拍到同一张牌。提取指令要求处理重叠，按固定 JSON 格式输出，让应用在保存本局状态前先校验。"
          ],
          "original": "You are a Slay the Spire II run-state extractor. Look at the\nscreenshot and output a single JSON object matching this schema:\n\n{\n  \"cards\":  [{\"name\": str, \"count\": int, \"rarity\": str,\n              \"usefulness\": str, \"note\": str}],\n  \"relics\": [{\"name\": str, \"synergy_tags\": [str]}],\n  \"potions\": [str],\n  \"archetype_candidates\":\n            [{\"name\": str, \"confidence\": str, \"rationale\": str}],\n  \"overall_eval\": str,\n  \"inspected_at\": \"ISO-8601 timestamp\"\n}\n\nYou will receive one or more screenshots of the deck view, possibly\nwith overlap from the player scrolling. Treat them as views of the\nsame deck — a card visible in multiple frames is the same card and\nmust be counted exactly once. Aggregate the full deck from all\nframes before emitting the JSON.\n\nRules:\n- rarity in {\"starter\", \"common\", \"uncommon\", \"rare\"}.\n- usefulness in {\"skip\", \"situational\", \"good\", \"key\"}. Judge each\n  card in the context of the candidate archetypes, not in absolute\n  terms.\n- confidence in {\"low\", \"medium\", \"high\"}.\n- archetype_candidates: 1-3 entries, highest confidence first.\n- overall_eval: 2-3 sentences. Diagnosis only - no advice.\n- \"note\" is one short sentence or \"\".\n- Output JSON only, no prose, no markdown fence."
        },
        {
          "title": [
            "Strategy · give a recommendation",
            "策略 · 给建议"
          ],
          "why": [
            "All four buttons use this system prompt. It asks for a recommendation first, up to three supporting points, and risks or uncertainty. Those are reasons the player can check; the template does not ask for a private step-by-step reasoning trace.",
            "四个快捷按钮共用这段系统指令。先给一句建议，再给最多三条理由，并指出风险和不确定之处。玩家可以拿这些理由对照牌面；模板没有要求模型输出逐步的内部思维链。"
          ],
          "original": "You are an expert Slay the Spire II strategist. You analyze game\nscreenshots and provide concise, actionable advice.\n\nConventions:\n- Lead with the recommendation in one sentence.\n- Justify in <= 3 bullet points.\n- Call out risks explicitly.\n- When uncertain, say so.\n\nPriorities, in order: immediate threats, long-run deck health,\nenergy/economy curves.\n\nIf a \"## Current Run Context\" section is appended below, use it to\nbias your advice toward the player's existing archetype direction\nand known deck contents. Do not contradict it unless the\nscreenshot proves the context stale."
        },
        {
          "title": [
            "Card Selection Guide",
            "选牌建议"
          ],
          "why": [
            "The reward screenshot supplies the choices. Extra text can name a card for the local lookup.",
            "奖励截图给出候选项，补充文字里写出的卡名还可用于本地检索。"
          ],
          "original": "Help me choose between the offered cards. {custom_text}\n请帮我选择卡牌。{custom_text}"
        },
        {
          "title": [
            "Combat Strategy",
            "战斗策略"
          ],
          "why": [
            "The question limits the recommendation to the current turn.",
            "把决策范围限定在眼前这个回合。"
          ],
          "original": "What's the best play this turn? {custom_text}\n本回合最佳出牌是什么?{custom_text}"
        },
        {
          "title": [
            "Pathfinding",
            "地图选路"
          ],
          "why": [
            "The question asks for a route and the reason for taking it.",
            "同时索要路线和选择理由，方便对照地图。"
          ],
          "original": "Which path should I take and why? {custom_text}\n应该选哪条路线?为什么?{custom_text}"
        },
        {
          "title": [
            "Relic Analysis",
            "遗物评估"
          ],
          "why": [
            "This directs the shared strategy prompt toward the relic on offer.",
            "让共用的策略指令聚焦当前可选的遗物。"
          ],
          "original": "Evaluate this relic offering. {custom_text}\n评估这个遗物。{custom_text}"
        },
        {
          "title": [
            "Freeform · first message",
            "自由提问 · 第一条消息"
          ],
          "why": [
            "For an empty conversation, the instructions ground the answer in the question and attached image and ask the model to flag missing information.",
            "会话为空时，用问题和所附截图确定回答范围，信息不足时明确指出。"
          ],
          "original": "You are a Slay the Spire 2 strategy assistant. Answer the user's question using their message and any screenshot they provide. Do not refer to prior conversation unless messages are included in the request. If you lack information needed to answer well, say so explicitly rather than guessing."
        },
        {
          "title": [
            "Follow-up · existing conversation",
            "追问 · 已有对话"
          ],
          "why": [
            "This is the base instruction for a typed follow-up. The runner also appends the current run summary when one is available.",
            "这是手动追问的基础指令。如果已经做过 Inspect 且摘要仍在，调用层还会把当前牌库摘要追加在它后面。"
          ],
          "original": "You are continuing a previous conversation. The user is asking a follow-up question without re-attaching the structured run state (cards, relics, potions). Rely on prior assistant messages for game-state context. If the user asks something that requires information you cannot infer from the conversation history, say so explicitly rather than guessing."
        }
      ],
      "architecture": [
        {
          "title": [
            "One request interface",
            "一次请求怎样抵达模型"
          ],
          "body": [
            "A Python runner assembles the instructions, messages and optional screenshots. The selected provider adapter translates them into the OpenAI, Anthropic or Gemini API format. Each returns text increments through the same stream interface, so the chat window can display them as they arrive.",
            "Python 调用层组装指令、消息和可选截图，再由所选服务的适配器转换为 OpenAI、Anthropic 或 Gemini 的 API 格式。各家返回的文字片段通过同一个流式接口交给聊天窗口，收到一段就显示一段。"
          ]
        },
        {
          "title": [
            "Typing a follow-up",
            "在聊天框里追问"
          ],
          "body": [
            "The app keeps an ordered list of user and assistant messages in memory. A typed follow-up sends all the text in the current conversation plus the new question. Clearing the conversation starts a fresh list. Image retention has its own setting: Latest only strips images from earlier turns; the current turn can carry a fresh capture or reuse the last screenshot.",
            "应用在内存里按顺序保存用户消息和助手回答。手动追问时，会把当前会话的全部文字连同新问题一起发送；清空对话后重新记录。图片单独处理：在 Latest only 下，历史消息只留文字，本轮可以附上新截图，也可以复用上一张。"
          ]
        },
        {
          "title": [
            "Pressing a quick action",
            "点击快捷操作"
          ],
          "body": [
            "A quick action sends the shared strategy instructions, the action’s question, any extra text and the optional screenshot. An available Inspect summary is appended to the system instructions. The request log snapshot can include earlier chat turns; the provider call for the button sends only the current user message.",
            "快捷按钮使用共用的策略指令，配上该按钮的问题、用户补充的文字和可选截图。已有的 Inspect 牌库摘要会追加到系统指令。请求日志的快照可以包含旧对话；按钮实际发给服务商的用户消息只有本轮这一条。"
          ]
        },
        {
          "title": [
            "Where card facts come from",
            "选牌时去哪里查卡牌资料"
          ],
          "body": [
            "Card Selection can search a local index of Slay the Spire 2 card facts cached from wiki.gg. It searches the request text by name, alias, fuzzy match and keyword, returning up to five hits within a 1,800-character context budget. A hit supplies facts such as cost, effect, upgrade and source. Without a hit the request proceeds. The run footage alone cannot tell us whether a lookup matched.",
            "选牌按钮可以查询本地卡牌索引，资料来自 wiki.gg 的《杀戮尖塔 2》卡牌页面。它用请求文字匹配卡名、别名、近似名称和关键词，最多取五条，附加文本上限为 1,800 个字符。命中后可补充费用、效果、升级说明和出处；没有命中也会继续请求。仅凭这段实机画面无法判断当时是否命中了索引。"
          ]
        }
      ],
      "sectionOrder": [
        "process",
        "architecture",
        "sequence",
        "prompts",
        "background",
        "journey",
        "resources"
      ],
      "keywords": [
        "vision LLM",
        "OpenAI",
        "Anthropic",
        "Gemini",
        "request logs",
        "Claude Code",
        "Cursor",
        "视觉模型",
        "截图",
        "请求日志"
      ],
      "links": [
        {
          "label": [
            "SpireSight source on GitHub",
            "在 GitHub 查看 SpireSight 源码"
          ],
          "url": "https://github.com/JarrettChen217/SpireSight"
        },
        {
          "label": [
            "Original system prompts",
            "系统提示词原文"
          ],
          "url": "https://github.com/JarrettChen217/SpireSight/blob/ac364e3ae565d2b61663ecc6eb6e192d5b24b08c/prompts/system_prompts.yaml"
        },
        {
          "label": [
            "Request assembly",
            "请求组装源码"
          ],
          "url": "https://github.com/JarrettChen217/SpireSight/blob/ac364e3ae565d2b61663ecc6eb6e192d5b24b08c/src/spiresight/core/runner.py"
        },
        {
          "label": [
            "Local card index and sources",
            "本地卡牌索引与资料来源"
          ],
          "url": "https://github.com/JarrettChen217/SpireSight/blob/ac364e3ae565d2b61663ecc6eb6e192d5b24b08c/data/sts2_cards/metadata.json"
        }
      ]
    },
    {
      "id": "berry-street",
      "name": [
        "Berry Street Teachers App",
        "Berry Street Teachers App（教师应用设计）"
      ],
      "date": [
        "Feb – Aug 2025",
        "2025年2–8月"
      ],
      "region": "au",
      "type": "team",
      "tech": "Requirements engineering, Agile/Scrum, Figma",
      "summary": [
        "Requirements and interaction design for an iPad-oriented education application.",
        "面向 iPad 教育应用的需求分析与交互设计。"
      ],
      "background": [
        "This university–client collaboration was grounded in Trauma-Informed Positive Education (TIPE), a strengths-based approach that supports students’ regulation, relationships, wellbeing and engagement with learning. Students affected by stress or adversity may find it difficult to identify or communicate how they feel and whether they are ready to learn. Our project therefore explored a simple, non-judgemental digital check-in through which students could express their current readiness, while giving teachers a clearer view of the support their class might need.",
        "这是一个以 Trauma-Informed Positive Education（TIPE，创伤知情积极教育）为背景的大学客户合作项目。TIPE 是一种以优势为基础的教育方法，关注学生的情绪调节、人际关系、身心健康与学习参与。受到压力或不利经历影响的学生，有时难以及时识别和表达自己的感受，以及自己是否已经准备好进入学习状态。因此，本项目探索了一种简单且非评判性的数字签到方式，让学生表达当下的学习准备度，同时帮助教师更清楚地了解班级可能需要的支持。"
      ],
      "work": [],
      "context": [
        "University of Melbourne",
        "墨尔本大学"
      ],
      "course": "SWEN90009 / SWEN90014",
      "logo": {
        "src": "assets/projects/berry-street/wombat-mark.webp",
        "width": 380,
        "height": 236,
        "alt": [
          "Wombat team mark",
          "Wombat 团队标识"
        ]
      },
      "backgroundLink": {
        "label": [
          "Learn about the TIPE approach",
          "了解 TIPE 教育方法"
        ],
        "url": "https://pursuit.unimelb.edu.au/articles/Trauma-follows-children-into-the-classroom.-A-new-teaching-model-is-changing-that"
      },
      "process": {
        "heading": [
          "From discovery to validation",
          "从需求发现到方案验证"
        ],
        "intro": [
          "The project moved through five connected stages. Each stage turned client context and user feedback into a more focused, testable design decision.",
          "项目沿着五个彼此衔接的阶段推进；每一阶段都把客户背景与用户反馈进一步转化为更聚焦、可验证的设计决策。"
        ],
        "stages": [
          {
            "id": "discover",
            "label": [
              "Discover",
              "探索"
            ],
            "title": [
              "Start with the classroom need",
              "从真实课堂需求出发"
            ],
            "body": [
              "Early client conversations established the central need: a private, low-pressure way for students to communicate readiness to learn, paired with a teacher view that reveals class-level patterns without making the interaction difficult to use.",
              "前期客户交流明确了核心需求：学生需要一种私密、低压力的方式表达自己的学习准备度；教师则需要看到班级层面的趋势，同时整个交互必须保持简单易用。"
            ],
            "contribution": [
              "As Scrum Master, I coordinated discussions and sprint activities and helped turn client priorities into requirements the team could track.",
              "作为 Scrum Master，我协调讨论与冲刺活动，并协助把客户重点转化为团队可持续跟踪的需求。"
            ],
            "findings": [
              [
                "Student check-ins should feel private and non-judgemental.",
                "学生签到应当保持私密且不带评判。"
              ],
              [
                "The interface needed to work for teachers with different levels of technical confidence.",
                "界面需要适应不同技术熟练度的教师。"
              ],
              [
                "Teachers needed both individual signals and class-level trends.",
                "教师既需要个体提示，也需要班级整体趋势。"
              ]
            ],
            "gallery": [
              {
                "src": "assets/projects/berry-street/goal-model-1600.webp",
                "thumbnail": "assets/projects/berry-street/goal-model-800.webp",
                "width": 1600,
                "height": 368,
                "thumbnailWidth": 800,
                "alt": [
                  "Goal model connecting stakeholder roles with functional and emotional goals",
                  "关联利益相关方角色、功能目标与情感目标的目标模型"
                ],
                "caption": [
                  "The goal model connects students, teachers, school administrators and support teams with the functions and experiences the product should support.",
                  "目标模型将学生、教师、学校管理者与支持团队关联到产品应支持的功能与体验目标。"
                ]
              }
            ]
          },
          {
            "id": "define",
            "label": [
              "Define",
              "定义"
            ],
            "title": [
              "Translate needs into roles and stories",
              "将需求整理为角色与用户故事"
            ],
            "body": [
              "The team organised the problem around student, teacher and administrator roles, then connected their desired actions and feelings to epics, user stories and sprint tasks. This kept the design grounded in what each person needed to do and experience.",
              "团队围绕学生、教师与管理者三类角色梳理问题，再把他们期望完成的行为与获得的感受对应到 Epic、用户故事和冲刺任务，使设计始终围绕各角色真实的使用目标展开。"
            ],
            "contribution": [
              "I helped organise user stories, acceptance criteria, personas and journey materials so requirements could guide prototype and testing work.",
              "我参与整理用户故事、验收标准、用户画像与旅程材料，使需求能够持续指导原型和测试工作。"
            ],
            "gallery": [
              {
                "src": "assets/projects/berry-street/role-do-be-feel-1600.webp",
                "thumbnail": "assets/projects/berry-street/role-do-be-feel-800.webp",
                "width": 1530,
                "height": 1980,
                "thumbnailWidth": 765,
                "alt": [
                  "Role–Do–Be–Feel model for the student",
                  "面向学生、教师与管理者体验的 Role–Do–Be–Feel 模型"
                ],
                "caption": [
                  "Role–Do–Be–Feel connected stakeholder actions with the qualities and feelings the interface should support.",
                  "Role–Do–Be–Feel 模型将不同角色的行为，与界面应传达的特质和感受联系起来。"
                ]
              },
              {
                "src": "assets/projects/berry-street/user-story-map-1600.webp",
                "thumbnail": "assets/projects/berry-street/user-story-map-800.webp",
                "width": 1600,
                "height": 1132,
                "thumbnailWidth": 800,
                "alt": [
                  "User story map arranging epics",
                  "按 Epic、用户故事与冲刺任务组织的用户故事地图"
                ],
                "caption": [
                  "The story map traces broad activities into prioritised work across three sprints.",
                  "用户故事地图把整体活动拆解为跨三个冲刺逐步推进的优先任务。"
                ]
              }
            ]
          },
          {
            "id": "prototype",
            "label": [
              "Prototype",
              "原型"
            ],
            "title": [
              "Make the core flows tangible",
              "把核心流程变成可讨论的原型"
            ],
            "body": [
              "Low-fidelity screens made the student check-in and teacher dashboard concrete enough to review. The deliberately rough presentation kept attention on navigation, wording and information hierarchy before visual polish.",
              "低保真页面把学生签到与教师仪表盘转化为可直接评审的流程。刻意保留的粗略视觉，让讨论先集中在导航、文案与信息层级，而不是过早进入视觉润色。"
            ],
            "contribution": [
              "I contributed to prototype direction and privacy-related design discussions, helping prepare the student and teacher flows for usability testing.",
              "我参与原型方向与隐私相关的设计讨论，并协助准备学生端和教师端流程进入可用性测试。"
            ],
            "gallery": [
              {
                "src": "assets/projects/berry-street/lofi-check-in-1600.webp",
                "thumbnail": "assets/projects/berry-street/lofi-check-in-800.webp",
                "width": 1600,
                "height": 1104,
                "thumbnailWidth": 800,
                "alt": [
                  "Low-fidelity student readiness check-in screen",
                  "学生学习准备度签到的低保真页面"
                ],
                "caption": [
                  "An early check-in explored how a primary-school student could report readiness with a single selection.",
                  "早期签到页面探索了小学生通过一次选择表达学习准备度的方式。"
                ]
              },
              {
                "src": "assets/projects/berry-street/lofi-dashboard-1600.webp",
                "thumbnail": "assets/projects/berry-street/lofi-dashboard-800.webp",
                "width": 1600,
                "height": 1104,
                "thumbnailWidth": 800,
                "alt": [
                  "Low-fidelity teacher classroom readiness dashboard",
                  "教师班级学习准备度仪表盘的低保真页面"
                ],
                "caption": [
                  "The initial dashboard brought response counts, a chart, trend history and a notice area into one teacher view.",
                  "初版仪表盘将回答数量、图表、历史趋势与提示区域整合到同一个教师视图中。"
                ]
              }
            ]
          },
          {
            "id": "test-and-learn",
            "label": [
              "Test & learn",
              "测试与学习"
            ],
            "title": [
              "Observe where the design caused hesitation",
              "观察设计中引发犹豫的地方"
            ],
            "body": [
              "During the 7 May usability session, the client worked through student and teacher tasks while the team recorded points of confidence and confusion. The session exposed which parts of the dashboard needed clearer visual and verbal cues.",
              "在 5 月 7 日的可用性测试中，客户依次完成学生端与教师端任务，团队记录顺畅之处及产生困惑的环节。这次测试明确指出了仪表盘在视觉和文字提示上需要改进的部分。"
            ],
            "contribution": [
              "I facilitated the low-fidelity usability session and helped connect the observations to the next iteration.",
              "我主持了这次低保真可用性测试，并协助把观察结果衔接到下一轮迭代。"
            ],
            "findings": [
              [
                "The dashboard contained too much competing information at once.",
                "仪表盘同时呈现的信息过多，视觉焦点不够清晰。"
              ],
              [
                "Readiness scales and response counts were easy to confuse.",
                "学习准备度等级与回答数量容易产生混淆。"
              ],
              [
                "Trend labels needed clearer wording and context.",
                "趋势图标签需要更明确的文案和语境。"
              ]
            ],
            "gallery": [
              {
                "src": "assets/projects/berry-street/usability-dashboard-test-1600.webp",
                "thumbnail": "assets/projects/berry-street/usability-dashboard-test-800.webp",
                "width": 1600,
                "height": 1280,
                "thumbnailWidth": 800,
                "alt": [
                  "Privacy-cropped frame from the teacher dashboard usability task",
                  "隐私裁切后的教师仪表盘可用性测试画面"
                ],
                "caption": [
                  "A privacy-cropped session frame retains the tested dashboard and task context while excluding participant video feeds.",
                  "经过隐私裁切的测试画面保留了被测试的仪表盘与任务场景，并移除了参与者的视频画面。"
                ]
              },
              {
                "src": "assets/projects/berry-street/usability-planning-1600.webp",
                "thumbnail": "assets/projects/berry-street/usability-planning-800.webp",
                "width": 1600,
                "height": 1200,
                "thumbnailWidth": 800,
                "alt": [
                  "Whiteboard mapping student and teacher usability tasks to prototype refinements",
                  "梳理学生及教师可用性任务与原型改进的白板"
                ],
                "caption": [
                  "The team linked student and teacher usability tasks to action items for the next prototype iteration.",
                  "团队把学生端与教师端的测试任务衔接到下一轮原型的行动项。"
                ]
              }
            ]
          },
          {
            "id": "refine-and-validate",
            "label": [
              "Refine & validate",
              "改进与验证"
            ],
            "title": [
              "Turn feedback into a clearer handover",
              "将反馈转化为更清晰的交付方案"
            ],
            "body": [
              "The revised dashboard removed the wellbeing score, clarified labels and added a bar-chart option alongside the doughnut view. In the final client walkthrough, the histogram was considered easier to read, the three-option student scale suited primary users, and the central workflow was accepted for handover.",
              "改进后的仪表盘移除了 wellbeing score，明确了标签，并在环形图之外增加柱状图选项。最终客户演示中，柱状图被认为更易阅读，三个选项的学生签到方式也更适合小学生，核心流程获得认可并进入交接。"
            ],
            "contribution": [
              "I helped carry usability findings into the refinement work and, as Scrum Master, coordinated requirements, testing and handover activities across the sprint.",
              "我协助把可用性测试结论落实到改进工作中，并以 Scrum Master 身份协调冲刺中的需求、测试与交接活动。"
            ],
            "findings": [
              [
                "A simpler three-option check-in better matched primary-school use.",
                "更简洁的三个选项更符合小学阶段的使用场景。"
              ],
              [
                "The bar chart made the response distribution easier to compare.",
                "柱状图让回答分布更容易比较。"
              ],
              [
                "Further reduction of visual clutter remained an accessibility opportunity.",
                "继续减少视觉干扰仍是后续无障碍优化方向。"
              ]
            ],
            "gallery": [
              {
                "src": "assets/projects/berry-street/hifi-dashboard-1600.webp",
                "thumbnail": "assets/projects/berry-street/hifi-dashboard-800.webp",
                "width": 1600,
                "height": 1104,
                "thumbnailWidth": 800,
                "alt": [
                  "Refined high-fidelity classroom readiness dashboard",
                  "改进后的高保真班级学习准备度仪表盘"
                ],
                "caption": [
                  "The high-fidelity dashboard uses clearer labels, a reduced readiness scale and a more approachable visual system.",
                  "高保真仪表盘采用更明确的标签、更精简的准备度等级与更亲和的视觉系统。"
                ]
              },
              {
                "src": "assets/projects/berry-street/team-with-max-1600.webp",
                "thumbnail": "assets/projects/berry-street/team-with-max-800.webp",
                "width": 1600,
                "height": 1067,
                "thumbnailWidth": 800,
                "alt": [
                  "Berry Street project team with supervisor Max",
                  "Berry Street 项目团队与导师 Max 的合照"
                ],
                "caption": [
                  "The Wombat team with our supervisor Max.",
                  "Wombat 团队与导师 Max 合影。"
                ]
              }
            ],
            "demo": {
              "src": "assets/projects/berry-street/dashboard-demo.mp4",
              "poster": "assets/projects/berry-street/dashboard-poster.webp",
              "width": 1440,
              "height": 1044,
              "caption": [
                "The refined prototype switches between doughnut and bar charts within an enlarged classroom readiness view.",
                "改进后的交互原型可在放大的班级学习准备度视图中切换环形图与柱状图。"
              ]
            }
          }
        ]
      },
      "team": [
        "Team025 Wombat",
        "Team025 Wombat"
      ],
      "members": [
        {
          "name": [
            "Ziyu Wang",
            "Ziyu Wang"
          ],
          "url": "https://github.com/Lafinoon"
        },
        {
          "name": [
            "Hao Chen",
            "Hao Chen"
          ],
          "url": "https://github.com/JarrettChen217"
        },
        {
          "name": [
            "Zikun Qiu",
            "Zikun Qiu"
          ],
          "url": "https://github.com/MLTqy1234"
        },
        {
          "name": [
            "Gaoyongle Zhang",
            "Gaoyongle Zhang"
          ],
          "url": "https://github.com/XinMoZ"
        },
        {
          "name": [
            "Junhao Zhu",
            "Junhao Zhu"
          ],
          "url": "https://github.com/junhaozhu1"
        }
      ],
      "keywords": [
        "leadership",
        "design",
        "UX",
        "需求",
        "团队协作"
      ]
    },
    {
      "id": "avl-visualisation",
      "name": [
        "Algorithms in Action — AVL Trees",
        "Algorithms in Action（AVL 树可视化）"
      ],
      "date": [
        "Aug – Oct 2024",
        "2024年8–10月"
      ],
      "region": "au",
      "type": "team",
      "tech": "React, JavaScript, AVL trees",
      "summary": [
        "Visualising AVL insertion and rebalancing in an algorithm teaching platform.",
        "在算法教学平台中可视化 AVL 插入与平衡调整。"
      ],
      "background": [
        "The project extends an existing binary-search-tree teaching module with AVL behaviour, animated rotations, and step-by-step pseudocode playback.",
        "项目在已有二叉搜索树教学模块上扩展 AVL 行为、旋转动画及分步伪代码回放。"
      ],
      "work": [
        [
          "Contributed to the AVL insertion controller and recursive pseudocode as part of the algorithm programming pair.",
          "作为算法编程结对成员，参与 AVL 插入控制器与递归伪代码开发。"
        ],
        [
          "Collaborated on step-by-step rotation animations and the integration between algorithm logic and the visual interface.",
          "协作实现分步旋转动画，衔接算法逻辑与可视化界面。"
        ],
        [
          "Served as Scrum Master and corrected recursive playback navigation behaviour.",
          "担任 Scrum Master，并修复递归回放导航行为。"
        ]
      ],
      "context": [
        "University of Melbourne",
        "墨尔本大学"
      ],
      "course": "COMP30022",
      "logo": {
        "src": "assets/projects/avl-visualisation/aia-mark.webp",
        "width": 300,
        "height": 300,
        "alt": [
          "Algorithms in Action project mark",
          "Algorithms in Action 项目标识"
        ]
      },
      "journey": [
        {
          "title": [
            "Bringing AVL rotations into view",
            "让 AVL 旋转过程可见"
          ],
          "body": [
            "Working with a teammate, I implemented intermediate rotation steps in the controller so learners could follow how nodes move during rebalancing. We traced the algorithm and visual state together to connect the rotation sequence with the teaching interface. This contributed to the team's AVL extension of the existing binary-search-tree module.",
            "我与队友一起在控制器中实现旋转的中间步骤，让学习者能够跟随节点移动，理解重新平衡的过程。我们共同梳理算法与图形状态，将旋转流程连接到教学界面，完成团队在原有二叉搜索树模块上的一部分 AVL 扩展。"
          ]
        },
        {
          "title": [
            "Supporting recursive step-by-step playback",
            "完善递归算法的分步回放"
          ],
          "body": [
            "I resolved a chunk-depth navigation issue introduced when the algorithm was adapted to recursive pseudocode, supporting step-by-step exploration of the algorithm. The work involved tracing recursion depth and checking navigation through folded code. Alongside implementation, I coordinated weekly progress as Scrum Master and helped turn client feedback into team tasks.",
            "在算法适配递归伪代码的过程中，我解决了 chunk 深度导致的导航问题，支持算法的分步探索。实现时追踪递归层级，并检查折叠代码中的导航行为。同时，我作为 Scrum Master 协调每周进展，协助将客户反馈转化为团队任务。"
          ]
        },
        {
          "title": [
            "A traceable route from tasks to delivery",
            "从任务到交付的可追踪流程"
          ],
          "body": [
            "The team used Confluence for requirements, sprint reports and handover notes, while Jira linked implementation tasks to commits and deployment status. Separate stable and development previews supported client reviews. Controller tests checked tree outputs across rotation cases, and the handover documented the interfaces needed for continued development.",
            "团队使用 Confluence 整理需求、冲刺报告和交接说明，通过 Jira 将实现任务关联到提交与部署状态；稳定版和开发版预览支持客户评审。控制器测试检查不同旋转场景下的树输出，交接文档则记录后续开发所需的接口。"
          ]
        },
        {
          "title": [
            "From the course project to Algorithms in Action",
            "从课程项目到 Algorithms in Action"
          ],
          "body": [
            "Our team's AVL changes were merged into Algorithms in Action. Later maintainers rewrote parts of the module in 2025. The team repository records our course work, and the live demo shows the version maintained upstream.",
            "我们团队的 AVL 改动已合入 Algorithms in Action。2025 年，后续维护者重写了部分模块。小组仓库保留了课程期间的工作记录，在线演示展示的是上游维护的版本。"
          ]
        }
      ],
      "architecture": [
        {
          "title": [
            "Controller & pseudocode",
            "控制器与伪代码"
          ],
          "body": [
            "The insertion controller expresses the algorithm as an ordered sequence, with bookmarks linking execution to the displayed recursive pseudocode.",
            "插入控制器将算法组织成有序步骤，通过书签将执行过程关联到界面中的递归伪代码。"
          ]
        },
        {
          "title": [
            "Chunker playback",
            "Chunker 分步播放"
          ],
          "body": [
            "Each playback step triggers its scheduled actions, coordinating code highlighting with changes to the tree state.",
            "每个播放步骤触发对应动作，将代码高亮与树状态变化协调起来。"
          ]
        },
        {
          "title": [
            "GraphTracer & renderer",
            "GraphTracer 与图形渲染"
          ],
          "body": [
            "Extensions to the existing visual framework present node positions, heights, balance information and intermediate rotation states.",
            "在已有可视化框架上扩展节点位置、高度、平衡信息与旋转中间状态的呈现。"
          ]
        }
      ],
      "gallery": [
        {
          "src": "assets/projects/avl-visualisation/jira-algorithm-tasks-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/jira-algorithm-tasks-800.webp",
          "width": 778,
          "height": 472,
          "thumbnailWidth": 778,
          "group": "engineering",
          "alt": [
            "Jira task list for AVL algorithm and pseudocode development",
            "AVL 算法与伪代码开发的 Jira 任务列表"
          ],
          "caption": [
            "Jira records connect algorithm and pseudocode work to task ownership and status, including code folding, rotation updates and integration refinements.",
            "Jira 记录将算法与伪代码开发关联到负责人和任务状态，涵盖代码折叠、旋转更新与集成完善。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/avl-interface-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/avl-interface-800.webp",
          "width": 1600,
          "height": 793,
          "thumbnailWidth": 800,
          "group": "product",
          "alt": [
            "AVL insertion interface with tree, controls and pseudocode",
            "AVL 插入界面：树图、播放控制与伪代码"
          ],
          "caption": [
            "The delivered AVL module brings the input sequence, tree state and recursive pseudocode into one interactive view.",
            "交付的 AVL 模块在同一交互界面中呈现输入序列、树状态与递归伪代码。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/avl-visual-design-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/avl-visual-design-800.webp",
          "width": 1600,
          "height": 625,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Annotated AVL visual design",
            "带标注的 AVL 可视化设计"
          ],
          "caption": [
            "Design annotations from the final report: node heights, rotation labels, balance information and the active subtree.",
            "最终报告中的设计标注：节点高度、旋转标签、平衡信息与当前子树。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/issue-deployment-tracking-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/issue-deployment-tracking-800.webp",
          "width": 1022,
          "height": 570,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Jira issue and deployment tracking",
            "Jira 任务与部署跟踪"
          ],
          "caption": [
            "A project tracking snapshot linking an algorithm task to its deployment status.",
            "项目跟踪记录：将算法任务与对应部署状态关联。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/team-presentation-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/team-presentation-800.webp",
          "width": 1600,
          "height": 1200,
          "thumbnailWidth": 800,
          "group": "team",
          "alt": [
            "Static Sound group photo at the AVL presentation",
            "AVL 展示现场的 Static Sound 合照"
          ],
          "caption": [
            "Static Sound at the AVL project presentation.",
            "Static Sound 团队的 AVL 项目展示合照。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/collaborative-workshop-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/collaborative-workshop-800.webp",
          "width": 1600,
          "height": 1067,
          "thumbnailWidth": 800,
          "group": "team",
          "alt": [
            "IT Project workshop around a laptop",
            "IT Project 课程中围绕电脑协作的场景"
          ],
          "caption": [
            "Working together during IT Project.",
            "IT Project 课程中的协作记录。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/static-sound-team-shirt-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/static-sound-team-shirt-800.webp",
          "width": 1067,
          "height": 1600,
          "thumbnailWidth": 534,
          "group": "team",
          "alt": [
            "Static Sound project T-shirt",
            "Static Sound 项目队服"
          ],
          "caption": [
            "The team's Static Sound identity, beyond the code.",
            "代码之外的团队印记：Static Sound 队服。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/workshop-discussion-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/workshop-discussion-800.webp",
          "width": 1600,
          "height": 1067,
          "thumbnailWidth": 800,
          "group": "team",
          "alt": [
            "Discussion during an IT Project workshop",
            "IT Project 课程讨论现场"
          ],
          "caption": [
            "A moment from the project workshop.",
            "项目课程中的一个讨论瞬间。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/workshop-workstation-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/workshop-workstation-800.webp",
          "width": 1600,
          "height": 1067,
          "thumbnailWidth": 800,
          "group": "team",
          "alt": [
            "IT Project workstation",
            "IT Project 项目工作台"
          ],
          "caption": [
            "At the project workstation.",
            "项目工作台前的记录。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/avl-module-whiteboard-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/avl-module-whiteboard-800.webp",
          "width": 1600,
          "height": 1200,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Whiteboard mapping AVL controller, animation and pseudocode",
            "AVL 控制器、动画与伪代码的白板拆解"
          ],
          "caption": [
            "A working sketch connects recursive depth, rotation animation, node height and function information to the main AVL modules.",
            "白板草图将递归深度、旋转动画、节点高度与函数信息关联到 AVL 的主要模块。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/sprint-presentation-whiteboard-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/sprint-presentation-whiteboard-800.webp",
          "width": 1600,
          "height": 1200,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Whiteboard plan for sprint reviews and the project presentation",
            "冲刺回顾与项目演示规划白板"
          ],
          "caption": [
            "Planning the project story across three sprints, with collaboration tools, implementation work and presentation responsibilities.",
            "围绕三轮冲刺梳理项目展示，组织协作工具、实现工作与演示分工。"
          ]
        },
        {
          "src": "assets/projects/avl-visualisation/team-dinner-1600.webp",
          "thumbnail": "assets/projects/avl-visualisation/team-dinner-800.webp",
          "width": 1600,
          "height": 1200,
          "thumbnailWidth": 800,
          "group": "team",
          "alt": [
            "Project team sharing a meal",
            "项目团队聚餐合照"
          ],
          "caption": [
            "Time together beyond the project workspace.",
            "项目工作之外的团队相聚。"
          ]
        }
      ],
      "demo": {
        "src": "assets/projects/avl-visualisation/avl-insertion-demo.mp4",
        "poster": "assets/projects/avl-visualisation/avl-insertion-poster.webp",
        "width": 1440,
        "height": 1022,
        "caption": [
          "Watch AVL insertion and rebalancing, with tree rotations and step-by-step pseudocode highlighting.",
          "演示 AVL 节点插入与重新平衡，结合树旋转动画和逐步高亮的伪代码。"
        ]
      },
      "team": [
        "Static Sound",
        "Static Sound"
      ],
      "members": [
        {
          "name": [
            "Hao Chen",
            "Hao Chen"
          ],
          "url": "https://github.com/JarrettChen217"
        },
        {
          "name": [
            "Ziyu Wang",
            "Ziyu Wang"
          ],
          "url": "https://github.com/Lafinoon"
        },
        {
          "name": [
            "Jiayi Sun",
            "Jiayi Sun"
          ],
          "url": "https://github.com/JiayiSun666"
        },
        {
          "name": [
            "Junhao Zhu",
            "Junhao Zhu"
          ],
          "url": "https://github.com/junhaozhu1"
        },
        {
          "name": [
            "Gaoyongle Zhang",
            "Gaoyongle Zhang"
          ],
          "url": "https://github.com/XinMoZ"
        }
      ],
      "keywords": [
        "algorithms",
        "animation",
        "education",
        "算法",
        "可视化"
      ],
      "linkPlacement": "top",
      "links": [
        {
          "label": [
            "Try the AVL animation",
            "体验 AVL 动画"
          ],
          "url": "https://dev-aia.vercel.app/animation/?alg=AVLTree&mode=operations"
        },
        {
          "label": [
            "Course team repository",
            "课程小组仓库"
          ],
          "url": "https://github.com/JarrettChen217/ITP_team025_staticsound/tree/2024_sem2"
        },
        {
          "label": [
            "Algorithms in Action upstream",
            "Algorithms in Action 上游仓库"
          ],
          "url": "https://github.com/algorithms-in-action/algorithms-in-action.github.io"
        }
      ]
    },
    {
      "id": "midas-curse-unity",
      "name": [
        "Midas Curse — Unity Survival Game",
        "Midas Curse（Unity 生存游戏）"
      ],
      "date": [
        "Aug – Nov 2023",
        "2023年8–11月"
      ],
      "region": "au",
      "type": "team",
      "tech": "Unity, C#, ShaderLab, Git",
      "summary": [
        "A third-person maze, combat, and survival game built around a Midas-inspired golden-path mechanic.",
        "以 Midas 神话为灵感、围绕黄金路径机制展开的第三人称迷宫战斗与生存游戏。"
      ],
      "background": [
        "Project 1 established the concept and an initial playable prototype; Project 2 developed the same game into a fuller two-stage experience with a maze, enemies, skills, a shop, visual effects, and a boss encounter. This was my first experience with Unity and the starting point for systematically learning Unity, shader concepts, and game development through practice.",
        "Project 1 建立游戏概念与初步可玩原型，Project 2 则在同一作品上继续开发，形成包含迷宫、敌人、技能、商店、视觉效果与 Boss 战的两阶段体验。这是我第一次接触 Unity，也是我通过实践系统学习 Unity、Shader 概念与游戏开发的起点。"
      ],
      "work": [
        [
          "Implemented and refined player movement and animation integration, including running states and Blend Tree adjustments.",
          "实现并完善玩家移动与动画集成，包括跑步状态及 Blend Tree 调整。"
        ],
        [
          "Worked on player-facing feedback and interaction flows, including health awareness, pause and shop controls, camera sensitivity, and audio behaviour.",
          "参与玩家反馈与交互流程开发，包括生命值提示、暂停与商店控制、镜头灵敏度及音频行为。"
        ],
        [
          "Contributed enemy spawning and animation adjustments, scene integration, and implementation debugging across the later development stage.",
          "在后续开发阶段参与敌人生成与动画调整、场景集成及实现调试。"
        ]
      ],
      "context": [
        "University of Melbourne",
        "墨尔本大学"
      ],
      "course": "COMP30019",
      "mechanics": {
        "heading": [
          "How the game works",
          "游戏机制"
        ],
        "intro": [
          "Every movement rewrites the arena: the golden path left behind can defeat enemies, but stepping onto it again also brings the curse closer to completion.",
          "玩家每一次移动都会重塑战场：身后留下的黄金路径能够击败敌人，但自己再次踏上它，也会让诅咒更接近完成。"
        ],
        "steps": [
          {
            "id": "create-path",
            "title": [
              "Leave a golden path",
              "留下黄金路径"
            ],
            "body": [
              "As the Mage moves through the maze, traversed floor tiles turn into gold. Route choice therefore keeps changing the available safe space and the positions from which later encounters can be approached.",
              "法师在迷宫中移动时，走过的地面会逐格转化为黄金。路线选择因此会持续改变可用的安全空间，以及后续战斗可以展开的位置。"
            ]
          },
          {
            "id": "manage-curse",
            "title": [
              "Manage the curse",
              "控制黄金化风险"
            ],
            "body": [
              "Both the player and enemies are slowed on active gold while their Goldenate meter—the game's measure of the curse—continues to rise. If the player's meter fills, the Mage turns completely to gold and the run ends.",
              "玩家与敌人站在已激活的黄金地面上都会减速，并持续累积 Goldenate（黄金化）数值。玩家的计量条满后，法师会完全黄金化，本局游戏随之结束。"
            ]
          },
          {
            "id": "turn-danger",
            "title": [
              "Turn danger into offence",
              "化陷阱为攻击"
            ],
            "body": [
              "Careful routing can lure enemies onto the same trail. Filling an enemy's Goldenate meter defeats it and awards coins, while crystals gathered in the maze provide another resource for later upgrades.",
              "玩家可以规划路线，将敌人引到同一条黄金路径上；敌人的 Goldenate 条满后即被击败并掉落金币，迷宫中收集的水晶也能为后续升级提供资源。"
            ]
          },
          {
            "id": "reshape-field",
            "title": [
              "Reshape the battlefield",
              "用神器重塑战场"
            ],
            "body": [
              "Two artifact loadouts provide skills that create, remove, or chain-react with golden ground, including area-clearing ultimate abilities. Shop upgrades improve armour, movement speed, skill damage, cooldown, range, and ultimate charging.",
              "两套神器技能可以生成、移除或连锁引爆黄金地面，并通过范围型终极技能清出空间；商店升级涵盖护甲、移动速度、技能伤害、冷却、作用范围与终极技能充能。"
            ]
          }
        ]
      },
      "process": {
        "heading": [
          "Engineering the Midas Curse",
          "构建 Midas Curse 核心机制"
        ],
        "intro": [
          "In 2023, before generative-AI coding assistants were part of our workflow, Cosmic Creators learned through Unity documentation, tutorials, prototypes, code review, and manual debugging. The result was not a single shader trick, but a connected system in which movement, ground state, combat, skills, and visual feedback all respond to the same golden-path mechanic.",
          "2023 年，生成式 AI 编程助手尚未进入我们的开发流程。Cosmic Creators 通过阅读 Unity 文档、研究教程、制作原型、相互审阅代码并手动调试推进开发。最终成果并非单一的 Shader 技巧，而是一套将移动、地面状态、战斗、技能与视觉反馈连接到同一黄金路径机制的系统。"
        ],
        "stages": [
          {
            "id": "concept",
            "label": [
              "Concept",
              "概念"
            ],
            "title": [
              "Turn a myth into a playable rule",
              "把神话转化为可玩的规则"
            ],
            "body": [
              "The team translated the Midas myth into a rule the player could feel: movement turns traversed ground into gold, while that same path becomes a resource, a combat surface, and a growing survival constraint. Project 1 proved the rule in a playable prototype; Project 2 built the wider maze, skill, shop, enemy, and boss loop around it.",
              "团队将 Midas 神话转化为玩家能够直接感受到的规则：移动会把经过的地面变成黄金，而同一条路径既是资源与战斗区域，也会逐渐成为生存限制。Project 1 先以可玩原型验证规则，Project 2 再围绕它扩展迷宫、技能、商店、敌人与 Boss 战循环。"
            ],
            "contribution": [
              "I contributed to early concept and prototype documentation, then worked on player movement, animation integration, interaction feedback, and later scene debugging.",
              "我参与早期概念与原型文档，并在后续开发中负责或参与玩家移动、动画集成、交互反馈及场景调试。"
            ]
          },
          {
            "id": "system-model",
            "label": [
              "System model",
              "系统建模"
            ],
            "title": [
              "Represent the floor as an interactive grid",
              "将地面表示为可交互网格"
            ],
            "body": [
              "The golden ground is a gameplay system rather than a painted trail. GoldManager maps world positions into a two-dimensional grid and uses raycasts to create cells only where valid floor geometry exists. As the player moves, GoldWalk identifies the corresponding cell and activates the tile, giving the rest of the game one consistent spatial model.",
              "黄金地面并不是一条简单绘制的轨迹，而是一套玩法系统。GoldManager 将世界坐标映射到二维网格，并通过射线检测只在有效地面上创建单元格；玩家移动时，GoldWalk 找到对应单元并激活地块，让游戏中的其他机制共享同一套空间模型。"
            ],
            "findings": [
              [
                "World coordinates resolve to stable grid cells.",
                "世界坐标被映射为稳定的网格单元。"
              ],
              [
                "Raycasts prevent gold from appearing off the walkable floor.",
                "射线检测避免黄金出现在不可行走区域。"
              ],
              [
                "Movement becomes the shared input for path",
                "移动成为路径、战斗与技能系统的共同输入。"
              ]
            ]
          },
          {
            "id": "state-logic",
            "label": [
              "State logic",
              "状态逻辑"
            ],
            "title": [
              "Give every gold tile a lifecycle",
              "为每块黄金地面建立生命周期"
            ],
            "body": [
              "Each GoldInfo cell progresses through inactive, expanding, active, and dissolving states. Timers distinguish natural expiry from forced removal, material changes expose the transition visually, and nearby systems can query or remove gold for attacks, particles, and ultimate-charge behaviour. This lifecycle turns a visual trail into reusable game state.",
              "每个 GoldInfo 地块都会依次经历未激活、扩张、激活与消散状态。计时逻辑区分自然到期与强制移除，材质切换把状态变化呈现出来；周边系统还能查询或移除黄金地块，用于攻击、粒子效果与终极技能充能。由此，视觉轨迹被转化为可复用的游戏状态。"
            ],
            "findings": [
              [
                "One tile state drives both rules and visual feedback.",
                "同一地块状态同时驱动玩法规则与视觉反馈。"
              ],
              [
                "Natural and forced dissolves support different interactions.",
                "自然消散与强制移除支持不同交互。"
              ],
              [
                "Range queries connect the path to skills and combat.",
                "范围查询把黄金路径连接到技能与战斗。"
              ]
            ]
          },
          {
            "id": "shader-feedback",
            "label": [
              "Shader feedback",
              "Shader 反馈"
            ],
            "title": [
              "Make system state readable in motion",
              "用 Shader 呈现系统状态"
            ],
            "body": [
              "The team studied documented examples and tutorials, then adapted them to the game's state model. GoldExpanding receives a world-space start point, current time, and expansion speed; comparing travelled distance with elapsed time reveals the gold effect outward from its origin. A separate dissolve treatment and material switching communicate when transformed ground or affected objects leave the active state.",
              "团队先研究文档示例与教程，再把方法适配到游戏的状态模型中。GoldExpanding 接收世界空间起点、当前时间与扩张速度，并比较传播距离和经过时间，让黄金效果从起点向外展开；另一套消散效果与材质切换，则用来表达已转化地面或受影响物体离开激活状态的过程。"
            ],
            "findings": [
              [
                "_StartPos anchors the effect in world space.",
                "_StartPos 将效果锚定在世界空间。"
              ],
              [
                "Time and speed control the visible expansion boundary.",
                "时间与速度共同控制可见的扩张边界。"
              ],
              [
                "Material transitions keep gameplay state legible while moving.",
                "材质过渡让玩家在移动中仍能读懂玩法状态。"
              ]
            ]
          },
          {
            "id": "browser-delivery",
            "label": [
              "Browser delivery",
              "浏览器交付"
            ],
            "title": [
              "Adapt the effect for WebGL",
              "为 WebGL 调整视觉实现"
            ],
            "body": [
              "A geometry-shader experiment produced a stronger local death effect, but the browser target required a WebGL-compatible path. The team therefore retained the underlying dissolve idea while adapting the implementation for the final build, then verified the complete game loop in the exported browser version. The decision kept the visual intent while making the project directly playable online.",
              "几何 Shader 实验在本地实现了更强的死亡效果，但浏览器目标需要兼容 WebGL 的实现路径。团队因此保留消散效果的核心思路，同时为最终构建调整实现，并在导出的浏览器版本中验证完整游戏循环，在保留视觉意图的同时让作品能够直接在线试玩。"
            ],
            "contribution": [
              "I prototyped the geometry-shader enemy-death effect and contributed to later integration and debugging as the team prepared the browser build.",
              "我制作了敌人死亡的几何 Shader 原型，并在团队准备浏览器构建时参与后续集成与调试。"
            ]
          }
        ],
        "badge": {
          "src": "assets/projects/midas-curse-unity/built-by-hand-2023.webp",
          "width": 760,
          "height": 240,
          "alt": [
            "Built by hand in 2023",
            "2023 年手工构建"
          ]
        }
      },
      "journey": [
        {
          "title": [
            "Two stages of one game",
            "同一游戏的两个开发阶段"
          ],
          "body": [
            "Project 1 moved from the Midas-inspired premise to a playable prototype of movement, the golden path, the maze, and survival feedback. Project 2 carried the same foundation into a broader game loop with staged progression, combat, enemies, item upgrades, and a boss encounter.",
            "Project 1 将 Midas 灵感推进为包含移动、黄金路径、迷宫与生存反馈的可玩原型；Project 2 延续同一基础，进一步形成带有阶段推进、战斗、敌人、道具升级与 Boss 战的完整玩法循环。"
          ]
        },
        {
          "title": [
            "Refining feedback through playtesting",
            "通过试玩反馈完善视觉提示"
          ],
          "body": [
            "The team used face-to-face playtesting and a survey to guide the later iteration. One visible refinement made the affected ground easier to distinguish through stronger colour contrast and particle feedback, helping players read the golden-path state while moving.",
            "团队通过面对面试玩与问卷反馈指导后续迭代。其中一项可见改进通过更鲜明的颜色对比与粒子反馈区分受影响地面，帮助玩家在移动过程中判断黄金路径状态。"
          ]
        }
      ],
      "gallery": [
        {
          "src": "assets/projects/midas-curse-unity/maze-model-1280.webp",
          "thumbnail": "assets/projects/midas-curse-unity/maze-model-800.webp",
          "width": 1280,
          "height": 720,
          "thumbnailWidth": 800,
          "group": "product",
          "alt": [
            "Three-dimensional maze model in the Unity editor",
            "Unity 编辑器中的三维迷宫模型"
          ],
          "caption": [
            "The maze translated the level plan into a navigable Unity environment for exploration, item collection, and encounters.",
            "团队将关卡平面设计转化为可在 Unity 中探索、收集道具并触发战斗的三维迷宫环境。"
          ]
        },
        {
          "src": "assets/projects/midas-curse-unity/maze-plan-1400.webp",
          "thumbnail": "assets/projects/midas-curse-unity/maze-plan-800.webp",
          "width": 1400,
          "height": 1413,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Final two-dimensional maze plan",
            "最终二维迷宫平面设计"
          ],
          "caption": [
            "The final maze plan reduced unnecessary dead ends and established a clear route toward its central objective.",
            "最终迷宫方案减少不必要的死路，并围绕中央目标形成更清晰的探索路线。"
          ]
        },
        {
          "src": "assets/projects/midas-curse-unity/visual-feedback-before-1400.webp",
          "thumbnail": "assets/projects/midas-curse-unity/visual-feedback-before-800.webp",
          "width": 1400,
          "height": 1297,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Earlier golden-path visual feedback during playtesting",
            "试玩阶段较早版本的黄金路径视觉反馈"
          ],
          "caption": [
            "Earlier visual treatment used during the team's playtesting comparison.",
            "团队在试玩对比中使用的较早版本视觉表现。"
          ]
        },
        {
          "src": "assets/projects/midas-curse-unity/visual-feedback-after-1182.webp",
          "thumbnail": "assets/projects/midas-curse-unity/visual-feedback-after-800.webp",
          "width": 1182,
          "height": 1155,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Refined golden-path feedback with stronger colour and particles",
            "使用更鲜明颜色与粒子效果完善后的黄金路径反馈"
          ],
          "caption": [
            "The refined result gives the affected path stronger contrast and particle feedback so its state is easier to read in motion.",
            "改进结果通过更强的颜色对比与粒子反馈突出受影响路径，使玩家在移动中更容易判断其状态。"
          ]
        },
        {
          "src": "assets/projects/midas-curse-unity/team-cosmic-creators-reunion-1600.webp",
          "thumbnail": "assets/projects/midas-curse-unity/team-cosmic-creators-reunion-800.webp",
          "width": 1600,
          "height": 1067,
          "thumbnailWidth": 800,
          "group": "team",
          "alt": [
            "Four members of Cosmic Creators at a team gathering in Melbourne",
            "Cosmic Creators 四位成员在墨尔本小聚合照"
          ],
          "caption": [
            "Cosmic Creators team photo.",
            "Cosmic Creators 团队合照。"
          ]
        }
      ],
      "demo": {
        "src": "assets/projects/midas-curse-unity/gold-path-demo.mp4",
        "poster": "assets/projects/midas-curse-unity/gold-path-800.webp",
        "width": 960,
        "height": 540,
        "caption": [
          "An early Unity prototype of the golden-path mechanic: movement leaves transformed ground that becomes both a resource and a hazard.",
          "黄金路径机制的早期 Unity 原型：移动会在身后留下被转化的地面，使路径同时成为资源与风险。"
        ]
      },
      "team": [
        "Cosmic Creators",
        "Cosmic Creators"
      ],
      "members": [
        {
          "name": "Hao Chen",
          "github": "https://github.com/JarrettChen217"
        },
        {
          "name": "Chao Ma",
          "github": "https://github.com/cmcbrm"
        },
        {
          "name": "Gaoyongle Zhang",
          "github": "https://github.com/XinMoZ"
        },
        {
          "name": "Jiayi Sun",
          "github": "https://github.com/JiayiSun666"
        }
      ],
      "featuredVideo": {
        "youtubeId": "_KGzpyql4ps",
        "watchUrl": "https://www.youtube.com/watch?v=_KGzpyql4ps",
        "poster": "assets/projects/midas-curse-unity/demo-poster-1280.webp",
        "width": 1280,
        "height": 720,
        "caption": [
          "Midas Curse gameplay demo by Cosmic Creators.",
          "Cosmic Creators 的 Midas Curse 游戏演示。"
        ]
      },
      "play": {
        "url": "play/midas-curse/index.html",
        "label": [
          "Play Game",
          "在线试玩"
        ]
      },
      "sectionOrder": [
        "background",
        "mechanics",
        "process",
        "video",
        "demo",
        "product",
        "contributions",
        "journey",
        "engineering",
        "team",
        "credits"
      ],
      "credits": [
        {
          "title": [
            "Team production",
            "团队制作"
          ],
          "body": [
            "Game concept, systems integration, evaluation, and project presentation were completed collaboratively by Cosmic Creators.",
            "游戏概念、系统集成、试玩评估与项目展示由 Cosmic Creators 团队协作完成。"
          ]
        },
        {
          "title": [
            "Models",
            "模型、场景、图标与特效"
          ],
          "body": [
            "The compiled game uses credited third-party assets from the Unity Asset Store and other sources documented by the team; these assets are not presented as original personal artwork.",
            "游戏构建使用来自 Unity Asset Store 及团队文档所列其他来源的第三方素材；这些素材不作为个人原创美术成果展示。"
          ],
          "url": "https://assetstore.unity.com/"
        },
        {
          "title": [
            "Character animation",
            "角色动画"
          ],
          "body": [
            "Character and creature animation sources include Mixamo, integrated and adjusted within the Unity project.",
            "角色与生物动画素材包括 Mixamo 资源，并在 Unity 项目中进行集成与调整。"
          ],
          "url": "https://www.mixamo.com/"
        },
        {
          "title": [
            "Shader learning reference",
            "Shader 学习参考"
          ],
          "body": [
            "The team's dissolve-effect study referenced a tutorial and then adapted the approach for the game's visual direction.",
            "团队的溶解效果学习参考了教程，并在此基础上结合游戏视觉方向进行调整。"
          ],
          "url": "https://www.youtube.com/watch?v=LIuLeCq5-qs"
        },
        {
          "title": [
            "Sound effects",
            "音效素材"
          ],
          "body": [
            "Sound-effect sources include Pixabay and remain subject to their respective source terms.",
            "音效素材来源包括 Pixabay，并遵循相应来源的使用条款。"
          ],
          "url": "https://pixabay.com/sound-effects/"
        }
      ],
      "keywords": [
        "Unity",
        "game development",
        "survival game",
        "shaders",
        "animation",
        "Blend Tree",
        "游戏开发",
        "生存游戏",
        "动画"
      ]
    },
    {
      "id": "mur-simulation",
      "name": [
        "ROS AI Vehicle — Simulation Infrastructure",
        "ROS AI 智能小车 — 仿真基础设施"
      ],
      "date": [
        "Sep – Nov 2024",
        "2024年9–11月"
      ],
      "region": "au",
      "type": "team",
      "tech": "ROS2, NVIDIA Isaac Sim, Python, OpenCV, RPyC",
      "summary": [
        "Early ROS2 and Isaac Sim infrastructure for a competition-oriented AI vehicle: a simulated track, vehicle control, and sensor-data pathways for downstream learning research.",
        "面向比赛型 AI 智能小车的前期 ROS2 与 Isaac Sim 基础设施：包括仿真跑道、车辆控制，以及为下游学习研究准备的传感器数据通路。"
      ],
      "background": [
        "I developed the simulation layer for a competition-oriented AI vehicle project: configuring a car-like four-wheel chassis in Isaac Sim, placing it on a track, and using ROS2 to connect movement commands with simulated sensor streams. Prior Unity experience helped me move quickly through the scene-building workflow.",
        "我为比赛型 AI 智能小车项目开发仿真层：在 Isaac Sim 中配置类似小车的四轮车架并将其放入跑道，再通过 ROS2 将运动指令与模拟传感器数据流连接起来。此前的 Unity 经验帮助我更快完成场景搭建流程。"
      ],
      "work": [
        [
          "Built the early Isaac Sim track and vehicle configuration, then enabled the ROS2 bridge for the simulation.",
          "搭建前期 Isaac Sim 跑道与车辆配置，并为仿真启用 ROS2 Bridge。"
        ],
        [
          "Developed Python ROS2 pathways for keyboard, game-controller, and RPC-based velocity control, plus simulated camera, LiDAR, and odometry data.",
          "开发键盘、手柄和基于 RPC 的速度控制 ROS2 通路，以及模拟相机、激光雷达和里程计数据通路。"
        ],
        [
          "Prepared simulated sensor signals for reinforcement-learning teammates to explore path recognition; game-controller driving was intended to collect behaviour examples for imitation-learning experiments.",
          "为强化学习团队准备模拟传感器信号，用于探索路径识别；手柄驾驶则计划用于采集行为示例，服务模仿学习实验。"
        ]
      ],
      "typeLabel": [
        "Mentored project",
        "导师指导项目"
      ],
      "architecture": [
        {
          "title": [
            "Isaac Sim vehicle and track",
            "Isaac Sim 车辆与跑道"
          ],
          "body": [
            "A car-like four-wheel vehicle and cone-based track were configured in Isaac Sim as the simulation environment.",
            "在 Isaac Sim 中配置类似小车的四轮车辆与锥桶跑道，作为仿真环境。"
          ]
        },
        {
          "title": [
            "ROS 2 control and simulation bridge",
            "ROS 2 控制与仿真桥接"
          ],
          "body": [
            "The ROS 2 Bridge connected simulation topics with velocity-control paths from keyboard, game-controller, and RPyC experiments.",
            "ROS 2 Bridge 将仿真话题与键盘、手柄和 RPyC 实验中的速度控制通路连接起来。"
          ]
        },
        {
          "title": [
            "Simulated sensor data for downstream learning",
            "面向下游学习的模拟传感器数据"
          ],
          "body": [
            "Camera, LiDAR, and odometry pathways supplied simulated observations for downstream reinforcement- and imitation-learning exploration; this page does not claim a completed model result.",
            "相机、激光雷达和里程计通路为下游强化学习与模仿学习探索提供模拟观测；本页面不声称模型成果已经完成。"
          ]
        }
      ],
      "gallery": [
        {
          "src": "assets/projects/mur-simulation/isaac-sim-ros2-bridge-racetrack-1600.webp",
          "thumbnail": "assets/projects/mur-simulation/isaac-sim-ros2-bridge-racetrack-800.webp",
          "width": 1600,
          "height": 1120,
          "thumbnailWidth": 800,
          "group": "product",
          "alt": [
            "A simulated four-wheel Jackal vehicle and cone-based track in Isaac Sim",
            "Isaac Sim 中的四轮 Jackal 车辆与锥桶跑道，ROS 2 Bridge 已启用。"
          ],
          "caption": [
            "The Isaac Sim scene brought the vehicle, cone-based track, and ROS 2 bridge into one simulation workspace.",
            "Isaac Sim 场景将车辆、锥桶跑道和 ROS 2 Bridge 汇集到同一仿真工作区。"
          ]
        },
        {
          "src": "assets/projects/mur-simulation/ros2-camera-subscriber-simulated-track-1600.webp",
          "thumbnail": "assets/projects/mur-simulation/ros2-camera-subscriber-simulated-track-800.webp",
          "width": 1600,
          "height": 900,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "A ROS 2 camera subscriber displays the simulated cone track beside the Python subscriber implementation.",
            "ROS 2 相机订阅器显示模拟锥桶跑道，旁边为 Python 订阅器实现。"
          ],
          "caption": [
            "The camera-subscriber path converts the simulated stereo-camera stream into a displayable frame while the project records odometry output.",
            "相机订阅通路将模拟立体相机流转换为可显示画面，同时项目记录里程计输出。"
          ]
        }
      ],
      "demo": {
        "src": "assets/projects/mur-simulation/ros2-sensor-twist-control-demo.mp4",
        "poster": "assets/projects/mur-simulation/ros2-sensor-twist-control-poster-800.webp",
        "width": 2000,
        "height": 1600,
        "caption": [
          "Isaac Sim capture of the vehicle around cones alongside ROS 2 action-graph nodes and velocity-command output.",
          "Isaac Sim 录屏展示车辆在锥桶间运行，并呈现 ROS 2 Action Graph 节点和速度指令输出。"
        ]
      },
      "boundary": [
        "This case study covers simulation and ROS2 infrastructure only. Reinforcement/imitation-learning models, model convergence, autonomous driving, and race performance were downstream goals, not results claimed here. Hao collaborated under mentorship and was not a formal MUR Motorsports software-team member.",
        "本案例仅涵盖仿真与 ROS2 基础设施。强化/模仿学习模型、模型收敛、自动驾驶和比赛表现均为下游目标，并非本页面声称已实现的成果。Hao 在导师协作下参与项目，并非 MUR Motorsports 正式软件团队成员。"
      ],
      "team": [
        "Mentored collaboration with Johnson Tong",
        "与导师 Johnson Tong 协作"
      ],
      "sectionOrder": [
        "background",
        "architecture",
        "product",
        "contributions",
        "engineering",
        "demo",
        "resources",
        "scope"
      ],
      "keywords": [
        "robotics",
        "simulation",
        "sensors",
        "reinforcement learning",
        "imitation learning",
        "机器人",
        "仿真",
        "强化学习",
        "模仿学习"
      ],
      "links": [
        {
          "label": [
            "Public source repository",
            "公开源代码仓库"
          ],
          "url": "https://github.com/JarrettChen217/MURSports-ROS"
        }
      ]
    },
    {
      "id": "tetress",
      "name": [
        "Tetress — A* Search & MCTS Game Agent",
        "Tetress — A* 搜索与 MCTS 博弈智能体"
      ],
      "date": [
        "Mar – May 2024",
        "2024年3–5月"
      ],
      "region": "au",
      "type": "academic",
      "tech": "Python 3.12, NumPy, A*, priority queue, heuristic search, Monte Carlo Tree Search, UCB, self-play testing",
      "summary": [
        "Co-developed a two-stage AI project for Tetress: A*-based heuristic planning for a single-player task, followed by an MCTS game agent with heuristic move ordering and adaptive time allocation.",
        "与 Jiayi Sun 共同完成的两阶段 AI 项目：先以基于 A* 的启发式搜索规划单人任务，再构建结合启发式落子排序与动态时间分配的 MCTS 博弈智能体。"
      ],
      "background": [
        "Tetress is an 11×11 toroidal strategy game in which players place tetrominoes and completed rows or columns clear. In Semester 1, 2024, our two-person team ByteBrainers took on this project for COMP30024 Artificial Intelligence at the University of Melbourne. We connected a planning task with adversarial play on the same game model.",
        "Tetress 是一款基于 11×11 环面棋盘的策略游戏：玩家放置四格骨牌，填满的行或列会被清除。2024 年第一学期，ByteBrainers 在墨尔本大学 COMP30024 Artificial Intelligence 课程中以两人合作的形式，在同一游戏模型上衔接了规划任务与对抗博弈。"
      ],
      "work": [
        [
          "The overall project and reports were co-developed by Hao Chen and Jiayi Sun.",
          "项目整体及两份报告由 Hao Chen 与 Jiayi Sun 共同完成。"
        ],
        [
          "Hao's repository history covers tetromino representation, legal-action generation, priority-queue search, A* heuristic iterations, major MCTS stages, tree reuse, and time-management experiments.",
          "Hao 的仓库记录覆盖四格骨牌表示、合法动作生成、优先队列搜索、A* 启发函数迭代、MCTS 核心阶段、树复用与时间管理实验。"
        ],
        [
          "Jiayi's recorded Part B work covers heuristic scoring, reducing self-elimination, opponent-mobility adjustments, and simulation-boost fixes.",
          "Jiayi 记录在案的 Part B 工作涵盖启发式评分、减少自我淘汰、基于对手行动空间的调整，以及模拟加速修复。"
        ]
      ],
      "context": [
        "University of Melbourne",
        "墨尔本大学"
      ],
      "course": "COMP30024",
      "workHeading": [
        "Collaboration & contribution",
        "协作与贡献"
      ],
      "journey": [
        {
          "title": [
            "Part A — Single-player heuristic search",
            "Part A — 单人启发式搜索"
          ],
          "body": [
            "Generated legal tetromino placements and used a priority queue with an f(n)=g(n)+h(n)-style score. The A*-based heuristic estimated the pieces needed to reach and fill a target row or column, searching for a low-cost sequence that clears a designated target token.",
            "生成合法四格骨牌落子，并以带有 f(n)=g(n)+h(n) 风格评分的优先队列进行搜索。基于 A* 的启发函数估计到达并填满目标行或列所需的棋子数，从而寻找清除指定目标格的低成本步骤序列。"
          ]
        },
        {
          "title": [
            "Part B — Two-player game agent",
            "Part B — 双人博弈智能体"
          ],
          "body": [
            "Built a competitive agent around MCTS selection, expansion, random simulation/rollout and backpropagation, with UCB-guided node selection. Heuristic move ordering considered opponent mobility; a heuristic/greedy opening fallback handled large branching factors, while tree reuse and dynamic time allocation included a mid-game weighting strategy.",
            "围绕 MCTS 的选择、扩展、随机模拟（rollout）与回传构建竞争型智能体，并使用 UCB 引导的节点选择。启发式落子排序纳入对手行动空间；在分支因子较大时采用启发式/Greedy 开局回退，并通过树复用与动态时间分配实施中局加权策略。"
          ]
        },
        {
          "title": [
            "Local self-play & course tournament",
            "本地自对弈与课程锦标赛"
          ],
          "body": [
            "Compared multiple local self-play variants and participated in the course tournament environment; no course leaderboard rank is claimed.",
            "比较多个本地自对弈版本，并参加课程 tournament 环境；不声明任何课程排行榜名次。"
          ]
        }
      ],
      "gallery": [
        {
          "src": "assets/projects/tetress/tetress-astar-reach-heuristic.webp",
          "thumbnail": "assets/projects/tetress/tetress-astar-reach-heuristic-180.webp",
          "width": 362,
          "height": 391,
          "thumbnailWidth": 167,
          "group": "engineering",
          "alt": [
            "A* reach heuristic annotated on an 11×11 Tetress board",
            "标注 A* 到达启发式的 11×11 Tetress 棋盘"
          ],
          "caption": [
            "Team-report illustration of the reach component in the Part A heuristic.",
            "团队报告中展示 Part A 启发函数到达部分的示意图。"
          ]
        },
        {
          "src": "assets/projects/tetress/tetress-astar-fill-heuristic.webp",
          "thumbnail": "assets/projects/tetress/tetress-astar-fill-heuristic-180.webp",
          "width": 357,
          "height": 354,
          "thumbnailWidth": 180,
          "group": "engineering",
          "alt": [
            "A* fill heuristic annotated on an 11×11 Tetress board",
            "标注 A* 填充启发式的 11×11 Tetress 棋盘"
          ],
          "caption": [
            "Team-report illustration of the fill component in the Part A heuristic.",
            "团队报告中展示 Part A 启发函数填充部分的示意图。"
          ]
        },
        {
          "src": "assets/projects/tetress/tetress-mcts-tree-selection.webp",
          "thumbnail": "assets/projects/tetress/tetress-mcts-tree-selection-373.webp",
          "width": 746,
          "height": 623,
          "thumbnailWidth": 373,
          "group": "engineering",
          "alt": [
            "Hand-drawn MCTS tree showing selection and expanded nodes",
            "展示选择与已扩展节点的手绘 MCTS 树"
          ],
          "caption": [
            "Team-report illustration of MCTS tree selection and expansion.",
            "团队报告中展示 MCTS 树选择与扩展的示意图。"
          ]
        },
        {
          "src": "assets/projects/tetress/tetress-mcts-tree-simulation.webp",
          "thumbnail": "assets/projects/tetress/tetress-mcts-tree-simulation-306.webp",
          "width": 612,
          "height": 517,
          "thumbnailWidth": 306,
          "group": "engineering",
          "alt": [
            "Hand-drawn MCTS tree showing the selected simulation branch",
            "展示所选模拟分支的手绘 MCTS 树"
          ],
          "caption": [
            "Team-report illustration of a selected simulation branch.",
            "团队报告中展示所选模拟分支的示意图。"
          ]
        },
        {
          "src": "assets/projects/tetress/tetress-astar-search-flow.webp",
          "thumbnail": "assets/projects/tetress/tetress-astar-search-flow-700.webp",
          "width": 1400,
          "height": 900,
          "thumbnailWidth": 700,
          "group": "engineering",
          "alt": [
            "UML-style A* search flow from board and target through legal movement generation",
            "展示棋盘与目标、合法动作生成、优先队列评分及清行过程的 UML 风格 A* 搜索流程图"
          ],
          "caption": [
            "Self-drawn implementation map of the Part A search flow",
            "根据项目代码重绘的 Part A 搜索流程实现图，不代表基准测试结果。"
          ]
        },
        {
          "src": "assets/projects/tetress/tetress-mcts-class-model.webp",
          "thumbnail": "assets/projects/tetress/tetress-mcts-class-model-700.webp",
          "width": 1400,
          "height": 900,
          "thumbnailWidth": 700,
          "group": "engineering",
          "alt": [
            "UML-style class model connecting Agent",
            "连接 Agent、TreeNode、Tetrominos 与蒙特卡洛树搜索的 UML 风格类模型图"
          ],
          "caption": [
            "Self-drawn Part B class model showing agent-owned tree reuse and TreeNode bookkeeping.",
            "展示 Agent 持有的树复用和 TreeNode 记录机制的自绘 Part B 类模型图。"
          ]
        },
        {
          "src": "assets/projects/tetress/tetress-mcts-turn-sequence.webp",
          "thumbnail": "assets/projects/tetress/tetress-mcts-turn-sequence-700.webp",
          "width": 1400,
          "height": 900,
          "thumbnailWidth": 700,
          "group": "engineering",
          "alt": [
            "UML-style MCTS turn sequence covering time budgeting",
            "覆盖时间预算、选择、扩展、模拟、回传及根节点复用的 UML 风格 MCTS 回合时序图"
          ],
          "caption": [
            "Self-drawn Part B turn sequence",
            "包含动态模拟预算及下一回合根节点更新的自绘 Part B 回合时序图。"
          ]
        }
      ],
      "boundary": [
        "The joint report recorded a 76% win rate over 200 color-balanced games against the team's local baseline; this portfolio pass did not rerun the experiment, and it is not a course leaderboard result. The A*-based search is not presented as a formally admissible or guaranteed-optimal shortest-path method.",
        "联合报告记录了所选策略在 200 局颜色平衡对局中相对团队本地基线的 76% 胜率；本次作品集整理未复跑该实验，且这不是课程排行榜成绩。页面不将该基于 A* 的搜索表述为形式上可采纳、保证最优或保证最短路径的方法。"
      ],
      "team": [
        "ByteBrainers",
        "ByteBrainers"
      ],
      "members": [
        {
          "name": [
            "Hao Chen",
            "Hao Chen"
          ],
          "url": "https://github.com/JarrettChen217"
        },
        {
          "name": [
            "Jiayi Sun",
            "Jiayi Sun"
          ],
          "url": "https://github.com/JiayiSun666"
        }
      ],
      "sectionOrder": [
        "background",
        "contributions",
        "journey",
        "engineering",
        "scope"
      ],
      "keywords": [
        "AI",
        "Tetress",
        "A*",
        "heuristic search",
        "priority queue",
        "Monte Carlo Tree Search",
        "UCB",
        "self-play",
        "搜索",
        "博弈",
        "启发式"
      ]
    },
    {
      "id": "dictionary-server",
      "name": [
        "Distributed Dictionary Server",
        "Distributed Dictionary Server（分布式字典服务器）"
      ],
      "date": [
        "Aug 2025",
        "2025年8月"
      ],
      "region": "au",
      "type": "academic",
      "tech": "Java, TCP sockets, ThreadPoolExecutor, Swing, JSON",
      "summary": [
        "A multi-threaded dictionary service with a desktop client and persistent storage.",
        "包含桌面客户端与持久化存储的多线程字典服务。"
      ],
      "background": [
        "A solo coursework project exploring client-server communication, concurrent request handling, and separation of application layers.",
        "独立课程项目，探索客户端—服务器通信、并发请求处理与应用分层。"
      ],
      "work": [
        [
          "Built a TCP server using a thread pool and a Swing client for searching and editing entries.",
          "使用线程池构建 TCP 服务器，并开发用于查询和编辑词条的 Swing 客户端。"
        ],
        [
          "Separated connection tasks, service logic, and JSON-backed persistence.",
          "分离连接任务、服务逻辑与基于 JSON 的持久化。"
        ]
      ],
      "context": [
        "University of Melbourne",
        "墨尔本大学"
      ],
      "course": "COMP90015",
      "keywords": [
        "distributed systems",
        "concurrency",
        "分布式",
        "并发"
      ]
    },
    {
      "id": "autonomous-delivery",
      "name": [
        "Autonomous Delivery App",
        "自主配送应用"
      ],
      "date": [
        "Mar – Apr 2026",
        "2026年3–4月"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "React, TypeScript, Google Places, Google Maps, Java, Spring Boot, Spring Security, Spring Data JDBC, PostgreSQL, Docker Compose, nginx",
      "summary": [
        "I led a nine-person course team developing an app for placing and tracking delivery orders.",
        "我担任九人课程项目团队的队长，带领团队开发用于下单和追踪配送的应用。"
      ],
      "background": [
        "The course app modeled a San Francisco delivery service. Customers could choose a delivery center, enter a drop-off address and parcel details, and follow a simulated robot or drone delivery.",
        "这个课程项目模拟了旧金山的配送服务。用户可以选择配送站，填写送达地址和包裹信息，再查看模拟机器人或无人机的配送进度。"
      ],
      "work": [
        [
          "I built the React and TypeScript address input with Google Places suggestions bounded to the delivery area. On the team’s Google Maps tracking page, I added the delivery markers, dashed line, and initial map framing.",
          "我用 React 和 TypeScript 实现了地址输入组件，将 Google Places 的建议限制在配送范围内。我还在团队的 Google Maps 追踪页面加入配送标记、虚线连线和初始视野调整。"
        ],
        [
          "I migrated the existing JWT authentication in the Spring Boot backend to Spring Security.",
          "我将 Spring Boot 后端已有的 JWT 认证迁移到 Spring Security。"
        ],
        [
          "As team lead, I turned proposed features into backlog items with acceptance criteria, planned sprints, and merged teammates’ pull requests.",
          "作为队长，我把拟议功能整理成带有验收标准的待办事项，制定迭代计划，并合并队友的拉取请求。"
        ]
      ],
      "context": [
        "Delivery app",
        "配送应用"
      ],
      "workHeading": [
        "My contributions",
        "我的贡献"
      ],
      "process": {
        "heading": [
          "From sign-in to delivery",
          "从登录到送达"
        ],
        "intro": [
          "Follow an order from the browser to the server and back through the customer screens.",
          "沿着用户操作流程，看一笔订单如何在浏览器、服务端和数据库之间流转。"
        ],
        "stages": [
          {
            "id": "sign-in",
            "label": [
              "Account",
              "账户"
            ],
            "title": [
              "Register or sign in",
              "注册或登录"
            ],
            "body": [
              "New customers complete a verification-code step to register. At sign-in, Spring Boot checks the password against the saved hash for that email address or phone number and issues a JSON Web Token (JWT). The browser keeps the token for the session and sends it with later requests. A Spring Security filter verifies the token and makes the user identity available to controllers without keeping a server-side session.",
              "新用户通过验证码步骤完成注册。登录时，Spring Boot 根据邮箱或手机号查找账户，比对密码与已存储的哈希值，通过后签发 JSON Web Token（JWT）。浏览器在当前会话内保留令牌，并随后续请求发送。Spring Security 过滤器验证令牌，将用户身份交给控制器，无需在服务端保存会话。"
            ]
          },
          {
            "id": "order",
            "label": [
              "Addresses and parcels",
              "地址与包裹"
            ],
            "title": [
              "Enter the delivery details",
              "填写配送信息"
            ],
            "body": [
              "The customer picks a delivery center and selects a drop-off suggestion from Google Places within the San Francisco search bounds. The order wizard sends the selected coordinates to Spring Boot. The backend checks the drop-off against the service area, creates the order in PostgreSQL, and accepts a separate request to save the parcel details against that order.",
              "用户选择配送站，再从 Google Places 限定在旧金山范围内的建议中选择送达地址。下单页面把选中的坐标传给 Spring Boot。后端确认送达点位于服务区内，在 PostgreSQL 中创建订单，并通过另一条请求把包裹信息关联到该订单。"
            ],
            "gallery": [
              {
                "src": "assets/projects/autonomous-delivery/places-suggestions.webp",
                "thumbnail": "assets/projects/autonomous-delivery/places-suggestions-thumb.webp",
                "width": 650,
                "height": 615,
                "thumbnailWidth": 640,
                "alt": [
                  "Google Places lists the museum, its library and a nearby garage in the drop-off field.",
                  "送达地址栏中的 Google Places 候选列表包括美术馆、图书馆和附近的停车场。"
                ],
                "caption": [
                  "In the original React app, typing “San Francisco Museum of Modern Art” brings up live suggestions. The first result is the museum itself.",
                  "在原版 React 应用里输入 San Francisco Museum of Modern Art，Google Places 返回实时建议，第一项就是美术馆本身。"
                ]
              },
              {
                "src": "assets/projects/autonomous-delivery/places-selection.webp",
                "thumbnail": "assets/projects/autonomous-delivery/places-selection-thumb.webp",
                "width": 650,
                "height": 538,
                "thumbnailWidth": 640,
                "alt": [
                  "Selected museum address with latitude and longitude beneath the field.",
                  "选中的美术馆地址，下方显示经纬度。"
                ],
                "caption": [
                  "Selecting the museum fills in its formatted address. The coordinates below the field are the point the order page can pass to the backend.",
                  "选中美术馆后，输入框填入完整地址，下方显示经纬度，订单页面可以把这个点传给后端。"
                ]
              }
            ]
          },
          {
            "id": "confirmation",
            "label": [
              "Vehicle and review",
              "车型与订单核对"
            ],
            "title": [
              "Choose an option and confirm the order",
              "选择配送方式并确认订单"
            ],
            "body": [
              "The recommendations screen checks vehicle availability at the selected center and presents robot and drone options. The customer chooses an option, reviews the order summary, and goes through checkout. The confirmation screen links to tracking for that order.",
              "推荐页面查看所选配送站的车辆可用情况，并显示机器人和无人机选项。用户选择配送方式、核对订单摘要并完成结账步骤。确认页面提供该订单的追踪入口。"
            ]
          },
          {
            "id": "tracking",
            "label": [
              "Tracking",
              "追踪"
            ],
            "title": [
              "Follow a simulated delivery",
              "查看模拟配送进度"
            ],
            "body": [
              "The tracking screen requests updates every three seconds. The backend checks that the order belongs to the signed-in customer, advances the vehicle’s simulated position, and returns the status and coordinates. Google Maps shows the center, vehicle, and destination, with a straight dashed line from the center to the destination. Polling stops when the order is delivered.",
              "追踪页面每三秒请求一次更新。后端确认订单属于当前登录用户，推进车辆的模拟位置，并返回配送状态和坐标。Google Maps 显示配送站、车辆和送达点，用一条虚线直接连接配送站和送达点。订单送达后，页面停止轮询。"
            ],
            "gallery": [
              {
                "src": "assets/projects/autonomous-delivery/maps-tracking.webp",
                "thumbnail": "assets/projects/autonomous-delivery/maps-tracking-thumb.webp",
                "width": 1052,
                "height": 356,
                "thumbnailWidth": 640,
                "alt": [
                  "Google Maps shows a green pickup center, blue simulated robot, red museum destination and dashed center-to-destination line.",
                  "Google 地图上，绿色为配送站，蓝色为模拟机器人，红色为美术馆目的地；虚线连接配送站和目的地。"
                ],
                "caption": [
                  "A local test order has the same museum as its destination. The original tracking page polls Spring Boot for the simulated vehicle position. The dashed line connects the endpoints directly.",
                  "本地示例订单使用同一座美术馆作为目的地。原版追踪页轮询 Spring Boot 获取模拟车辆的位置；虚线直接连接配送站和目的地。"
                ]
              }
            ]
          },
          {
            "id": "order-history",
            "label": [
              "History",
              "历史记录"
            ],
            "title": [
              "Reopen an order",
              "查看历史订单"
            ],
            "body": [
              "Order history retrieves the customer’s orders from the backend. From the list, the customer can reopen tracking for an active delivery or view details for a delivered order. A separate profile screen displays and updates account information.",
              "历史订单页面从后端读取当前用户的订单。用户可以从列表继续追踪配送中的订单，也可以查看已送达订单的详情。个人资料页面提供独立的账户信息查看和编辑入口。"
            ]
          }
        ],
        "kicker": [
          "Course team workflow",
          "课程团队应用流程"
        ]
      },
      "journey": [
        {
          "title": [
            "Keep field names consistent at the API boundary",
            "在 API 边界统一字段名"
          ],
          "body": [
            "The order history screen expected camelCase fields in snake_case responses, and the profile screen sent an update field with the wrong name. I aligned the TypeScript API types and both screens with the backend’s field names.",
            "订单历史页面按 camelCase 读取后端的 snake_case 响应，个人资料页面提交更新时也用错了一个字段名。我让 TypeScript API 类型和这两个页面都使用与后端一致的字段名。"
          ]
        },
        {
          "title": [
            "Keep live data separate from the map viewport",
            "将位置更新与地图视野分开"
          ],
          "body": [
            "On first load, I fit the map to the delivery points so the pickup and drop-off were both visible. Later polls update the vehicle location while preserving the customer’s map view.",
            "我让地图首次加载时自动调整视野，同时显示取件点和送达点。后续轮询会更新车辆位置，同时保留用户调整过的地图视野。"
          ]
        }
      ],
      "journeyHeading": [
        "What I learned from integration",
        "我的联调经验"
      ],
      "architecture": [
        {
          "title": [
            "Browser · React and TypeScript",
            "浏览器 · React 与 TypeScript"
          ],
          "body": [
            "React Router organizes the screens. The TypeScript client sends HTTP requests to the backend. Google Places suggests addresses and Google Maps draws the tracking view.",
            "React Router 组织各个页面，TypeScript 客户端通过 HTTP 请求与后端通信。Google Places 提供地址建议，Google Maps 绘制配送追踪视图。"
          ]
        },
        {
          "title": [
            "Server · Spring Boot and Spring Security",
            "服务端 · Spring Boot 与 Spring Security"
          ],
          "body": [
            "Java controllers handle account, order, and tracking requests. Spring Security provides the request’s authenticated identity. Order and tracking handlers check ownership before returning the customer’s data.",
            "Java 控制器处理账户、订单和配送追踪请求。Spring Security 提供当前请求的认证身份，订单和追踪接口确认归属后再返回用户数据。"
          ]
        },
        {
          "title": [
            "Database · PostgreSQL and Spring Data JDBC",
            "数据库 · PostgreSQL 与 Spring Data JDBC"
          ],
          "body": [
            "Spring Data JDBC repositories read and write PostgreSQL. Foreign keys link orders to customers and delivery centers and link parcels to orders. The order’s JSONB tracking field stores structured data such as the drop-off coordinates.",
            "Spring Data JDBC 仓储层读写 PostgreSQL。外键将订单关联到用户和配送站，将包裹关联到订单。订单的 JSONB 追踪字段保存送达点坐标等结构化数据。"
          ]
        }
      ],
      "architectureIntro": [
        "For the local course demo, Docker Compose ran the frontend, backend, and PostgreSQL together. nginx served the React build and forwarded API requests to Spring Boot under the same origin.",
        "课程演示通过 Docker Compose 在本地一起运行前端、后端和 PostgreSQL。nginx 提供 React 构建产物，并将同源 API 请求转发给 Spring Boot。"
      ],
      "boundary": [
        "The browser demo lets you choose a fixed sample address and advance tracking by hand on a schematic map. It runs locally with preset data. Sign-in, order submission, and server-driven tracking are part of the course app described below.",
        "网页演示使用预设数据，可选择一个示例地址，并在示意地图上手动推进配送状态。演示在浏览器本地运行。下文的登录、订单提交和服务端模拟追踪属于课程应用。"
      ],
      "play": {
        "url": "play/autonomous-delivery/index.html",
        "label": [
          "Try the delivery demo",
          "体验配送演示"
        ]
      },
      "sectionOrder": [
        "background",
        "scope",
        "architecture",
        "process",
        "contributions",
        "journey",
        "resources"
      ],
      "keywords": [
        "address autocomplete",
        "delivery tracking",
        "JWT",
        "team lead",
        "地址自动补全",
        "配送追踪",
        "队长"
      ],
      "links": [
        {
          "label": [
            "Course team repository",
            "课程团队仓库"
          ],
          "url": "https://github.com/qhuang258/DDMA-team"
        },
        {
          "label": [
            "Address autocomplete source",
            "地址自动补全源码"
          ],
          "url": "https://github.com/qhuang258/DDMA-team/blob/8813ad895ad14b156235b4994b8e38ad7433e4e8/frontend/src/components/AddressAutocomplete.tsx"
        },
        {
          "label": [
            "Tracking page source",
            "配送追踪页面源码"
          ],
          "url": "https://github.com/qhuang258/DDMA-team/blob/8813ad895ad14b156235b4994b8e38ad7433e4e8/frontend/src/pages/tracking/TrackingPage.tsx"
        },
        {
          "label": [
            "Spring Security configuration",
            "Spring Security 配置"
          ],
          "url": "https://github.com/qhuang258/DDMA-team/blob/8813ad895ad14b156235b4994b8e38ad7433e4e8/backend/DeliveryManagement/src/main/java/com/laioffer/deliverymanagement/config/SecurityConfig.java"
        }
      ]
    },
    {
      "id": "daisyworld",
      "name": [
        "DaisyWorld — Exploring Emergence",
        "DaisyWorld（探索涌现与环境反馈）"
      ],
      "date": [
        "May 2025",
        "2025年5月"
      ],
      "region": "au",
      "type": "academic",
      "tech": "Python, Pygame, Jupyter Notebook, pandas",
      "summary": [
        "A two-person Python reimplementation and extension of NetLogo's DaisyWorld for SWEN90004 Modelling Complex Software Systems, exploring how simple local rules can accumulate into system-level environmental feedback.",
        "墨尔本大学 SWEN90004“复杂软件系统建模”课程中的两人合作项目：用 Python 复现并扩展 NetLogo 的 DaisyWorld，探索简单的局部规则如何累积为系统层面的环境反馈。"
      ],
      "background": [
        "SWEN90004 framed the assignment as a modelling exercise: teams reimplemented a selected NetLogo grid model, investigated its behaviour, and proposed an extension. Our Python version separates parameter configuration, simulation control, Pygame rendering, and notebook-based data inspection; black and white daisies, bare soil, local temperature, reproduction, ageing, and heat diffusion interact on a toroidal grid. Ant-colony shortest-path examples offer a useful analogy for the course's complex-systems lens: simple local pheromone feedback can accumulate into a collective route. DaisyWorld does not simulate ants or route finding; its system-level patterns arise instead from vegetation, albedo, and temperature feedback. The extension adds pollution zones and spread, pollution-dependent behaviour and visual overlays, plus a Lucky Clover mutation and pollution-mitigation pathway. These are implemented mechanisms, not reported experimental results.",
        "SWEN90004 将作业设为一次建模练习：团队复现一个指定的 NetLogo 网格模型，考察其行为，并提出扩展。我们的 Python 版本分离了参数配置、仿真控制、Pygame 渲染与基于 notebook 的数据检查；黑、白雏菊、裸地、局部温度、繁殖、衰老与热扩散在环形网格中通过局部规则互动。蚂蚁群体寻找最短路径是理解这门课复杂系统视角的一个类比：简单的局部信息素反馈能够累积成群体路线。DaisyWorld 不模拟蚂蚁或路径寻优；它的系统层面模式来自植被、反照率与温度之间的反馈。扩展代码加入污染区域及其传播、受污染影响的行为与可视化覆盖层，以及 Lucky Clover 的变异和污染缓解路径。这些是已实现的机制，不是实验结果报告。"
      ],
      "work": [
        [
          "Built and refined core Python model infrastructure, including parameter configuration, the grid-patch abstraction, toroidal-neighbour handling, and temperature diffusion.",
          "搭建并完善 Python 模型的核心基础，包括参数配置、网格单元抽象、环形邻域处理和温度扩散。"
        ],
        [
          "Added the notebook-based data-inspection workflow and implemented substantial parts of the pollution/Lucky Clover extension, including pollution zones and spread, visual overlays, and pollution-dependent mutation and ageing behaviour.",
          "加入基于 notebook 的数据检查流程，并实现污染/Lucky Clover 扩展的重要部分，包括污染区域与传播、可视化覆盖层，以及受污染程度影响的变异和衰老逻辑。"
        ]
      ],
      "context": [
        "University of Melbourne",
        "墨尔本大学"
      ],
      "course": "SWEN90004",
      "demo": {
        "src": "assets/projects/daisyworld/daisyworld-extension-local-demo.mp4",
        "poster": "assets/projects/daisyworld/daisyworld-extension-local-poster.webp",
        "width": 720,
        "height": 760,
        "caption": [
          "A fixed-seed local macOS/Pygame capture of the extension model's grid renderer. It is a functional demonstration, not an experimental result.",
          "使用固定随机种子录制的扩展模型本机 macOS/Pygame 网格渲染画面。该画面仅用于功能演示，不代表实验结果。"
        ]
      },
      "members": [
        {
          "name": [
            "Hao Chen",
            "Hao Chen"
          ],
          "url": "https://github.com/JarrettChen217"
        },
        {
          "name": [
            "Junhao Zhu",
            "Junhao Zhu"
          ],
          "url": "https://github.com/junhaozhu1"
        }
      ],
      "keywords": [
        "agent-based modelling",
        "complex systems",
        "emergence",
        "environmental feedback",
        "多智能体建模",
        "复杂系统",
        "涌现",
        "环境反馈"
      ]
    },
    {
      "id": "mini-spotify",
      "name": [
        "Mini Spotify",
        "Mini Spotify（Android 音乐客户端）"
      ],
      "date": [
        "Mar 2026 – Present",
        "2026年3月 – 至今"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "Kotlin, Jetpack Compose, Room, Retrofit, ExoPlayer",
      "summary": [
        "An Android music client exploring MVVM, local storage, and background playback.",
        "探索 MVVM、本地存储与后台播放的 Android 音乐客户端。"
      ],
      "background": [
        "A learning project connecting a mock media-catalogue API to a native mobile interface and playback components.",
        "将模拟媒体目录 API 连接到原生移动界面与播放组件的学习项目。"
      ],
      "work": [
        [
          "Used Kotlin, Compose, and MVVM to organise the interface and application state.",
          "使用 Kotlin、Compose 与 MVVM 组织界面及应用状态。"
        ],
        [
          "Integrated Room storage, Retrofit network access, and ExoPlayer playback.",
          "集成 Room 存储、Retrofit 网络访问与 ExoPlayer 播放。"
        ]
      ],
      "context": [
        "Android app",
        "Android 应用"
      ],
      "keywords": [
        "Android",
        "mobile",
        "MVVM",
        "音乐",
        "移动端"
      ]
    },
    {
      "id": "java-concurrency",
      "name": [
        "Mine Automation Verification — Java Concurrency",
        "矿山自动化验证 — Java 并发、JBMC 与 Jazzer"
      ],
      "date": [
        "Nov – Dec 2025",
        "2025年11–12月"
      ],
      "region": "ny",
      "type": "academic",
      "tech": "Java 17, Maven, JUnit 5, JBMC, Jazzer, JaCoCo",
      "summary": [
        "A two-person formal-verification project that extended an existing Java mine automation simulation with bounded safety checks, coverage-guided fuzzing, and token-controlled scheduling to investigate concurrency bugs and improve the reproducibility of selected thread interleavings.",
        "一个两人合作的形式化验证项目：在既有 Java 矿山自动化并发模拟上，引入有界安全性检查、覆盖率引导模糊测试和 token 控制的线程调度，用于研究并发缺陷，并提升特定线程交错的可复现性。"
      ],
      "background": [
        "For Columbia CSEE W6863 in Fall 2025, the team extended an existing mine simulation in which carts move through an elevator and single-capacity stations. Under contention, carts and engines can enter circular-wait states; the project added verification and testing capability rather than rebuilding the simulator from scratch.",
        "在 Columbia CSEE W6863（2025年秋季）中，团队扩展了一个既有矿山模拟系统：矿车经过电梯和单容量站点。在资源竞争下，矿车与运输线程可能形成循环等待；项目重点是新增验证与测试能力，而非从零重建模拟器。"
      ],
      "work": [
        [
          "Brought and adapted the mine simulation used as the verification subject from an earlier undergraduate course project.",
          "提供并改造此前本科课程项目中的矿山模拟系统，作为本项目的验证对象。"
        ],
        [
          "Led the core implementation and iterative debugging of the token-controlled scheduling extension.",
          "主导 token-controlled scheduling 扩展的核心实现与迭代调试。"
        ],
        [
          "Implemented or refined the injectable pause strategy, fuzz entry points, progress/deadlock monitoring, engine step granularity, and selected synchronization fixes.",
          "实现或完善可注入暂停策略、fuzz 入口、进度与死锁监测、引擎步骤粒度及部分同步修复。"
        ],
        [
          "Organized the repository and finalized architecture, fuzzing, and JBMC documentation.",
          "整理仓库结构，并完成架构、fuzzing 与 JBMC 文档。"
        ]
      ],
      "context": [
        "Columbia University",
        "哥伦比亚大学"
      ],
      "course": "CSEE W6863",
      "journey": [
        {
          "title": [
            "From timing to explicit scheduling",
            "从时序依赖到显式调度"
          ],
          "body": [
            "The fuzz input selects which thread role may advance by one logical step. This made selected interleavings explicit and replayable instead of relying only on JVM timing.",
            "fuzz 输入决定哪个线程角色可以推进一个逻辑步骤，使特定线程交错能够被明确控制与回放，而不只依赖 JVM 的时序随机性。"
          ]
        },
        {
          "title": [
            "Reach the missing intermediate states",
            "到达此前遗漏的中间状态"
          ],
          "body": [
            "Iteration hooks, a progress/deadlock watcher, and splitting the Engine receive/deliver transition into two controllable steps let the harness exercise states a coarser model missed.",
            "通过迭代 hook、进度与死锁监测，以及把 Engine 的 receive/deliver 转换拆成两个可控制步骤，测试框架能够覆盖较粗粒度模型遗漏的状态。"
          ]
        },
        {
          "title": [
            "Evaluate with bounded checks and concurrent exploration",
            "结合有界检查与并发探索进行评估"
          ],
          "body": [
            "JBMC harnesses checked bounded safety properties of deterministic components, while Jazzer explored liveness failures in the concurrent composition with a progress/deadlock oracle.",
            "JBMC harness 检查确定性组件在有限边界内的安全性质；Jazzer 则结合进度与死锁 oracle 探索完整并发组合中的活性问题。"
          ]
        }
      ],
      "architecture": [
        {
          "title": [
            "JBMC bounded safety checks",
            "JBMC 有界安全性检查"
          ],
          "body": [
            "Harnesses target deterministic components and selected safety properties within explicit bounds.",
            "Harness 针对确定性组件与选定安全性质进行有限边界内的检查。"
          ]
        },
        {
          "title": [
            "Jazzer concurrency exploration",
            "Jazzer 并发探索"
          ],
          "body": [
            "Coverage-guided inputs drive the concurrent composition and expose selected liveness failures.",
            "覆盖率引导输入驱动完整并发组合，并暴露选定的活性故障。"
          ]
        },
        {
          "title": [
            "Token-controlled scheduling",
            "Token 控制调度"
          ],
          "body": [
            "A gated controller releases a chosen thread role for one logical step while monitoring progress.",
            "gated controller 每次释放指定线程角色推进一个逻辑步骤，并持续监测进度。"
          ]
        }
      ],
      "gallery": [
        {
          "src": "assets/projects/java-concurrency/java-concurrency-token-controller-1600.webp",
          "thumbnail": "assets/projects/java-concurrency/java-concurrency-token-controller-800.webp",
          "width": 1600,
          "height": 900,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Fuzz input selects a thread token, and the controller opens one matching thread lane for a single iteration while other lanes wait.",
            "fuzz 输入选择线程 token；控制器只为匹配的线程通道开放一次迭代，其他通道保持等待。"
          ],
          "caption": [
            "Token-controlled scheduling made selected interleavings explicit and replayable.",
            "Token 控制调度让特定线程交错能够被明确控制与回放。"
          ]
        },
        {
          "src": "assets/projects/java-concurrency/java-concurrency-system-model-1600.webp",
          "thumbnail": "assets/projects/java-concurrency/java-concurrency-system-model-800.webp",
          "width": 1600,
          "height": 976,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "Mine carts travel from an elevator through single-capacity stations connected by engine threads, then return to the elevator.",
            "矿车从电梯出发，经过由运输线程连接的单容量站点后返回电梯。"
          ],
          "caption": [
            "Mine workflow context for investigating circular-wait states under contention.",
            "用于研究资源竞争下循环等待状态的矿山工作流背景。"
          ]
        },
        {
          "src": "assets/projects/java-concurrency/java-concurrency-coverage-summary-1600.webp",
          "thumbnail": "assets/projects/java-concurrency/java-concurrency-coverage-summary-800.webp",
          "width": 1600,
          "height": 341,
          "thumbnailWidth": 800,
          "group": "engineering",
          "alt": [
            "JaCoCo summary reporting 66 percent instruction coverage and 65 percent branch coverage for the final project configuration.",
            "JaCoCo 汇总显示最终项目配置的 66% 指令覆盖率与 65% 分支覆盖率。"
          ],
          "caption": [
            "Final-report JaCoCo result: 66% instruction and 65% branch coverage; this portfolio pass did not rerun the experiment.",
            "最终报告记录的 JaCoCo 结果：66% 指令覆盖率、65% 分支覆盖率；本次作品集整理未重新运行实验。"
          ]
        }
      ],
      "boundary": [
        "The final report recorded 66% instruction coverage and 65% branch coverage across the project. These results describe structural reachability in that reported experiment, not a proof of whole-system deadlock freedom or exhaustive schedule exploration.",
        "最终报告记录了项目整体 66% 的指令覆盖率和 65% 的分支覆盖率。这些结果描述的是该次实验中的结构可达性，不代表已证明整个系统无死锁，也不代表穷尽了所有调度交错。"
      ],
      "members": [
        {
          "name": [
            "Hao Chen",
            "Hao Chen"
          ],
          "url": "https://github.com/JarrettChen217"
        },
        {
          "name": [
            "Yinfeng Chai",
            "Yinfeng Chai"
          ],
          "url": "https://github.com/chai-yinfeng"
        }
      ],
      "keywords": [
        "verification",
        "testing",
        "deadlock",
        "token-controlled scheduling",
        "Java concurrency",
        "并发",
        "死锁",
        "测试",
        "形式化验证"
      ],
      "links": [
        {
          "label": [
            "Code",
            "代码"
          ],
          "url": "https://github.com/chai-yinfeng/Mine-Automation-System"
        }
      ]
    }
  ]
};
