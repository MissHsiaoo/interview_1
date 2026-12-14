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
            "label": "从一句追问看隐式偏好",
            "heading": "领导没有说“我喜欢先听建议”",
            "paragraphs": [
              "小林只是复述了一段经历。听完汇报，领导还在追问建议。这给了 CoWork 一个线索，下次向同一位领导汇报时，可以先写小林的判断。",
              "真实聊天里，偏好常藏在提问和经历里。AlpsBench 用真实的多轮对话，检验模型能否找出这些线索，分清原话和推断。"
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
              "拿小林的原话做例子。只截取“一页就好”，容易把临时需求当成长期偏好。保留“明早还得带新人”，才知道这句话适用多久。"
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
              "如果 CoWork 以后每次都把报告压到一页，可能一开始就记错了偏好，也可能记对了限制，却在别的场合用错了。分开测试，才能定位原因。"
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
              "如果只测“领导喜欢听建议”这样的明示句，就看不出模型能否读懂“领导最后又问我建议怎么做”。"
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
              "换到小林的场景，系统要从许多份旧稿里找出那次会后的几句话。"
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
            "heading": "找到了“一页”，下次还要照做吗？",
            "paragraphs": [
              "要回答好这个问题，模型既得记得“一页”，也得记得当时为什么只要一页。下次有充足时间，小林可能需要完整报告。",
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
    "lead": "搜“汇报”能找到旧稿，让 CoWork 多问一句的却是上次会后的私聊。RootMem 把这类经历提炼成规则，在 IMLogic 记忆级选择题上比最强检索基线高 11.82 个百分点。",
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
            "heading": "把上次的教训，变成下次能用的判断",
            "paragraphs": [
              "离线整理历史时，RootMem 从经历中提炼一条有适用条件的规则，并保留支持它的原始证据。用户再提问时，路由器选择适用的规则，与语义检索的结果一起交给模型。",
              "例如，小林再次对外报工期时，要说明估算依据和未确认的部分。上次的原话解释了为什么要这样做，也限定了哪些场合可以用。"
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
    "lead": "小林的经历应该提醒助手核对工期，写进对外汇报却会让小林难堪。我参与设计评测和奖励，结合 GRPO 与选择性 OPSD，训练模型判断哪些记忆有用、哪些细节该省去。",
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
              "以小林的汇报为例，可以同时放入“领导想听建议”和“小林上次被问住”两条记忆。前者影响草稿内容，后者只提醒助手核对依据。"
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
            "heading": "一份有用的草稿，也可能泄露隐私",
            "paragraphs": [
              "评审模型按统一标准给出分项评分和理由。小林的稿子是否可用？估算有没有被写成承诺？助手有没有照顾到小林的担心？有没有把私下说过的话写给领导看？",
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
              "从基础模型的错误回答、薄弱的评测项目和同题回复的差异中找出反复出现的问题。比如模型容易把领导的偏好记到下属身上。换一组人物和任务，仍然可以考查“偏好属于谁”。",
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
              "给模型相同的问题和用户记忆，让它写出不同版本。一份漏掉工期依据，一份说出了小林的难堪，还有一份写清依据又保护了隐私。",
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
              "如果回答整体可用，只有“因为上次你没答上来”这句不妥，就从同题回复中选出一份更克制、其他方面也合格的参考答案。评审模型标出要删改的片段及必要的前文。",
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
              "这和小林的汇报有一个共同点。记忆有没有用，看的是它让建议发生了什么变化。"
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
    "lead": "同样担心明天被问住，小林有时想听一句“我在听”，有时想听一道难题。PereGRM 研究怎样把这种差别写进评分标准，再用评分训练模型。",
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
              "当小林想把那次尴尬讲完，直接模拟领导提问会带来压力。当小林主动要求演练，只安慰又帮不上忙。",
              "试着切换小林的请求。经历没有变，合适的回应却变了。"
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
              "从历史对话提取记忆，依据记忆推断用户画像，再构造寻求支持的问题。这样，同一句“明天怎么办”就有了可以追溯的个人背景。",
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
              "小林要求倾听时，是否允许小林慢慢说完很重要。换成模拟答辩时，问题能否切中最担心的地方就更重要。"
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
