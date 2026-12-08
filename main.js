(function(){
 'use strict';
 var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
 var PHONE='919136557743'; // TODO: your WhatsApp number with country code, no + or spaces

 // WhatsApp links
 ['wa1','wa2'].forEach(function(id){var a=document.getElementById(id);if(a)a.href=a.href.replace('910000000000',PHONE)});

 // header: transparent -> solid
 var hdr=$('#hdr');function onScroll(){hdr.classList.toggle('solid',window.scrollY>40)}
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();

 // mobile nav
 var nav=$('#nav'),burger=$('#burger');
 function toggle(o){nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)}
 burger.addEventListener('click',function(){toggle(!nav.classList.contains('open'))});
 $$('#nav a').forEach(function(a){a.addEventListener('click',function(){toggle(false)})});

 // scroll reveal
 var rv=$$('.rv');
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  rv.forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
 }else rv.forEach(function(el){el.classList.add('in')});

 // gentle parallax on hero images
 var par=$$('[data-parallax]'),reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduce)window.addEventListener('scroll',function(){var y=window.scrollY;if(y>900)return;
  par.forEach(function(el){el.style.transform='translateY('+(y*parseFloat(el.dataset.parallax))+'px)'})},{passive:true});

 // gallery filter
 $$('.filters button').forEach(function(b){b.addEventListener('click',function(){
  $$('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  $$('.tile').forEach(function(t){t.classList.toggle('hide',b.dataset.f!=='all'&&t.dataset.c!==b.dataset.f)});
 })});

 // lightbox
 var lb=$('#lb'),lbi=$('img',lb),lbp=$('p',lb);
 function close(){lb.hidden=true}
 $$('.tile').forEach(function(t){t.addEventListener('click',function(){
  var im=$('img',t);if(!im)return;lbi.src=im.src;lbi.alt=im.alt;lbp.textContent=$('figcaption',t).textContent;lb.hidden=false})});
 $('#lbx').addEventListener('click',close);lb.addEventListener('click',function(e){if(e.target===lb)close()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});

 // opening hours: highlight today, show open/closed
 var today=new Date().getDay(),row=$('#hoursTbl tr[data-d="'+today+'"]');
 if(row){row.classList.add('today');var t=$('td',row).textContent,m=t.match(/(\d+):(\d+)\s*–\s*(\d+):(\d+)/),msg='Closed today.';
  if(m){var n=new Date(),mins=n.getHours()*60+n.getMinutes(),o=+m[1]*60+ +m[2],c=+m[3]*60+ +m[4];msg=(mins>=o&&mins<c)?'Open now, until '+m[3]+':'+m[4]+'.':'Closed right now.'}
  $('#openNow').textContent=msg}

 // contact form -> WhatsApp
 $('#form').addEventListener('submit',function(e){e.preventDefault();var f=e.target,n=f.name.value.trim(),m=f.msg.value.trim();
  if(!n||!m){$('#note').textContent='Please add your name and a message.';return}
  $('#note').textContent='';
  window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent('Hi, I am '+n+' ('+f.type.value+'). '+m),'_blank')});

 $('#yr').textContent=new Date().getFullYear();
})();
