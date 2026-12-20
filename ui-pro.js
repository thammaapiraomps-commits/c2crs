/* C2CRS UI Pro — additive enhancement for the original classic-script app. */
(() => {
  'use strict';
  if (window.__c2crsUiPro) return;
  const stage = document.getElementById('stage');
  const pic = document.getElementById('pic');
  const pinfo = document.getElementById('pinfo');
  if (!stage || !pic || !pinfo || typeof showPerson !== 'function' || typeof render !== 'function') return;
  window.__c2crsUiPro = true;
  const ns = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.22,1,.36,1)';
  const paths = {
    voc:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/><path d="m9 12 2 2 4-4"/>',
    kamt:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8" cy="11" r="2"/><path d="M5 16c1-3 5-3 6 0m3-6h4m-4 4h4"/>',
    sales:'<path d="M3 19V5m0 14h18M6 15l5-5 4 3 6-7m-5 0h5v5"/>',
    plan:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4"/>',
    manual:'<path d="M12 6C9 4 6 4 3 5v14c4-1 6 0 9 2 3-2 5-3 9-2V5c-3-1-6-1-9 1Zm0 0v15M6 9l3 1m6 0 3-1"/>',
    carbon:'<path d="M20 4c-8-1-16 2-16 10a6 6 0 0 0 6 6c8 0 11-8 10-16ZM4 21l12-12m-5 5v-4m0 4h4"/>',
    seminar:'<rect x="3" y="3" width="18" height="11" rx="2"/><path d="M8 7h8m-4 7v3m-3 0h6"/><circle cx="5" cy="20" r="1.5"/><circle cx="12" cy="20" r="1.5"/><circle cx="19" cy="20" r="1.5"/>',
    generic:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    phone:'<path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2Z"/>',
    external:'<path d="M13 5h6v6m0-6-9 9m9 0v5H5V5h5"/>',
    link:'<path d="m10 13 4-4m-6 7-2 2a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m4-1 2-2a3.5 3.5 0 0 1 5 5l-4 4a3.5 3.5 0 0 1-5 0" transform="translate(1 0)"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    edit:'<path d="m4 16 12-12 4 4L8 20H4Zm9-9 4 4"/>',
    trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>'
  };
  function icon(kind, cls = 'pro-icon') {
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('class',cls);
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    svg.setAttribute('fill','none');
    svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-width','1.7');
    svg.setAttribute('stroke-linecap','round');
    svg.setAttribute('stroke-linejoin','round');
    svg.innerHTML = paths[kind] || paths.generic; // only static, local SVG paths
    return svg;
  }
  function groupKind(text) {
    if (/carbon|neutrality/i.test(text)) return 'carbon';
    if (/seminar/i.test(text)) return 'seminar';
    if (/voc/i.test(text)) return 'voc';
    if (/kamt/i.test(text)) return 'kamt';
    if (/sale|marketing/i.test(text)) return 'sales';
    if (/แผน/.test(text)) return 'plan';
    if (/คู่มือ|manual/i.test(text)) return 'manual';
    return 'generic';
  }
  function addIcon(node, kind, prepend = true) {
    if (!node || node.querySelector(':scope > .pro-icon')) return;
    node[prepend ? 'prepend' : 'append'](icon(kind));
  }
  function decoratePeople() {
    for (const a of [...pic.querySelectorAll('a[href^="tel:"]'),...pinfo.querySelectorAll('a[href^="tel:"]')]) addIcon(a,'phone');
  }
  function decorate() {
    const cards = [...document.querySelectorAll('#groups > .card')];
    const nav = [...document.querySelectorAll('#menu .nav')];
    cards.forEach((card,i) => {
      const head = card.querySelector('.card-head');
      const title = head?.querySelector('h2')?.textContent || '';
      const kind = groupKind(title);
      card.dataset.proKind = kind;
      const glyph = head?.querySelector('.icon');
      if (glyph) glyph.replaceChildren(icon(kind));
      if (head && !head.querySelector('.pro-art')) head.append(icon(kind,'pro-art'));
      addIcon(nav[i],kind);
      for (const row of card.querySelectorAll('.link')) {
        if (row.querySelector('.pro-row-icon')) continue;
        const arrow = row.querySelector('.arrow');
        if (arrow) arrow.before(icon(row.querySelector('.badge.ready') ? 'external' : 'link','pro-row-icon'));
      }
    });
    for (const [id,kind] of Object.entries({auth:'user',preview:'eye',addCard:'plus',export:'download',discard:'close',dlgCancel:'close',dlgOk:'check'})) addIcon(document.getElementById(id),kind);
    for (const b of document.querySelectorAll('.tools .btn')) {
      const t=b.textContent.trim();
      if (/^ลบ/.test(t)) addIcon(b,'trash');
      else if (/แก้/.test(t)) addIcon(b,'edit');
      else if (/เพิ่ม/.test(t)) addIcon(b,'plus');
      else if (/PIC/.test(t)) addIcon(b,'user');
    }
    decoratePeople();
  }
  let ghosts = [];
  let animations = [];
  let lastIndex = null;
  const targets = () => [...pic.querySelectorAll('.photo,figcaption'),...pinfo.querySelectorAll('.pi')];
  const motionOK = () => !reduce.matches && typeof Element.prototype.animate === 'function';
  function clearMotion() {
    ghosts.forEach(n=>n.remove()); ghosts=[];
    animations.forEach(a=>a.cancel()); animations=[];
  }
  // Snapshot visual styling only; never retain clickable or accessible copies.
  function snapshot() {
    const bounds=stage.getBoundingClientRect();
    return targets().flatMap(node=>{
      const r=node.getBoundingClientRect();
      if (!r.width || !r.height) return [];
      const clone=node.cloneNode(true);
      const sources=[node,...node.querySelectorAll('*')];
      const copies=[clone,...clone.querySelectorAll('*')];
      const props=['display','color','background-color','border','border-top','border-radius','box-shadow','font-family','font-size','font-weight','line-height','text-align','padding','margin','gap','align-items','justify-content','width','height','max-width','object-fit','object-position','filter','fill','stroke','overflow-wrap','text-decoration','opacity','box-sizing'];
      sources.forEach((src,i)=>{const cs=getComputedStyle(src);props.forEach(p=>copies[i].style.setProperty(p,cs.getPropertyValue(p)));});
      clone.classList.add('pro-motion-ghost');
      clone.setAttribute('aria-hidden','true'); clone.setAttribute('inert','');
      clone.querySelectorAll('a,button,input').forEach(n=>{n.removeAttribute('href');n.setAttribute('tabindex','-1');});
      Object.assign(clone.style,{position:'absolute',left:`${r.left-bounds.left}px`,top:`${r.top-bounds.top}px`,width:`${r.width}px`,height:`${r.height}px`,maxWidth:'none',margin:'0',transform:'none',zIndex:node.classList.contains('pi')?'259':node.tagName==='FIGCAPTION'?'51':'49'});
      return [clone];
    });
  }
  function animateIn(direction=1) {
    if (!motionOK()) return;
    targets().filter(n=>n.getClientRects().length).forEach((n,i)=>{
      const photo=n.classList.contains('photo');
      const a=n.animate([
        {opacity:0,transform:photo?`translate3d(${direction*13}px,8px,0) scale(.98)`:'translateY(7px)'},
        {opacity:1,transform:'none'}
      ],{duration:photo?380:260,delay:Math.min(i*25,90),easing:ease,fill:'backwards'});
      animations.push(a); a.onfinish=()=>{animations=animations.filter(x=>x!==a);};
    });
  }
  const originalShow = showPerson;
  showPerson = function(index) {
    // highlight() calls this every frame. Avoid snapshots/animations when PIC is unchanged.
    const keyBefore=drawnPerson;
    const oldFirst=pic.firstElementChild;
    const mayChange=index!==lastIndex || !keyBefore;
    const prior=lastIndex;
    const active=typeof spinning!=='undefined' && spinning;
    let copies=[];
    if (mayChange && active && keyBefore && motionOK()) copies=snapshot();
    const result=originalShow.apply(this,arguments);
    lastIndex=index;
    if (oldFirst!==pic.firstElementChild || keyBefore!==drawnPerson) {
      clearMotion(); decoratePeople();
      if (active && !pic.hidden && motionOK()) {
        const count=document.querySelectorAll('#groups > .card').length || 1;
        let delta=prior===null?1:index-prior;
        if(delta>count/2) delta-=count; if(delta<-count/2) delta+=count;
        const direction=delta<0?-1:1;
        copies.forEach(n=>{
          stage.append(n); ghosts.push(n);
          const a=n.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-direction*10}px)`}],{duration:180,easing:'ease-out',fill:'forwards'});
          a.onfinish=()=>{n.remove();ghosts=ghosts.filter(x=>x!==n);};
        });
        animateIn(direction);
      }
    }
    return result;
  };
  const originalRender=render;
  render=function(){ const result=originalRender.apply(this,arguments);decorate();return result; };
  // Respect reduced motion in the original rAF interpolation as well as CSS.
  if(typeof draw==='function'){
    const originalDraw=draw;
    draw=function(){
      if(reduce.matches && typeof spinning!=='undefined' && spinning) shown=pos;
      const result=originalDraw.apply(this,arguments);
      if(reduce.matches) document.body.style.backgroundPositionX='0px';
      return result;
    };
  }
  if(reduce.addEventListener) reduce.addEventListener('change',()=>{clearMotion();if(typeof kick==='function'&&typeof spinning!=='undefined'&&spinning)kick();});
  // Modal buttons may be rewritten by the original openForm(). Add only decorative SVGs.
  const dialog=document.getElementById('dlg');
  if(dialog && typeof MutationObserver!=='undefined') new MutationObserver(()=>{
    if(dialog.open){addIcon(document.getElementById('dlgOk'),'check');addIcon(document.getElementById('dlgCancel'),'close');}
  }).observe(dialog,{attributes:true,attributeFilter:['open'],childList:true,subtree:true});
  decorate();
  if(!pic.hidden) animateIn();
})();
/* =========================================
   C2CRS - CYBER FUTURISTIC PIC V3
   ========================================= */

#pic figcaption,
#pinfo .pi {
    position: relative !important;
    isolation: isolate;
    overflow: hidden !important;

    background: linear-gradient(
        135deg,
        #123d65 0%,
        #06182f 45%,
        #082c4d 100%
    ) !important;

    border: 1px solid #38caff !important;
    border-top: 3px solid #8cecff !important;
    border-radius: 0 !important;

    clip-path: polygon(
        16px 0,
        100% 0,
        100% calc(100% - 16px),
        calc(100% - 16px) 100%,
        0 100%,
        0 16px
    ) !important;

    padding: 12px 18px !important;
    color: #e7faff !important;

    box-shadow:
        inset 0 0 24px #009dff35,
        inset 0 -2px 0 #29caff !important;

    transition: background 0.35s ease,
                box-shadow 0.35s ease;
}

/* Holographic Grid */

#pic figcaption::before,
#pinfo .pi::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;

    background-image:
        linear-gradient(
            #38bfff12 1px,
            transparent 1px
        ),
        linear-gradient(
            90deg,
            #38bfff12 1px,
            transparent 1px
        );

    background-size: 16px 16px;
}

/* Animated Blue Scanner */

#pic figcaption::after,
#pinfo .pi::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: -40px;
    height: 40px;
    z-index: -1;
    pointer-events: none;

    background: linear-gradient(
        transparent,
        #00bfff30,
        #80eaff60,
        transparent
    );

    animation: cyberPicScan 4s linear infinite;
}

@keyframes cyberPicScan {
    from { top: -40px; }
    to   { top: 100%; }
}

/* PIC Name */

#pic figcaption strong,
#pinfo .pi strong {
    color: #e7faff !important;
    font-weight: 800 !important;
    text-shadow:
        0 0 8px #00bfff80,
        0 0 20px #008cff50 !important;
}

/* PIC Description */

#pic figcaption small,
#pic figcaption span,
#pinfo .pi small,
#pinfo .pi span {
    color: #a4dcff !important;
}

/* Cyber Phone Button */

#pic figcaption a,
#pinfo .pi a {
    background: #073451 !important;
    border: 1px solid #299fd8 !important;
    border-radius: 3px !important;
    color: #a4efff !important;

    box-shadow:
        inset 0 0 10px #00bfff30,
        0 0 8px #00bfff25 !important;

    transition: all 0.25s ease;
}

#pic figcaption a:hover,
#pinfo .pi a:hover {
    background: #08649b !important;
    color: #ffffff !important;
    box-shadow: 0 0 16px #00bfff80 !important;
}

/* PIC Image Blue Aura */

#pic img {
    filter:
        drop-shadow(0 0 12px #008cff60)
        drop-shadow(0 0 24px #00bfff30);
}

/* Mobile Responsive */

@media (max-width: 631px) {
    #pic figcaption,
    #pinfo .pi {
        padding: 7px 9px !important;
    }
}

/* Accessibility */

@media (prefers-reduced-motion: reduce) {
    #pic figcaption::after,
    #pinfo .pi::after {
        animation: none !important;
    }
}
