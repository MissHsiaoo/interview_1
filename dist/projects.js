'use strict';
/* Each research introduction pairs its explanation with a traceable figure. */
window.COWORK.projects = {
  "alps": {
    "name": "AlpsBench",
    "eyebrow": "真实对话 · 隐式记忆",
    "title": "用户没直说的，系统能记对吗？",
    "paper": "AlpsBench: An LLM Personalization Benchmark for Real-Dialogue Memorization and Preference Alignment",
    "meta": "SIGIR 2026 · 真实对话中的记忆与偏好对齐",
    "lead": "把“记住了多少”拆成可检查的环节：抽取得对不对、召回准不准，最后有没有改善这个人的回答。",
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
        "html": "<section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">真实对话与合成数据</p><h3>真实用户很少直接报出自己的偏好</h3><p>“我喜欢科幻小说”和“附近有没有专卖科幻小说的书店”，都包含个性化线索，表达方式却不同。AlpsBench 从真实长期对话出发，检查模型能否识别这些间接表达。</p><p>这也解释了 CoWork 的难点：“一页就够”要与“会前还得带新人”一起理解，不能孤立记成永久偏好。</p><div class=\"stat-row\"><div><strong>2,500</strong><span>真实长期交互序列</span></div><div><strong>6–249</strong><span>每个序列的对话轮次</span></div></div></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/alps-real-dialogue.png\" data-figure-title=\"真实表达与合成表达的差别\" data-figure-caption=\"PPT 中的论文对比图：语言分布与显式 / 隐式表达。\" data-figure-source=\"https://arxiv.org/abs/2603.26680\" aria-label=\"放大查看：真实表达与合成表达的差别\" aria-haspopup=\"dialog\"><img src=\"./assets/research/alps-real-dialogue.png\" alt=\"真实表达与合成表达的差别\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>真实表达与合成表达的差别</b><span>PPT 中的论文对比图：语言分布与显式 / 隐式表达。</span><a href=\"https://arxiv.org/abs/2603.26680\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section>"
      },
      {
        "name": "数据与方法",
        "html": "<section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">数据构建</p><h3>从真实对话到可核验的记忆</h3><p>筛选 WildChat 长期交互，提取并筛选显式事实与隐式偏好，再构建任务，最后进行人工核验。记忆保留类型、类别、内容与置信度。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/alps-pipeline.png\" data-figure-title=\"AlpsBench 数据构建流程\" data-figure-caption=\"真实对话收集、记忆筛选、任务构建与人工核验。\" data-figure-source=\"https://arxiv.org/abs/2603.26680\" aria-label=\"放大查看：AlpsBench 数据构建流程\" aria-haspopup=\"dialog\"><img src=\"./assets/alps-pipeline.png\" alt=\"AlpsBench 数据构建流程\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>AlpsBench 数据构建流程</b><span>真实对话收集、记忆筛选、任务构建与人工核验。</span><a href=\"https://arxiv.org/abs/2603.26680\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">任务设计</p><h3>四项评测，分别诊断记忆链路</h3><p>提取检查记得对不对；更新检查新旧信息如何处理；检索检查干扰下能否找准；利用检查画像、偏好、虚实、约束与情感智能。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/alps-tasks.png\" data-figure-title=\"AlpsBench 四类评测任务\" data-figure-caption=\"论文任务总览；各环节有独立输入、输出与评测目标。\" data-figure-source=\"https://arxiv.org/abs/2603.26680\" aria-label=\"放大查看：AlpsBench 四类评测任务\" aria-haspopup=\"dialog\"><img src=\"./assets/research/alps-tasks.png\" alt=\"AlpsBench 四类评测任务\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>AlpsBench 四类评测任务</b><span>论文任务总览；各环节有独立输入、输出与评测目标。</span><a href=\"https://arxiv.org/abs/2603.26680\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section>"
      },
      {
        "name": "发现与启示",
        "html": "<section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">隐式记忆抽取</p><h3>间接表达，比直接陈述更难提取</h3><p>图中每一对点对应同一模型：红色为间接表达，蓝色为直接表达。两者之间的差距，说明仅靠明确的“我喜欢”样本不足以代表真实协作。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/alps-extraction.png\" data-figure-title=\"直接与间接信息的抽取召回率\" data-figure-caption=\"PPT 中的论文实验图；横轴为召回率（0–1）。\" data-figure-source=\"https://arxiv.org/abs/2603.26680\" aria-label=\"放大查看：直接与间接信息的抽取召回率\" aria-haspopup=\"dialog\"><img src=\"./assets/research/alps-extraction.png\" alt=\"直接与间接信息的抽取召回率\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>直接与间接信息的抽取召回率</b><span>PPT 中的论文实验图；横轴为召回率（0–1）。</span><a href=\"https://arxiv.org/abs/2603.26680\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">检索干扰</p><h3>候选记忆越多，检索更容易受到干扰</h3><p>热力图同时展示模型差异与干扰项数量。对 CoWork 来说，历史多不代表相关信息就更容易被选中。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/alps-retrieval.png\" data-figure-title=\"干扰记忆数量与检索表现\" data-figure-caption=\"论文 Figure 7：不同干扰规模下的检索分数。\" data-figure-source=\"https://arxiv.org/abs/2603.26680\" aria-label=\"放大查看：干扰记忆数量与检索表现\" aria-haspopup=\"dialog\"><img src=\"./assets/research/alps-retrieval.png\" alt=\"干扰记忆数量与检索表现\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>干扰记忆数量与检索表现</b><span>论文 Figure 7：不同干扰规模下的检索分数。</span><a href=\"https://arxiv.org/abs/2603.26680\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">记忆使用</p><h3>召回改善，不自动等于回应更贴切</h3><p>使用效果要分别看画像、偏好遵循、虚实区分、约束遵循和情感智能。表中不同维度的变化，并不总是同步。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/alps-utilization.png\" data-figure-title=\"记忆系统的多维利用表现\" data-figure-caption=\"PPT 中的论文结果表；PA / PF / VRA / CF 与 EI 使用不同评测口径。\" data-figure-source=\"https://arxiv.org/abs/2603.26680\" aria-label=\"放大查看：记忆系统的多维利用表现\" aria-haspopup=\"dialog\"><img src=\"./assets/research/alps-utilization.png\" alt=\"记忆系统的多维利用表现\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>记忆系统的多维利用表现</b><span>PPT 中的论文结果表；PA / PF / VRA / CF 与 EI 使用不同评测口径。</span><a href=\"https://arxiv.org/abs/2603.26680\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section>"
      }
    ]
  },
  "root": {
    "name": "RootMem / IMLogic",
    "eyebrow": "语义相关与逻辑相关",
    "title": "找得到旧稿，也要想起真正的约束",
    "paper": "Towards Root Memory: Benchmarking and Enhancing Implicit Logical Memory Retrieval for Personalized LLMs",
    "meta": "共同作者 · arXiv 预印本 · WWW 2027 在投",
    "lead": "RootMem 把经历组织为规则与证据；IMLogic 检查系统能否摆脱“主题很像”的干扰，找到并使用真正影响决定的信息。",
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
        "html": "<section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">语义与逻辑相关性</p><h3>喜欢鱼缸，也可能不适合敞口鱼缸</h3><p>图中的用户喜欢热带鱼与敞口鱼缸；另一段历史里，他刚领养了一只爱攀爬、扑小动物的猫。后者与“鱼缸”的措辞不近，却会改变选择。</p><p>这就是语义偏转：检索命中了偏好，却忽略了逻辑关键约束。CoWork 中，旧稿提供格式，“粗估被说成承诺”的经历提醒核验表达。</p></div><figure class=\"research-figure portrait\"><button class=\"figure-open\" data-figure=\"./assets/research/root-case.png\" data-figure-title=\"语义相近的偏好与逻辑关键的约束\" data-figure-caption=\"论文案例：从鱼缸偏好联想到猫带来的安全约束。\" data-figure-source=\"https://arxiv.org/abs/2606.23283\" aria-label=\"放大查看：语义相近的偏好与逻辑关键的约束\" aria-haspopup=\"dialog\"><img src=\"./assets/research/root-case.png\" alt=\"语义相近的偏好与逻辑关键的约束\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>语义相近的偏好与逻辑关键的约束</b><span>论文案例：从鱼缸偏好联想到猫带来的安全约束。</span><a href=\"https://arxiv.org/abs/2606.23283\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section>"
      },
      {
        "name": "RootMem 方法",
        "html": "<section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">根记忆 · 规则与证据</p><h3>把经历整理成有依据、可复用的决策规则</h3><p>构建器从历史记忆提炼规则，并保留个性化证据；路由器根据当前问题激活适用单元；激活结果与语义检索一起参与回答。</p><p>规则说明“什么时候、怎样使用”；证据说明“为什么这样做”。这使逻辑关联成为可以维护和选择的记忆结构。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/rootmem-framework.png\" data-figure-title=\"RootMem 构建与路由框架\" data-figure-caption=\"论文方法图：离线构建根记忆，在线按问题激活，与语义检索协同。\" data-figure-source=\"https://arxiv.org/abs/2606.23283\" aria-label=\"放大查看：RootMem 构建与路由框架\" aria-haspopup=\"dialog\"><img src=\"./assets/rootmem-framework.png\" alt=\"RootMem 构建与路由框架\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>RootMem 构建与路由框架</b><span>论文方法图：离线构建根记忆，在线按问题激活，与语义检索协同。</span><a href=\"https://arxiv.org/abs/2606.23283\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><div class=\"figure-note\"><b>回到 CoWork：</b>“对外表达估计时标明不确定性”保留原话与适用范围；不能把一次经历泛化为对用户能力的永久判断。</div>"
      },
      {
        "name": "IMLogic 与结果",
        "html": "<section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">基准设计</p><h3>不仅看答对率，还区分为什么答错</h3><p>IMLogic 在问题、语义记忆与逻辑记忆之间构造区分，诊断偏好陷阱、幻觉陷阱和通用回答陷阱。约 15,000 条记忆、2,216 道问答。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/imlogic-evaluation.png\" data-figure-title=\"IMLogic 检索与回答评测流程\" data-figure-caption=\"论文评测图：语义相关记忆、逻辑关键记忆与四种回答结果。\" data-figure-source=\"https://arxiv.org/abs/2606.23283\" aria-label=\"放大查看：IMLogic 检索与回答评测流程\" aria-haspopup=\"dialog\"><img src=\"./assets/research/imlogic-evaluation.png\" alt=\"IMLogic 检索与回答评测流程\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>IMLogic 检索与回答评测流程</b><span>论文评测图：语义相关记忆、逻辑关键记忆与四种回答结果。</span><a href=\"https://arxiv.org/abs/2606.23283\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">记忆级结果</p><h3>RootMem 将准确率提高到 55.23%</h3><p>最强检索基线为 43.41%，提高 11.82 个百分点，相对提升 27.23%。该结果来自记忆级选择题评测，不是线上任务完成率。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/root-results.png\" data-figure-title=\"记忆级 MCQ：准确率、陷阱率与时延\" data-figure-caption=\"PPT 中的论文结果表；保留原始方法名与评测口径。\" data-figure-source=\"https://arxiv.org/abs/2606.23283\" aria-label=\"放大查看：记忆级 MCQ：准确率、陷阱率与时延\" aria-haspopup=\"dialog\"><img src=\"./assets/research/root-results.png\" alt=\"记忆级 MCQ：准确率、陷阱率与时延\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>记忆级 MCQ：准确率、陷阱率与时延</b><span>PPT 中的论文结果表；保留原始方法名与评测口径。</span><a href=\"https://arxiv.org/abs/2606.23283\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">消融分析</p><h3>规则、证据与路由分别贡献了什么？</h3><p>分别移除路由、执行规则或逻辑证据后，准确率均下降。图中 Δ 使用百分点，帮助判断各组件的作用。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/root-ablation.png\" data-figure-title=\"RootMem 组件消融实验\" data-figure-caption=\"PPT 中的论文 Figure 6；同一评测设置下比较组件移除的影响。\" data-figure-source=\"https://arxiv.org/abs/2606.23283\" aria-label=\"放大查看：RootMem 组件消融实验\" aria-haspopup=\"dialog\"><img src=\"./assets/research/root-ablation.png\" alt=\"RootMem 组件消融实验\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>RootMem 组件消融实验</b><span>PPT 中的论文 Figure 6；同一评测设置下比较组件移除的影响。</span><a href=\"https://arxiv.org/abs/2606.23283\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">系统集成</p><h3>同样的结构，也能补充现有记忆系统</h3><p>接入 MemOS、LightMem 与 EverMemOS 后，准确率平均相对提升 26.36%。这里是对话级 MCQ，与上方记忆级设置分开看。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/root-systems.png\" data-figure-title=\"接入现有记忆系统后的对话级结果\" data-figure-caption=\"PPT 中的论文集成实验；括号为对应系统的相对变化。\" data-figure-source=\"https://arxiv.org/abs/2606.23283\" aria-label=\"放大查看：接入现有记忆系统后的对话级结果\" aria-haspopup=\"dialog\"><img src=\"./assets/research/root-systems.png\" alt=\"接入现有记忆系统后的对话级结果\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>接入现有记忆系统后的对话级结果</b><span>PPT 中的论文集成实验；括号为对应系统的相对变化。</span><a href=\"https://arxiv.org/abs/2606.23283\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section>"
      }
    ]
  },
  "xiaoyi": {
    "name": "小艺 · 个性化记忆使用",
    "eyebrow": "华为 · 个性化记忆使用",
    "title": "记忆要用得准，也要懂得克制",
    "paper": "个性化大模型记忆使用 · 多目标奖励与选择性后训练",
    "meta": "华为 · 小艺记忆功能研发实习生",
    "lead": "围绕记忆准确性、个性化适度性、任务质量与情绪回应，建立评测、数据和训练闭环。GRPO 提升整体质量，选择性 OPSD 把纠正信号落到具体问题片段。",
    "sources": [],
    "sourceNote": "资料依据：华为结题汇报中的“个性化大模型记忆使用”部分。方法图依据汇报整理，案例按原回复要点概括。",
    "chapters": [
      {
        "name": "问题与评测",
        "html": "<section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">记忆使用的目标</p><h3>相关信息要用上，无关信息要收住</h3><p>回答可能同时做好任务，又夹带不该提起的个人信息。评测因此同时检查：任务是否完成，记忆内容、时效和主体是否正确，情绪回应是否恰当，以及有没有无关引用或过度披露。</p><p>我参与构建评测与奖励体系，将这些要求转化为可诊断的反馈。放回 CoWork 的汇报场景：标注“待核验”体现记忆对判断的帮助；不把私人焦虑写进外发草稿，体现使用边界。</p></div><figure class=\"research-figure\"><button class=\"figure-open\" data-figure=\"./assets/huawei/objectives.svg\" data-figure-title=\"记忆使用的评估目标\" data-figure-caption=\"联合评估回复质量与使用边界，让关键缺陷进入训练反馈。\" aria-label=\"放大查看：记忆使用的评估目标\" aria-haspopup=\"dialog\"><img src=\"./assets/huawei/objectives.svg\" alt=\"记忆使用的评估目标\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>记忆使用的评估目标</b><span>联合评估回复质量与使用边界，让关键缺陷进入训练反馈。</span></figcaption></figure></section>"
      },
      {
        "name": "训练方法",
        "html": "<section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">训练数据 · 失败机制驱动</p><h3>换一个场景，保留真正需要判断的关系</h3><p>从基模失败样本、评测薄弱环节和候选回复对比中提炼失败机制，再改写人物与情境，保留时效、主体归属和隐私边界等决策关系。</p><p>经过结构校验、语义审计与反馈修复，保留适合训练的样本。模型看到问题与记忆；记忆角色、预期行为等标签仅用于监督和评判。</p></div><figure class=\"research-figure\"><button class=\"figure-open\" data-figure=\"./assets/huawei/data.svg\" data-figure-title=\"训练数据构建与质量控制\" data-figure-caption=\"保留问题与记忆之间的决策关系，通过审计与修复控制数据质量。\" aria-label=\"放大查看：训练数据构建与质量控制\" aria-haspopup=\"dialog\"><img src=\"./assets/huawei/data.svg\" alt=\"训练数据构建与质量控制\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>训练数据构建与质量控制</b><span>保留问题与记忆之间的决策关系，通过审计与修复控制数据质量。</span></figcaption></figure></section><section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">GRPO · 整体优化</p><h3>让同组回答在多项目标上共同比较</h3><p>基于当前问题与用户记忆生成多样候选回答，综合任务质量、记忆使用、情商表现与个性化克制，形成整体奖励。</p><p>根据组内相对表现优化策略，让有效使用记忆、尊重边界的回答获得更好的训练信号。它提供整体优化方向，具体问题片段由选择性纠正处理。</p></div><figure class=\"research-figure\"><button class=\"figure-open\" data-figure=\"./assets/huawei/grpo.svg\" data-figure-title=\"同题候选、多目标奖励与策略更新\" data-figure-caption=\"情商奖励结合共鸣、表达与接收；综合奖励关注回复的整体质量。\" aria-label=\"放大查看：同题候选、多目标奖励与策略更新\" aria-haspopup=\"dialog\"><img src=\"./assets/huawei/grpo.svg\" alt=\"同题候选、多目标奖励与策略更新\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>同题候选、多目标奖励与策略更新</b><span>情商奖励结合共鸣、表达与接收；综合奖励关注回复的整体质量。</span></figcaption></figure></section><section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">选择性 OPSD · 局部纠正</p><h3>保留有用的部分，纠正多说的内容</h3><p>在同题候选中，选择其他能力基本合格、但过度个性化较明显的回答 A，以及克制性更好且其他能力不退化的参考 B。Critic 定位 A 中需删除或泛化的片段，并纳入必要的前置语境。</p><p>冻结教师接收原输入、参考 B 与 A 的前缀；学生接收原输入与相同前缀。只在选中区域比较师生词元分布、更新学生。局部纠正聚焦无关引用和过度披露，GRPO 继续提供整体优化信号。</p></div><figure class=\"research-figure\"><button class=\"figure-open\" data-figure=\"./assets/huawei/opsd.svg\" data-figure-title=\"选择回答、定位片段、实施局部纠正\" data-figure-caption=\"纠正信号落到具体问题区域，保留回答中已经合理的内容。\" aria-label=\"放大查看：选择回答、定位片段、实施局部纠正\" aria-haspopup=\"dialog\"><img src=\"./assets/huawei/opsd.svg\" alt=\"选择回答、定位片段、实施局部纠正\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>选择回答、定位片段、实施局部纠正</b><span>纠正信号落到具体问题区域，保留回答中已经合理的内容。</span></figcaption></figure></section>"
      },
      {
        "name": "使用案例",
        "html": "<section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">真实案例 · 让记忆改变建议</p><h3>养狗建议，能否接上用户的工作安排？</h3><p>面对新手养狗的问题，对照模型给出固定喂食、散步时间的通用建议。训练后模型结合用户的居家办公安排，区分不同工作日的照护需求。</p><p>记忆的作用体现为建议更贴合用户的实际生活。回到 CoWork，这也是我关注的使用方式：让相关经历改变判断、计划与表达，同时把无关的私人信息留在适当的边界内。</p></div><figure class=\"research-figure\"><button class=\"figure-open\" data-figure=\"./assets/huawei/case.svg\" data-figure-title=\"记忆如何影响实际建议\" data-figure-caption=\"依据结题汇报中的真实案例整理，展示相关记忆对回答内容的具体作用。\" aria-label=\"放大查看：记忆如何影响实际建议\" aria-haspopup=\"dialog\"><img src=\"./assets/huawei/case.svg\" alt=\"记忆如何影响实际建议\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>记忆如何影响实际建议</b><span>依据结题汇报中的真实案例整理，展示相关记忆对回答内容的具体作用。</span></figcaption></figure></section>"
      }
    ]
  },
  "peregrm": {
    "name": "PereGRM · 个性化共情",
    "eyebrow": "用户画像与共情策略",
    "title": "同样是焦虑，合适的支持可以完全不同",
    "paper": "From Empathy to Personalized Empathy: Adapting Empathetic Strategies to Individual Users",
    "meta": "共同作者 · Findings of EMNLP 2026 · 已录用",
    "lead": "把用户经历与画像带入共情评价，让模型学会为这个人选择支持方式，而不只是输出一段通用安慰。",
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
        "html": "<section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">个性化共情</p><h3>相同的失落，不同的人需要不同支持</h3><p>论文图对比了通用安慰与两类个性化策略：偏行动的用户可能需要具体复盘；更需要情绪支持的用户可能更看重理解与接纳。</p><p>在 CoWork 里，历史帮助提出假设，但最新表达决定如何继续。“别再给我列待办”是一条当前边界，不是永久人格标签。</p><div class=\"empathy-selector\" role=\"group\" aria-label=\"比较两种支持需要\"><button data-empathy-choice=\"listen\" aria-pressed=\"true\">此刻只想被倾听</button><button data-empathy-choice=\"practice\" aria-pressed=\"false\">此刻希望解决问题</button></div><div id=\"empathy-example\" class=\"empathy-example\" aria-live=\"polite\"><span class=\"small-label\">用户：“别再给我列待办了。”</span><blockquote>“好，稿子先放着。你想从哪儿聊都行，我听着。”</blockquote><p>评价重点：接住经历，尊重明确边界。</p></div></div><figure class=\"research-figure portrait\"><button class=\"figure-open\" data-figure=\"./assets/research/empathy-case.png\" data-figure-title=\"通用安慰与个性化共情策略\" data-figure-caption=\"论文 Figure 1；图中画像用于解释策略差异，不把用户固定归类。\" data-figure-source=\"https://aclanthology.org/2026.findings-emnlp.2227/\" aria-label=\"放大查看：通用安慰与个性化共情策略\" aria-haspopup=\"dialog\"><img src=\"./assets/research/empathy-case.png\" alt=\"通用安慰与个性化共情策略\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>通用安慰与个性化共情策略</b><span>论文 Figure 1；图中画像用于解释策略差异，不把用户固定归类。</span><a href=\"https://aclanthology.org/2026.findings-emnlp.2227/\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section>"
      },
      {
        "name": "方法与数据",
        "html": "<section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">PersonaEmp 数据</p><h3>先从长期历史建立有依据的用户背景</h3><p>数据构建包括历史记忆、用户画像与寻求共情的问题，使研究能够检查回应是否贴合不同用户的经历和支持需求。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/personaemp-pipeline.png\" data-figure-title=\"PersonaEmp 数据构建流程\" data-figure-caption=\"论文 Figure 2：记忆提取、画像推断与共情问题构建。\" data-figure-source=\"https://aclanthology.org/2026.findings-emnlp.2227/\" aria-label=\"放大查看：PersonaEmp 数据构建流程\" aria-haspopup=\"dialog\"><img src=\"./assets/research/personaemp-pipeline.png\" alt=\"PersonaEmp 数据构建流程\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>PersonaEmp 数据构建流程</b><span>论文 Figure 2：记忆提取、画像推断与共情问题构建。</span><a href=\"https://aclanthology.org/2026.findings-emnlp.2227/\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">PereGRM 奖励建模</p><h3>为这个人、这次回应生成具体评价准则</h3><p>将用户信息和当前情境纳入 Judge，为情绪理解、表达与被支持者感受生成动态准则，形成细粒度奖励，再用于模型优化。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/peregrm-framework.png\" data-figure-title=\"PereGRM 动态评价与奖励框架\" data-figure-caption=\"论文 Figure 3；图中分数为论文方法示例，不是 CoWork 演示的评分。\" data-figure-source=\"https://aclanthology.org/2026.findings-emnlp.2227/\" aria-label=\"放大查看：PereGRM 动态评价与奖励框架\" aria-haspopup=\"dialog\"><img src=\"./assets/research/peregrm-framework.png\" alt=\"PereGRM 动态评价与奖励框架\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>PereGRM 动态评价与奖励框架</b><span>论文 Figure 3；图中分数为论文方法示例，不是 CoWork 演示的评分。</span><a href=\"https://aclanthology.org/2026.findings-emnlp.2227/\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><div class=\"figure-note\"><b>我的参与：</b>协助完成部分模型训练，并参与论文撰写与实验结果整理。</div>"
      },
      {
        "name": "实验与贡献",
        "html": "<section class=\"research-unit research-unit-wide\"><div class=\"research-copy\"><p class=\"section-label\">未见用户类型 · OOD</p><h3>同时检查用户泛化与不同 Judge 下的表现</h3><p>下图依据论文 Table 1 重绘，使用 Qwen3-8B 基座与 OOD 划分。两个面板分别由 Qwen3 与 DeepSeek Judge 评价，均为 1–5 分，越高越好。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/peregrm-ood.png\" data-figure-title=\"不同方法在 OOD 用户上的共情表现\" data-figure-caption=\"依据论文 Table 1 重绘；@8 表示聚合八轮动态评价。\" data-figure-source=\"https://aclanthology.org/2026.findings-emnlp.2227/\" aria-label=\"放大查看：不同方法在 OOD 用户上的共情表现\" aria-haspopup=\"dialog\"><img src=\"./assets/research/peregrm-ood.png\" alt=\"不同方法在 OOD 用户上的共情表现\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>不同方法在 OOD 用户上的共情表现</b><span>依据论文 Table 1 重绘；@8 表示聚合八轮动态评价。</span><a href=\"https://aclanthology.org/2026.findings-emnlp.2227/\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><section class=\"research-unit\"><div class=\"research-copy\"><p class=\"section-label\">方法分析</p><h3>共情框架和动态准则，是否都有帮助？</h3><p>左图比较是否使用共情评价框架；右图比较不同评价采样数 K 与固定准则。它们分别检验评价结构与动态评价的贡献。</p></div><figure class=\"research-figure \"><button class=\"figure-open\" data-figure=\"./assets/research/peregrm-analysis.png\" data-figure-title=\"共情评价框架与动态准则的分析\" data-figure-caption=\"论文 Figure 4；Judge 分数不等同于真实用户满意度。\" data-figure-source=\"https://aclanthology.org/2026.findings-emnlp.2227/\" aria-label=\"放大查看：共情评价框架与动态准则的分析\" aria-haspopup=\"dialog\"><img src=\"./assets/research/peregrm-analysis.png\" alt=\"共情评价框架与动态准则的分析\" loading=\"lazy\"><span class=\"figure-zoom-label\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 5 5M5.5 8h5M8 5.5v5\"/></svg>查看大图</span></button><figcaption><b>共情评价框架与动态准则的分析</b><span>论文 Figure 4；Judge 分数不等同于真实用户满意度。</span><a href=\"https://aclanthology.org/2026.findings-emnlp.2227/\" target=\"_blank\" rel=\"noopener noreferrer\">论文原文</a></figcaption></figure></section><div class=\"figure-note\"><b>我的贡献：</b>部分模型训练、论文写作与实验整理。作者与发表信息见 ACL Anthology。</div>"
      }
    ]
  }
};
