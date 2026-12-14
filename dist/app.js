'use strict';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const { cards, scenarios, projects } = window.COWORK;
const board = $('.workflow-board'), stage = $('#stage'), conversation = $('#conversation');
const memoryLayer = $('#developer-memory');
const detailDialog = $('#detail-dialog'), projectDialog = $('#project-dialog'), figureDialog = $('#figure-dialog');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const state = { scenario: 'work', focus: 'overview', playing: !motion.matches, project: null, chapter: 0 };
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const glyphs = { extract:'database', retrieve:'clock', empathy:'chat', task:'doc' };

function frontLink(card) {
  if (card.id === 'extract') {
    return `<div class="source-pair" id="sources" role="group" aria-label="两类记忆来源">
      <button data-detail="sources" id="source-app" aria-haspopup="dialog">${icon('overview-icon')}应用记录</button>
      <button data-detail="extract" id="source-text" aria-haspopup="dialog">${icon('chat')}对话文本</button>
    </div>`;
  }
  return `<button class="node-inspect" data-detail="${card.detail}" aria-haspopup="dialog">${icon(glyphs[card.id])}${card.action}</button>`;
}
for (const card of cards) {
  const { id, title, kind } = card;
  const node = document.createElement('article');
  node.id = id;
  node.className = 'memory-card';
  node.dataset.perspective = 'industry';
  node.setAttribute('aria-labelledby', id + '-title');
  node.innerHTML = `
    <header class="card-top">
      <h2 id="${id}-title">${title}</h2>
      <div class="card-controls" role="group" aria-label="${title}视角">
        <button data-card-mode="industry" data-card="${id}" aria-label="应用工程" aria-controls="${id}-front" aria-pressed="true">工程</button>
        <button data-card-mode="academic" data-card="${id}" aria-label="模型研究与训练" aria-controls="${id}-back" aria-pressed="false">研究</button>
      </div>
    </header>
    <div class="card-rotor">
      <div class="card-face card-front" id="${id}-front" aria-label="${title}的应用工程">
        <div class="node-main">
          <div class="node-text"><p class="node-copy"></p>${frontLink(card)}</div>
          <img class="object" src="./assets/flow-${id}.svg" alt="" width="200" height="170" draggable="false">
        </div>
        <ol class="execution-steps" aria-label="${kind}">${card.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      </div>
      <div class="card-face card-back" id="${id}-back" aria-label="${title}的模型研究与训练" aria-hidden="true" inert>
        <div class="research-summary">
          <h3></h3><p>${card.method}</p><p class="example"></p>
        </div>
        <button class="project-link" data-project="${card.project}" aria-haspopup="dialog">
          ${icon('book')}<strong>${card.projectName}</strong><span>${card.category}</span>${icon('expand')}
        </button>
      </div>
    </div>`;
  stage.append(node);
}

function syncPerspective() {
  const modes = $$('.memory-card').map(el => el.dataset.perspective);
  const selectedMode = modes.every(v => v === modes[0]) ? modes[0] : 'mixed';
  stage.dataset.perspective = selectedMode;
  $$('[data-all-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.allMode === selectedMode));
  $('.global-perspectives').setAttribute('aria-label', selectedMode === 'mixed' ? '各模块视角不同，可统一切换' : '统一切换四个模块的视角');
}

function switchCard(id, selected) {
  const node = $('#' + id);
  const research = selected === 'academic';
  node.dataset.perspective = selected;
  node.classList.toggle('is-flipped', research);
  const front = $('.card-front', node), back = $('.card-back', node);
  if ((research ? front : back).contains(document.activeElement))
    $(`[data-card-mode="${selected}"]`, node).focus({preventScroll:true});
  front.inert = research;
  front.setAttribute('aria-hidden', research);
  back.inert = !research;
  back.setAttribute('aria-hidden', !research);
  $$('[data-card-mode]', node).forEach(b => b.setAttribute('aria-pressed', b.dataset.cardMode === selected));
  syncPerspective();
}

function setFocusView(view) {
  const developer = view === 'developer', user = view === 'user';
  const layers = [[conversation, developer], [memoryLayer, !developer], ...$$('.memory-card').map(n => [n, user])];
  if (layers.some(([el, inactive]) => inactive && el.contains(document.activeElement)))
    $(`[data-focus-view="${view}"]`).focus({ preventScroll:true });
  const changing = state.focus !== view;
  state.focus = view;
  board.dataset.focus = view;
  for (const [el, inactive] of layers) {
    el.inert = inactive;
    el.setAttribute('aria-hidden', inactive);
  }
  $$('[data-focus-view]').forEach(button => button.setAttribute('aria-pressed', button.dataset.focusView === view));
  $('#motion-toggle').disabled = $('#replay').disabled = user;
  highlight(null);
  const wires = $('#wiring');
  wires.getAnimations().forEach(animation => animation.cancel());
  if (changing && !user && !motion.matches) {
    wires.animate([{opacity:0}, {opacity:0,offset:.44}, {opacity:1}], {duration:470, easing:'ease-in-out'});
  }
  scheduleWires();
}

$$('[data-focus-view]').forEach(button => button.addEventListener('click', () => setFocusView(button.dataset.focusView)));
$$('[data-all-mode]').forEach(button => button.addEventListener('click', () => {
  if (state.focus === 'user') setFocusView('developer');
  cards.forEach(card => switchCard(card.id, button.dataset.allMode));
}));

function renderMemoryLibrary() {
  const support = state.scenario === 'support';
  $('#memory-query').textContent = support ? '“上次脑子直接空白了。别再给我列待办了。”' : '“上次讲了一堆背景，领导最后还是问‘所以你建议怎么做’。”';
  const records = support ? [
    ['对话','当前边界','本轮有效','先倾听，暂时不要再列待办。','empathy'],
    ['对话','历史经历','上次汇报','被当场追问时，用户脑子一片空白。','history'],
    ['应用','日程安排','明早','汇报前还要带新人。','sources']
  ] : [
    ['对话','协作偏好','向这位领导汇报时','领导希望下属汇报时同步给出自己的建议。','extract'],
    ['应用','文档批注','本次汇报','正文写“预计三周”，原批注标的是“初估”。','task'],
    ['对话','历史经历','上次汇报','将估算说得过于肯定，后来被追问依据。','history']
  ];
  $('#memory-records').innerHTML = records.map(([source,label,scope,copy,detail]) => `
    <button class="store-record" data-detail="${detail}" data-source="${source === '对话' ? 'text':'app'}" aria-haspopup="dialog">
      <span class="record-label">${icon(source === '对话' ? 'chat' : 'doc')}${label}<small>${scope}</small></span>
      <span class="record-text">${copy}</span>
    </button>`).join('');
  $('#memory-other').innerHTML = '<span>其他记忆</span>' + (support ? '协作偏好、演练经历、分享权限…' : '本次限一页、会前带新人、外发前确认…');
  $('#context-summary').textContent = support ? '当前意愿、历史经历与回应边界' : '当前问题、召回记忆与工具证据';
  $$('[data-memory-scenario]').forEach(b => b.setAttribute('aria-pressed', b.dataset.memoryScenario === state.scenario));
}

function renderScenario() {
  const scene = scenarios[state.scenario], work = state.scenario === 'work';
  $('#scene-line').textContent = work ? '明早的汇报，CoWork 该记住什么？' : '汇报前的焦虑，CoWork 该如何回应？';
  $('#chat-body').innerHTML = scene.messages.map(([role,text,evidence,detail]) => {
    let copy = escapeHTML(text);
    if (evidence) copy = copy.replace(escapeHTML(evidence), `<a href="#${detail}" class="evidence" data-detail="${detail}" aria-haspopup="dialog" title="查看记忆依据">${escapeHTML(evidence)}</a>`);
    return `<div class="message-row ${role}">${role === 'agent' ? '<span class="speaker">'+icon('agent')+'</span>' : ''}<div class="message"><span class="sr-only">${role === 'agent' ? 'CoWork' : '用户'}</span>${copy}</div></div>`;
  }).join('');
  $('#chat-result').innerHTML = `<button class="chat-artifact" data-detail="${work ? 'extract' : 'empathy'}" aria-haspopup="dialog">
    ${icon(work ? 'database' : 'heart')}<span><strong>${work ? '协作记忆' : '回应依据'}</strong>
    <span>${work ? '领导希望下属汇报时同步给出自己的建议。' : '这一次，用户想先被倾听，暂时不需要待办。'}</span></span>${icon('expand')}</button>`;
  $('#chat-body').setAttribute('aria-labelledby','tab-' + state.scenario);
  $$('[data-scenario]').forEach(b => {
    const selected = b.dataset.scenario === state.scenario;
    b.setAttribute('aria-selected', selected);
    b.tabIndex = selected ? 0 : -1;
  });
  for (const card of cards) {
    const el = $('#' + card.id);
    $('.node-copy', el).textContent = card[state.scenario];
    $('.research-summary h3', el).textContent = work ? card.question : card.supportQuestion;
    $('.research-summary .example', el).textContent = work ? card.example : card.supportExample;
  }
  renderMemoryLibrary();
  stage.dataset.scenario = state.scenario;
  scheduleWires();
}
function setScenario(scene) {
  if (state.scenario === scene) return;
  state.scenario = scene;
  renderScenario();
}
$$('[data-scenario]').forEach(b => b.addEventListener('click', () => setScenario(b.dataset.scenario)));
$$('[data-memory-scenario]').forEach(b => b.addEventListener('click', () => setScenario(b.dataset.memoryScenario)));
$('.scenario-tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
  e.preventDefault();
  setScenario(e.key === 'Home' ? 'work' : e.key === 'End' ? 'support' : state.scenario === 'work' ? 'support' : 'work');
  $('#tab-' + state.scenario).focus({preventScroll:true});
});
$('#project-index').addEventListener('click', () => openDetail('projects'));


const detailHeader=(label,title,lead)=>`<p class="detail-eyebrow">${label}</p><h2 class="detail-title" id="detail-title">${title}</h2><p class="detail-lead">${lead}</p>`;
function detailMarkup(key){
 if (key === 'projects') return `<p class="detail-eyebrow">CoWork</p><h2 class="detail-title" id="detail-title">相关研究</h2>
   <div class="project-directory">${cards.map(card => `<button data-project="${card.project}" aria-haspopup="dialog">
     <img src="./assets/flow-${card.id}.svg" width="76" height="64" alt="">
     <span><small>${card.title} · ${card.category}</small><strong>${projects[card.project].name}</strong></span>${icon('expand')}
   </button>`).join('')}</div>`;
 if (key === 'context') return detailHeader('记忆召回','本轮上下文','CoWork 将当前请求、相关记忆和有权读取的工具结果一起交给模型。') +
   (state.scenario === 'work' ?
   `<section class="detail-block"><h3>当前任务</h3><p>准备一页汇报，写出自己的建议。先给用户看，暂不对外发送。</p></section>
   <section class="detail-block"><h3>召回记忆</h3><p>上一次，用户把粗估说得太确定，被追问时却给不出依据。这段经历提醒模型检查数字的确定性。</p></section>
   <section class="detail-block"><h3>工具证据</h3><p>文档批注保留了“初估”二字。数字需要标明“待核验”，私人经历则留在对话里。</p></section>` :
   `<section class="detail-block"><h3>当前意愿</h3><blockquote>“别再给我列待办了。”</blockquote><p>本轮先听用户说，暂停推进文档任务。</p></section>
   <section class="detail-block"><h3>召回记忆</h3><p>上次被追问时一片空白，可能是这次焦虑的原因。让用户自己确认，不把推测写进画像。</p></section>`);

 if(key==='sources')return detailHeader('两类记忆来源','同一个动作，可能有不同的原因','应用记录还原发生过的事，对话补充用户当时的想法和此刻的需求。两类信号保留各自来源，一起参与判断。')+`<section class="detail-block"><h3 class="blue-text">其他来源的用户记忆</h3><p>文档正文写“预计三周”，原批注标着“初估”。日历里排着带新人的安排，编辑记录显示用户反复打开同一页。这些是事实或行为线索。</p></section><section class="detail-block"><h3 class="rose-text">来自对话的个性化记忆</h3><p>“讲了一堆背景，领导还是问我建议怎么做”提示了这位负责人的汇报偏好。“别再给我列待办”给出了这次回应的边界。不能仅凭打开文档的次数猜出这些原因。</p></section><p class="detail-note">网页展示的是场景示意，没有接入真实文档、日历或个人记录。</p>`;
 if(key==='history')return detailHeader('逻辑相关的记忆','这段旧经历，为什么现在值得想起？','上次用户把粗估说得太肯定。这次的稿子有没有把初步估计写成承诺？')+`<section class="detail-block"><h3>上次会后的原话</h3><blockquote>“那个排期我本来只是粗估，讲的时候却说得像板上钉钉。后来被问怎么算的，我一下答不上来。”</blockquote><p>这段经历提醒 CoWork，在对外说明估计数字时标明不确定性，并保留核验依据。</p></section><section class="detail-block"><h3>RAG 如何组装上下文</h3><p>先按访问权限筛选记录，再做向量检索和重排。只搜“准备汇报”容易命中旧稿，却可能漏掉上次被追问的经历。把有原文依据的记忆和本轮请求、工具结果一起交给模型，才有机会改变回复。</p></section><section class="detail-block"><h3>两种使用方式</h3><p>准备草稿时，CoWork 会核对正文与批注。用户担心明天的汇报时，CoWork 可以先问一句“是不是怕明天又被当场问住？”，让用户确认。</p></section><div class="detail-actions"><button data-project="root">打开 RootMem / IMLogic 介绍</button></div>`;
 if (key === 'extract' && state.scenario === 'support') return detailHeader('记忆抽取','眼下的意愿只在这次对话中生效','“别再给我列待办了”给出了明确的回应边界。')+
   `<section class="detail-block"><h3>当下的请求</h3><p>先暂停准备汇报，听用户说说上次的经历。没有依据把它记成长期排斥建议。</p></section>
   <section class="detail-block"><h3>对话里隐含的担心</h3><p>“上次脑子直接空白了”与被当场追问的旧经历有关。先向用户确认，再决定怎么回应。</p></section>
   <div class="detail-actions"><button data-project="alps">查看 AlpsBench</button></div>`;
 if(key==='extract')return detailHeader('记忆抽取','从原话中抽取候选记忆','抽取的是有证据、有范围的记忆，不能把一次要求直接变成永久画像。')+`<section class="detail-block"><h3>隐式协作偏好</h3><blockquote>“上次讲了一堆背景，领导最后还是问‘所以你建议怎么做’。”</blockquote><p>这位领导希望下属汇报时同步给出自己的建议。下次向同一位领导汇报时，这条记忆才适用。</p></section><section class="detail-block"><h3>当前任务约束</h3><blockquote>“会前还得带新人，别整太多，一页就够。”</blockquote><p>会前时间有限，材料控制在一页。换到下一次汇报，页数仍需重新确认。</p></section><section class="detail-block"><h3>交付前确认</h3><blockquote>“先给我看看。”</blockquote><p>草稿先交给用户审阅。即使已获得文档编辑权限，也要等用户确认后才能对外分享。</p></section><div class="detail-actions"><button data-project="alps">打开 AlpsBench 介绍</button></div>`;
 if(key==='task' && state.scenario==='support')return detailHeader('任务回复','任务先停在这里','用户明确说不想再听待办，CoWork 暂停文档流程。')+
  `<section class="detail-block"><h3>保留进度</h3><p>保存最近一次完成的步骤和草稿。用户愿意继续时，先核对文档是否有改动，再恢复任务。</p></section><section class="detail-block"><h3>保留边界</h3><p>暂停期间不推进外发，也不把私人感受写进草稿。</p></section><div class="detail-actions"><button data-project="xiaoyi">查看小艺项目</button></div>`;
 if(key==='task')return detailHeader('记忆使用','哪些记忆应该写进汇报稿？','上次的经历提醒 CoWork 核对数字。批注里的“初估”才是标注“待核验”的直接依据。')+`<section class="detail-block"><h3>草稿里应该有什么</h3><p>在正文中加入“My recommendation”，写明自己的建议。对不确定的数字标注“待核验”，附上批注依据。对外分享之前等用户确认。</p></section><section class="detail-block"><h3>哪些内容留在私人对话</h3><p>用户上次被追问时的紧张和自我怀疑，不写进发给负责人的草稿。这段经历可以帮助 CoWork 做判断。</p></section><section class="detail-block"><h3>执行中断时</h3><p>Agent Harness 根据工具的 Schema 校验参数。读取批注超时后重试，模型不可用时切换备用模型。中断后从最近的检查点恢复，避免重复提交。</p></section><div class="detail-actions"><button data-project="xiaoyi">查看小艺项目</button></div>`;
 if (state.scenario==='work') return detailHeader('个性化共情','把担心留在私人对话里','用户这次想先看一页草稿。此刻有帮助的回应，是把他担心的细节处理好。')+
  `<section class="detail-block"><h3>尊重当前意愿</h3><p>把用户自己的建议写进材料，对初估数字保留核验依据。对外的草稿无需提及上次被问住的经历。</p></section>
  <section class="detail-block"><h3>同一段经历，不同的回应</h3><p>当用户明确说“别再给我列待办了”，CoWork 就应停下任务，留出空间先听他说。</p></section><div class="detail-actions"><button data-project="peregrm">查看 PereGRM</button></div>`;
 return detailHeader('个性化共情' ,'此刻，他已经说清楚需要什么。','历史帮助理解压力来源，最新表达划定回应边界。')+`<section class="detail-block"><h3>用户的明确边界</h3><blockquote>“别再给我列待办了。”</blockquote><p>停止推动任务，也不把这句话记成“用户永远不喜欢建议”。如果之后他想模拟被追问的场景，再切换到陪练。</p></section><section class="detail-block"><h3>一个可以被纠正的猜测</h3><p>“是不是怕明天又被当场问住？”以问题表达，不声称系统比本人更了解其内心。</p></section><div class="detail-actions"><button data-project="peregrm">打开个性化共情研究</button></div>`;
}
function openDetail(key){$('#detail-content').innerHTML=detailMarkup(key);if(!detailDialog.open)detailDialog.showModal();detailDialog.scrollTop=0;}
function openProject(id){
 const p=projects[id];if(!p)return;
 if(detailDialog.open)detailDialog.close();state.project=id;state.chapter=0;
 $('#project-breadcrumb').textContent='相关工作 / '+p.name;
 $('#project-header').innerHTML=`<p class="eyebrow">${p.eyebrow}</p><h2 id="project-title">${escapeHTML(p.title)}</h2><p class="project-meta">${p.meta}</p><p class="project-lead">${p.lead}</p>`;
 $('#project-tabs').innerHTML=p.chapters.map((c,i)=>`<button role="tab" id="project-tab-${i}" aria-controls="project-panel" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-chapter="${i}">${c.name}</button>`).join('');
 $('#project-sources').innerHTML=p.sources.length?`<span>资料与原文</span>${p.sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`).join('')}`:'';
 $('#project-sources').hidden=!p.sources.length;
 renderChapter(0,false);if(!projectDialog.open)projectDialog.showModal();$('.project-scroll').scrollTop=0;
}
function renderChapter(index,keepPosition=true){
 const p=projects[state.project];if(!p||!p.chapters[index])return;state.chapter=index;
 $('#project-panel').innerHTML=p.chapters[index].html;$('#project-panel').setAttribute('aria-labelledby','project-tab-'+index);
 $('#chapter-previous').disabled=index===0;$('#chapter-next').disabled=index===p.chapters.length-1;$('#chapter-label').textContent=p.chapters[index].name;
 $$('[data-chapter]').forEach(b=>{const selected=Number(b.dataset.chapter)===index;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;});
 // Keep tabs visible when a long chapter has been scrolled, without jumping the page underneath.
 if(keepPosition){const scroll=$('.project-scroll'),panel=$('#project-panel'),tabs=$('#project-tabs');const target=Math.max(0,panel.offsetTop-scroll.offsetTop-tabs.offsetHeight-16);if(scroll.scrollTop>target)scroll.scrollTop=target;}
}
function openFigure(button){
 const {figure,figureTitle,figureCaption,figureSource}=button.dataset;
 $('#figure-title').textContent=figureTitle;$('#figure-caption').textContent=figureCaption;
 const img=$('#figure-image');img.src=figure;img.alt=figureTitle;
 const source=$('#figure-source');source.hidden=!figureSource;if(figureSource)source.href=figureSource;else source.removeAttribute('href');
 $('#figure-stage').classList.remove('is-original');$('#figure-size').setAttribute('aria-pressed','false');$('#figure-size').textContent='原始尺寸';
 figureDialog.showModal();$('#figure-stage').scrollTo(0,0);
}
$('#figure-size').addEventListener('click',()=>{const original=$('#figure-stage').classList.toggle('is-original');$('#figure-size').setAttribute('aria-pressed',String(original));$('#figure-size').textContent=original?'适应窗口':'原始尺寸';$('#figure-stage').scrollTo(0,0);});
$('#project-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const n=projects[state.project].chapters.length;const index=e.key==='Home'?0:e.key==='End'?n-1:(state.chapter+(e.key==='ArrowRight'?1:-1)+n)%n;renderChapter(index);$('#project-tab-'+index).focus();});
document.addEventListener('click',e=>{
 const b=e.target.closest('button, a[data-detail]');if(!b)return;
 if(b.matches('a[data-detail]'))e.preventDefault();
 if(b.dataset.cardMode)switchCard(b.dataset.card,b.dataset.cardMode);
 if(b.dataset.detail)openDetail(b.dataset.detail);
 if(b.dataset.project)openProject(b.dataset.project);
 if(b.dataset.figure)openFigure(b);
 if(b.dataset.close)$('#'+b.dataset.close).close();
 if(b.hasAttribute('data-chapter'))renderChapter(Number(b.dataset.chapter));
 if(b.hasAttribute('data-chapter-step')){const next=state.chapter+Number(b.dataset.chapterStep);renderChapter(next);$('#project-tab-'+state.chapter).focus({preventScroll:true});}
 if(b.dataset.empathyChoice){const listen=b.dataset.empathyChoice==='listen';$$('[data-empathy-choice]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#empathy-example').innerHTML=listen?`<span class="small-label">用户：“别再给我列待办了。”</span><blockquote>“好，稿子先放着。你想从哪儿聊都行，我听着。”</blockquote><p>评价重点：接住经历，尊重明确边界，不继续推任务。</p>`:`<span class="small-label">用户：“别光安慰我，陪我演练一次被追问吧。”</span><blockquote>“好，我来当负责人。先问一句：这个三周，是承诺还是估算？你按自己的方式答。”</blockquote><p>评价重点：按当前意愿进入陪练，针对已知压力源提供具体帮助。</p>`;}
});

// Work on the actual grid coordinates. One SVG shares the stage's coordinate
// system even when the presentation is fitted to a short window.
const SVG_NS = 'http://www.w3.org/2000/svg';
function svgNode(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
  return el;
}
function roundedPath(raw, radius) {
  const points = raw.filter((p,i) => !i || p[0] !== raw[i-1][0] || p[1] !== raw[i-1][1]);
  let d = 'M' + points[0].join(' ');
  for (let i=1; i<points.length-1; i++) {
    const a=points[i-1], b=points[i], c=points[i+1];
    const l1=Math.hypot(b[0]-a[0],b[1]-a[1]), l2=Math.hypot(c[0]-b[0],c[1]-b[1]);
    const k=Math.min(radius,l1/2,l2/2);
    const before=b.map((v,j)=>v+(a[j]-v)*k/l1), after=b.map((v,j)=>v+(c[j]-v)*k/l2);
    d+=' L'+before.join(' ')+' Q'+b.join(' ')+' '+after.join(' ');
  }
  return d+' L'+points.at(-1).join(' ');
}
let renderFrame, hotNode;
function scheduleWires() {
  cancelAnimationFrame(renderFrame);
  renderFrame = requestAnimationFrame(rebuildWires);
}
function rebuildWires() {
  const svg = $('#wiring'), routes = $('#routes'), particles = $('#particles');
  if (!stage.offsetWidth) return;
  svg.setAttribute('viewBox', '0 0 '+stage.offsetWidth+' '+stage.offsetHeight);
  routes.replaceChildren();
  particles.replaceChildren();
  if (state.focus === 'user') return;
  // Use final layout positions while the panels are lifting into view.
  const rect = id => {
    const node = $('#'+id);
    const width = node.offsetWidth, height = node.offsetHeight;
    let left = node.offsetLeft, top = node.offsetTop;
    for (let parent=node.offsetParent; parent && parent!==stage; parent=parent.offsetParent) {
      left+=parent.offsetLeft + parent.clientLeft;
      top+=parent.offsetTop + parent.clientTop;
    }
    return {left, top, right:left+width, bottom:top+height, cx:left+width/2, cy:top+height/2};
  };
  const e = rect('extract'), r = rect('retrieve'), t = rect('task'), p = rect('empathy');
  const c = rect('conversation'), m = rect('memory-library'), q = rect('conversation-signal'), k = rect('context');
  const developer = state.focus === 'developer', isWork = state.scenario === 'work';
  function route(source, target, channel, points, delay, active=true) {
    const d = roundedPath(points, 10);
    const g = svgNode('g', {class:'wire-group '+channel+(active?'':' is-dim'), 'data-from':source, 'data-to':target});
    const path = svgNode('path',{d, class:'wire-base'});
    g.append(path);
    const [x,y] = points.at(-1), [px,py] = points.at(-2);
    const angle = Math.atan2(y-py,x-px)*180/Math.PI;
    g.append(svgNode('path',{class:'wire-tip',d:'M-5 -3 0 0 -5 3', transform:'translate('+x+' '+y+') rotate('+angle+') translate(-9 0)'}));
    for(const [cx,cy] of [points[0],points.at(-1)]) {
      g.append(svgNode('circle',{cx,cy,r:4.2,class:'port-ring'}),svgNode('circle',{cx,cy,r:1.65,class:'port-center'}));
    }
    routes.append(g);
    if (!active) return;
    const dot = svgNode('circle',{class:'flow-dot '+channel, r:3.3});
    dot.style.offsetPath = 'path("'+d+'")';
    dot.style.setProperty('--delay', delay+'s');
    particles.append(dot);
  }
  // The overview anchors the four nodes to the conversation. The developer
  // layer exposes the separate write, read and context assembly ports.
  if (document.documentElement.classList.contains('presentation')) {
    const bridge = (x1,y1,x2,y2,delta=0) => {
      const mid = (x1+x2)/2+delta;
      return [[x1,y1],[mid,y1],[mid,y2],[x2,y2]];
    };
    if (developer) {
      route('conversation','extract','rose',bridge(q.left,q.cy,e.right,e.top+76),0);
      const storePort = Math.min(m.top+74, e.bottom-72);
      for (const [color,dy] of [['blue',-8],['rose',8]]) {
        route('extract','memory',color,[[e.right,storePort+dy],[m.left,storePort+dy]],1);
        route('memory','retrieve',color,[[m.right,storePort+dy],[r.left,storePort+dy]],2);
      }
      route('retrieve','context',isWork?'blue':'rose',bridge(r.left,r.bottom-35,k.right,k.top+20,-12),3);
      route('context','task','blue',bridge(k.right,k.bottom-23,t.left,t.cy+22,12),4,isWork);
      route('context','empathy','rose',bridge(k.left,k.cy,p.right,p.cy+32),4,!isWork);
    } else {
      route('conversation','extract','rose',bridge(c.left,e.cy-42,e.right,e.cy-16),0);
      route('extract','conversation','blue',bridge(e.right,e.cy+16,c.left,e.cy+42),1);
      for (const [color,shift] of [['blue',-9],['rose',9]]) {
        route('conversation','retrieve',color,bridge(c.right,r.cy+26+shift,r.left,r.cy-12+shift,shift),2);
      }
      route('retrieve','task','blue',[[r.cx,r.bottom],[t.cx,t.top]],3,isWork);
      route('conversation','empathy','rose',bridge(c.left,p.cy-35,p.right,p.cy-10),3,!isWork);
      route('task','conversation','blue',bridge(t.left,t.cy-10,c.right,t.cy+34),4,isWork);
      route('empathy','conversation','rose',bridge(p.right,p.cy+12,c.left,p.cy+36),4,!isWork);
    }
  } else {
    // The narrow reading layout uses vertical, separated rails.
    const start = developer ? q : c;
    if (e.top === r.top) {
      const input = start.left - 64, write = m.left - 26, read = start.right + 42;
      route('conversation','extract','rose',[[start.left,start.cy],[input,start.cy],[input,e.top]],0);
      if (developer) {
        route('extract','memory','blue',[[write,e.top],[write,m.cy],[m.left,m.cy]],1);
        route('memory','retrieve','blue',[[m.right,m.cy],[read,m.cy],[read,r.top]],2);
      } else route('conversation','retrieve','blue',[[c.right,c.cy],[read,c.cy],[read,r.top]],2);
      const cross=(r.bottom+t.top)/2;
      route('retrieve','task','blue',[[r.cx,r.bottom],[r.cx,t.top]],3,isWork);
      route('retrieve','empathy','rose',[[r.left+28,r.bottom],[r.left+28,cross],[p.cx,cross],[p.cx,p.top]],3,!isWork);
    } else {
      const width = stage.offsetWidth;
      if (developer) {
        route('conversation','extract','rose',[[q.left,q.cy],[-13,q.cy],[-13,e.top+50],[e.left,e.top+50]],0);
        route('extract','memory','blue',[[e.right,e.cy],[width+12,e.cy],[width+12,m.cy],[m.right,m.cy]],1);
        route('memory','retrieve','blue',[[m.left,m.bottom-40],[-7,m.bottom-40],[-7,r.top+40],[r.left,r.top+40]],2);
      } else {
        route('conversation','extract','rose',[[c.cx,c.bottom],[e.cx,e.top]],0);
        route('extract','retrieve','blue',[[e.cx,e.bottom],[r.cx,r.top]],2);
      }
      route('retrieve','task','blue',[[r.cx,r.bottom],[t.cx,t.top]],3,isWork);
      route('retrieve','empathy','rose',[[r.right,r.bottom-44],[width+12,r.bottom-44],[width+12,p.cy],[p.right,p.cy]],3,!isWork);
    }
  }
  highlight(hotNode);
}
function highlight(id) {
  hotNode = id;
  $$('.wire-group').forEach(g => g.classList.toggle('is-active', g.dataset.from===id || g.dataset.to===id));
}
for (const el of $$('.memory-card, #memory-library, #conversation-signal, #context')) {
  const id = {'memory-library':'memory','conversation-signal':'conversation'}[el.id] || el.id;
  el.addEventListener('pointerenter',()=>highlight(id));
  el.addEventListener('pointerleave',()=>highlight(null));
  el.addEventListener('focusin',()=>highlight(id));
  el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget))highlight(null);});
  if (el.classList.contains('memory-card')) el.addEventListener('keydown',e=>{
    if(e.key==='Escape' && el.classList.contains('is-flipped')) switchCard(id,'industry');
  });
}
function setMotion(playing) {
  state.playing = playing;
  board.dataset.playing = playing;
  const btn = $('#motion-toggle'), label = playing ? '暂停信息流' : '播放信息流';
  btn.setAttribute('aria-label',playing ? '暂停信息流动画' : '播放信息流动画');
  btn.title = label;
  btn.innerHTML = icon(playing?'pause':'play')+'<span>'+label+'</span>';
}
function toast(text) {
  $('#toast').textContent=text;
  $('#toast').classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(()=>$('#toast').classList.remove('show'),1800);
}
$('#motion-toggle').addEventListener('click',()=>setMotion(!state.playing));
$('#replay').addEventListener('click',()=>{ setMotion(true); scheduleWires(); });
motion.addEventListener('change',e=>setMotion(!e.matches));
for (const dialog of [detailDialog,projectDialog,figureDialog]) {
  dialog.addEventListener('click',e=>{
    if (e.target!==dialog) return;
    const b = dialog.getBoundingClientRect();
    if (e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) dialog.close();
  });
}
const observer = new ResizeObserver(scheduleWires);
[stage,conversation,memoryLayer].forEach(el=>observer.observe(el));
window.addEventListener('resize', scheduleWires);
syncPerspective();
setMotion(state.playing);
renderScenario();
setFocusView('overview');
