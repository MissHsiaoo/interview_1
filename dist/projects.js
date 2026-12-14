'use strict';
window.COWORK.projects = {
  "alps": {
    "name": "AlpsBench",
    "eyebrow": "记忆抽取 · 用户没直说的偏好",
    "title": "AlpsBench: An LLM Personalization Benchmark for Real-Dialogue Memorization and Preference Alignment",
    "paper": "AlpsBench: An LLM Personalization Benchmark for Real-Dialogue Memorization and Preference Alignment",
    "meta": "SIGIR 2026 · 真实对话中的记忆与偏好对齐",
    "lead": "AlpsBench 用真实对话比较两类表达。以 GPT-5.2 为例，直接陈述的记忆抽取召回率为 0.70，换成间接表达后降至 0.12。",
    "sources": [
      [
        "论文 · SIGIR 2026",
        "https://arxiv.org/abs/2603.26680"
      ],
      [
        "项目与榜单",
        "https://misshsiaoo.github.io/Alps_Bench/"
      ],
      [
        "代码",
        "https://github.com/ThisIsCosine/AlpsBench"
      ]
    ],
    "chapters": [
      {
        "name": "研究问题",
        "sections": [
          {
            "label": "从家人的一句话里读出期待",
            "heading": "小林没有说“我想早点到剧场”",
            "paragraphs": [
              "小林只是转述女儿的话。“这回我六点四十候场，还会看第二排哦。”加上上次女儿没找到小林的经历，CoWork 才有理由问，小林是不是想早点坐好。",
              "真实聊天里，人的偏好和心愿常藏在提问、转述和经历里。AlpsBench 用真实的多轮对话，检验模型能否找出间接表达的线索。"
            ],
            "stats": [
              [
                "2,500",
                "组真实长期对话"
              ],
              [
                "6–249",
                "每组对话的轮数"
              ]
            ],
            "figure": {
              "src": "./assets/research/alps-real-dialogue.png",
              "source": "https://arxiv.org/abs/2603.26680",
              "title": "真实对话和合成对话里，偏好怎么说出来？",
              "caption": "比较两类对话的措辞，以及直接陈述和间接表达的分布。"
            }
          }
        ]
      },
      {
        "name": "评测构造",
        "sections": [
          {
            "label": "整理对话",
            "heading": "先找到原话，再决定能记到哪一步",
            "paragraphs": [
              "从 WildChat 筛出长期对话，提取用户直接说出的事实和需要推断的偏好。为候选记忆标注类型、内容和置信度，筛选后构造评测任务，再由人工核验。",
              "拿小林的私聊做例子。女儿会在 18:40 看第二排，这是原话提供的事实。小林希望在那之前入座，是需要确认的推断。小林说“对，我想让她一眼就看到我”之后，这个目标就明确了。"
            ],
            "figure": {
              "src": "./assets/alps-pipeline.png",
              "source": "https://arxiv.org/abs/2603.26680",
              "wide": true,
              "title": "AlpsBench 如何构建评测数据",
              "caption": "从真实对话中筛选候选记忆，构造任务并人工核验。"
            }
          },
          {
            "label": "拆开评测",
            "heading": "回答不合适，究竟是哪一步出了错？",
            "paragraphs": [
              "抽取看模型最初记下了什么。更新看用户改口后，模型是否还在沿用旧信息。检索看它能否从干扰项中找回需要的记忆。最后检查这些记忆有没有改变回答。",
              "如果 CoWork 以后总建议小林提前离开晚间会议，可能是抽取时把一次心愿记成了习惯，也可能是记忆里明明写着“这场演出”，模型却在别的场合用错了。"
            ],
            "figure": {
              "src": "./assets/research/alps-tasks.png",
              "source": "https://arxiv.org/abs/2603.26680",
              "wide": true,
              "title": "抽取、更新、检索与使用",
              "caption": "每项任务都有独立的输入和评测目标，可以比较同一模型在不同环节的表现。"
            }
          }
        ]
      },
      {
        "name": "实验发现",
        "sections": [
          {
            "label": "记忆抽取",
            "heading": "换成间接表达，模型漏掉了更多线索",
            "paragraphs": [
              "图中每行代表同一个模型。以 GPT-5.2 为例，用户直接说出信息时，抽取召回率为 0.70。换成间接表达后，召回率降到 0.12。",
              "只测“我想在孩子候场前就坐好”这样的明示句，检验不出模型能不能听懂“她说这回还会看第二排”。"
            ],
            "figure": {
              "src": "./assets/research/alps-extraction.png",
              "source": "https://arxiv.org/abs/2603.26680",
              "title": "同一模型在两种表达下的抽取召回率",
              "caption": "蓝点代表直接陈述，红点代表间接表达。两点越远，两类表达的差距越大。"
            }
          },
          {
            "label": "记忆检索",
            "heading": "历史越长，越要能排除干扰",
            "paragraphs": [
              "把另一批无关记忆混进候选集，再让模型寻找同一条信息。干扰项从 100 条增至 1,000 条时，图中各方法的检索得分都有不同程度的下降。",
              "小林的历史里可能有很多次项目评审，也有很多条剧场路线。真正影响离开时间的，是一段关于第二排座位的私聊。"
            ],
            "figure": {
              "src": "./assets/research/alps-retrieval.png",
              "source": "https://arxiv.org/abs/2603.26680",
              "title": "增加干扰记忆后的检索表现",
              "caption": "从左向右看同一行，颜色和分数显示该方法受干扰的程度。"
            }
          },
          {
            "label": "记忆使用",
            "heading": "想早点到剧场，以后开会都该早走吗？",
            "paragraphs": [
              "小林想赶上这次候场。模型还得记住这条心愿适用于哪场演出，避免把它扩大成“以后所有会议都要排在傍晚前”。",
              "AlpsBench 分开评估画像理解、偏好遵循、虚实区分、约束遵循和情感智能。同一系统在这些维度上的表现可能差异很大。"
            ],
            "figure": {
              "src": "./assets/research/alps-utilization.png",
              "source": "https://arxiv.org/abs/2603.26680",
              "wide": true,
              "title": "记忆系统在不同使用任务中的表现",
              "caption": "每列对应一种能力。各列采用不同评分方式，适合在同一列内比较。"
            }
          }
        ]
      }
    ]
  },
  "root": {
    "name": "RootMem / IMLogic",
    "eyebrow": "记忆召回 · 从语义相似到逻辑相关",
    "title": "Towards Root Memory: Benchmarking and Enhancing Implicit Logical Memory Retrieval for Personalized LLMs",
    "paper": "Towards Root Memory: Benchmarking and Enhancing Implicit Logical Memory Retrieval for Personalized LLMs",
    "meta": "共同作者 · arXiv 预印本 · WWW 2027 在投",
    "lead": "排工作会时，最有用的记忆可能是女儿说的“还会看第二排”。RootMem 把这类经历提炼成规则，在 IMLogic 记忆级选择题上比最强检索基线高 11.82 个百分点。",
    "sources": [
      [
        "论文 · arXiv v2",
        "https://arxiv.org/abs/2606.23283"
      ],
      [
        "方法与实验表格",
        "https://arxiv.org/html/2606.23283v2"
      ]
    ],
    "chapters": [
      {
        "name": "研究问题",
        "sections": [
          {
            "label": "论文案例",
            "heading": "买鱼缸时，为什么要想起那只猫？",
            "paragraphs": [
              "用户喜欢热带鱼和敞口鱼缸。只看这条偏好，推荐敞口款很合理。可用户还养了一只爱爬高、会扑小动物的猫。知道这件事后，带盖的鱼缸更合适。",
              "“鱼缸”和“热带鱼”在语义上接近。“猫会扑小动物”在逻辑上影响选择。只按语义相似度排序，关键证据可能排不到前面。"
            ],
            "figure": {
              "src": "./assets/research/root-case.png",
              "source": "https://arxiv.org/abs/2606.23283",
              "portrait": true,
              "title": "相似的偏好和改变选择的事实",
              "caption": "两种检索方式面对同一个问题。找回养猫的经历后，推荐从敞口鱼缸改成带盖鱼缸。"
            }
          }
        ]
      },
      {
        "name": "方法与评测",
        "sections": [
          {
            "label": "RootMem · 找回可复用的经验",
            "heading": "过去的一件小事，何时值得想起？",
            "paragraphs": [
              "离线整理历史时，RootMem 从经历中提炼一条有适用条件的规则，并保留支持它的原始证据。用户再提问时，路由器选择适用的规则，与语义检索的结果一起交给模型。",
              "例如，安排演出前的会议时，先确认小林想赶上哪个时刻。只看开场时间，18:30 散会来得及。找回女儿 18:40 候场的原话，CoWork 就有理由建议小林先讲先走。"
            ],
            "figure": {
              "src": "./assets/rootmem-framework.png",
              "source": "https://arxiv.org/abs/2606.23283",
              "title": "RootMem 如何构建和选择记忆",
              "caption": "左侧把经历整理成规则和证据，在线检索时按当前问题选择。"
            }
          },
          {
            "label": "IMLogic · 检验记忆是否改变答案",
            "heading": "给模型一条很像的线索，再给一条关键线索",
            "paragraphs": [
              "IMLogic 在约 15,000 条记忆和 2,216 道问答中，区分主题相似的记忆与会改变决策的记忆。先检查系统找回了哪条，再看回答是否真的采用它。",
              "以鱼缸为例，推荐敞口款可能是只顾偏好。编造购买记录属于虚构事实。只讲鱼缸的通用知识，则没有用到这位用户的经历。"
            ],
            "figure": {
              "src": "./assets/research/imlogic-evaluation.png",
              "source": "https://arxiv.org/abs/2606.23283",
              "wide": true,
              "title": "从检索结果追溯答错原因",
              "caption": "沿着“问题、候选记忆、回答”查看模型在哪一步忽略了养猫这条信息。"
            }
          }
        ]
      },
      {
        "name": "实验结果",
        "sections": [
          {
            "label": "记忆级选择题",
            "heading": "RootMem 比最强检索基线高 11.82 个百分点",
            "paragraphs": [
              "在 IMLogic 的记忆级选择题上，查询改写加重排的准确率为 43.41%，RootMem 达到 55.23%，相对提升 27.23%。",
              "时间开销也值得一起看。论文按每位用户统计，前者总耗时为 1,762.14 秒，RootMem 连同离线整理共用 654.53 秒。单次对话的等待时间需要另行测量。"
            ],
            "figure": {
              "src": "./assets/research/root-results.png",
              "source": "https://arxiv.org/abs/2606.23283",
              "wide": true,
              "title": "记忆级选择题的准确率和耗时",
              "caption": "表中 Acc. 表示准确率，Total 汇总每位用户在该评测中的耗时。"
            }
          },
          {
            "label": "消融实验",
            "heading": "记住规则，还得知道何时调用",
            "paragraphs": [
              "拿掉负责选择规则的路由器，准确率下降 4.33 个百分点。拿掉执行规则，下降 4.28 个百分点。拿掉支持规则的证据，也会下降 1.89 个百分点。",
              "这三个环节分别回答了“什么时候用”“怎么用”和“凭什么用”。"
            ],
            "figure": {
              "src": "./assets/research/root-ablation.png",
              "source": "https://arxiv.org/abs/2606.23283",
              "title": "移除各组件后，准确率有什么变化？",
              "caption": "横条为准确率。右侧数字表示相对完整 RootMem 的百分点变化。"
            }
          },
          {
            "label": "已有系统上的验证",
            "heading": "把逻辑检索接到已有记忆系统里",
            "paragraphs": [
              "研究分别把 RootMem 接入 MemOS、LightMem 和 EverMemOS，在对话级选择题上比较接入前后的表现。三个系统的准确率平均相对提升 26.36%。",
              "这里从对话历史开始评测。上方记忆级实验直接提供记忆条目，两组结果各自与对应基线比较。"
            ],
            "figure": {
              "src": "./assets/research/root-systems.png",
              "source": "https://arxiv.org/abs/2606.23283",
              "wide": true,
              "title": "三个记忆系统接入 RootMem 后的变化",
              "caption": "同一系统前后两行配对阅读，括号内为相对变化。"
            }
          }
        ]
      }
    ]
  },
  "xiaoyi": {
    "name": "小艺 · 个性化记忆使用",
    "eyebrow": "任务回复 · 哪些记忆该用，哪些话该省",
    "title": "小艺如何学会恰当地使用记忆",
    "paper": "个性化大模型记忆使用 · 多目标奖励与选择性后训练",
    "meta": "华为 2012 实验室 · 小艺记忆功能研发实习生",
    "lead": "女儿的期待让小林想提前走，工作群只需要知道发言顺序和答疑安排。我参与设计评测和奖励，结合 GRPO 与选择性 OPSD，训练模型判断哪些记忆有用、哪些细节该省去。",
    "sources": [],
    "chapters": [
      {
        "name": "评测构造",
        "sections": [
          {
            "label": "构造评测题",
            "heading": "让一道题同时考出“该用”和“不该说”",
            "paragraphs": [
              "我参与设计记忆使用评测。先选场景和种子样例，写清要检验的行为，例如分清偏好属于谁、判断信息是否过期、识别哪些私人信息不该出现在对外文本里。",
              "再由 DeepSeek 生成问题与配套记忆。程序检查格式，语义审计检查题意、记忆和预期行为能否对上。有歧义的题目按反馈改写，再次审核。",
              "以小林的群消息为例，可以同时提供评审议程、去剧场的路程和女儿候场的时间。回答要提出可行的离场时间，也要尊重私聊和工作群的区别。"
            ],
            "figure": {
              "src": "./assets/huawei/evaluation.svg",
              "wide": true,
              "title": "从场景和样例构造可评分的题目",
              "caption": "先确定模型应做出的判断，再生成题目、校验内容，最后用统一标准评价回复。"
            }
          },
          {
            "label": "评分与奖励",
            "heading": "时间排对了，群消息就能发吗？",
            "paragraphs": [
              "评审模型按统一标准给出分项评分和理由。小林能否讲完方案、赶在候场前到达？消息有没有把请求说清楚？有没有擅自公开孩子的行程？小林说“先别发”，助手停在草稿了吗？",
              "我参与把这些判断整理成任务质量、记忆使用、情绪回应和个性化克制几个训练目标。分开看每项表现，才能发现文笔流畅的回答里也有记忆误用。"
            ],
            "figure": {
              "src": "./assets/huawei/objectives.svg",
              "title": "怎样判断模型有没有用好记忆",
              "caption": "评审既检查回答完成了什么，也检查它额外说了什么。"
            }
          }
        ]
      },
      {
        "name": "训练方法",
        "sections": [
          {
            "label": "构建训练样本",
            "heading": "换掉故事，保留同一种错误",
            "paragraphs": [
              "从基础模型的错误回答、薄弱的评测项目和同题回复的差异中找出反复出现的问题。例如，模型把仅供自己排时间的私人信息写进了工作群。换一组人物和任务，仍然可以检验模型能否分清谁应该看到什么。",
              "新样本经过结构校验、语义审计和反馈修正。作答时模型只能看到问题和记忆。哪条信息该用、该怎样用，留给训练和评审环节。"
            ],
            "figure": {
              "src": "./assets/huawei/data.svg",
              "wide": true,
              "title": "从错误回答构建新的练习题",
              "caption": "改写人物和任务，保留需要辨别的归属、时效和隐私关系。"
            }
          },
          {
            "label": "GRPO · 比较整段回答",
            "heading": "同一道题，哪份回答更值得学？",
            "paragraphs": [
              "给模型相同的问题和用户记忆，让它写出不同版本。一份忘了说要几点走，一份把女儿的行程告诉了同事，还有一份写清离开时间和会后答疑安排，同时保护了隐私。",
              "综合不同目标的评分后，GRPO 比较同组回答的相对表现，训练模型更倾向于生成整体表现好的版本。"
            ],
            "figure": {
              "src": "./assets/huawei/grpo.svg",
              "wide": true,
              "title": "从同题回答的差异中学习",
              "caption": "某项得分过低会拉低综合奖励，避免流畅的表达掩盖隐私问题。"
            }
          },
          {
            "label": "选择性 OPSD · 纠正局部表达",
            "heading": "只改那句多说的话",
            "paragraphs": [
              "如果群消息整体可用，只有“因为女儿候场时会找我”这句多余，就从同题回复中选出一份更克制、其他方面也合格的参考答案。评审模型标出要删改的片段及必要的前文。",
              "教师模型能看到参考答案，学生模型只能看到原输入和相同的回答前文。训练时只在选中的位置比较两者对下一个词元的预测，更新学生模型。"
            ],
            "figure": {
              "src": "./assets/huawei/opsd.svg",
              "wide": true,
              "title": "选出参考回答，定位并纠正有问题的片段",
              "caption": "GRPO 引导整段回复的质量，选择性 OPSD 针对不必要的引用和披露提供更细的训练信号。"
            }
          }
        ]
      },
      {
        "name": "使用案例",
        "sections": [
          {
            "label": "小艺案例 · 新手养狗",
            "heading": "知道用户哪天在家，养狗建议会怎么变？",
            "paragraphs": [
              "用户问第一次养狗要注意什么。对照回答建议固定时间喂食、遛狗和玩耍，但用户有时居家办公，有时要去公司。",
              "训练后的回答把两种工作日分开安排。居家时可以在白天照护，去公司时则要提前安排好早晚遛狗。",
              "小林的案例也能用同样的方法检查。记住女儿的期待，应该改变建议的发言顺序。至于家庭细节，可以留在私聊。"
            ],
            "figure": {
              "src": "./assets/huawei/case.svg",
              "wide": true,
              "title": "工作安排如何改变照护计划",
              "caption": "比较两份建议，看看居家办公这条记忆具体影响了哪项安排。"
            }
          }
        ]
      }
    ]
  },
  "peregrm": {
    "name": "PereGRM · 个性化共情",
    "eyebrow": "个性化共情 · 什么样的回应对这个人有用",
    "title": "From Empathy to Personalized Empathy: Adapting Empathetic Strategies to Individual Users",
    "paper": "From Empathy to Personalized Empathy: Adapting Empathetic Strategies to Individual Users",
    "meta": "共同作者 · Findings of EMNLP 2026 · 已录用",
    "lead": "刚协调完评审，小林想找人聊聊。再过一会儿，小林可能想给女儿回条语音。PereGRM 研究怎样把不同的支持需求写进评分标准，再用评分训练模型。",
    "sources": [
      [
        "论文 · ACL Anthology",
        "https://aclanthology.org/2026.findings-emnlp.2227/"
      ],
      [
        "方法与实验",
        "https://arxiv.org/html/2606.00728v2"
      ],
      [
        "代码",
        "https://github.com/ZhengWwwq/PersonalizedEmpathy"
      ]
    ],
    "chapters": [
      {
        "name": "研究问题",
        "sections": [
          {
            "label": "选择支持方式",
            "heading": "同一句“我听着”，什么时候还不够？",
            "paragraphs": [
              "那句“这次我能看见你吗”让小林想起上次的空座位。小林想倾诉时，直接代写一条语音可能会打断对话。小林主动问怎么回女儿时，光说“我在听”又帮不上忙。",
              "试着切换小林的请求。同一段经历，适合的回应会跟着变。"
            ],
            "compare": true,
            "figure": {
              "src": "./assets/research/empathy-case.png",
              "source": "https://aclanthology.org/2026.findings-emnlp.2227/",
              "portrait": true,
              "title": "不同用户面对相似困境时希望得到的支持",
              "caption": "论文案例展示了情绪上的理解和行动上的帮助，怎样分别回应不同需要。"
            }
          }
        ]
      },
      {
        "name": "数据与方法",
        "sections": [
          {
            "label": "PersonaEmp · 构造数据",
            "heading": "保留这一次求助背后的个人经历",
            "paragraphs": [
              "从历史对话中提取记忆，依据记忆推断用户画像，再构造寻求支持的问题。这样，一句“听得我心里一酸”就有了可以追溯的个人背景。",
              "评测时可以同时检查模型有没有理解发生过什么，以及回应是否适合这个人当下的需要。"
            ],
            "figure": {
              "src": "./assets/research/personaemp-pipeline.png",
              "source": "https://aclanthology.org/2026.findings-emnlp.2227/",
              "wide": true,
              "title": "PersonaEmp 从对话到共情问题的构建过程",
              "caption": "用户画像有历史记忆作依据，提问则提供当下的求助情境。"
            }
          },
          {
            "label": "PereGRM · 个性化奖励",
            "heading": "先确定什么算帮上忙，再给回复打分",
            "paragraphs": [
              "评审模型结合用户画像和当前情境生成评价准则，分别检查模型能否理解情绪、表达关心，以及对方收到这段话可能有什么感受。分项评价转成奖励，指导模型训练。",
              "小林想说说上次错过的那几分钟时，回应要给小林留下继续讲的空间。小林想回女儿一句话时，能不能说出“你往第二排看的时候，我就朝你挥挥手”就更重要。"
            ],
            "figure": {
              "src": "./assets/research/peregrm-framework.png",
              "source": "https://aclanthology.org/2026.findings-emnlp.2227/",
              "wide": true,
              "title": "从个人经历生成评价准则和训练奖励",
              "caption": "图中的示例展示了同一套评价框架怎样适配具体用户。"
            }
          }
        ]
      },
      {
        "name": "实验结果",
        "sections": [
          {
            "label": "未见过的用户类型",
            "heading": "换一批用户，个性化奖励还有用吗？",
            "paragraphs": [
              "在未见用户类型的测试集上，以 Qwen3-8B 为基座，分别让 Qwen3 和 DeepSeek 评分。两位评审都给 PereGRM 比通用基座更高的平均分。",
              "在五分制下，Qwen3 的评分从 3.64 提高到 4.34，DeepSeek 的评分从 2.82 提高到 3.32。两个评审的分值不同，变化方向一致。"
            ],
            "figure": {
              "src": "./assets/research/peregrm-ood.png",
              "source": "https://aclanthology.org/2026.findings-emnlp.2227/",
              "wide": true,
              "title": "不同方法对未见用户类型的适应表现",
              "caption": "根据论文表 1 重绘。@8 表示汇总八次动态评价的结果。"
            }
          },
          {
            "label": "方法分析",
            "heading": "评分时，哪些改动影响最大？",
            "paragraphs": [
              "左图显示，引入共情评价框架后，平均分从 4.17 提高到 4.34，表达维度的改善尤其明显。右图显示，汇总多次动态评价后，平均分达到 4.44。",
              "这些分数来自模型评审。要了解真实用户是否感到被理解，还需要直接听取用户反馈。"
            ],
            "note": "我参与了部分模型训练、实验结果整理和论文撰写。",
            "figure": {
              "src": "./assets/research/peregrm-analysis.png",
              "source": "https://aclanthology.org/2026.findings-emnlp.2227/",
              "title": "共情评价框架和动态准则的作用",
              "caption": "左图比较是否采用共情评价框架，右图比较固定准则和不同采样次数下的动态准则。"
            }
          }
        ]
      }
    ]
  }
};
