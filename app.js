const ART = {
  "bSalmonMango": "signatures/salmon-mango",
  "bSpicyAhi": "signatures/spicy-ahi-tuna",
  "bSesameTofu": "signatures/sesame-tofu",
  "bCitrusShrimp": "signatures/citrus-shrimp",
  "bowlSide": "bowls/empty-bowl",
  "sBowl": "story/bowl",
  "sBase": "story/base",
  "sFish": "story/fish",
  "sToppings": "story/toppings",
  "sDressing": "story/dressing",
  "nOrder": "icons/order-now",
  "nBuild": "icons/build",
  "nStory": "icons/story",
  "nVisit": "icons/visit",
  "iReset": "icons/reset",
  "iConfirm": "icons/confirm",
  "riceSide": "ingredients/sushi-rice",
  "brown": "ingredients/brown-rice",
  "quinoa": "ingredients/quinoa",
  "greens": "ingredients/mixed-greens",
  "salmon": "ingredients/salmon",
  "tuna": "ingredients/tuna",
  "shrimp": "ingredients/shrimp",
  "tofu": "ingredients/soft-tofu",
  "avocado": "ingredients/avocado",
  "cucumber": "ingredients/cucumber",
  "edamame": "ingredients/edamame",
  "corn": "ingredients/corn",
  "mango": "ingredients/mango",
  "radish": "ingredients/radish",
  "carrot": "ingredients/carrot",
  "seaweed": "ingredients/seaweed",
  "pineapple": "ingredients/pineapple",
  "orange": "ingredients/orange",
  "mushrooms": "ingredients/mushrooms",
  "onions": "ingredients/crispy-onions",
  "nuts": "ingredients/roasted-nuts",
  "dCreme": "ingredients/dressing-creme",
  "dOrange": "ingredients/dressing-orange",
  "dPink": "ingredients/dressing-pink",
  "dYellow": "ingredients/dressing-yellow",
  "star": "festive/star",
  "bauble": "festive/bauble",
  "holly": "festive/holly",
  "gold-ribbon": "festive/gold-ribbon",
  "snowflake-fern": "festive/snowflake-fern",
  "snowflake-point": "festive/snowflake-point",
  "snowflake-branch": "festive/snowflake-branch"
};

// ===========================================================================
// Ingredient groups and signature recipes.
// ===========================================================================
const GROUPS = [
  {id:'base', label:'Base', hint:'choose one', items:[
    {id:'rice', name:'Sushi rice', k:'riceSide'},
    {id:'brown', name:'Brown rice', k:'brown'},
    {id:'quinoa', name:'Quinoa', k:'quinoa'},
    {id:'greens', name:'Mixed greens', k:'greens'}]},
  {id:'protein', label:'Protein', hint:'optional, choose one', items:[
    {id:'salmon', name:'Salmon', k:'salmon'},
    {id:'tuna', name:'Ahi tuna', k:'tuna'},
    {id:'shrimp', name:'Shrimp', k:'shrimp'},
    {id:'tofu', name:'Soft tofu', k:'tofu'}]},
  {id:'toppings', label:'Toppings', hint:'add as many as you like', items:[
    {id:'avocado', name:'Avocado', k:'avocado'},
    {id:'cucumber', name:'Cucumber', k:'cucumber'},
    {id:'edamame', name:'Edamame', k:'edamame'},
    {id:'corn', name:'Corn', k:'corn'},
    {id:'mango', name:'Mango', k:'mango'},
    {id:'radish', name:'Radish', k:'radish'},
    {id:'carrot', name:'Carrot', k:'carrot'},
    {id:'seaweed', name:'Seaweed', k:'seaweed'},
    {id:'pineapple', name:'Pineapple', k:'pineapple'},
    {id:'orange', name:'Orange', k:'orange'},
    {id:'mushrooms', name:'Mushrooms', k:'mushrooms'},
    {id:'onions', name:'Crispy onions', k:'onions'},
    {id:'nuts', name:'Roasted nuts', k:'nuts'}]},
  // Dressing names are placeholders; the pack only defines colours.
  {id:'dressing', label:'Dressing', hint:'optional, choose one', items:[
    {id:'creme', name:'Sesame creme', k:'dCreme'},
    {id:'spicy', name:'Spicy mayo', k:'dOrange'},
    {id:'ume', name:'Ume pink', k:'dPink'},
    {id:'yuzu', name:'Yuzu', k:'dYellow'}]},
];
const ITEM = {};
GROUPS.forEach(g => g.items.forEach(it => ITEM[it.id] = {...it, group:g.id}));

const SIGS = [
  {name:'Salmon Mango', k:'bSalmonMango', desc:'Salmon, mango, avocado, radish and seaweed on sushi rice.',
   r:{base:'rice', protein:'salmon', toppings:['mango','avocado','radish','seaweed'], dressing:'creme'}},
  {name:'Spicy Ahi Tuna', k:'bSpicyAhi', desc:'Ahi tuna, cucumber, edamame and seaweed with spicy mayo.',
   r:{base:'rice', protein:'tuna', toppings:['cucumber','edamame','seaweed'], dressing:'spicy'}},
  {name:'Citrus Shrimp', k:'bCitrusShrimp', desc:'Shrimp, corn, carrot, cucumber and orange with yuzu.',
   r:{base:'rice', protein:'shrimp', toppings:['corn','carrot','cucumber','orange'], dressing:'yuzu'}},
  {name:'Sesame Tofu', k:'bSesameTofu', desc:'Soft tofu, edamame, avocado, carrot and mango on brown rice.',
   r:{base:'brown', protein:'tofu', toppings:['edamame','avocado','carrot','mango'], dressing:'creme'}},
];
const SAMPLE = SIGS[0].r;

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const rm = () => document.documentElement.classList.contains('rm');
const clamp = (v, a=0, b=1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));                    // local 0..1 within [a,b]
const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;    // easeInOutCubic
const out3 = t => 1 - Math.pow(1 - t, 3);
const isMobile = () => matchMedia('(max-width:820px)').matches;

function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
}
function setImage(el, key, chip = false){
  const name = chip ? ART[key].replace('ingredients/', 'icons/chips/') : ART[key];
  if (name.startsWith('story/') || (name.startsWith('signatures/') && key !== 'bSalmonMango')) el.loading = 'lazy';
  el.srcset = 'images/' + name + '@2x.webp 2x';
  el.src = 'images/' + name + '.webp';
}
function img(key, cls, style){
  const i = new Image(); setImage(i,key,cls === 'chip-icon'); i.alt = ''; if (cls) i.className = cls;
  if (style) for (const [p,v] of Object.entries(style)) i.style.setProperty(p, v);
  return i;
}
$$('img[data-a]').forEach(i => setImage(i,i.dataset.a));

// ===========================================================================
// Customizer
// ===========================================================================
const fromRecipe = r => ({base:r.base, protein:r.protein||null, toppings:[...r.toppings], dressing:r.dressing||null});
const isComplete = b => !!b.base && b.toppings.length > 0;
let bowl = fromRecipe(SAMPLE);
// Once the visitor has touched the customizer, the hero flyer never covers
// the preview again: their bowl always wins over the intro animation.
let userBuilt = false;

function toggle(id){
  const it = ITEM[id];
  if (it.group === 'toppings'){
    const i = bowl.toppings.indexOf(id);
    if (i >= 0){ bowl.toppings.splice(i,1); return null; }
    bowl.toppings.push(id); return id;
  }
  if (bowl[it.group] === id){ if (it.group !== 'base') bowl[it.group] = null; return null; }
  bowl[it.group] = id; return id;
}
const describe = b => [ITEM[b.base]?.name, ITEM[b.protein]?.name, ...b.toppings.map(t=>ITEM[t].name), ITEM[b.dressing]?.name].filter(Boolean).join(', ') || 'empty';

function renderBowl(fresh){
  const el = $('#bowl');
  const fill = document.createElement('div'); fill.className = 'fill';
  el.replaceChildren(img('bowlSide','shell'), fill);
  if (bowl.base) fill.append(img(ITEM[bowl.base].k, fresh===bowl.base?'drop':'', {left:'50%', top:'40%', width:'82%'}));
  const n = bowl.toppings.length, w = n <= 5 ? 26 : n <= 9 ? 21 : 17;
  bowl.toppings.forEach((id, i) => {
    const t = n === 1 ? .5 : i/(n-1);
    fill.append(img(ITEM[id].k, fresh===id?'drop':'', {left:(22 + t*56)+'%', top:(34 - Math.sin(t*Math.PI)*8 + (i%2)*4)+'%', width:w+'%'}));
  });
  if (bowl.protein) fill.append(img(ITEM[bowl.protein].k, fresh===bowl.protein?'drop':'', {left:'50%', top:'38%', width:'30%'}));
  if (bowl.dressing) fill.append(img(ITEM[bowl.dressing].k, fresh===bowl.dressing?'drop':'', {left:'50%', top:'28%', width:'42%', opacity:'.92'}));
  el.setAttribute('aria-label', 'Bowl preview: ' + describe(bowl));
}
function renderList(){
  const row = (l, v) => `<li><b>${l}</b>${v || '<span style="opacity:.6">none</span>'}</li>`;
  $('#list').innerHTML = row('Base', ITEM[bowl.base]?.name) + row('Protein', ITEM[bowl.protein]?.name) +
    row('Toppings', bowl.toppings.map(t=>ITEM[t].name).join(', ')) + row('Dressing', ITEM[bowl.dressing]?.name);
}
// Fieldsets are built once; picks only update aria-pressed, so the step
// reveal state and keyboard focus survive every choice.
function buildControls(){
  GROUPS.forEach((g, gi) => {
    const fs = document.createElement('fieldset'); fs.className = 'step';
    fs.innerHTML = `<legend><i>${gi+1}</i>${g.label} <span>· ${g.hint}</span></legend>`;
    const wrap = document.createElement('div'); wrap.className = 'chips';
    g.items.forEach(it => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset.id = it.id;
      b.append(img(it.k,'chip-icon'), it.name);
      b.addEventListener('click', () => { userBuilt = true; const f = toggle(it.id); $('#built').classList.remove('show'); paint(f); });
      wrap.append(b);
    });
    fs.append(wrap); $('#controls').append(fs);
  });
}
function paint(fresh){
  renderBowl(fresh); renderList();
  $$('#controls .chip').forEach(b => {
    const it = ITEM[b.dataset.id];
    b.setAttribute('aria-pressed', it.group === 'toppings' ? bowl.toppings.includes(it.id) : bowl[it.group] === it.id);
  });
  const c = $('#confirm'); c.disabled = !isComplete(bowl);
  c.title = c.disabled ? 'Pick a base and at least one topping' : '';
  tick();
}
$('#confirm').addEventListener('click', () => {
  $('#built').innerHTML = `<strong>Your bowl is ready.</strong> ${describe(bowl)}.<br><span class="ph" style="display:inline-block;margin-top:6px">Next step after confirm: TBC (show in store / code)</span>`;
  $('#built').classList.add('show'); dispatchEvent(new CustomEvent('bowl_built', {detail:fromRecipe(bowl)}));
});
$('#reset').addEventListener('click', () => { bowl = fromRecipe(SAMPLE); $('#built').classList.remove('show'); paint(); toast('Back to the sample bowl'); });

// Steps reveal one at a time as the customizer enters the viewport.
const stepEls = () => $$('#ctl .step');
const revealAll = () => stepEls().forEach(s => { s.style.transitionDelay = '0s'; s.classList.add('in'); });
const stepIO = new IntersectionObserver(es => {
  if (!es.some(e => e.isIntersecting)) return;
  stepEls().forEach((s, i) => { s.style.transitionDelay = (i*0.12)+'s'; s.classList.add('in'); });
  stepIO.disconnect();
}, {threshold:0.05});

// ===========================================================================
// Snow: two depth layers. Flakes drift with CSS; each layer also moves at
// its own speed with scroll (parallax) in intro().
// ===========================================================================
function makeSnow(el, count, min, max){
  el.innerHTML = '';
  for (let i = 0; i < count; i++){
    const f = img(['snowflake-point','snowflake-fern','snowflake-branch'][i%3]); f.className = 'flake';
    const s = min + Math.random()*(max-min);
    f.style.cssText = `left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${9+Math.random()*10}s;animation-delay:${-Math.random()*18}s;opacity:${.4+Math.random()*.5}`;
    el.append(f);
  }
}
function seedSnow(){ const m = isMobile(); makeSnow($('#snowFar'), m?12:28, 8, 13); makeSnow($('#snowNear'), m?6:12, 14, 21); }

// ===========================================================================
// Scroll engine
// ScrollTrigger schedules a frame on native scroll. Layout measurements are
// cached when the viewport or builder changes size.
// ===========================================================================
const G = {};
function measure(){
  const navb = $('#nav').getBoundingClientRect().height;
  document.documentElement.style.setProperty('--navb', navb + 'px');
  G.navb = navb;
  // Hero slot rect while the stage is pinned (independent of scroll).
  const stage = $('#stage').getBoundingClientRect(), slot = $('#heroSlot').getBoundingClientRect();
  G.hero = {x: slot.left, y: navb + (slot.top - stage.top), w: slot.width};
  // Scroll position where the preview reaches its pinned position: that is
  // where the flyer lands and where "Build my bowl" jumps to.
  const pv = $('#preview'); pv.style.position = 'static';
  const pvr = pv.getBoundingClientRect(), br = $('#bowl').getBoundingClientRect();
  pv.style.position = '';
  const stickyTop = parseFloat(getComputedStyle(pv).top) || navb + 16;
  G.landAt = Math.max(0, pvr.top + scrollY - stickyTop);
  // Where the preview bowl sits (in the viewport) once it has pinned.
  G.land = {x: br.left, y: br.top + scrollY - G.landAt, w: br.width};
  const fl = $('#flyer'); fl.style.width = fl.style.height = G.hero.w + 'px';
  G.maxScroll = document.documentElement.scrollHeight - innerHeight;
  G.sections = SECS.map(id => document.getElementById(id).getBoundingClientRect().top + scrollY);
  G.storySpan = $('#bowls').offsetHeight - (innerHeight - G.navb);
  G.para = isMobile() ? 0.4 : 1;   // lighter parallax on phones
  tick();
}

let queued = false;
function tick(){ if (!queued){ queued = true; requestAnimationFrame(frame); } }

let lastW = innerWidth;
addEventListener('resize', () => { if (innerWidth !== lastW){ lastW = innerWidth; seedSnow(); } measure(); });

function frame(){
  queued = false;
  if (!G.hero) return;
  const y = scrollY, H = G.maxScroll;
  $('#progress').style.transform = `scaleX(${clamp(y / Math.max(H,1))})`;
  navState();
  if (rm()) return;
  intro(y);
  story();
}

// --- Hero → customizer -------------------------------------------------------
function intro(y){
  const p = clamp(y / Math.max(G.landAt, 1));
  const k = G.para;
  // Backdrop and copy (while pinned): red fades to cream, copy lifts away.
  $('#bgRed').style.opacity = 1 - ease(seg(p, .12, .55));
  $('#copy').style.transform = `translateY(${-p*140*k}px)`;
  $('#copy').style.opacity = 1 - seg(p, .05, .4);
  $('#copy').inert = p >= .4;
  // Parallax: far snow slow, ribbon medium, near snow fast.
  const fade = 1 - seg(p, .25, .6);
  $('#snowFar').style.transform = `translateY(${-y*0.15*k}px)`;
  $('#ribbon').style.transform = `translateY(${-y*0.45*k}px) rotate(${-p*4}deg)`;
  $('#snowNear').style.transform = `translateY(${-y*0.6*k}px)`;
  $('#accents').style.opacity = $('#snowFar').style.opacity = $('#snowNear').style.opacity = $('#ribbon').style.opacity = fade;

  // Bridge caption rises in on the cream backdrop, then leaves with the stage.
  const cap = seg(p, .2, .36);
  $('#bridgeCap').style.opacity = cap * (1 - seg(p, .42, .52));
  $('#bridgeCap').style.transform = `translateY(${(1-cap)*30}px)`;

  // The flyer travels from the hero slot to the preview's pinned position,
  // so it stays in view and the rising preview arrives underneath it. It
  // tilts toward a side view on the way and cross-fades into the real 2.5D
  // bowl at the end.
  const e = ease(p);
  const x = G.hero.x + (G.land.x - G.hero.x)*e;
  const yy = G.hero.y + (G.land.y - G.hero.y)*e;
  const s = 1 + (G.land.w / G.hero.w - 1)*e;
  document.documentElement.classList.toggle('hero-edited', userBuilt);
  const handoff = userBuilt ? 1 : seg(p, .86, 1);
  const fl = $('#flyer');
  fl.style.transform = `translate3d(${x}px,${yy}px,0) scale(${s})`;
  fl.style.opacity = 1 - handoff;
  fl.style.visibility = handoff >= 1 ? 'hidden' : 'visible';
  $('#tilt').style.transform = `rotateX(${e*48}deg) rotate(${e*-8}deg)`;
  $('#bowl').style.opacity = handoff;
}

// --- Showpiece story ---------------------------------------------------------
// Timeline (p = progress through the pinned track):
//   0.00–0.34  four layers settle, one per 0.085
//   0.34–0.40  hold on the finished bowl
//   0.40–1.00  four signature bowls, 0.15 each, cross-fading in and out
const layers = $$('[data-layer]'), stepsLi = $$('#steps li');
const T = {layer:.085, holdEnd:.40, bowl:.15};
const sigNodes = SIGS.map((s, i) => {
  const im = document.createElement('div'); im.className = 'sig-img';
  im.append(img(s.k)); $('#visual').append(im);
  const tx = document.createElement('div'); tx.className = 'sig-text';
  tx.innerHTML = `<span class="eyebrow">Signature ${i+1} of 4</span><h3 class="serif">${s.name}</h3><p>${s.desc}</p><span class="ph" style="align-self:flex-start;font-size:12px">Price TBC</span><button class="cta light" type="button">Start from this bowl</button>`;
  tx.inert = true; tx.style.opacity = 0;
  $('button', tx).addEventListener('click', () => loadSig(s));
  $('#texts').append(tx);
  // Static grid used by the reduced-motion layout.
  const f = document.createElement('figure');
  f.innerHTML = `<figcaption class="serif">${s.name}<small>${s.desc}</small><span class="ph">Price TBC</span></figcaption><button class="cta light" type="button">Start from this bowl</button>`;
  f.prepend(img(s.k)); $('img', f).alt = s.name + ' bowl';
  $('button', f).addEventListener('click', () => loadSig(s));
  $('#staticSigs').append(f);
  return {im, tx};
});
// Progress indicator: "How it's made" + one segment per signature bowl.
['How it’s made', ...SIGS.map(s => s.name)].forEach(label => {
  const li = document.createElement('li'); li.innerHTML = `<div class="seg"><i></i></div>${label}`;
  $('#dots').append(li);
});
const dots = $$('#dots li');

function story(){
  const p = clamp((scrollY - G.sections[2] + G.navb) / Math.max(G.storySpan,1));
  // Assembly
  layers.forEach((l, i) => {
    const t = out3(seg(p, i*T.layer, (i+1)*T.layer));
    l.style.transform = `translate(-50%, ${(-170*(1-t)).toFixed(1)}%)`;
    l.style.opacity = Math.min(1, t*2);
  });
  stepsLi.forEach((s, i) => s.classList.toggle('on', p >= i*T.layer + .01));
  // Finished bowl fades out as the first signature bowl arrives.
  const sceneOut = seg(p, T.holdEnd - .02, T.holdEnd + .05);
  $('#scene').style.opacity = 1 - sceneOut;
  $('#scene').style.transform = `translateY(-50%) scale(${1 - sceneOut*.12})`;
  $('#assemblyText').style.opacity = 1 - sceneOut;
  $('#assemblyText').style.transform = `translateX(${-sceneOut*40}px)`;
  $('#glow').style.opacity = sceneOut;
  // Signature bowls
  let active = 0;
  sigNodes.forEach(({im, tx}, i) => {
    const a = T.holdEnd + i*T.bowl, b = a + T.bowl, last = i === SIGS.length - 1;
    const enter = out3(seg(p, a - .02, a + .04));
    const exit = last ? 0 : seg(p, b - .04, b + .01);
    const local = seg(p, a, b);
    const vis = enter * (1 - exit);
    im.style.opacity = vis;
    im.style.transform = `translateY(${(1-enter)*50 - exit*30}px) scale(${.88 + enter*.12 + exit*.08}) rotate(${(1-enter)*-14 + local*10 + exit*8}deg)`;
    const tIn = out3(seg(p, a + .005, a + .04)), tOut = last ? 0 : seg(p, b - .045, b - .01);
    tx.style.opacity = tIn * (1 - tOut);
    tx.style.transform = `translateX(${(1-tIn)*60 - tOut*60}px)`;
    tx.inert = tIn * (1 - tOut) < .5;
    if (p >= a) active = i + 1;
  });
  dots.forEach((d, i) => {
    const a = i === 0 ? 0 : T.holdEnd + (i-1)*T.bowl, b = i === 0 ? T.holdEnd : a + T.bowl;
    $('i', d).style.transform = `scaleX(${seg(p, a, b)})`;
    d.setAttribute('aria-current', i === active);
  });
}

// --- Visit section reveal ----------------------------------------------------
const visitIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); visitIO.disconnect(); } }), {threshold:.25});
visitIO.observe($('#visit'));

// --- Nav: highlight the section under the 40% line ---------------------------
const SECS = ['intro','build','bowls','visit'];
function navState(){
  const line = innerHeight * .4;
  let cur = 'intro';
  SECS.forEach((id,i) => { if (G.sections[i] <= scrollY + line) cur = id; });
  $$('.nav a').forEach(a => a.setAttribute('aria-current', a.dataset.sec === cur));
}

// ===========================================================================
// Navigation and actions
// "Build my bowl" jumps straight to the landed position: every step is
// revealed at once and the first chip gets focus, so motion never delays
// the first pick.
// ===========================================================================
function goBuild(){
  revealAll();
  userBuilt = true; tick();
  const top = rm() ? $('#build').offsetTop - G.navb : G.landAt;
  scrollTo({top, behavior:'instant'});
  $('#controls .chip')?.focus({preventScroll:true});
}
function loadSig(s){
  bowl = fromRecipe(s.r); userBuilt = true; $('#built').classList.remove('show');
  paint(bowl.protein); goBuild();
  toast(s.name + ' dropped into your bowl');
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-build]')){ e.preventDefault(); goBuild(); return; }
  const a = e.target.closest('[data-sec]');
  if (a){
    e.preventDefault();
    const id = a.dataset.sec;
    if (id === 'build') return goBuild();
    const top = id === 'intro' ? 0 : document.getElementById(id).offsetTop - G.navb + 2;
    scrollTo({top, behavior:'instant'});
    return;
  }
  const ev = e.target.closest('[data-ev]'); if (ev){ dispatchEvent(new CustomEvent(ev.dataset.ev)); toast('Sample contact details for this preview'); }
});


// Reduced motion follows the OS setting; the toggle can force it on. Inline
// styles written by the scroll engine are cleared so the CSS fallbacks apply.
const mq = matchMedia('(prefers-reduced-motion: reduce)');
const rmToggle = $('#rmToggle');
function applyRm(){
  document.documentElement.classList.toggle('rm', !window.gsap || !window.ScrollTrigger || mq.matches || rmToggle.checked);
  $('#copy').inert = false;
  const moved = ['#bgRed','#accents','#copy','#snowFar','#snowNear','#ribbon','#bowl','#scene','#assemblyText','#glow'].map(s => $(s)).concat(layers);
  moved.forEach(el => { el.style.opacity = ''; el.style.transform = ''; });
  if (rm()){ revealAll(); stepsLi.forEach(s => s.classList.add('on')); }
  measure();
}

buildControls(); paint(); seedSnow();
stepIO.observe($('#ctl'));
if (window.gsap && window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add({reduce:'(prefers-reduced-motion: reduce)', normal:'(prefers-reduced-motion: no-preference)'}, () => {
    applyRm();
    const driver = ScrollTrigger.create({start:0,end:'max',onUpdate:tick,onRefresh:measure});
    return () => driver.kill();
  });
} else {
  addEventListener('scroll',tick,{passive:true});
}
rmToggle.disabled = mq.matches;
rmToggle.checked = mq.matches;
rmToggle.addEventListener('change', applyRm);
mq.addEventListener('change', () => { rmToggle.checked = mq.matches; rmToggle.disabled = mq.matches; applyRm(); });
new ResizeObserver(measure).observe($('#ctl'));
addEventListener('load', measure);
applyRm();
