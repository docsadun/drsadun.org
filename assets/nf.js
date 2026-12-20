(function(){
  /* 404: un solo archivo para todo el sitio. El idioma sigue la ruta o el enlace de cambio. */
  function wantEn(){
    return location.hash==='#english'||(location.hash!=='#spanish'&&/^\/en(\/|$)/.test(location.pathname));
  }
  function mark(en){
    document.documentElement.lang=en?'en':'es';
    document.documentElement.classList.toggle('nf-show-en',en);
    document.title=en?'Page not found | Dr. Alberto Sadun':'Página no encontrada | Dr. Alberto Sadun';
  }
  mark(wantEn());
  function remember(el,attr,now){
    var key='data-es-'+attr;
    if(!el.hasAttribute(key))el.setAttribute(key,now==null?'':now);
    return el.getAttribute(key);
  }
  function apply(){
    var en=wantEn();
    mark(en);
    if(document.body)document.body.classList.toggle('nf-show-en',en);
    var md=document.querySelector('meta[name="description"]');
    if(md){
      var esDesc=remember(md,'desc',md.getAttribute('content'));
      md.setAttribute('content',en?'Page not found on the website of Dr. Alberto Sadun, Orthopedic Surgery at UEESCLINIC, Samborondón. Return to the home page.':esDesc);
    }
    document.querySelectorAll('[data-en]').forEach(function(el){
      var es=remember(el,'txt',el.textContent);
      el.textContent=en?el.getAttribute('data-en'):es;
    });
    document.querySelectorAll('[data-en-href]').forEach(function(el){
      var es=remember(el,'href',el.getAttribute('href'));
      el.setAttribute('href',en?el.getAttribute('data-en-href'):es);
    });
    document.querySelectorAll('[data-en-aria]').forEach(function(el){
      var es=remember(el,'aria',el.getAttribute('aria-label'));
      el.setAttribute('aria-label',en?el.getAttribute('data-en-aria'):es);
    });
    document.querySelectorAll('[data-en-alt]').forEach(function(el){
      var es=remember(el,'alt',el.getAttribute('alt'));
      el.setAttribute('alt',en?el.getAttribute('data-en-alt'):es);
    });
    document.querySelectorAll('[data-en-lang]').forEach(function(el){
      var es=remember(el,'lang',el.getAttribute('lang'));
      el.setAttribute('lang',en?el.getAttribute('data-en-lang'):es);
    });
    document.querySelectorAll('[data-en-hreflang]').forEach(function(el){
      var es=remember(el,'hreflang',el.getAttribute('hreflang'));
      el.setAttribute('hreflang',en?el.getAttribute('data-en-hreflang'):es);
    });
    var langs=document.querySelector('.langs');
    if(langs){
      langs.setAttribute('aria-label',en?'Language':'Idioma');
      langs.innerHTML=en
        ?'<a href="/" hreflang="es" lang="es" title="Español">ES</a><span aria-current="true" lang="en" title="English">EN</span>'
        :'<span aria-current="true" lang="es" title="Español">ES</span><a href="/en/" hreflang="en" lang="en" title="English">EN</a>';
    }
    var burger=document.getElementById('burger');
    if(burger&&burger.getAttribute('aria-expanded')!=='true'){
      burger.setAttribute('aria-label',en?'Open menu':'Abrir menú');
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);
  else apply();
  window.addEventListener('hashchange',apply);
})();
