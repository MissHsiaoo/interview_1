'use strict';
const $=(selector,scope=document)=>scope.querySelector(selector);
const $$=(selector,scope=document)=>[...scope.querySelectorAll(selector)];
const {cards,scenarios,projects,flows,lenses}=window.COWORK;
const stage=$('#stage'), detailDialog=$('#detail-dialog'), projectDialog=$('#project-dialog'), figureDialog=$('#figure-dialog');
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
const state={scenario:'work',focus:'user',wireTransitionUntil:0,revealed:true,playing:!motion.matches,elapsed:0,lastTime:null,project:null,chapter:0};
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const moduleIcons={extract:'M5 4h10M5 9h7M5 14h4m4-1 3 3 5-6',retrieve:'M14 14l6 6M16 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0',task:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h5',empathy:'M4 4h16v12H9l-5 4zM8 9h8M8 12h5'};
const projectButton=card=>`<button class="project-link" data-project="${card.project}"><b>${escapeHTML(card.projectName)}</b><span>方法与评测</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4"/></svg></button>`;
function engineeringMarkup(id){
 const lens=lenses[id],steps=`<ol class="execution-steps">${lens.steps.map(s=>`<li>${escapeHTML(s)}</li>`).join('')}</ol>`;
 const outputs={
  extract:`<div class="engineering-output"><span class="lens-label">结构化候选记忆集</span><ul class="memory-candidates">${flows.extract.memories.map(s=>`<li>${escapeHTML(s)}</li>`).join('')}<li class="memory-more">更多候选 …</li></ul><small>应用信息 + 对话日志；保留来源、时效与适用范围。</small></div>`,
  retrieve:`<div class="engineering-output"><div class="bank-line"><span class="lens-label">从记忆库召回，组装本轮上下文</span><button class="archived-evidence" data-detail="history">查看一段历史 ↗</button></div><p class="bank-categories">带上来源、主体与时效，筛选本轮相关的记忆。</p><div class="context-package"><span>当前问题</span><i>+</i><span>召回记忆</span><i>+</i><span>工具证据</span><b>→ 模型上下文</b></div><small>RAG memory system：检索结果带来源，参与回复。</small></div>`,
  task:`<div class="engineering-output"><span class="lens-label">Harness：交付回复，也处理失败</span><div class="runtime-contract"><span>工具 Schema</span><span>超时重试</span><span>模型降级</span><span>Checkpoint 恢复</span></div><small>已保存状态可恢复；对外操作等待确认。</small></div>`,
  empathy:`<div class="engineering-output"><span class="lens-label">用现有模型组织情绪回应</span><p class="engineering-description">把历史经历、当前表达和语气要求放进提示词，由基模生成支持性回答。</p><small>遵循当前指令；回应效果依赖模型已有能力。</small></div>`
 };
 return steps+outputs[id]+`<button class="capability-bridge" data-card-mode="academic" data-card="${id}"><span>${escapeHTML(lens.bridge)}</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5"/></svg></button>`;
}
for(const card of cards){
 const lens=lenses[card.id],article=document.createElement('article');
 article.id=card.id;article.className='memory-card engineering';article.dataset.perspective='industry';article.setAttribute('aria-labelledby',`${card.id}-title`);
 article.innerHTML=`<header class="card-top"><span class="module-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${moduleIcons[card.id]}"/></svg></span><div class="node-heading"><h2 id="${card.id}-title">${card.title}</h2><span>${flows[card.id].kind}</span></div></header><div class="card-controls" role="group" aria-label="${card.title}的视角"><button data-card-mode="industry" data-card="${card.id}" aria-controls="${card.id}-front" aria-pressed="true">应用工程</button><button data-card-mode="academic" data-card="${card.id}" aria-controls="${card.id}-back" aria-pressed="false">模型研究与训练</button></div><div class="card-rotor"><div class="card-face card-front" id="${card.id}-front" aria-label="${card.title}：应用工程">${engineeringMarkup(card.id)}</div><div class="card-face card-back" id="${card.id}-back" aria-label="${card.title}：模型研究与训练" aria-hidden="true" inert><div class="research-summary"><span class="lens-label research-category">${escapeHTML(lens.category)}</span><h3>${escapeHTML(lens.question)}</h3><p class="research-method">${escapeHTML(lens.method)}</p><p class="research-example">${escapeHTML(lens.example)}</p><p class="research-criterion">${escapeHTML(lens.criterion)}</p></div>${projectButton(card)}</div></div>`;
 stage.append(article);
}
function syncPerspective(){
 const values=$$('.memory-card').map(el=>el.dataset.perspective),all=values.every(v=>v===values[0])?values[0]:'mixed';
 stage.dataset.perspective=all;
 $$('[data-all-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.allMode===all)));
 $('.global-perspectives').setAttribute('aria-label', '统一切换四个模块的视角；当前'+(all==='industry'?'全部为应用工程':all==='academic'?'全部为模型研究与训练':'为混合视角'));
}
function switchCard(id,requested){
 const el=$('#'+id);if(!el)return;
 const selected=requested==='academic'?'academic':'industry',flipped=selected==='academic';
 el.dataset.perspective=selected;el.classList.toggle('is-flipped',flipped);
 const front=$('.card-front',el),back=$('.card-back',el);
 const focusWouldHide=(flipped?front:back).contains(document.activeElement);
 front.inert=flipped;front.setAttribute('aria-hidden',String(flipped));back.inert=!flipped;back.setAttribute('aria-hidden',String(!flipped));
 $$('.card-controls [data-card-mode]',el).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cardMode===selected)));
 if(focusWouldHide)$(`.card-controls [data-card-mode="${selected}"]`,el).focus({preventScroll:true});
 syncPerspective();
}
function setFocusView(view){
 if(!['user','developer'].includes(view))return;
 state.focus=view;
 const developer=view==='developer',conversation=$('#conversation');
 const losingFocus=developer?conversation.contains(document.activeElement):$$('.engineering').some(el=>el.contains(document.activeElement));
 if(losingFocus)$(`[data-focus-view="${view}"]`).focus({preventScroll:true});
 $('.workflow-board').dataset.focus=view;
 conversation.inert=developer;
 $$('.engineering').forEach(el=>{el.inert=!developer;});
 $('#developer-memory').setAttribute('aria-hidden',String(!developer));
 $$('[data-focus-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.focusView===view)));
 state.wireTransitionUntil=motion.matches?0:performance.now()+600;
 state.lastTime=null;highlight(null);requestAnimationFrame(rebuildWires);
}
$$('[data-focus-view]').forEach(button=>button.addEventListener('click',()=>setFocusView(button.dataset.focusView)));
$$('[data-all-mode]').forEach(button=>button.addEventListener('click',()=>{setFocusView('developer');cards.forEach(card=>switchCard(card.id,button.dataset.allMode));restart();}));
function renderMemoryLibrary(){
 const support=state.scenario==='support';
 $('#memory-query').textContent=support?'“后面那个。上次脑子直接空白了。别再给我列待办了。”':'“领导最后还是问‘所以你建议怎么做’。这次也要把‘My recommendation’加上。”';
 const records=support?[
  {label:'当前边界 · 对话',text:'先倾听，暂不继续列待办。',meta:'本轮有效 · 不泛化为长期偏好',detail:'empathy',source:'text'},
  {label:'历史经历 · 对话',text:'上次被当场追问时，脑子一片空白。',meta:'保留原话 · 压力来源待用户确认',detail:'history',source:'text'},
  {label:'任务背景 · 应用',text:'明早汇报；会前还要带新人。',meta:'日历与任务信息 · 当前时间范围',detail:'sources',source:'app'}
 ]:[
  {label:'协作偏好 · 对话',text:'领导希望下属汇报时同步给出自己的建议。',meta:'主体：这位领导 · 适用：向其汇报',detail:'extract',source:'text'},
  {label:'待核验事实 · 应用',text:'正文写“预计三周”，原批注标“初估”。',meta:'来源：文档与批注 · 本次任务',detail:'task',source:'app'},
  {label:'经历归纳 · 历史对话',text:'表达估计时，标明不确定性。',meta:'保留原话依据 · 按场景调用',detail:'history',source:'text'}
 ];
 $('#memory-records').innerHTML=records.map(record=>`<button class="store-record" data-detail="${record.detail}" data-source="${record.source}" aria-haspopup="dialog"><span class="record-heading">${escapeHTML(record.label)}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></span><span class="record-text">${escapeHTML(record.text)}</span><span class="record-meta">${escapeHTML(record.meta)}</span></button>`).join('');
 $('#memory-other').innerHTML=(support?['协作偏好','任务约束','历史反馈','…']:['本次限一页','会前带新人','外发需确认','…']).map(label=>`<span>${escapeHTML(label)}</span>`).join('');
 $$('[data-memory-scenario]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.memoryScenario===state.scenario)));
}
function renderScenario(){
 const scene=scenarios[state.scenario];$('#chat-subtitle').textContent=scene.subtitle;
 $('#chat-body').innerHTML=scene.messages.map(([role,text,evidence,detail],i)=>{let copy=escapeHTML(text);if(evidence)copy=copy.replace(escapeHTML(evidence),`<a href="#${detail}" class="evidence" data-detail="${detail}" aria-haspopup="dialog">${escapeHTML(evidence)}</a>`);return `<div class="message-row ${role}"><div class="message-author"><span class="message-avatar" aria-hidden="true">${role==='user'?'<svg viewBox="0 0 20 20"><circle cx="10" cy="7" r="3"/><path d="M4 17v-2a6 6 0 0 1 12 0v2"/></svg>':'<svg viewBox="0 0 20 20"><path d="m4 6 6-3 6 3v8l-6 3-6-3zM4 6l6 3 6-3M10 9v8"/></svg>'}</span><span>${role==='user'?'你':'CoWork'}</span></div><div class="message ${role}" aria-label="${role==='user'?'用户':'CoWork'}，第 ${i+1} 条消息">${copy}</div></div>`;}).join('');
 $('#chat-result').innerHTML=state.scenario==='work'?`<button class="chat-artifact" data-detail="extract"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h5"/></svg><span><strong>协作记忆</strong><small>领导希望下属汇报时同步给出自己的建议。</small></span><svg class="artifact-open" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4"/></svg></button>`:`<button class="chat-support-note" data-detail="empathy"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 3h12v10H8l-4 4zM7 7h6M7 10h4"/></svg><span>先倾听，不继续推进待办</span><span>回应依据</span></button>`;
 $('#chat-body').setAttribute('aria-labelledby','tab-'+state.scenario);
 $$('[data-scenario]').forEach(b=>{const selected=b.dataset.scenario===state.scenario;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;});
 renderMemoryLibrary();
 $('#flow-caption').textContent=state.scenario==='work'?'对话 → 抽取 → 记忆库 → 召回 → 任务回复':'对话 → 抽取 → 记忆库 → 召回 → 个性化共情';
 stage.dataset.scenario=state.scenario;restart();requestAnimationFrame(rebuildWires);
}
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),2500);}
function restart(){state.elapsed=0;state.lastTime=null;}
function setMotion(playing){state.playing=playing;state.lastTime=null;const text=playing?'暂停信息流动画':'播放信息流动画';$('#motion-toggle').setAttribute('aria-label',text);$('#motion-toggle').title=text;$('#motion-toggle').innerHTML=playing?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10"/></svg>':'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6z"/></svg>';}
$('#motion-toggle').addEventListener('click',()=>setMotion(!state.playing));
$('#replay').addEventListener('click',()=>{restart();setMotion(true);toast('从两类来源开始，重播信息流');});
$$('[data-scenario]').forEach(b=>b.addEventListener('click',()=>{state.scenario=b.dataset.scenario;renderScenario();}));
$$('[data-memory-scenario]').forEach(b=>b.addEventListener('click',()=>{state.scenario=b.dataset.memoryScenario;renderScenario();}));
$('.scenario-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();state.scenario=e.key==='Home'?'work':e.key==='End'?'support':state.scenario==='work'?'support':'work';renderScenario();$('#tab-'+state.scenario).focus();});
const detailHeader=(label,title,lead)=>`<p class="detail-eyebrow">${label}</p><h2 class="detail-title" id="detail-title">${title}</h2><p class="detail-lead">${lead}</p>`;
function detailMarkup(key){
 if(key==='sources')return detailHeader('两类记忆来源','同一个动作，可能有不同的原因。','应用行为告诉我们发生了什么；对话补充“为什么”和此刻需要什么。两类信号保留各自来源，一起参与判断。')+`<section class="detail-block"><h3 class="blue-text">其他来源的用户记忆</h3><p>文档正文写“预计三周”，原批注标“初估”；日历排着带新人；编辑记录显示用户反复打开同一页。这些是事实或行为线索。</p></section><section class="detail-block"><h3 class="rose-text">来自对话的个性化记忆</h3><p>“讲了一堆背景，领导还是问我建议怎么做”提示面向这位负责人的表达方式；“别再给我列待办”给出这一次回应的边界。不能仅凭打开文档的次数猜出这些原因。</p></section><p class="detail-note">网页展示的是场景示意，没有接入真实文档、日历或个人记录。</p>`;
 if(key==='history')return detailHeader('逻辑相关的记忆','这段旧经历，为什么现在值得想起？','它不会证明当前数字一定有错，但会提醒系统检查：有没有再次把不确定的估计说得太确定。')+`<section class="detail-block"><h3>上次会后的原话</h3><blockquote>“那个排期我本来只是粗估，讲的时候却说得像板上钉钉。后来被问怎么算的，我一下答不上来。”</blockquote><p>候选规则：对外表达估计时，标明不确定性，保留核验依据。规则与原话一起存，适用时再调出。</p></section><section class="detail-block"><h3>两种使用方式</h3><p>做汇报时，它提醒检查正文与批注；情绪支持时，它让 CoWork 能试探性地问：“是不是怕明天又被当场问住？”猜测需要用户确认。</p></section><div class="detail-actions"><button data-project="root">打开 RootMem / IMLogic 介绍</button></div>`;
 if(key==='extract')return detailHeader('记忆抽取','原话与语境，不能拆开记。','抽取的是有证据、有范围的记忆，不能把一次要求直接变成永久画像。')+`<section class="detail-block"><h3>隐式协作偏好</h3><blockquote>“上次讲了一堆背景，领导最后还是问‘所以你建议怎么做’。”</blockquote><p>候选记忆：这位领导希望下属汇报时同步给出自己的建议。记忆的主体是这位领导，适用于向其汇报的场景；不能记成用户偏好，也不能泛化到所有负责人。</p></section><section class="detail-block"><h3>当前任务约束</h3><blockquote>“会前还得带新人，别整太多，一页就够。”</blockquote><p>本次会前时间有限，材料控制在一页。保留原因与时间范围，不直接记成“永远喜欢一页”。</p></section><div class="detail-actions"><button data-project="alps">打开 AlpsBench 介绍</button></div>`;
 if(key==='task')return detailHeader('记忆使用','让记忆影响判断，别泄露进交付物。','批注“初估”是直接依据；上次的经历提醒系统重视核验。两者的作用不同。')+`<section class="detail-block"><h3>草稿里应该有什么</h3><p>在正文中加入“My recommendation”，同步给出自己的建议；不确定的数字标注“待核验”，附上批注依据。对外分享之前等用户确认。</p></section><section class="detail-block"><h3>哪些内容留在私人对话</h3><p>用户上次被追问时的紧张和自我怀疑，不写进发给负责人的草稿。记忆利用看的是有帮助的取舍，不是复述历史的多少。</p></section><div class="detail-actions"><button data-project="xiaoyi">打开小艺实习工作介绍</button></div>`;
 return detailHeader('个性化共情','此刻，他已经说清楚需要什么。','历史帮助理解压力来源，最新表达划定回应边界。')+`<section class="detail-block"><h3>用户的明确边界</h3><blockquote>“别再给我列待办了。”</blockquote><p>停止推动任务，也不把这句话记成“用户永远不喜欢建议”。如果之后他想模拟被追问的场景，再切换到陪练。</p></section><section class="detail-block"><h3>一个可以被纠正的猜测</h3><p>“是不是怕明天又被当场问住？”以问题表达，不声称系统比本人更了解其内心。</p></section><div class="detail-actions"><button data-project="peregrm">打开个性化共情研究</button></div>`;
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
$$('.memory-card').forEach(el=>{el.addEventListener('keydown',e=>{if(e.key==='Escape'&&el.dataset.perspective==='academic'){e.preventDefault();switchCard(el.id,'industry');}});el.addEventListener('focusin',()=>highlight(el.id));el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget))highlight(null);});el.addEventListener('pointerenter',()=>highlight(el.id));el.addEventListener('pointerleave',()=>highlight(null));});
for(const [id,key]of [['memory-library','memory'],['conversation-signal','conversation']]){const el=$('#'+id);el.addEventListener('pointerenter',()=>highlight(key));el.addEventListener('pointerleave',()=>highlight(null));el.addEventListener('focusin',()=>highlight(key));el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget))highlight(null);});}
for(const d of [detailDialog,projectDialog,figureDialog]){d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});d.addEventListener('close',()=>{state.lastTime=null;});}
const SVG_NS='http://www.w3.org/2000/svg';
function svgNode(tag,attrs){const n=document.createElementNS(SVG_NS,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;}
function roundedPath(raw,radius=3){
 const points=raw.filter((p,i)=>i===0||p[0]!==raw[i-1][0]||p[1]!==raw[i-1][1]);let d=`M ${points[0].join(' ')}`;
 for(let i=1;i<points.length-1;i++){const a=points[i-1],b=points[i],c=points[i+1],l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]);const r=Math.min(radius,l1/2,l2/2),p=[b[0]+(a[0]-b[0])*r/l1,b[1]+(a[1]-b[1])*r/l1],q=[b[0]+(c[0]-b[0])*r/l2,b[1]+(c[1]-b[1])*r/l2];d+=` L ${p.join(' ')} Q ${b.join(' ')} ${q.join(' ')}`;}return d+` L ${points.at(-1).join(' ')}`;
}
let wires=[];
function rebuildWires(){
 if(!state.revealed)return;const rect=stage.getBoundingClientRect();if(!rect.width)return;
 const box=id=>{const r=$('#'+id).getBoundingClientRect();return{x:r.left-rect.left,y:r.top-rect.top,right:r.right-rect.left,bottom:r.bottom-rect.top,cx:r.left-rect.left+r.width/2,cy:r.top-rect.top+r.height/2,w:r.width,h:r.height};};
 const e=box('extract'),r=box('retrieve'),t=box('task'),p=box('empathy'),a=box('source-app'),s=box('source-text'),q=box('conversation-signal'),m=box('memory-library'),defs=[];
 const add=(source,target,type,points,time,scenario=null)=>defs.push({source,target,type,points,time,scenario});
 if(window.innerWidth>=1100||document.documentElement.classList.contains('presentation')){
   add('app','extract','blue',[[a.cx,a.bottom],[a.cx,e.y]],[.1,1]);
   add('text','extract','rose',[[s.cx,s.bottom],[s.cx,e.y]],[.1,1.1]);
   // The current conversation enters extraction. The store is a real node,
   // so no route bypasses it on the way to retrieval.
   const inputY=Math.max(e.y+26,Math.min(q.cy,e.bottom-26)),inputRail=(e.right+q.x)/2;
   add('conversation','extract','rose',[[q.x,q.cy],[inputRail,q.cy],[inputRail,inputY],[e.right,inputY]],[.1,1.1]);
   const memoryY=Math.max(m.y+30,Math.min(m.y+66,e.bottom-30,r.bottom-30));
   for(const [type,shift]of [['blue',-7],['rose',7]]){
     add('extract','memory',type,[[e.right,memoryY+shift],[m.x,memoryY+shift]],[1.5,2.6]);
     add('memory','retrieve',type,[[m.right,memoryY+shift],[r.x,memoryY+shift]],[3,4.2]);
   }
   for(const [type,offset]of [['blue',34],['rose',22]])add('retrieve','task',type,[[r.right-offset,r.bottom],[t.right-offset,t.y]],[4.8,5.8],'work');
   add('retrieve','empathy','rose',[[r.right,r.y+112],[rect.width+12,r.y+112],[rect.width+12,rect.height+20],[p.cx,rect.height+20],[p.cx,p.bottom]],[4.8,7.9],'support');
 }else if(window.innerWidth>760){
   add('app','extract','blue',[[a.cx,a.bottom],[a.cx,e.y]],[.1,1]);
   add('text','extract','rose',[[s.cx,s.bottom],[s.cx,e.y]],[.1,1.1]);
   add('conversation','extract','rose',[[q.x,q.cy],[-12,q.cy],[-12,e.y+60],[e.x,e.y+60]],[.1,1.1]);
   for(const [type,shift]of [['blue',-6],['rose',6]]){
     const storeY=m.y+68+shift,entryY=e.y+e.h*.62+shift,leftRail=e.right+10+shift,rightRail=rect.width+10+shift;
     add('extract','memory',type,[[e.right,entryY],[leftRail,entryY],[leftRail,m.bottom+18+shift],[m.x-14+shift,m.bottom+18+shift],[m.x-14+shift,storeY],[m.x,storeY]],[1.5,2.6]);
     add('memory','retrieve',type,[[m.right,storeY],[rightRail,storeY],[rightRail,r.y+r.h*.5+shift],[r.right,r.y+r.h*.5+shift]],[3,4.2]);
   }
   for(const [type,offset]of [['blue',34],['rose',22]])add('retrieve','task',type,[[r.right-offset,r.bottom],[t.right-offset,t.y]],[4.8,5.8],'work');
   const middle=(r.bottom+p.y)/2;add('retrieve','empathy','rose',[[r.x+30,r.bottom],[r.x+30,middle],[p.cx,middle],[p.cx,p.y]],[4.8,7.9],'support');
 }else{
   add('app','extract','blue',[[a.cx,a.bottom],[a.cx,e.y]],[.1,1]);
   add('text','extract','rose',[[s.cx,s.bottom],[s.cx,e.y]],[.1,1.1]);
   add('conversation','extract','rose',[[q.x,q.cy],[-16,q.cy],[-16,e.y-14],[e.cx+24,e.y-14],[e.cx+24,e.y]],[.1,1.1]);
   for(const [type,shift]of [['blue',-4],['rose',4]]){
     const storeY=m.y+68+shift,leftRail=-8+shift,rightRail=rect.width+8+shift;
     add('extract','memory',type,[[e.x,e.y+e.h*.62+shift],[leftRail,e.y+e.h*.62+shift],[leftRail,storeY],[m.x,storeY]],[1.5,2.6]);
     add('memory','retrieve',type,[[m.right,storeY],[rightRail,storeY],[rightRail,r.y+60+shift],[r.right,r.y+60+shift]],[3,4.2]);
     add('retrieve','task',type,[[r.cx+shift,r.bottom],[t.cx+shift,t.y]],[4.8,5.8],'work');
   }
   add('retrieve','empathy','rose',[[r.right,r.bottom-25],[rect.width+12,r.bottom-25],[rect.width+12,p.y-14],[p.cx,p.y-14],[p.cx,p.y]],[4.8,7.9],'support');
 }
 $('#wiring').setAttribute('viewBox',`0 0 ${rect.width} ${rect.height}`);$('#routes').replaceChildren();$('#particles').replaceChildren();
 wires=defs.map(def=>{const color=getComputedStyle(document.documentElement).getPropertyValue(def.type==='blue'?'--blue':'--rose').trim(),d=roundedPath(def.points),active=!def.scenario||def.scenario===state.scenario,group=svgNode('g',{class:'wire-group'+(active?'':' is-dim'),'data-from':def.source,'data-to':def.target});group.append(svgNode('path',{d,class:'wire-soft',stroke:color}));const path=svgNode('path',{d,class:'wire-base',stroke:color});group.append(path);
 const end=def.points.at(-1),prev=def.points.at(-2),l=Math.hypot(end[0]-prev[0],end[1]-prev[1])||1,dx=(end[0]-prev[0])/l,dy=(end[1]-prev[1])/l;
 const tip=[end[0]-dx*9,end[1]-dy*9];group.append(svgNode('path',{class:'wire-tip',stroke:color,d:`M ${tip[0]-dx*4+dy*2.5} ${tip[1]-dy*4-dx*2.5} L ${tip.join(' ')} L ${tip[0]-dx*4-dy*2.5} ${tip[1]-dy*4+dx*2.5}`}));
 for(const point of [def.points[0],end])group.append(svgNode('circle',{class:'wire-port',cx:point[0],cy:point[1],r:3.5,fill:'#fcfcfc',stroke:color,'stroke-width':1.3}));
 $('#routes').append(group);const particle=svgNode('g',{opacity:0});particle.append(svgNode('circle',{r:6,fill:color,class:'particle-glow'}),svgNode('circle',{r:2.8,fill:color,stroke:'#fff','stroke-width':1}));$('#particles').append(particle);return{...def,path,group,particle,length:path.getTotalLength(),active};});paintParticles();
}
function highlight(id){for(const wire of wires)wire.group.classList.toggle('is-active',!!id&&(wire.source===id||wire.target===id));}
function paintParticles(){const time=(state.elapsed/1000)%10;for(const wire of wires){const[start,end]=wire.time,active=state.focus==='developer'&&wire.active&&state.revealed&&time>=start&&time<=end;if(!active){wire.particle.setAttribute('opacity','0');continue;}const progress=(time-start)/(end-start),point=wire.path.getPointAtLength(progress*wire.length);wire.particle.setAttribute('transform',`translate(${point.x},${point.y})`);wire.particle.setAttribute('opacity',String(Math.min(1,progress*10,(1-progress)*10)));}}
function animate(time){if(state.wireTransitionUntil){rebuildWires();if(time>=state.wireTransitionUntil)state.wireTransitionUntil=0;}if(state.lastTime!==null&&state.playing&&state.focus==='developer'&&state.revealed&&!document.hidden&&!detailDialog.open&&!projectDialog.open)state.elapsed+=Math.min(time-state.lastTime,100);state.lastTime=time;paintParticles();requestAnimationFrame(animate);}
let resizeFrame;const resize=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(rebuildWires);};
if(window.ResizeObserver){const observer=new ResizeObserver(resize);observer.observe(stage);observer.observe($('#conversation'));observer.observe($('#developer-memory'));}
window.addEventListener('resize',resize);motion.addEventListener('change',e=>setMotion(!e.matches));
syncPerspective();renderScenario();setMotion(state.playing);setFocusView('user');requestAnimationFrame(animate);
