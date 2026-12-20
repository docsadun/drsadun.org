(function(){
  /* 404: GitHub Pages sirve un solo archivo; el idioma sigue la ruta o el enlace de cambio */
  if(document.body.classList.contains('page-404')){
    function nfLang(){
      var en=location.hash==='#english'||(location.hash!=='#spanish'&&/^\/en(\/|$)/.test(location.pathname));
      document.documentElement.lang=en?'en':'es';
      document.body.classList.toggle('nf-show-en',en);
      document.title=en?'Page not found | Dr. Alberto Sadun':'Página no encontrada | Dr. Alberto Sadun';
      var skip=document.querySelector('.skip');
      if(skip)skip.textContent=en?'Skip to content':'Saltar al contenido';
    }
    nfLang();
    window.addEventListener('hashchange',nfLang);
  }
  var EN=document.documentElement.lang==='en';
  var rmq=window.matchMedia('(prefers-reduced-motion: reduce)'),red=rmq.matches;
  /* si la persona activa "reducir movimiento" con la página abierta, los videos se detienen y muestran sus controles */
  if(rmq.addEventListener)rmq.addEventListener('change',function(e){red=e.matches;if(red)document.querySelectorAll('video.lazy-v').forEach(function(v){v.pause();v.controls=true})});

  /* menú de especialidades */
  var trig=document.querySelector('.nav-trigger'),mega=document.getElementById('mega');
  function megaSet(o){if(!trig)return;trig.setAttribute('aria-expanded',o?'true':'false');mega.classList.toggle('on',o)}
  if(trig){
    trig.addEventListener('click',function(e){e.stopPropagation();megaSet(trig.getAttribute('aria-expanded')!=='true')});
    document.addEventListener('click',function(e){if(!mega.contains(e.target))megaSet(false)});
    trig.parentNode.addEventListener('focusout',function(e){if(!trig.parentNode.contains(e.relatedTarget))megaSet(false)});
  }

  /* cajón móvil */
  var burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
  var inertEls=document.querySelectorAll('main,.site-footer');
  var skipLink=document.querySelector('.skip');
  var headLock=document.querySelectorAll('.site-header a, .site-header .nav-trigger');
  function drawerFocusables(){
    var list=[burger];
    drawer.querySelectorAll('a[href],button:not([disabled])').forEach(function(el){
      if(el.closest('[hidden]'))return;
      list.push(el);
    });
    return list;
  }
  function drawerSet(o){
    if(!burger)return;
    inertEls.forEach(function(x){x.inert=!!o});
    if(skipLink)skipLink.inert=!!o;
    headLock.forEach(function(x){x.inert=!!o});
    burger.setAttribute('aria-expanded',o?'true':'false');
    burger.setAttribute('aria-label',o?(EN?'Close menu':'Cerrar menú'):(EN?'Open menu':'Abrir menú'));
    drawer.classList.toggle('on',o);
    if(o){var first=drawer.querySelector('a[href],button:not([disabled])');if(first)first.focus()}
  }
  if(burger){
    burger.addEventListener('click',function(){drawerSet(burger.getAttribute('aria-expanded')!=='true')});
    drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){drawerSet(false)})});
    var dsb=drawer.querySelector('.drawer-spec-btn');
    if(dsb){dsb.addEventListener('click',function(){var o=dsb.getAttribute('aria-expanded')!=='true';dsb.setAttribute('aria-expanded',o?'true':'false');document.getElementById(dsb.getAttribute('aria-controls')).hidden=!o})}
    window.matchMedia('(min-width:1181px)').addEventListener('change',function(e){if(e.matches)drawerSet(false)});
  }
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){if(trig&&trig.getAttribute('aria-expanded')==='true'){megaSet(false);trig.focus()}if(burger&&burger.getAttribute('aria-expanded')==='true'){drawerSet(false);burger.focus()}}
    if(e.key==='Tab'&&burger&&burger.getAttribute('aria-expanded')==='true'){
      var list=drawerFocusables();if(!list.length)return;
      var first=list[0],last=list[list.length-1],cur=document.activeElement;
      if(e.shiftKey&&(cur===first||!drawer.contains(cur)&&cur!==burger)){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&(cur===last||!drawer.contains(cur)&&cur!==burger)){e.preventDefault();first.focus()}
    }
  });

  /* videos: con ahorro de datos, conexión lenta o menos movimiento se queda la foto */
  var nc=navigator.connection,lite=!!(nc&&(nc.saveData||/2g/.test(nc.effectiveType||'')));
  var lv=document.querySelectorAll('video.lazy-v');
  function poster(v){if(v.dataset.poster){v.poster=v.dataset.poster;v.removeAttribute('data-poster')}}
  var lp=document.querySelectorAll('video[data-poster]');
  if('IntersectionObserver' in window){var po=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){poster(e.target);po.unobserve(e.target)}})},{rootMargin:'600px'});lp.forEach(function(v){po.observe(v)})}else{lp.forEach(poster)}
  function wake(v){poster(v);if(v.dataset.src){v.src=v.dataset.src;v.removeAttribute('data-src');if(red){v.controls=true}else{var p=v.play();if(p&&p.catch)p.catch(function(){})}}}
  function startVideos(){if('IntersectionObserver' in window){var vo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){wake(e.target);vo.unobserve(e.target)}})},{rootMargin:'200px'});lv.forEach(function(v){if(!skip(v))vo.observe(v)})}else{lv.forEach(function(v){if(!skip(v))wake(v)})}}
  function skip(v){return false}
  /* los videos empiezan a cargar cuando la página ya se mostró; la imagen fija los cubre mientras tanto */
  if(lite||red){}else if(document.readyState==='complete'){setTimeout(startVideos,300)}else{window.addEventListener('load',function(){setTimeout(startVideos,300)})}
  var NS='http://www.w3.org/2000/svg',PAUSE='M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',PLAY='M8 5.5v13l11-6.5z';
  function ico(d){var g=document.createElementNS(NS,'svg');g.setAttribute('viewBox','0 0 24 24');g.setAttribute('aria-hidden','true');var q=document.createElementNS(NS,'path');q.setAttribute('fill','currentColor');q.setAttribute('d',d);g.appendChild(q);return g}
  lv.forEach(function(v){
    var b=document.createElement('button');b.type='button';b.className='vid-btn';
    function sync(){var on=!v.paused;b.replaceChildren(ico(on?PAUSE:PLAY));b.setAttribute('aria-label',on?(EN?'Pause video':'Pausar video'):(EN?'Play video':'Reproducir video'))}
    b.addEventListener('click',function(e){e.stopPropagation();if(v.dataset.src)wake(v);if(v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}else{v.pause()}});
    v.addEventListener('play',sync);v.addEventListener('pause',sync);
    v.parentNode.appendChild(b);sync();
  });

  /* pestañas de cursos y congresos */
  var tabs=[].slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var until=('onbeforematch' in document.body);
  function tabOn(b,focus){
    tabs.forEach(function(x){var on=x===b,p=document.getElementById(x.getAttribute('aria-controls'));x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;
      if(on){p.removeAttribute('hidden')}else if(until){p.setAttribute('hidden','until-found')}else{p.hidden=true}});
    if(focus)b.focus();
  }
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){tabOn(b)});
    b.addEventListener('keydown',function(e){var k=e.key,j=null;
      if(k==='ArrowRight')j=(i+1)%tabs.length;else if(k==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(k==='Home')j=0;else if(k==='End')j=tabs.length-1;
      if(j!==null){e.preventDefault();tabOn(tabs[j],true)}});
    var p=document.getElementById(b.getAttribute('aria-controls'));
    if(until&&p.hidden)p.setAttribute('hidden','until-found');
    p.addEventListener('beforematch',function(){tabOn(b)});
  });

  /* fotos ampliadas */
  var lb=document.getElementById('lightbox');
  if(lb){
    var lbi=document.createElement('img'),last=null;lbi.alt='';lb.appendChild(lbi);
    document.querySelectorAll('.shot img').forEach(function(img){
      var f=img.closest('figure'),cap=f.querySelector('figcaption'),txt=cap?cap.textContent:img.alt;
      var o=document.createElement('button');o.type='button';o.className='shot-open';o.setAttribute('aria-label',(EN?'Enlarge photo: ':'Ampliar foto: ')+txt);f.appendChild(o);
      o.addEventListener('click',function(){last=o;var so=f.querySelector('source'),big=so?so.getAttribute('srcset').split(',').pop().trim().split(' ')[0]:'';lbi.src=big||img.currentSrc||img.src;lbi.alt=txt;lbi.width=img.naturalWidth||+img.getAttribute('width');lbi.height=img.naturalHeight||+img.getAttribute('height');if(typeof lb.showModal==='function'){if(!lb.open)lb.showModal()}else{lb.setAttribute('open','')}lb.querySelector('button').focus()});
    });
    function close(){if(typeof lb.close==='function'){if(lb.open)lb.close()}else{lb.removeAttribute('open');if(last)last.focus()}}
    lb.addEventListener('click',close);
  }

  /* formulario de cita: arma el mensaje de WhatsApp, no guarda nada */
  var form=document.getElementById('form');
  if(form){
    var MSG={'f-name':EN?'Please write your full name.':'Escriba su nombre completo.','f-motivo':EN?'Please choose the reason for your visit.':'Elija el motivo de consulta.'};
    function err(el,msg){var p=document.getElementById(el.id+'-err');el.setAttribute('aria-invalid',msg?'true':'false');if(msg){el.setAttribute('aria-describedby',el.id+'-err')}else{el.removeAttribute('aria-describedby')}if(p){p.textContent=msg||'';p.hidden=!msg}}
    Object.keys(MSG).forEach(function(id){var el=document.getElementById(id);if(!el)return;
      el.setAttribute('aria-invalid','false');
      ['input','change'].forEach(function(ev){el.addEventListener(ev,function(){if(el.checkValidity())err(el,'')})});
    });
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var bad=null;Object.keys(MSG).forEach(function(id){var el=document.getElementById(id);if(el&&!el.checkValidity()){err(el,MSG[id]);bad=bad||el}});
      if(bad){bad.focus();return}
      var n=document.getElementById('f-name').value.trim(),m=document.getElementById('f-motivo').value,t=document.getElementById('f-msg').value.trim();
      var pf=form.querySelector('input[name=para]:checked'),fam=pf&&pf.value==='fam';
      var txt=EN
        ? 'Hello Dr. Sadun, my name is '+n+(fam?', writing for a family member':'')+'. I would like to request an appointment. Reason: '+m+'.'+(t?' '+t:'')+' (Writing from drsadun.org)'
        : 'Hola Dr. Sadun, soy '+n+(fam?' y escribo por un familiar':'')+'. Quisiera solicitar una cita. Motivo: '+m+'.'+(t?' '+t:'')+' (Escribo desde drsadun.org)';
      var url='https://wa.me/593980784857?text='+encodeURIComponent(txt);
      var a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
      var st=document.getElementById('f-sent');
      if(st){
        st.textContent='';
        var l=document.createElement('a');l.href=url;l.target='_blank';l.rel='noopener';l.textContent=EN?'write to us at +593 98 078 4857':'escríbanos al +593 98 078 4857';
        st.appendChild(document.createTextNode(EN?'WhatsApp opened with your message ready to send. If it did not open, ':'Se abrió WhatsApp con su mensaje listo para enviar. Si no se abrió, '));
        st.appendChild(l);st.appendChild(document.createTextNode('.'));
      }
    });
    /* los campos solo aparecen cuando este código está listo: sin él, nada se envía en la dirección de la página */
    var ff=form.querySelector('.form-fields');if(ff)ff.hidden=false;
  }

  /* botones flotantes: aparecen cuando el botón principal sale de la pantalla; se ocultan en contacto y en el pie */
  var fls=document.querySelectorAll('.wa-float,.call-float'),fl=fls[0];
  if(fl){
    var hide=document.querySelectorAll('#contacto,#contact,.site-footer'),inHide=new Set();
    var gate=document.querySelector('.hero .actions,.ph-actions'),gateIn=!!gate;
    function upd(){var on=!gateIn&&inHide.size===0;fls.forEach(function(x){x.classList.toggle('show',on);if(on){x.removeAttribute('tabindex');x.removeAttribute('aria-hidden')}else{x.setAttribute('tabindex','-1');x.setAttribute('aria-hidden','true')}})}
    if(gate&&'IntersectionObserver' in window){new IntersectionObserver(function(es){gateIn=es[es.length-1].isIntersecting;upd()}).observe(gate)}else{gateIn=false}
    if('IntersectionObserver' in window){var ho=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)inHide.add(e.target);else inHide.delete(e.target)});upd()});hide.forEach(function(h){ho.observe(h)})}
    upd();
    var wf=document.querySelector('.wa-float');
    /* el botón flotante se achica pasada media pantalla; un marcador invisible evita escuchar cada desplazamiento */
    if(wf){if('IntersectionObserver' in window){var sn=document.createElement('div');sn.setAttribute('aria-hidden','true');sn.className='wf-sentinel';document.body.appendChild(sn);new IntersectionObserver(function(es){wf.classList.toggle('mini',!es[es.length-1].isIntersecting)}).observe(sn)}else{var mini=function(){wf.classList.toggle('mini',window.scrollY>window.innerHeight*.5)};mini();window.addEventListener('scroll',mini,{passive:true})}}
  }

  /* índice lateral: marca la sección que se está leyendo */
  var tl=document.querySelectorAll('.toc a[href^="#"]');
  if(tl.length&&'IntersectionObserver' in window){
    var map={},secs=[];
    tl.forEach(function(a){var s=document.getElementById(a.getAttribute('href').slice(1));if(s){map[s.id]=a;secs.push(s)}});
    var vis={};
    var so=new IntersectionObserver(function(es){
      es.forEach(function(e){vis[e.target.id]=e.isIntersecting});
      var cur=null;for(var i=0;i<secs.length;i++){if(vis[secs[i].id]){cur=secs[i].id;break}}
      if(cur){tl.forEach(function(a){a.classList.remove('on');a.removeAttribute('aria-current')});map[cur].classList.add('on');map[cur].setAttribute('aria-current','true')}
    },{rootMargin:'-20% 0px -60% 0px'});
    secs.forEach(function(s){so.observe(s)});
  }

  /* trayectoria: abrir al llegar por enlace */
  function openCv(){
    var h=location.hash.slice(1);if(!h)return;
    var t=document.getElementById(h),cv=t&&t.closest('details.cv');
    if(cv&&!cv.open){cv.open=true;if(t!==cv)t.scrollIntoView()}
  }
  openCv();window.addEventListener('hashchange',openCv);
  try{localStorage.setItem('lang',EN?'en':'es')}catch(e){}
  var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
/* menú: marca la sección que se está leyendo */
(function(){var ls=[].slice.call(document.querySelectorAll('.nav-main>a[href^="#"]'));if(!ls.length||!('IntersectionObserver' in window))return;
var map={};ls.forEach(function(a){var s=document.getElementById(a.getAttribute('href').slice(1));if(s)map[s.id]=a});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ls.forEach(function(a){a.classList.remove('on');a.removeAttribute('aria-current')});var a=map[e.target.id];if(a){a.classList.add('on');a.setAttribute('aria-current','location')}}})},{rootMargin:'-45% 0px -50% 0px'});
Object.keys(map).forEach(function(id){io.observe(document.getElementById(id))})})();
