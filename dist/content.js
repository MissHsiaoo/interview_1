'use strict';
window.COWORK = {
  scenarios: {
    work: {messages:[
      ['user','明早要汇报，上次讲了一堆背景，领导最后还是问“所以你建议怎么做”。这次也要把“My recommendation”加上。','上次讲了一堆背景，领导最后还是问“所以你建议怎么做”','extract'],
      ['agent','好的，那把你的建议也放入文本内容。'],
      ['user','会前还得带新人，别整太多，一页就够。先给我看看。','会前还得带新人，别整太多，一页就够','extract'],
      ['agent','一页草稿好了。有个数正文里写得挺肯定，但原批注标的是“初估”。我在旁边加了“待核验”，批注也附上了。你看过再往外发。','我在旁边加了“待核验”','task']
    ]},
    support:{messages:[
      ['user','文档开了一下午，一个字都不想动。我是不是就不适合做汇报。'],
      ['agent','是材料里还有地方拿不准，还是一想到明天又可能被当场问住，就没法继续了？','一想到明天又可能被当场问住','history'],
      ['user','后面那个。上次脑子直接空白了。别再给我列待办了。','别再给我列待办了','empathy'],
      ['agent','好，稿子先放着。准备了那么久，偏偏那一刻说不出话，回来还一直想着——你想从哪儿聊都行，我听着。']
    ]}
  },
  cards: [
    {
      id:'extract', title:'记忆抽取', kind:'Extraction', project:'alps', projectName:'AlpsBench',
      steps:['多源采集','意图识别','结构化入库'],
      work:'结合日历与对话，区分领导的汇报偏好和这次的篇幅要求。',
      support:'把上次汇报的经历与今天的情绪分开，保留当下的明确要求。',
      detail:'extract', action:'候选记忆',
      question:'“一页就够”是偏好，还是临时要求？',
      supportQuestion:'“别列待办”这句话，应该记多久？',
      method:'AlpsBench 从真实对话中标注隐式记忆，核验原文依据、适用对象和语境。',
      example:'领导希望听到建议，页数限制只对本次有效。',
      supportExample:'保留用户此刻的意愿，避免推断他一向排斥建议。',
      category:'隐式记忆抽取评测'
    },
    {
      id:'retrieve', title:'记忆召回', kind:'Retrieval', project:'root', projectName:'RootMem / IMLogic',
      steps:['权限过滤','RAG 检索','重排与缓存'],
      work:'把上次被追问的经历和文档里的批注一起放进模型上下文。',
      support:'从历史对话中找回上次被追问的经历，让模型理解这次顾虑的来由。',
      detail:'history', action:'查看召回依据',
      question:'找到了旧稿，怎么却漏了那次追问？',
      supportQuestion:'没提到那次汇报，能找回焦虑的来由吗？',
      method:'RootMem 将经历提炼为有出处的规则。IMLogic 检验模型能否排除语义干扰，找出关键约束。',
      example:'在有限的检索时间里，找回会影响决策的经历。',
      supportExample:'“脑子空白”关联到那次追问，提醒模型先确认。',
      category:'逻辑检索与评测'
    },
    {
      id:'task', title:'任务回复', kind:'Task response', project:'xiaoyi', projectName:'华为小艺 · 记忆使用',
      steps:['组装上下文','调用工具','核验与交付'],
      work:'草稿写明个人建议，初估数字标注“待核验”，分享前请用户确认。',
      support:'保留草稿和任务进度，等用户愿意继续时，再从上次停下的地方接着写。',
      detail:'task', action:'查看执行过程',
      question:'哪些记忆该用，哪些不该写进草稿？',
      supportQuestion:'任务暂停后，哪些信息还用得上？',
      method:'小艺项目结合多目标奖励、GRPO 和 OPSD，训练模型选择相关记忆，减少误用和过度个性化。',
      example:'草稿标出“待核验”，把私人经历留在对话里。',
      supportExample:'保留草稿进度。用户愿意继续时，再接着写。',
      category:'多目标后训练'
    },
    {
      id:'empathy', title:'个性化共情', kind:'Personalized empathy', project:'peregrm', projectName:'PereGRM',
      steps:['识别情绪','匹配策略','调整语气'],
      work:'用户想先看草稿。帮他把建议写清楚，把上次的尴尬留在私人对话里。',
      support:'听到“别再给我列待办了”，暂停任务，先听用户说说上次被问住的感受。',
      detail:'empathy', action:'查看回应依据',
      question:'有过尴尬的经历，就需要安慰吗？',
      supportQuestion:'面对汇报前的焦虑，该倾听还是陪练？',
      method:'PereGRM 根据用户画像生成评价准则，用细粒度奖励训练模型选择合适的共情策略。',
      example:'用户想先看草稿，帮他处理好细节更合适。',
      supportExample:'用户说不想听待办，就先停下，听他说。',
      category:'个性化奖励建模'
    }
  ]
};
