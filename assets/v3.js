(function(){
  /* 404 de GitHub Pages: un solo archivo para todo el sitio; si la ruta rota está bajo /en/, se muestra en inglés */
  if(document.body.classList.contains('page-404')&&/^\/en(\/|$)/.test(location.pathname)){
    document.documentElement.lang='en';
    document.title='Page not found | Dr. Alberto Sadun';
    var md=document.querySelector('meta[name="description"]');
    if(md)md.setAttribute('content','Page not found on the website of Dr. Alberto Sadun, Orthopedic Surgery at UEESCLINIC, Samborondón. Return to the home page.');
    var skip=document.querySelector('.skip');if(skip)skip.textContent='Skip to content';
    var h1=document.getElementById('nf-h1');if(h1)h1.textContent='Page not found';
    var lead=document.getElementById('nf-lead');if(lead)lead.textContent='The address you opened does not exist or has changed. You can return home or message us on WhatsApp.';
    var home=document.getElementById('nf-home');if(home){home.href='/en/';home.textContent='Go to the English home page'}
    var wa=document.getElementById('nf-wa');if(wa){wa.href='https://wa.me/593980784857?text=Hello%20Dr.%20Sadun.%20(Writing%20from%20drsadun.org)';wa.lastChild.textContent='Message us on WhatsApp'}
    var grid=document.getElementById('nf-grid'),enCard=document.getElementById('nf-en');
    if(grid&&enCard)grid.insertBefore(enCard,grid.firstChild);
    var brand=document.querySelector('.brand');if(brand)brand.href='/en/';
    var sub=document.querySelector('.brand-t small');if(sub)sub.textContent='Orthopedic Surgery';
    var nav=document.querySelector('.nav-main');if(nav)nav.setAttribute('aria-label','Main');
    var trig0=document.querySelector('.nav-trigger');if(trig0){trig0.childNodes[0].textContent='Specialties'}
    var knee=document.querySelector('.mega-knee');if(knee){knee.href='/en/knee-arthroscopy/';knee.querySelector('b').textContent='Knee';knee.querySelector('span').textContent='Pain, instability or locking from injuries to the anterior cruciate ligament, the menisci, the cartilage or the joint lining. Arthroscopy when it is needed, physical therapy when it is not.'}
    var chips=document.querySelectorAll('.mega-chips a');
    if(chips[0]){chips[0].href='/en/acl-tear/';chips[0].textContent='Anterior cruciate ligament tear'}
    if(chips[1]){chips[1].href='/en/meniscus-tear/';chips[1].textContent='Meniscus tear'}
    if(chips[2]){chips[2].href='/en/knee-arthroscopy/#synovitis';chips[2].textContent='Swollen knee: synovitis and plica'}
    var guide=document.querySelector('.mega-guide');if(guide){guide.href='/en/before-and-after-surgery/';guide.querySelector('b').textContent='Before and after surgery';guide.querySelector('span span').textContent='How to prepare, the day of surgery and care at home.'}
    var titles=document.querySelectorAll('.mega-title');if(titles[0])titles[0].textContent='Other areas';if(titles[1])titles[1].textContent='By type of problem';
    var mapH={ '/hombro/':'/en/shoulder/','/codo/':'/en/elbow/','/mano-y-muneca/':'/en/hand-and-wrist/','/torax/':'/en/chest/','/dolor-de-espalda/':'/en/back-pain/','/cadera/':'/en/hip/','/tobillo-y-pie/':'/en/ankle-and-foot/','/fracturas/':'/en/fractures/','/lesiones-deportivas/':'/en/sports-injuries/','/artrosis/':'/en/osteoarthritis/','/osteoporosis/':'/en/osteoporosis/'};
    var labH={'/hombro/':'Shoulder','/codo/':'Elbow','/mano-y-muneca/':'Hand and wrist','/torax/':'Chest and ribs','/dolor-de-espalda/':'Back','/cadera/':'Hip','/tobillo-y-pie/':'Ankle and foot','/fracturas/':'Fractures','/lesiones-deportivas/':'Sports injuries','/artrosis/':'Osteoarthritis','/osteoporosis/':'Osteoporosis'};
    document.querySelectorAll('.mega-list a,.drawer-zones a').forEach(function(a){var h=a.getAttribute('href');if(mapH[h]){a.href=mapH[h];var b=a.querySelector('b');if(b)b.textContent=labH[h];else{var svg=a.querySelector('svg');a.textContent='';if(svg)a.appendChild(svg);a.appendChild(document.createTextNode(labH[h]))}}});
    var dz=document.querySelectorAll('.drawer-zones a');
    if(dz[0]){dz[0].href='/en/knee-arthroscopy/';var s0=dz[0].querySelector('svg');dz[0].textContent='';if(s0)dz[0].appendChild(s0);dz[0].appendChild(document.createTextNode('Knee'))}
    var dlast=dz[dz.length-1];if(dlast){dlast.href='/en/before-and-after-surgery/';var sl=dlast.querySelector('svg');dlast.textContent='';if(sl)dlast.appendChild(sl);dlast.appendChild(document.createTextNode('Before and after surgery'))}
    var dzh=document.querySelectorAll('.dz-h');if(dzh[0])dzh[0].textContent='By body area';if(dzh[1])dzh[1].textContent='By type of problem';
    var dsb0=document.querySelector('.drawer-spec-btn');if(dsb0)dsb0.textContent='Specialties';
    document.querySelectorAll('.nav-main>a,.drawer-list>li>a').forEach(function(a){
      var t=a.textContent;
      if(t==='Atención'){a.href='/en/#care';a.textContent='Care'}
      else if(t==='Sobre mí'){a.href='/en/#about';a.textContent='About'}
      else if(t==='Quirófano'){a.href='/en/#gallery';a.textContent='Operating room'}
      else if(t==='Contacto'){a.href='/en/#contact';a.textContent='Contact'}
    });
    var langs=document.querySelector('.langs');
    if(langs){langs.setAttribute('aria-label','Language');langs.innerHTML='<a href="/" hreflang="es" lang="es" title="Español">ES</a><span aria-current="true" lang="en" title="English">EN</span>'}
    document.querySelectorAll('.head-call,.drawer-call,.call-float').forEach(function(a){a.setAttribute('aria-label','Call +593 98 078 4857')});
    var hc=document.querySelector('.head-call span');if(hc)hc.textContent='Call';
    var hcta=document.querySelector('.head-cta');if(hcta){hcta.href='https://wa.me/593980784857?text=Hello%20Dr.%20Sadun%2C%20I%20would%20like%20to%20request%20an%20appointment.%20(Writing%20from%20drsadun.org)';hcta.lastChild.textContent='Book an appointment'}
    var burg=document.getElementById('burger');if(burg)burg.setAttribute('aria-label','Open menu');
    var dr=document.getElementById('drawer');if(dr)dr.setAttribute('aria-label','Menu');
    var dwa=document.querySelector('.drawer-cta .btn-wa');if(dwa){dwa.href='https://wa.me/593980784857?text=Hello%20Dr.%20Sadun%2C%20I%20would%20like%20to%20request%20an%20appointment.%20(Writing%20from%20drsadun.org)';dwa.lastChild.textContent='Book on WhatsApp'}
    var dcall=document.querySelector('.drawer-call');if(dcall)dcall.lastChild.textContent='Call +593 98 078 4857';
    var fb=document.querySelector('.foot-brand p');if(fb)fb.textContent='Orthopedic Surgery, Knee Arthroscopy';
    document.querySelectorAll('.uees').forEach(function(img){img.alt='UEESCLINIC Teaching Hospital'});
    var fa=document.querySelector('.foot-addr');if(fa)fa.textContent='Third floor, office 12. Samborondón, Ecuador.';
    var fh=document.querySelector('.foot-hours');if(fh)fh.textContent='Office visits by appointment: Monday to Friday, 7:00 am to 6:00 pm';
    var fwa=document.querySelector('.foot-act .btn-wa');if(fwa){fwa.href='https://wa.me/593980784857?text=Hello%20Dr.%20Sadun%2C%20I%20would%20like%20to%20request%20an%20appointment.%20(Writing%20from%20drsadun.org)';fwa.lastChild.textContent='Book an appointment'}
    var fcall=document.querySelector('.foot-act .btn-call');if(fcall){fcall.setAttribute('aria-label','Call +593 98 078 4857');fcall.lastChild.textContent='Call'}
    var fmap=document.querySelector('.foot-map');if(fmap)fmap.textContent='Directions';
    var fhs=document.querySelectorAll('.foot-h');if(fhs[0])fhs[0].textContent='Patients';if(fhs[1])fhs[1].textContent='Social media';
    var fl=document.querySelectorAll('.foot-links a');
    if(fl[0])fl[0].textContent='Reviews on Google';
    if(fl[1])fl[1].textContent='Leave a review';
    if(fl[2]){fl[2].href='/en/insurance-and-reimbursement/';fl[2].textContent='Insurance and reimbursement'}
    if(fl[3]){fl[3].href='/en/privacy/';fl[3].textContent='Privacy'}
    if(fl[4]){fl[4].href='/';fl[4].hreflang='es';fl[4].lang='es';fl[4].textContent='Versión en español'}
    var fn=document.querySelector('.foot-note');if(fn)fn.textContent='The information on this site is educational and does not replace a medical visit.';
    var wf=document.querySelector('.wa-float');if(wf){wf.href='https://wa.me/593980784857?text=Hello%20Dr.%20Sadun%2C%20I%20would%20like%20to%20request%20an%20appointment.%20(Writing%20from%20drsadun.org)';wf.setAttribute('aria-label','Book on WhatsApp')}
  }
  /* páginas internas: en escritorio la barra lateral se ve a la izquierda; en pantallas de hasta 960 px el contenido va primero */
  var docLayout=document.querySelector('.doc:not(.doc-solo)');
  if(docLayout){
    var docSide=docLayout.querySelector('.doc-side'), docMain=docLayout.querySelector('.doc-main');
    var narrowDoc=window.matchMedia('(max-width:960px)');
    function placeDoc(){
      if(!docSide||!docMain)return;
      if(narrowDoc.matches){if(docMain.nextElementSibling!==docSide)docLayout.insertBefore(docMain,docSide)}
      else{if(docSide.nextElementSibling!==docMain)docLayout.insertBefore(docSide,docMain)}
    }
    placeDoc();
    if(narrowDoc.addEventListener)narrowDoc.addEventListener('change',placeDoc);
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
