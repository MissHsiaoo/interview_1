'use strict';

window.COWORK = {
  scenarios: {
    work: {
      title: '“三周上线”能写进汇报吗？',
      lead: '上次，团队把小林估的工期当成了承诺。领导追问“怎么算的”，小林没答上来。明早又要汇报了。',
      messages: [
        ['user','帮我改改明早的汇报稿。上次刚讲完背景，领导就问我“你建议怎么做？”','你建议怎么做？','extract'],
        ['agent','那就把你的建议放在开头。稿子上写着“三周上线”，可研发在批注里说是初估。这三周是怎么算的？','这三周是怎么算的？','history'],
        ['user','开发两周，测试一周。我建议先按这个排。明早还得带新人，一页就好。','明早还得带新人，一页就好','extract'],
        ['agent','一页稿写好了。开头我改成了“建议按三周排期，开发两周，测试一周。上线日期待研发确认。”','上线日期待研发确认','task']
      ],
      takeaway: 'CoWork 为什么追问工期依据？',
      takeawayCopy: '批注提醒它写“待确认”，上次的追问提醒它补依据。',
      takeawayDetail: 'history',
      signal: '“帮我改改明早的汇报稿。”',
      records: [
        ['对话','上次的教训','上次会后','估算被当成了承诺，小林没能说清依据。','history'],
        ['应用','研发的批注','本次草稿','“三周”是初估，研发还没确认上线日期。','sources'],
        ['对话','领导的偏好','向这位领导汇报时','汇报进度时，领导还想听小林自己的建议。','extract']
      ],
      other: '明早带新人、本次限一页、历次汇报稿…',
      context: '建议放开头，补上工期依据，标明日期待确认。'
    },
    support: {
      title: '“明天又被问住怎么办？”',
      lead: '稿子改好了，工期也算清了。可一想到明早要站在那间会议室里，小林还是睡不着。',
      messages: [
        ['user','稿子看了好几遍，按说都准备好了。可我一想到明天就睡不着。','一想到明天就睡不着','extract'],
        ['agent','还有数字没把握，还是怕像上次那样，突然被问住？','怕像上次那样，突然被问住','history'],
        ['user','怕又答不上来。上次一屋子人都看着我，我脑子一片空白。今晚先别练了，听我说说吧。','今晚先别练了，听我说说吧','empathy'],
        ['agent','好，今晚先不练。大家都在等你开口，那几秒钟一定特别漫长。慢慢说，我听着。']
      ],
      takeaway: '为什么没有接着模拟提问？',
      takeawayCopy: '小林说“听我说说吧”。这时，倾听比追问更有用。',
      takeawayDetail: 'empathy',
      signal: '“可我一想到明天就睡不着。”',
      records: [
        ['对话','上次的经历','上次会后','领导追问工期，小林一时答不上来。','history'],
        ['应用','准备进度','今晚的草稿','开发和测试的用时已经写进稿子。','sources'],
        ['对话','小林此刻的需要','仅限今晚','“今晚先别练了，听我说说吧。”','empathy']
      ],
      other: '领导的偏好、文档批注、明早的日程…',
      context: '小林担心再次被问住。先听完，暂停演练。'
    }
  },
  cards: [
    {
      id:'extract', title:'记忆抽取', project:'alps', projectName:'AlpsBench',
      category:'隐式偏好抽取', research:'从一句追问里，读出谁的偏好？',
      steps:['读原话','辨认对象','标注期限'],
      work:{
        copy:'领导希望听到建议。小林这次时间紧，只要一页。',
        question:'“一页就好”是长期偏好吗？',
        method:'识别没说出口的偏好',
        description:'AlpsBench 分别标注直接表达和间接线索，比较模型在两种说法下会漏掉多少信息。',
        example:'一句“你建议怎么做”，透露了领导的汇报偏好。'
      },
      support:{
        copy:'小林说“今晚先别练了”。这句话只决定今晚怎么聊。',
        question:'“今晚不练”该记多久？',
        method:'区分当下意愿和长期偏好',
        description:'把用户说过的话和模型推测的偏好分开标注，检查每个推断能否在原话里找到依据。',
        example:'今晚想倾诉，明天仍可能需要陪练。'
      }
    },
    {
      id:'retrieve', title:'记忆召回', project:'root', projectName:'RootMem / IMLogic', shortName:'RootMem',
      category:'隐式逻辑检索', research:'怎样找回真正改变决策的往事？',
      steps:['权限过滤','RAG 检索','相关性重排'],
      work:{
        copy:'旧稿里没有那次追问。CoWork 从上次会后的私聊里找到了它。',
        action:'看上次的原话', detail:'history',
        question:'只搜“汇报”，能找到那次追问吗？',
        method:'检索能改变判断的记忆',
        description:'RootMem 把经历提炼成有依据的规则。IMLogic 测试模型能否找到语义不同却影响决定的记忆。',
        example:'再报工期时，要把估算依据一起写上。'
      },
      support:{
        copy:'小林提到明天。日历上的汇报让 CoWork 想起上次被问住的事。',
        action:'看上次的原话', detail:'history',
        question:'“睡不着”怎么让人想起汇报？',
        method:'找回用词不同的相关经历',
        description:'只匹配“睡不着”容易找到作息记录。结合明早的汇报，才有理由找回上次被问住的经历。',
        example:'这段经历提示一种可能，原因还得问小林。'
      }
    },
    {
      id:'task', title:'任务回复', project:'xiaoyi', projectName:'华为小艺',
      category:'记忆使用与后训练', research:'哪些记忆该用，哪些话不该说？',
      steps:['组装上下文','核对批注','生成草稿'],
      work:{
        copy:'写清三周怎么算，注明日期待确认。小林上次的窘境留在私聊里。',
        action:'对照修改前后', detail:'task',
        question:'记得的事，都该写进稿子吗？',
        method:'训练模型用好记忆、守住隐私',
        description:'在小艺项目中，用 GRPO 比较整份回复的质量，再用选择性 OPSD 纠正泄露隐私的片段。',
        example:'写清三周的依据，省去“上次你没答上来”。'
      },
      support:{
        copy:'稿子已经写好。小林说先别练，CoWork 就停下模拟提问。',
        action:'查看暂停的任务', detail:'task',
        question:'什么情况下不该再给建议？',
        method:'检测过度个性化',
        description:'即使工期和汇报经历都记对了，用户明确说想倾诉时，继续追问数字仍然会打断对话。',
        example:'保留稿子，等小林主动想练时再继续。'
      }
    },
    {
      id:'empathy', title:'个性化共情', project:'peregrm', projectName:'PereGRM',
      category:'个性化共情奖励', research:'同样的焦虑，该倾听还是陪练？',
      steps:['理解处境','确认需要','选择回应'],
      work:{
        copy:'小林在赶稿。帮忙把最怕被问到的数字讲清楚，比说“别紧张”更有用。',
        action:'看两种回应', detail:'empathy',
        question:'帮忙改稿，也算共情吗？',
        method:'按个人需要评价共情',
        description:'PereGRM 根据用户的经历和当前请求生成评分标准，训练模型选择合适的支持方式。',
        example:'此刻能帮小林的是准备好下一句回答。'
      },
      support:{
        copy:'先问小林在怕什么。听到“听我说说吧”，就把时间留给小林。',
        action:'比较倾听和陪练', detail:'empathy',
        question:'同样是焦虑，该倾听还是陪练？',
        method:'按倾诉或演练的需要评分',
        description:'PereGRM 根据个人经历和当下意愿调整评分标准。想练习时奖励具体提问，想倾诉时奖励倾听。',
        example:'“我听着”在今晚有帮助，换到陪练时就不够。'
      }
    }
  ]
};
