const select = (selector) => document.querySelector(selector);
const projects = await fetch('./projects.json').then(response => {
  if (!response.ok) throw new Error('Project catalog could not load');
  return response.json();
});
const byId = new Map(projects.map(project => [project.id, project]));
function element(tag, text, className) {
  const result = document.createElement(tag);
  if (text !== undefined) result.textContent = text;
  if (className) result.className = className;
  return result;
}
function button(text, className, action) {
  const result = element('button', text, className);
  result.type = 'button';
  result.addEventListener('click', action);
  return result;
}

function siteLink(url) {
  const link = element('a', new URL(url).hostname + ' ↗', 'site-link');
  link.href = url;
  return link;
}
const dialog = select('#details');
function projectExhibit(project) {
  const {exhibit}=project;
  const section=element('section',undefined,'exhibit');
  section.append(element('p',exhibit.instruction));
  const choices=element('div',undefined,'exhibit-choices');
  choices.setAttribute('role','group');
  choices.setAttribute('aria-label',exhibit.action);
  const result=element('div',undefined,'exhibit-result');
  result.setAttribute('role','status');
  if (exhibit.states.length > 1) section.append(choices);
  section.append(result);

  function selectState(index) {
    const state=exhibit.states[index];
    result.replaceChildren();
    const src=state.image || exhibit.cover;
    if (src) {
      const image=new Image();
      image.src=src;
      image.alt=state.alt || exhibit.alt;
      result.append(image);
      if (exhibit.states.length === 1) {
        const full=element('a','Open full-size diagram ↗','site-link');
        full.href=src;
        full.target='_blank';
        full.rel='noopener noreferrer';
        result.append(full);
      }
    }
    if (state.context) result.append(element('small',state.context));
    result.append(element(exhibit.quote ? 'blockquote' : 'p',state.text));
    Array.from(choices.children).forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)));
  }
  exhibit.states.forEach((state,index)=>{
    choices.append(button(state.label,'control',()=>selectState(index)));
  });
  selectState(0);
  return section;
}
function showProject(project) {
  const title = element('h2', project.title);
  title.id = 'detail-title';
  const body = select('#detail-body');
  body.replaceChildren(element('p', [project.category, project.status].join(' · '), 'mono'), title);
  if (project.exhibit) body.append(projectExhibit(project));
  for (const [label, description] of [
    ['Use case', project.details.useCase],
    ['My contribution', project.details.role],
    ['Tools & methods', project.details.stack.join(' · ')],
    ['Progress & next steps', project.details.progress],
  ]) body.append(element('h3', label), element('p', description));
  if (project.action && (project.action.href.startsWith('#') || project.action.target)) {
    const action = element('a', project.action.label, 'button secondary dialog-action');
    action.href = project.action.href;
    if (project.action.target) {
      action.target = project.action.target;
      action.rel = 'noopener noreferrer';
    }
    body.append(action);
  }
  if (project.url) {
    body.append(siteLink(project.url));
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}
select('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) {
    const target = document.getElementById(anchor.hash.slice(1));
    const sameHash = anchor.hash === location.hash;
    dialog.close();
    if (sameHash) target?.scrollIntoView();
    return;
  }
  const box = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
});

const filters = [
  ['All', () => true], ['AI & Agents', p => p.category === 'AI & Agents' || p.topics?.includes('AI & Agents')],
  ['Web Apps', p => p.category === 'Web Apps'], ['Mobile & desktop', p => ['Mobile app','Desktop app'].includes(p.category)],
  ['Games', p => p.category === 'Games' || p.topics?.includes('Games')],
  ['In progress', p => p.inDevelopment || p.status === 'In Progress'],
];
function drawCatalog(label, predicate) {
  const grid = select('#projects');
  grid.replaceChildren();
  for (const filter of select('#filters').children) filter.setAttribute('aria-pressed', filter.textContent === label);
  const visible = projects.filter(predicate);
  select('#results').textContent = visible.length + ' projects shown';
  for (const project of visible) {
    const card = element('article', undefined, 'card');
    card.dataset.project = project.id;
    const art = element('div', undefined, 'card-art');
    art.setAttribute('aria-hidden','true');
    if (!project.exhibit && project.id !== 'nova-origins') drawPlate(art, project.id);

    const inner = element('div', undefined, 'card-inner');
    const title = element('h3');
    title.append(button(project.title, 'card-open', () => showProject(project)));
    const meta = element('div',undefined,'card-meta');
    meta.append(element('span',project.category,'category'));
    if (project.exhibit && !project.url) meta.append(element('span',project.status,'project-status'));
    if (project.url) meta.append(siteLink(project.url));
    inner.append(meta,title,element('p',project.summary));

    if (project.action) {
      const action = element('a',project.action.label,'card-action');
      action.href = project.action.href;
      if (project.action.target) {
        action.target = project.action.target;
        action.rel = 'noopener noreferrer';
      }
      inner.append(action);
    } else {
      inner.append(button((project.exhibit?.action || 'View case study')+' →','card-action',() => showProject(project)));
    }
    if (project.id === 'nova-origins') {
      const preview=element('a',undefined,'nova-preview');
      preview.href=project.url;
      preview.target='_blank';
      preview.rel='noopener noreferrer';
      preview.setAttribute('aria-label','Open the current Nova Origins design');
      const current=new Image();
      current.src='assets/nova-current.webp';
      current.alt='';
      current.width=1400;
      current.height=551;
      current.loading='lazy';
      preview.append(current,element('span','Open the live design ↗'));
      card.append(preview,inner);
    } else if (project.exhibit) {
      card.classList.add('showcase-card');
      const {cover,quote}=project.exhibit;
      if (cover) {
        const image=new Image();
        image.className='showcase-cover';
        image.src=cover;
        image.alt='';
        image.loading='lazy';
        card.append(image);
      } else if (quote) {
        card.append(element('blockquote',quote,'story-excerpt'));
      }
      card.append(inner);
    } else {
      card.append(art,inner);
    }
    grid.append(card);
  }
}
for (const [label,predicate] of filters) {
  select('#filters').append(button(label,'',() => drawCatalog(label,predicate)));
}
drawCatalog(...filters[0]);

// Decorative technical plates distinguish projects without implying measured results.
function drawPlate(container, id) {
  const palette = {
    'agent-forge-academy':['#192e29','#a8d2a5'],
    'career-search-assistant':['#233144','#a4c9e7'],
    'ai-build-lab':['#372c3a','#e0b2d1'],
  };
  const [base,ink] = palette[id];
  const canvas = element('canvas');
  canvas.width = 840;
  canvas.height = 230;
  container.append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  // Transparent plates let the glass surface show through each drawing.
  ctx.strokeStyle = ctx.fillStyle = ink;
  ctx.globalAlpha = .26;
  for (let x=0;x<840;x+=20) for (let y=0;y<230;y+=20) ctx.fillRect(x,y,1.5,1.5);
  ctx.globalAlpha = .92;
  ctx.lineWidth = 2;
  function line(points) {
    ctx.beginPath();
    points.forEach(([x,y],i)=> i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.stroke();
  }
  if (id === 'agent-forge-academy') {
    const nodes = [[80,115],[245,51],[245,176],[432,112],[607,47],[607,180],[767,116]];
    for (const [a,b] of [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6]]) line([nodes[a],nodes[b]]);
    for (const [x,y] of nodes) {
      ctx.beginPath(); ctx.arc(x,y,10,0,Math.PI*2);ctx.fillStyle=base;ctx.fill();ctx.stroke();
      ctx.fillStyle=ink;ctx.fillRect(x-2,y-2,4,4);
    }
  } else if (id === 'career-search-assistant') {
    for(let row=0;row<7;row++) {
      const y=32+row*27, x=54+row*64;
      ctx.globalAlpha=.22;line([[40,y],[800,y]]);
      ctx.globalAlpha=.9;line([[x,y],[x+170,y]]);ctx.fillRect(x+167,y-4,8,8);
    }
  } else if (id === 'ai-build-lab') {
    for(let wave=0;wave<12;wave++) {
      const points=[];
      for(let x=0;x<=840;x+=6) points.push([x,115+Math.sin(x/110+wave*.22)*Math.sin(x/220)*80]);
      line(points);
    }
  } else {
    for(let i=0;i<13;i++) {ctx.save();ctx.translate(420,115);ctx.rotate(i*.10);ctx.strokeRect(-132,-70,264,140);ctx.restore()}
  }
}

const skills = [
  ['AI orchestration & evaluation','Benchmarking local models, verifying responses and routing tasks','ai-center-hub'],
  ['AI operator training','Gamified missions for prompting, review and agent design','agent-forge-academy'],
  ['Workflow automation','Connecting role matching with application tracking','career-search-assistant'],
  ['Research interfaces','Designing interactive views of observation data','nova-origins'],
  ['Prompt evaluation','Comparing prompts on practical business tasks','ai-build-lab'],
  ['Playful product design','Building care loops with parent-approved rewards','quest-critters'],
  ['Trust & evidence systems','Separating evidence from action authority','cortex'],
  ['Learning evidence design','Keeping assistance, verification and authority distinct','brand'],
];
for(const [name,description,id] of skills) {
  const project=byId.get(id);
  const row=button('', 'skill-row',()=>showProject(project));
  const label=element('span');
  label.append(element('strong',name),element('small',description));
  row.append(label,element('span','↗'));
  row.setAttribute('aria-label',name+' — view '+project.title);
  select('#skill-list').append(row);
}
