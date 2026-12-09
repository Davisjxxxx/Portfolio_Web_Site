const missions = [
  {id:'lab-space', name:'Deep space', icon:'✧', project:'Nova Origins', title:'Find oxygen at cosmic dawn', instruction:'Open the circled galaxy in Webb’s deep field. Then compare two spectra to see how astronomers found oxygen in a galaxy this young.', link:['Enter the live space field ↗','https://nova-origins.com/signals'], note:'JADES-GS-z14-0 · About 290 million years after the Big Bang.', render:space},
  {id:'lab-universe', name:'Universe theory', icon:'◉', project:'Universe Theory · physics exercise', title:'Double a black hole’s horizon', instruction:'A black hole with five solar masses has a horizon about 14.8 km in radius. Adjust the mass until the new horizon is twice as large.', link:['Explore Nova’s research program ↗','https://nova-origins.com/universe-cinematic/'], note:'This exercise uses the Schwarzschild model for a nonrotating, uncharged black hole.', render:theory},
  {id:'lab-workflow', name:'Workflow lab', icon:'⌁', project:'Hire One · workflow estimator', title:'Find time hiding in a task', instruction:'Set a weekly volume and handling time for a repeated task. Then change how many minutes a person still needs to review each result.', link:['Visit gethireone.com ↗','https://gethireone.com/'], note:'Illustrative estimate before setup, maintenance, and exceptions.', render:workflow},
  {id:'lab-agents', name:'Agent workshop', icon:'⤳', project:'AgentForge Academy · handoff sandbox', title:'Build a working handoff', instruction:'Route a sample support ticket. Add a reader, a classifier, and a router to the workbench in the order you want them to run. Test it and inspect the trace.', note:'Runs locally on a fixed example ticket. You can rebuild and replay the workflow.', render:agents},
  {id:'lab-forge', name:'Gamified learning', icon:'⚔', project:'AgentForge Academy · micro-mission', title:'Level up with a micro-mission', instruction:'Answer the AgentForge question, earn XP, then open the full academy to continue the mission path.', note:'A portfolio micro-mission drawn from the local AgentForge Academy build. The full app saves progress in your browser.', render:forge},
  {id:'lab-critters', name:'Care loop', icon:'♡', project:'QuestCritter · family playtest', title:'Run a care loop that never punishes', instruction:'Meet Blue and choose a free care action. Then earn stars from a parent-approved quest, request a reward, and watch what happens while a grown-up decides.', note:'A local simulation of the family build’s care and reward rules. It resets when you reload.', render:critters},
  {id:'lab-lidar', name:'Lidar survey', icon:'⌖', project:'Ancient Civilizations · Maiden Castle', title:'Read a hillfort from a lidar survey', instruction:'Reveal the detector overlay across Maiden Castle. Then open the reference view and compare what the model proposes with what a reviewer marked.', note:'UK reference site. Detector candidates are model outputs, not confirmed discoveries.', render:lidar},
];
const picker = document.querySelector('#missions');
const station = document.querySelector('#station');
const logCount = document.querySelector('#log-count');
const complete = new Set();
logCount.textContent = '0 / ' + missions.length + ' explored';
function make(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function link(label, url) {
  const item = make('a',label,'site-link');
  item.href = url;
  item.target = '_blank';
  item.rel = 'noopener noreferrer';
  return item;
}
function action(text, fn, cls='control') {
  const item = make('button',text,cls);
  item.type = 'button';
  item.addEventListener('click',fn);
  return item;
}
function mount(mission,index) {
  const panel = make('section',undefined,'station');
  panel.id = mission.id;
  const tab = action('',() => {
    for (const item of station.children) item.hidden = item !== panel;
    for (const item of picker.children) item.setAttribute('aria-pressed',String(item === tab));
  },'mission');
  tab.setAttribute('aria-controls',panel.id);
  tab.setAttribute('aria-pressed',String(index === 0));
  const icon = make('span',mission.icon,'mission-icon');
  icon.setAttribute('aria-hidden','true');
  tab.append(icon,make('span',mission.name));
  picker.append(tab);
  const stage=make('div',undefined,'stage');
  const copy=make('div',undefined,'brief');
  const title=make('h3',mission.title);
  title.id='mission-title-'+index;
  panel.setAttribute('aria-labelledby',title.id);
  copy.append(make('p',mission.project,'mono'),title,make('p',mission.instruction));
  const feedback=make('p','','finding');
  feedback.setAttribute('role','status');
  copy.append(make('small',mission.note));
  const result = make('div',undefined,'station-result');
  result.append(feedback);
  if(mission.link) result.append(link(...mission.link));
  panel.append(copy,stage,result);
  station.append(panel);
  panel.hidden=index!==0;
  mission.render(stage,(text,earned=false)=>{
    feedback.textContent=text;
    if(!earned || complete.has(index)) return;
    complete.add(index);
    tab.dataset.complete='true';
    tab.setAttribute('aria-label',mission.name+' — explored');
    logCount.textContent=complete.size+' / '+missions.length+' explored';
  });
}
function imageField(stage,src,alt,cls) {
  const figure=make('figure',undefined,'field-image '+cls);
  const image=new Image();
  image.loading='lazy';
  image.decoding='async';
  image.src=src;
  image.alt=alt;
  figure.append(image);
  stage.append(figure);
  return figure;
}
function marker(figure,x,y,label,number,inspect) {
  const pin=action(number,()=>{
    for(const item of figure.querySelectorAll('.pin')) item.setAttribute('aria-pressed',String(item===pin));
    inspect();
  },'pin');
  pin.style.left=x+'%';
  pin.style.top=y+'%';
  pin.title=label;
  pin.setAttribute('aria-label',label);
  pin.setAttribute('aria-pressed','false');
  figure.append(pin);
}
function space(stage,report) {
  const webb='https://esawebb.org/images/jades4/';
  const webbCredit='Webb image: NASA, ESA, CSA, STScI, B. Robertson, B. Johnson, S. Tacchella and P. Cargile.';
  const views=[
    {label:'Webb field',src:'assets/jades-field.webp',alt:'An infrared field of distant galaxies. A locator near the bottom connects to Webb’s magnified inset at upper right.',finding:'The small outline marks JADES-GS-z14-0 among thousands of galaxies.',credit:'Webb / JADES image and credits ↗',url:webb},
    {label:'Galaxy close-up',src:'assets/jades-galaxy.webp',alt:'Webb’s enlarged inset. A white pointer marks the faint red galaxy beside a brighter blue-white object.',finding:'The pointer marks JADES-GS-z14-0. Its measured redshift is about 14, meaning cosmic expansion stretched its light to roughly 15 times its original wavelength.',credit:'Webb / JADES inset and credits ↗',url:webb},
    {label:'Oxygen spectra',src:'assets/jades-oxygen.webp',alt:'Two independent ALMA spectra each show a highlighted yellow peak at the same position. The blue inset shows the galaxy in ALMA data.',finding:'Both teams measured the same peak from ionized oxygen. Stars had already made oxygen and enriched the gas in this galaxy within the universe’s first 300 million years.',credit:'ALMA oxygen measurements and credits ↗',url:'https://www.eso.org/public/images/eso2507b/'}
  ];
  const figure=imageField(stage,views[0].src,views[0].alt,'jades');
  const image=figure.querySelector('img');
  const target=action('',()=>show(1),'target');
  target.setAttribute('aria-label','Zoom in on JADES-GS-z14-0');
  const controls=make('div',undefined,'field-views');
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','Observation views');
  const credit=link(views[0].credit,webb);
  const attribution=make('small',webbCredit,'field-credit');
  const seen=new Set();
  function show(index) {
    const view=views[index];
    image.src=view.src;
    image.alt=view.alt;
    target.hidden=index!==0;
    for (const [i,control] of Array.from(controls.children).entries())
      control.setAttribute('aria-pressed',String(i===index));
    credit.textContent=view.credit;
    credit.href=view.url;
    attribution.textContent=index===2 ? 'ALMA (ESO/NAOJ/NRAO), S. Carniani et al. and S. Schouws et al. '+webbCredit : webbCredit;
    seen.add(index);
    report(view.finding,seen.has(1) && seen.has(2));
  }
  views.forEach((view,index)=>{
    const control=action(view.label,()=>show(index));
    control.setAttribute('aria-pressed',String(index===0));
    controls.append(control);
  });
  target.addEventListener('click',()=>controls.children[1].focus());
  figure.append(target);
  stage.append(controls,credit,attribution);
}
function slider(parent,label,min,max,value,change) {
  const wrap=make('label',undefined,'slider');
  const name=make('span',label);
  const control=make('input');
  control.id='range-'+label.toLowerCase().replaceAll(' ','-');
  wrap.htmlFor=control.id;
  control.type='range';control.min=min;control.max=max;control.value=value;
  const output=make('output',String(value));
  wrap.append(name,output,control);
  control.addEventListener('input',()=>{output.value=control.value;change(Number(control.value))});
  parent.append(wrap);
  return control;
}
function theory(stage,report) {
  const bench=make('div',undefined,'bench gravity');
  const diagram=make('div',undefined,'horizon-plot');
  diagram.setAttribute('aria-hidden','true');
  diagram.append(make('i',undefined,'target-ring'),make('i',undefined,'horizon-ring'));
  const meter=make('strong','14.8 km','readout');
  bench.append(diagram,meter,make('small','Horizon radius · target 29.5 km'));
  slider(bench,'Mass in solar masses',1,15,5,mass=>{
    const radius=mass*2.953;
    diagram.style.setProperty('--size',mass*10+'px');
    meter.textContent=radius.toFixed(1)+' km';
    report(mass===10?'Match. Doubling the mass doubles the radius. The model gives r = 2GM / c².':'Compare the glowing horizon with the dashed target ring.',mass===10);
  });
  stage.append(bench,link('Model reference · NASA ↗','https://imagine.gsfc.nasa.gov/science/objects/black_holes2.html'));
}
function archaeology(stage,report) {
  const frame=make('div',undefined,'specimen');
  stage.append(frame);
  const figure=imageField(frame,'assets/skhul.jpg','Side view of Skhūl V showing its projecting brow ridge and rounded upper skull.','skhul');
  const seen=new Set();
  function examine(key,text) {
    seen.add(key);
    report(text+(seen.size===2?' Both features logged.':''),seen.size===2);
  }
  marker(figure,17,32,'Inspect the brow ridge','A',()=>examine('brow','The bone projects above the eye socket. The Smithsonian describes this brow ridge as a feature also seen in earlier humans.'));
  marker(figure,56,13,'Inspect the cranial vault','B',()=>examine('vault','The high, rounded vault is a feature anatomists recognize in modern human skulls.'));
  stage.append(link('Photo · Wapondaponda / UtaUtaNapishtim ↗','https://commons.wikimedia.org/wiki/File:Skhul.JPG'),link('CC BY-SA 3.0 ↗','https://creativecommons.org/licenses/by-sa/3.0/'));
}
function workflow(stage,report) {
  const bench=make('div',undefined,'bench');
  const total=make('strong',undefined,'readout');
  const balance=make('p');
  const bar=make('div',undefined,'timebar');
  bench.append(make('p','Weekly time available to reclaim','mono'),total,balance,bar);
  const volume=slider(bench,'Tasks per week',1,100,30,()=>calculate(true));
  const minutes=slider(bench,'Current minutes per task',1,30,12,()=>calculate(true));
  const review=slider(bench,'Review minutes per task',0,30,3,()=>calculate(true));
  function calculate(interacted) {
    const before=volume.value*minutes.value,after=volume.value*review.value;
    const saved=before-after;
    total.textContent=(Math.abs(saved)/60).toFixed(1)+(saved<0?' h extra':' h saved');
    balance.textContent=before+' min today → '+after+' min with review';
    bar.style.setProperty('--portion',Math.max(0,Math.min(100,100*saved/before))+'%');
    if(interacted) report(saved>0?'Estimate recorded. The gap between handling and review time determines the opportunity.':saved<0?'Review would take longer than the original task. This workflow costs time at these settings.':'Break-even. Keeping review time equal to the original task saves no time.',true);
  }
  calculate(false);stage.append(bench);
}
function agents(stage,report) {
  const bench=make('div',undefined,'bench');
  const chain=[],tools=make('div',undefined,'toolbox'),trace=make('ol',undefined,'trace');
  const order=make('p','Workbench empty','chain');
  const stages=['Read','Classify','Route'];
  const addButtons=stages.map(name=>action('+ '+name,()=>{
    chain.push(name);
    refresh();
    trace.replaceChildren();
    report('Run the ticket to inspect the handoff.');
  }));
  tools.append(...addButtons);
  function refresh() {
    order.textContent=chain.join(' → ') || 'Workbench empty';
    addButtons.forEach((b,i)=>{b.disabled=chain.includes(stages[i])});
  }
  const run=action('Run ticket →',()=>{
    trace.replaceChildren();
    const ticket={};
    for(const step of chain) {
      let result;
      if(step==='Read'){ticket.text='My invoice was charged twice.';result=ticket.text}
      if(step==='Classify'&&ticket.text){ticket.category=ticket.text.includes('invoice')?'Billing':'General';result=ticket.category}
      if(step==='Route'&&ticket.category){ticket.queue=ticket.category+' review queue';result=ticket.queue}
      trace.append(make('li',step+' → '+(result || 'Missing input')));
      if(!result){report(step+' needs the previous stage’s output. Rebuild the chain and try again.');return}
    }
    report(ticket.queue?'Ticket delivered. The trace shows exactly what each agent passed to the next.':'The ticket has not reached a queue. Add the missing stages and run again.',Boolean(ticket.queue));
  });
  const reset=action('Rebuild',()=>{chain.length=0;trace.replaceChildren();refresh();report('Workbench cleared. Choose a new order.')});
  bench.append(make('p','Sample support ticket','mono'),make('blockquote','“My invoice was charged twice.”'),tools,order,run,reset,trace);
  stage.append(bench);
}
const critterPet = {name:'Blue', src:'assets/quest-critters-blue.webp', alt:'Blue, a grey and white dog.', play:'Blue bats the ball across the rug.', feed:'Blue finishes a bowl of kibble.', rest:'Blue settles beside the moon bed.'};
function critters(stage,report) {
  let stars=0, reserved=0, quest='idle', reward='idle';
  const panel=make('div',undefined,'critters');
  const head=make('div',undefined,'qc-head');
  const brand=make('div',undefined,'qc-brand');
  const mark=make('span','✦','qc-mark');
  mark.setAttribute('aria-hidden','true');
  const brandText=make('div');
  brandText.append(make('strong','QuestCritter'),make('small','Care loop · family playtest'));
  brand.append(mark,brandText);
  const starMeter=make('div',undefined,'qc-stars');
  const starValue=make('b','0');
  const starNote=make('small','available');
  starMeter.setAttribute('aria-live','polite');
  starMeter.append(make('span','★'),starValue,starNote);
  head.append(brand,starMeter);

  const stageBox=make('div',undefined,'qc-stage');
  const portrait=make('figure',undefined,'qc-portrait');
  const portraitImage=new Image();
  portraitImage.src=critterPet.src;
  portraitImage.alt=critterPet.alt;
  portraitImage.width=480;
  portraitImage.height=480;
  portraitImage.decoding='async';
  portrait.append(portraitImage);
  const stageCopy=make('div');
  const bubble=make('p','Hi, I’m Blue. Choose a care action — it’s always free.','qc-bubble');
  const care=make('div',undefined,'qc-care');
  care.setAttribute('role','group');
  care.setAttribute('aria-label','Care for your pet');
  const careButtons=['play','feed','rest'].map(key=>{
    const label=key[0].toUpperCase()+key.slice(1);
    const button=action(label,()=>careFor(key),'');
    button.setAttribute('aria-label',label+' with Blue');
    care.append(button);
    return button;
  });
  const free=make('p','Care and play are free · no stars','qc-free');
  stageCopy.append(bubble,care,free);
  stageBox.append(portrait,stageCopy);

  const loop=make('div',undefined,'qc-loop');
  const questCard=make('div',undefined,'qc-card qc-quest');
  questCard.append(make('small','Parent-approved quest'),make('strong','Brush teeth'),make('span','+5 stars'));
  const questButton=action('Ask a grown-up',requestQuest,'');
  const approveQuestButton=action('Approve as grown-up',approveQuest,'qc-parent');
  approveQuestButton.hidden=true;
  questCard.append(questButton,approveQuestButton);
  const rewardCard=make('div',undefined,'qc-card qc-reward');
  rewardCard.append(make('small','Reward goal'),make('strong','Ice cream'),make('span','5 stars'));
  const rewardButton=action('Request reward',requestReward,'');
  rewardButton.disabled=true;
  const approveRewardButton=action('Approve reward',()=>resolveReward(true),'qc-parent');
  const declineRewardButton=action('Decline',()=>resolveReward(false),'qc-parent');
  approveRewardButton.hidden=declineRewardButton.hidden=true;
  rewardCard.append(rewardButton,approveRewardButton,declineRewardButton);
  const arrow=make('div','→','qc-arrow');
  arrow.setAttribute('aria-hidden','true');
  loop.append(questCard,arrow,rewardCard);

  const status=make('p','Care and play are always available. Stars come only from quests a grown-up approves.','qc-status');
  status.setAttribute('role','status');
  const foot=make('div',undefined,'qc-foot');
  foot.append(make('small','Local simulation · Build 151'),action('Start over',reset,'qc-reset'));
  panel.append(head,stageBox,loop,status,foot);
  stage.append(panel);
  updateStars();

  function updateStars() {
    starValue.textContent=String(stars);
    starNote.textContent=reserved ? reserved+' reserved' : 'available';
  }
  function careFor(key) {
    bubble.textContent=critterPet[key];
    portraitImage.classList.remove('qc-bounce');
    void portraitImage.offsetWidth;
    portraitImage.classList.add('qc-bounce');
    status.textContent='Care stays free. No stars were spent, and a missed quest never hurts the pet.';
  }
  function requestQuest() {
    if(quest!=='idle') return;
    quest='pending';
    questButton.disabled=true;
    questButton.textContent='Waiting for approval';
    approveQuestButton.hidden=false;
    status.textContent='The quest is waiting for a grown-up. The child cannot add stars alone.';
  }
  function approveQuest() {
    if(quest!=='pending') return;
    quest='approved';
    stars=5;
    approveQuestButton.hidden=true;
    questButton.textContent='✓ Approved';
    rewardButton.disabled=false;
    updateStars();
    status.textContent='A grown-up approved the quest. 5 stars added. Care and play still cost nothing.';
  }
  function requestReward() {
    if(reward!=='idle' || stars<5) return;
    reward='pending';
    reserved=5;
    stars=0;
    rewardButton.disabled=true;
    rewardButton.textContent='Waiting for a grown-up';
    approveRewardButton.hidden=false;
    declineRewardButton.hidden=false;
    updateStars();
    status.textContent='Reward requested. 5 stars are reserved while a grown-up decides.';
  }
  function resolveReward(approved) {
    if(reward!=='pending') return;
    approveRewardButton.hidden=declineRewardButton.hidden=true;
    if(approved) {
      reward='approved';
      reserved=0;
      rewardButton.textContent='✓ Ice cream approved';
      status.textContent='Reward approved. The 5 reserved stars were spent exactly once.';
      report('Reward approved. Reserved stars were spent exactly once, and the pet stayed content throughout.',true);
    } else {
      reward='idle';
      reserved=0;
      stars=5;
      rewardButton.disabled=false;
      rewardButton.textContent='Request again';
      status.textContent='Reward declined. The 5 reserved stars returned to the child.';
      report('Reward declined. The reserved stars returned, so nothing was double-spent.',true);
    }
    updateStars();
  }
  function reset() {
    stars=0;
    reserved=0;
    quest='idle';
    reward='idle';
    updateStars();
    questButton.disabled=false;
    questButton.textContent='Ask a grown-up';
    approveQuestButton.hidden=true;
    rewardButton.disabled=true;
    rewardButton.textContent='Request reward';
    approveRewardButton.hidden=true;
    declineRewardButton.hidden=true;
    bubble.textContent='Hi, I’m Blue. Choose a care action — it’s always free.';
    status.textContent='Care and play are always available. Stars come only from quests a grown-up approves.';
    report('Care loop reset. The child can try the quest and reward steps again.');
  }
}
function lidar(stage,report) {
  const hillshade='assets/ancient-civilizations-hillshade.webp';
  const reference='assets/ancient-civilizations-reference.webp';
  const hillshadeAlt='Hillshade of Maiden Castle showing concentric ramparts around the hillfort interior.';
  const seen=new Set();
  const bench=make('div',undefined,'bench lidar-bench');
  const figure=make('figure',undefined,'lidar-plot');
  const base=new Image();
  base.src=hillshade;
  base.alt=hillshadeAlt;
  base.width=1000;
  base.height=643;
  base.loading='lazy';
  base.decoding='async';
  const overlay=new Image();
  overlay.src='assets/ancient-civilizations-detector.webp';
  overlay.alt='';
  overlay.width=1000;
  overlay.height=643;
  overlay.style.opacity='0';
  figure.append(base,overlay);
  const legend=make('div',undefined,'lidar-legend');
  legend.append(make('span','Hillshade'),make('span','Detector v3'),make('span','Reference'));
  const tools=make('div',undefined,'toolbox');
  bench.append(make('p','Maiden Castle · UK reference site','mono'),figure,legend,tools);
  const opacity=slider(bench,'Detector overlay',0,100,0,value=>{
    overlay.style.opacity=String(value/100);
    if(value>=60) {
      seen.add('detector');
      report('Detector overlay revealed. Candidate lines follow the ramparts; the archive labels them as model output.');
      check();
    } else if(value===0) {
      report('Overlay hidden. Compare the hillshade or reference view.');
    }
  });
  const opacityOut=bench.querySelector('.slider output');
  const hillshadeButton=action('Hillshade',()=>{
    base.src=hillshade;
    base.alt=hillshadeAlt;
    showOverlay(0);
    report('Hillshade only. The earthworks are visible without the model overlay.');
  });
  const detectorButton=action('Detector v3',()=>{
    base.src=hillshade;
    base.alt=hillshadeAlt;
    showOverlay(100);
    seen.add('detector');
    report('Detector overlay revealed. Candidate lines follow the ramparts; the archive labels them as model output.');
    check();
  });
  const referenceButton=action('Reference',()=>{
    base.src=reference;
    base.alt='Reference outlines over Maiden Castle show green and yellow comparison areas.';
    showOverlay(0);
    seen.add('reference');
    report('Reference view. The marked areas show the manual comparison; detector candidates remain model output.');
    check();
  });
  tools.append(hillshadeButton,detectorButton,referenceButton);
  bench.append(make('small','Detector v3 candidates are model outputs; the reference is a manual comparison.'));
  stage.append(bench);

  function showOverlay(value) {
    opacity.value=String(value);
    if(opacityOut) opacityOut.value=String(value);
    overlay.style.opacity=String(value/100);
  }
  function check() {
    if(seen.has('detector') && seen.has('reference')) report('Review complete. The detector follows the ramparts; the reference view shows where comparison agrees and where review is still needed.',true);
  }
}
function forge(stage,report) {
  const bench=make('div',undefined,'forge-bench');
  const head=make('div',undefined,'forge-head');
  const icon=new Image();
  icon.src='agentforge/icon.svg';
  icon.alt='';
  icon.width=42;
  icon.height=42;
  const title=make('div',undefined,'forge-title');
  title.append(make('strong','AgentForge Academy'),make('small','Micro-mission 01 · AI operator'));
  const xp=make('div','0 XP','forge-xp');
  head.append(icon,title,xp);
  const question=make('p','What best captures the modern productivity mindset with AI?','forge-question');
  const options=make('div',undefined,'forge-options');
  options.setAttribute('role','group');
  options.setAttribute('aria-label','Choose an answer');
  const choices=[
    'Do more tasks per hour than you did before',
    'Delegate routine work to AI; spend the saved time on judgment',
    'Trust the AI output and move on',
    'Replace juniors with AI to cut costs',
  ];
  let selected=-1, complete=false;
  const feedback=make('p',undefined,'forge-feedback');
  feedback.setAttribute('role','status');
  const badge=make('span','✓ Micro-mission complete','forge-badge');
  badge.hidden=true;
  const buttons=choices.map((text,index)=>{
    const button=action(text,()=>{
      if(complete) return;
      selected=index;
      buttons.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)));
      buttons.forEach(item=>item.classList.remove('wrong'));
      feedback.textContent='';
      feedback.className='forge-feedback';
      submit.disabled=false;
    },'forge-option');
    button.setAttribute('aria-pressed','false');
    options.append(button);
    return button;
  });
  const submit=action('Check answer',()=>{
    if(selected<0) return;
    buttons.forEach(item=>item.classList.remove('wrong'));
    if(selected===1) {
      complete=true;
      buttons[1].classList.add('correct');
      xp.textContent='30 XP';
      badge.hidden=false;
      feedback.className='forge-feedback good';
      feedback.textContent='Exactly. Speed matters, but oversight matters more. You earned 30 XP.';
      submit.disabled=true;
      report('Micro-mission complete. The full AgentForge Academy continues from here.',true);
    } else {
      buttons[selected].classList.add('wrong');
      feedback.className='forge-feedback bad';
      feedback.textContent='Not quite. The point is not more output; it is moving saved time into judgment and oversight.';
      report('Try again. Keep the human in the loop, then check the answer.');
    }
  },'forge-submit');
  submit.disabled=true;
  const link=make('a','Open the full academy ↗','site-link forge-link');
  link.href='agentforge/index.html';
  link.target='_blank';
  link.rel='noopener noreferrer';
  bench.append(head,question,options,submit,feedback,badge,link,make('small','From the local AgentForge Academy build.','forge-source'));
  stage.append(bench);
}
missions.forEach(mount);

// A project tile can open its own activity, including on a bookmarked URL.
function openLinkedMission() {
  const id = location.hash.slice(1);
  const index = missions.findIndex(mission => mission.id === id);
  if (index < 0) return;
  picker.children[index].click();
  document.querySelector('#test').scrollIntoView();
}
window.addEventListener('hashchange', openLinkedMission);
document.querySelector('#projects').addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#lab-"]');
  if (anchor && anchor.hash === location.hash) {
    event.preventDefault();
    openLinkedMission();
  }
});
openLinkedMission();

archaeology(document.querySelector('#specimen'), text => {
  document.querySelector('#specimen-finding').textContent = text;
});
