'use strict';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const { cards, scenarios, projects, evidence, researchLink, empathyExamples } = window.COWORK;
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
      <button data-detail="extract" id="source-text" aria-haspopup="dialog">${icon('chat')}对话原句</button>
    </div>`;
  }
  return `<button class="node-inspect" data-detail="${card.work.detail}" aria-haspopup="dialog">${icon(glyphs[card.id])}<span></span></button>`;
}
for (const card of cards) {
  const { id, title } = card;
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
        <div class="card-base">
          <button class="research-question" data-study="${id}" aria-controls="${id}-back"><strong>${card.shortName || card.projectName}</strong><span></span>${icon('arrow-next')}</button>
          <ol class="execution-steps" aria-label="工程步骤">${card.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        </div>
      </div>
      <div class="card-face card-back" id="${id}-back" aria-label="${title}的模型研究与训练" aria-hidden="true" inert>
        <div class="research-summary">
          <h3></h3><p class="approach"></p><p class="example"></p>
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
  const {signal, records, other, context} = scenarios[state.scenario];
  $('#memory-query').textContent = signal;
  $('#memory-records').innerHTML = records.map(([source,label,scope,copy,detail]) => `
    <button class="store-record" data-detail="${detail}" data-source="${source === '对话' ? 'text':'app'}" aria-haspopup="dialog">
      <span class="record-label">${icon(source === '对话' ? 'chat' : 'doc')}${label}<small>${scope}</small></span>
      <span class="record-text">${copy}</span>
    </button>`).join('');
  $('#memory-other').innerHTML = '<span>其他记录</span>' + escapeHTML(other);
  $('#context-summary').textContent = context;
  $$('[data-memory-scenario]').forEach(b => b.setAttribute('aria-pressed', b.dataset.memoryScenario === state.scenario));
}

function renderScenario() {
  const scene = scenarios[state.scenario], work = state.scenario === 'work';
  $('#page-title').textContent = scene.title;
  $('#scene-line').textContent = scene.lead;
  $('#chat-body').innerHTML = scene.messages.map(([role,text,evidence,detail]) => {
    let copy = escapeHTML(text);
    if (evidence) copy = copy.replace(escapeHTML(evidence), `<a href="#${detail}" class="evidence" data-detail="${detail}" aria-haspopup="dialog" title="查看这句话和记忆的关系">${escapeHTML(evidence)}</a>`);
    return `<div class="message-row ${role}">${role === 'agent' ? '<span class="speaker">'+icon('agent')+'</span>' : ''}<div class="message"><span class="sr-only">${role === 'agent' ? 'CoWork' : '用户'}</span>${copy}</div></div>`;
  }).join('');
  $('#chat-result').innerHTML = `<button class="chat-artifact" data-detail="${scene.takeawayDetail}" aria-haspopup="dialog">
    ${icon(work ? 'database' : 'heart')}<span><strong>${scene.takeaway}</strong>
    <span>${scene.takeawayCopy}</span></span>${icon('expand')}</button>`;
  $('#chat-body').setAttribute('aria-labelledby','tab-' + state.scenario);
  $$('[data-scenario]').forEach(b => {
    const selected = b.dataset.scenario === state.scenario;
    b.setAttribute('aria-selected', selected);
    b.tabIndex = selected ? 0 : -1;
  });
  for (const card of cards) {
    const el = $('#' + card.id);
    const copy = card[state.scenario];
    $('.node-copy', el).textContent = copy.copy;
    $$('.execution-steps li', el).forEach((item, i) => {
      item.textContent = (copy.steps || card.steps)[i];
    });
    const inspect = $('.node-inspect', el);
    if (inspect) {
      inspect.dataset.detail = copy.detail;
      $('span', inspect).textContent = copy.action;
    }
    $('.research-question span', el).textContent = copy.question;
    $('.research-summary h3', el).textContent = copy.method;
    $('.research-summary .approach', el).textContent = copy.description;
    $('.research-summary .example', el).textContent = copy.example;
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


function detailMarkup(key) {
  if (key === 'projects') {
    return `<p class="detail-eyebrow">CoWork · 个性化记忆</p>
      <h2 class="detail-title" id="detail-title">从评审会到剧场的四个研究问题</h2>
      <div class="project-directory">${cards.map(card => `
        <button data-project="${card.project}" aria-haspopup="dialog">
          <img src="./assets/flow-${card.id}.svg" width="76" height="64" alt="">
          <span><small>${card.title} · ${card.projectName}</small><strong>${card.research}</strong></span>${icon('expand')}
        </button>`).join('')}</div>`;
  }
  const {label, title, lead, blocks, note, project} = evidence[state.scenario][key];
  return `<p class="detail-eyebrow">${label}</p><h2 class="detail-title" id="detail-title">${title}</h2>
    <p class="detail-lead">${lead}</p>
    ${blocks.map(([heading, text, quote]) => `<section class="detail-block">
      <h3>${heading}</h3>${quote ? `<blockquote>${quote}</blockquote>` : ''}<p>${text}</p>
    </section>`).join('')}
    ${note ? `<p class="detail-note">${note}</p>` : ''}
    ${project ? `<div class="detail-actions"><button data-project="${project}">${researchLink[project]}</button></div>` : ''}`;
}

function showEmpathyExample(key) {
  const target = $('#empathy-example');
  if (!target) return;
  const {user, reply, reason} = empathyExamples[key];
  $$('[data-empathy-choice]').forEach(button => button.setAttribute('aria-pressed', button.dataset.empathyChoice === key));
  target.innerHTML = `<span class="small-label">小林说“${user}”</span><blockquote>“${reply}”</blockquote><p>${reason}</p>`;
}

function openDetail(key){$('#detail-content').innerHTML=detailMarkup(key);if(!detailDialog.open)detailDialog.showModal();detailDialog.scrollTop=0;}
function openProject(id){
 const p=projects[id];if(!p)return;
 if(detailDialog.open)detailDialog.close();state.project=id;state.chapter=0;
 $('#project-breadcrumb').textContent='相关研究 / '+p.name;
 $('#project-header').innerHTML=`<p class="eyebrow">${p.eyebrow}</p><h2 id="project-title">${escapeHTML(p.title)}</h2><p class="project-meta">${p.meta}</p><p class="project-lead">${p.lead}</p>`;
 $('#project-tabs').innerHTML=p.chapters.map((c,i)=>`<button role="tab" id="project-tab-${i}" aria-controls="project-panel" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-chapter="${i}">${c.name}</button>`).join('');
 $('#project-sources').innerHTML=p.sources.length?`<span>资料与原文</span>${p.sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`).join('')}`:'';
 $('#project-sources').hidden=!p.sources.length;
 renderChapter(0,false);if(!projectDialog.open)projectDialog.showModal();$('.project-scroll').scrollTop=0;
}
function researchSection({label, heading, paragraphs, figure, stats, compare, note}) {
  const {src, source, wide, portrait} = figure;
  const title = escapeHTML(figure.title), caption = escapeHTML(figure.caption);
  const metrics = stats ? `<div class="stat-row">${stats.map(([value,caption]) =>
    `<div><strong>${escapeHTML(value)}</strong><span>${escapeHTML(caption)}</span></div>`).join('')}</div>` : '';
  const comparison = compare ? `<div class="empathy-selector" role="group" aria-label="切换小林现在想要的帮助">
    <button data-empathy-choice="listen" aria-pressed="true">想说一会儿</button>
    <button data-empathy-choice="reply" aria-pressed="false">想回她一句</button>
    </div><div id="empathy-example" class="empathy-example" aria-live="polite"></div>` : '';
  return `<section class="research-unit${wide ? ' research-unit-wide' : ''}">
    <div class="research-copy">
      <p class="section-label">${escapeHTML(label)}</p>
      <h3>${escapeHTML(heading)}</h3>
      ${paragraphs.map(p => `<p>${escapeHTML(p)}</p>`).join('')}
      ${metrics}${comparison}
    </div>
    <figure class="research-figure${portrait ? ' portrait' : ''}">
      <button class="figure-open" data-figure="${escapeHTML(src)}" data-figure-title="${title}"
        data-figure-caption="${caption}" data-figure-source="${escapeHTML(source || '')}"
        aria-label="放大查看${title}" aria-haspopup="dialog">
        <img src="${escapeHTML(src)}" alt="${title}" loading="lazy">
        <span class="figure-zoom-label">${icon('expand')}放大查看</span>
      </button>
      <figcaption><b>${title}</b><span>${caption}</span>
        ${source ? `<a href="${escapeHTML(source)}" target="_blank" rel="noopener noreferrer">论文原文</a>` : ''}
      </figcaption>
    </figure>
  </section>${note ? `<div class="figure-note">${escapeHTML(note)}</div>` : ''}`;
}
function renderChapter(index,keepPosition=true){
 const p=projects[state.project];if(!p||!p.chapters[index])return;state.chapter=index;
 $('#project-panel').innerHTML=p.chapters[index].sections.map(researchSection).join('');$('#project-panel').setAttribute('aria-labelledby','project-tab-'+index);
 showEmpathyExample('listen');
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
 if(b.dataset.study)switchCard(b.dataset.study,'academic');
 if(b.dataset.cardMode)switchCard(b.dataset.card,b.dataset.cardMode);
 if(b.dataset.detail)openDetail(b.dataset.detail);
 if(b.dataset.project)openProject(b.dataset.project);
 if(b.dataset.figure)openFigure(b);
 if(b.dataset.close)$('#'+b.dataset.close).close();
 if(b.hasAttribute('data-chapter'))renderChapter(Number(b.dataset.chapter));
 if(b.hasAttribute('data-chapter-step')){const next=state.chapter+Number(b.dataset.chapterStep);renderChapter(next);$('#project-tab-'+state.chapter).focus({preventScroll:true});}
 if (b.dataset.empathyChoice) showEmpathyExample(b.dataset.empathyChoice);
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
