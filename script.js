/* =========================================================
   DATA
========================================================= */
const MOVIES = [
  { title: "The Shawshank Redemption", tag: "Drama · 1994", palette: ["#1a2438","#0a0e18"] },
  { title: "Batman Begins", tag: "Action · 2005", palette: ["#0d1b2e","#000000"] },
  { title: "The Dark Knight", tag: "Action · 2008", palette: ["#111214","#000000"] },
  { title: "The Dark Knight Rises", tag: "Action · 2012", palette: ["#141414","#000000"] },
  { title: "Rocky", tag: "Drama · 1976", palette: ["#3a1414","#1a0a0a"] },
  { title: "Creed", tag: "Drama · 2015", palette: ["#241010","#0d0505"] },
];

const SERIES = [
  { title: "Breaking Bad", tag: "Crime · Drama", color: "#2fd0ff" },
  { title: "Better Call Saul", tag: "Crime · Drama", color: "#ffb020" },
];

const HOBBIES = [
  { name: "Chess", desc: "Reading the board, thinking three moves ahead.", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c-1.5 0-2.5 1.2-2.5 2.5 0 .9.4 1.5 1 2-1.5.6-2.5 2-2.5 3.8h8c0-1.8-1-3.2-2.5-3.8.6-.5 1-1.1 1-2C14.5 4.2 13.5 3 12 3Z"/><path d="M7 15h10l1 3H6l1-3Z"/><path d="M5 21h14"/><path d="M8 18h8"/></svg>` },
  { name: "Programming", desc: "Turning ideas into working systems, line by line.", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m13 5-2 14"/></svg>` },
  { name: "Technology", desc: "Following what's next and why it matters.", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>` },
  { name: "Learning", desc: "Staying a student of everything, always.", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8 12 3l10 5-10 5-10-5Z"/><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5"/></svg>` },
  { name: "Problem Solving", desc: "Breaking hard things down until they aren't.", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>` },
];

const CONTACTS = [
  { label: "Phone", value: "0937 467 7015", raw: "09374677015", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z"/></svg>` },
  { label: "Bale", value: "@bardiaars", raw: "bardiaars", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5Z"/></svg>` },
];

const QUOTES = [
  "Stay Hard","No Excuses","Just Do It","Keep Grinding","Dream Big","Focus",
  "Become Unstoppable","Never Give Up","Discipline Wins","Keep Moving","Trust Yourself",
  "Rise Again","One More Rep","Success Is Earned","Impossible Is Nothing","No Limits",
  "Believe Yourself","Stay Hungry","Create Your Future","Be Different"
];

/* =========================================================
   LOADER
========================================================= */
(function loaderSequence(){
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loader-fill');
  const canvas = document.getElementById('loader-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for(let i=0;i<70;i++){
    particles.push({
      x: Math.random()*w, y: Math.random()*h,
      r: Math.random()*1.6+.4,
      s: Math.random()*.3+.05,
      o: Math.random()*.5+.1
    });
  }

  let raf;
  function draw(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p=>{
      p.y -= p.s;
      if(p.y < -10) p.y = h+10;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = `rgba(120,200,255,${p.o})`;
      ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  }
  draw();

  requestAnimationFrame(()=> setTimeout(()=> fill.style.width = '100%', 100));

  window.addEventListener('load', ()=>{
    setTimeout(()=>{
      loader.classList.add('done');
      document.body.classList.add('loaded');
      cancelAnimationFrame(raf);
      startHeroSequence();
    }, 1900);
  });

  // fallback in case 'load' already fired
  setTimeout(()=>{
    if(!loader.classList.contains('done')){
      loader.classList.add('done');
      document.body.classList.add('loaded');
      cancelAnimationFrame(raf);
      startHeroSequence();
    }
  }, 4500);
})();

/* =========================================================
   HERO REVEAL SEQUENCE (character + title)
========================================================= */
function startHeroSequence(){
  if(!window.gsap){ return; }
  const tl = gsap.timeline({ defaults:{ ease:'power3.out' } });

  tl.to('.character-stage', { opacity:1, duration:.1 })
    .from('.character', { y:60, opacity:0, scale:.85, duration:1.1, ease:'back.out(1.4)' }, 0.1)
    .to('#speechBubble', { opacity:1, y:-6, scale:1, duration:.55, ease:'back.out(2)' }, 0.9)
    .to('.hero-title .line', { y:'0%', opacity:1, duration:.9, stagger:.12 }, 0.6)
    .to('.hero-sub', { opacity:1, duration:.8 }, 1.1)
    .to('.scroll-cue', { opacity:1, duration:.8 }, 1.3)
    .call(triggerWave, null, 1.0);

  // fade speech bubble away after a while
  gsap.to('#speechBubble', { opacity:0, y:-14, duration:.6, delay:4.2, ease:'power2.in' });
}

function triggerWave(){
  const arm = document.getElementById('armWave');
  if(!arm || !window.gsap) return;
  gsap.fromTo(arm, { rotate:0, transformOrigin:'210px 210px' },
    { rotate:22, duration:.22, repeat:5, yoyo:true, ease:'sine.inOut',
      onComplete:()=> gsap.set(arm,{ rotate:0 }) });
}

/* =========================================================
   CHARACTER: idle breathing / floating / blink / head-follow
========================================================= */
(function characterIdle(){
  if(!window.gsap){ return; }
  gsap.to('#characterStage', {
    y: -14, duration: 3.4, ease:'sine.inOut', yoyo:true, repeat:-1
  });
  gsap.to('.character', {
    scaleY: 1.015, scaleX: .992, transformOrigin:'50% 100%',
    duration: 2.6, ease:'sine.inOut', yoyo:true, repeat:-1
  });

  // blink loop
  const lidL = document.getElementById('lidLeft');
  const lidR = document.getElementById('lidRight');
  function blink(){
    if(lidL && lidR){
      gsap.timeline()
        .to([lidL,lidR], { attr:{ height:24 }, y:0, duration:.09, ease:'power1.in' })
        .to([lidL,lidR], { attr:{ height:0 }, duration:.12, ease:'power1.out' });
    }
    gsap.delayedCall(2.4 + Math.random()*3, blink);
  }
  gsap.delayedCall(2, blink);

  // periodic wave
  gsap.delayedCall(8, function loopWave(){
    triggerWave();
    gsap.delayedCall(9 + Math.random()*6, loopWave);
  });

  // head + eyes follow pointer subtly
  const headGroup = document.getElementById('headGroup');
  const stage = document.getElementById('characterStage');
  window.addEventListener('pointermove', (e)=>{
    if(!headGroup || !stage) return;
    const rect = stage.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height*0.35;
    const dx = (e.clientX - cx) / window.innerWidth;
    const dy = (e.clientY - cy) / window.innerHeight;
    gsap.to(headGroup, { rotate: dx*6, x: dx*8, y: dy*5, duration:.6, ease:'power2.out', transformOrigin:'150px 150px' });
  }, { passive:true });
})();

/* =========================================================
   THREE.JS PARTICLE FIELD (hero background)
========================================================= */
(function heroParticles(){
  const canvas = document.getElementById('particle-canvas');
  if(!canvas || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 100);
  camera.position.z = 14;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const COUNT = window.innerWidth < 720 ? 350 : 900;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(COUNT*3);
  const speeds = new Float32Array(COUNT);

  for(let i=0;i<COUNT;i++){
    positions[i*3]   = (Math.random()-0.5) * 34;
    positions[i*3+1] = (Math.random()-0.5) * 20;
    positions[i*3+2] = (Math.random()-0.5) * 20;
    speeds[i] = Math.random()*0.5 + 0.15;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x6fd8ff,
    size: 0.055,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('pointermove', (e)=>{
    mouseX = (e.clientX/window.innerWidth - 0.5);
    mouseY = (e.clientY/window.innerHeight - 0.5);
  }, { passive:true });

  window.addEventListener('resize', ()=>{
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate(){
    const t = clock.getElapsedTime();
    const posAttr = geometry.attributes.position;
    for(let i=0;i<COUNT;i++){
      posAttr.array[i*3+1] += speeds[i]*0.004;
      if(posAttr.array[i*3+1] > 10) posAttr.array[i*3+1] = -10;
    }
    posAttr.needsUpdate = true;

    points.rotation.y = t * 0.02 + mouseX * 0.25;
    points.rotation.x = mouseY * 0.15;
    camera.position.x += (mouseX*1.5 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY*1.5 - camera.position.y) * 0.02;
    camera.lookAt(0,0,0);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();

/* =========================================================
   FLOATING 3D QUOTES
========================================================= */
(function floatingQuotes(){
  const field = document.getElementById('quoteField');
  if(!field) return;

  const items = QUOTES.map((text)=>{
    const el = document.createElement('span');
    el.className = 'floating-quote';
    el.textContent = text;
    const size = Math.random()*20 + 13;
    const depth = Math.random()*400 - 300;
    const top = Math.random()*100;
    const left = Math.random()*100;
    const rotate = Math.random()*30 - 15;
    el.style.top = top + '%';
    el.style.left = left + '%';
    el.style.fontSize = size + 'px';
    el.style.opacity = (0.15 + Math.random()*0.35).toFixed(2);
    el.dataset.depth = depth;
    el.dataset.baseRotate = rotate;
    el.dataset.baseTop = top;
    el.dataset.driftSeed = Math.random()*Math.PI*2;
    field.appendChild(el);
    return el;
  });

  let mx = 0, my = 0, t = 0;
  window.addEventListener('pointermove', (e)=>{
    mx = (e.clientX/window.innerWidth - 0.5);
    my = (e.clientY/window.innerHeight - 0.5);
  }, { passive:true });

  function loop(){
    t += 0.006;
    items.forEach((el)=>{
      const depth = parseFloat(el.dataset.depth);
      const rotate = parseFloat(el.dataset.baseRotate);
      const seed = parseFloat(el.dataset.driftSeed);
      const drift = Math.sin(t + seed) * 8;
      const parallaxX = mx * (depth * 0.06);
      const parallaxY = my * (depth * 0.06) + drift;
      el.style.transform = `translate3d(${parallaxX}px, ${parallaxY}px, ${depth}px) rotate(${rotate}deg)`;
    });
    requestAnimationFrame(loop);
  }
  loop();
})();

/* =========================================================
   NAV: scroll state, mobile toggle, active link
========================================================= */
(function navBehavior(){
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');

  window.addEventListener('scroll', ()=>{
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive:true });

  toggle.addEventListener('click', ()=>{
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });

  document.querySelectorAll('[data-nav]').forEach(a=>{
    a.addEventListener('click', ()=>{
      links.classList.remove('open');
      toggle.classList.remove('open');
    });
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');
  const spy = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(l=> l.classList.toggle('active', l.getAttribute('href') === '#'+entry.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s=> spy.observe(s));
})();

/* =========================================================
   SCROLL REVEALS
========================================================= */
(function scrollReveals(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        if(window.gsap){
          gsap.to(entry.target, { opacity:1, y:0, duration:1, ease:'power3.out' });
        } else {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'none';
        }
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.15, rootMargin:'0px 0px -60px 0px' });
  els.forEach(el=> io.observe(el));
})();

/* =========================================================
   COUNTERS
========================================================= */
(function counters(){
  const nums = document.querySelectorAll('.stat-num');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const obj = { val: 0 };
        if(window.gsap){
          gsap.to(obj, {
            val: target, duration: 1.8, ease:'power2.out',
            onUpdate: ()=> el.textContent = Math.round(obj.val)
          });
        } else {
          el.textContent = target;
        }
        io.unobserve(el);
      }
    });
  }, { threshold: 0.6 });
  nums.forEach(n=> io.observe(n));
})();

/* =========================================================
   BUILD: FAVORITES CARDS
========================================================= */
(function buildFavorites(){
  const movieRow = document.getElementById('movieRow');
  const seriesRow = document.getElementById('seriesRow');

  MOVIES.forEach((m)=>{
    const card = document.createElement('div');
    card.className = 'glass-card reveal';
    card.innerHTML = `
      <div class="poster">
        <div class="poster-art" style="background:linear-gradient(155deg, ${m.palette[0]}, ${m.palette[1]});"></div>
        <h4 class="poster-title">${m.title}</h4>
      </div>
    `;
    attachTilt(card);
    movieRow.appendChild(card);
  });

  SERIES.forEach((s)=>{
    const card = document.createElement('div');
    card.className = 'glass-card series-card reveal';
    card.innerHTML = `
      <div class="series-icon" style="background:${s.color}1a; border:1px solid ${s.color}44; color:${s.color};">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="13" rx="2"/><path d="M8 21h8M12 18v3"/></svg>
      </div>
      <div>
        <div class="series-title">${s.title}</div>
        <div class="series-sub">${s.tag}</div>
      </div>
    `;
    attachTilt(card);
    seriesRow.appendChild(card);
  });
})();

/* =========================================================
   BUILD: HOBBIES
========================================================= */
(function buildHobbies(){
  const grid = document.getElementById('hobbyGrid');
  HOBBIES.forEach(h=>{
    const card = document.createElement('div');
    card.className = 'glass-card hobby-card reveal';
    card.innerHTML = `
      <div class="hobby-icon">${h.icon}</div>
      <div class="hobby-name">${h.name}</div>
      <div class="hobby-desc">${h.desc}</div>
    `;
    attachTilt(card);
    grid.appendChild(card);
  });
})();

/* =========================================================
   BUILD: CONTACT
========================================================= */
(function buildContact(){
  const grid = document.getElementById('contactGrid');
  CONTACTS.forEach(c=>{
    const card = document.createElement('div');
    card.className = 'glass-card contact-card reveal';
    card.innerHTML = `
      <div class="contact-info">
        <div class="contact-icon">${c.icon}</div>
        <div>
          <div class="contact-label">${c.label}</div>
          <div class="contact-value">${c.value}</div>
        </div>
      </div>
      <button class="copy-btn" type="button" aria-label="Copy ${c.label}" data-copy="${c.raw}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
      </button>
    `;
    attachTilt(card);
    grid.appendChild(card);
  });

  grid.addEventListener('click', (e)=>{
    const btn = e.target.closest('.copy-btn');
    if(!btn) return;
    const text = btn.dataset.copy;
    navigator.clipboard?.writeText(text).catch(()=>{});
    const original = btn.innerHTML;
    btn.classList.add('copied');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>`;
    setTimeout(()=>{
      btn.classList.remove('copied');
      btn.innerHTML = original;
    }, 1600);
  });
})();

/* =========================================================
   CARD TILT / GLOW-FOLLOW
========================================================= */
function attachTilt(card){
  card.addEventListener('pointermove', (e)=>{
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mx', x + 'px');
    card.style.setProperty('--my', y + 'px');
    if(window.innerWidth > 720){
      const rx = ((y/rect.height) - 0.5) * -6;
      const ry = ((x/rect.width) - 0.5) * 6;
      card.style.transform = `translateY(-8px) scale(1.02) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  });
  card.addEventListener('pointerleave', ()=>{
    card.style.transform = '';
  });
}

/* =========================================================
   MISC
========================================================= */
document.getElementById('year').textContent = new Date().getFullYear();

if(window.gsap && window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
}
