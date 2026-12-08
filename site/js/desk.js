(function(){var H=document.querySelector('.hero'),hs=H.querySelectorAll('.hot'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches,armed=null;
function on(a){hs.forEach(function(x){x.classList.toggle('on',x===a)});H.classList.toggle('focus',!!a)}
hs.forEach(function(a){a.addEventListener('mouseenter',function(){on(a)});a.addEventListener('mouseleave',function(){on(null);a.style.removeProperty('--rx');a.style.removeProperty('--ry')});
a.addEventListener('focus',function(){on(a)});a.addEventListener('blur',function(){on(null)});
a.addEventListener('mousemove',function(e){if(rm)return;var r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;a.style.setProperty('--ry',(x*24)+'deg');a.style.setProperty('--rx',(-y*24)+'deg')});
a.addEventListener('touchend',function(e){if(armed!==a){e.preventDefault();armed=a;on(a)}});});
H.addEventListener('touchstart',function(e){if(!e.target.closest('.hot')){armed=null;on(null)}},{passive:true})})()