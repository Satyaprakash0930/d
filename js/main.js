(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// nav
var nav=document.getElementById('nav'),mb=document.getElementById('mb');
mb.onclick=function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
var links=[].slice.call(nav.querySelectorAll('a'));
var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
// reveal + active
if('IntersectionObserver' in window&&!rm){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
 document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
}else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(function(s){if(s)so.observe(s)});
// form
var f=document.getElementById('f');
f.addEventListener('submit',function(e){
 e.preventDefault();var d=new FormData(f),ok=true;
 function bad(n,m){var i=f.elements[n];i.parentNode.querySelector('.err').textContent=m||'';if(m)ok=false}
 ['name','phone','email','age'].forEach(function(n){bad(n,'')});
 if(d.get('website'))return;
 if(!d.get('name').trim())bad('name','Please enter your name.');
 if(!/^(\+?\d{1,3}[\s-]?)?\d{10}$/.test(d.get('phone').replace(/[\s-]/g,'').replace(/^(\+?\d{1,3})(\d{10})$/,'$1$2'))&&!/^\+?\d[\d\s-]{9,13}$/.test(d.get('phone')))bad('phone','Enter a valid phone number (10 digits).');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.get('email')))bad('email','Enter a valid email address.');
 var a=d.get('age');if(a&&(!/^\d{1,2}$/.test(a)||+a<2||+a>18))bad('age','Enter an age between 2 and 18.');
 if(!ok)return;
 var body=['Name: '+d.get('name'),'Phone: '+d.get('phone'),'Email: '+d.get('email'),'Child age: '+a,'Program: '+d.get('prog'),'Organisation: '+d.get('org'),'City: '+d.get('city'),'','Message: '+d.get('msg')].join('\n');
 document.getElementById('ok').style.display='block';
 location.href='mailto:kinzora.academy@gmail.com?subject='+encodeURIComponent('KINZORA enquiry')+'&body='+encodeURIComponent(body);
});
// hero video: set HERO paths/URLs to client footage (mp4, optional mobile cut, poster)
var HERO={mp4:'',mobile:'',poster:''};
(function(){var hv=document.getElementById('hv'),hf=document.getElementById('hf');
 var src=(innerWidth<700&&HERO.mobile)||HERO.mp4;if(!src)return;
 var sp=hf.querySelector('span');if(sp)sp.remove();
 if(HERO.poster){hf.style.background='url('+HERO.poster+') center/cover';hv.poster=HERO.poster}
 hv.muted=true;hv.loop=true;hv.playsInline=true;
 hv.addEventListener('canplay',function(){hv.classList.add('on')},{once:true});
 hv.addEventListener('error',function(){hv.classList.remove('on')});
 if(rm)return;
 hv.src=src;var p=hv.play();if(p&&p.catch)p.catch(function(){});
 new IntersectionObserver(function(e){if(e[0].isIntersecting){var q=hv.play();if(q&&q.catch)q.catch(function(){})}else hv.pause()}).observe(hv);
})();
})();
