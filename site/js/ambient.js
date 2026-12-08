(function(){var c=document.getElementById('motes');if(!c)return;
var mq=matchMedia('(prefers-reduced-motion: reduce)'),sm=matchMedia('(max-width:760px)');
var x=c.getContext('2d'),P=[],W,H,dpr,run=false,vis=true,last=0,raf;
function size(){var r=c.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
function mk(f){var a=Math.random()*6.283,d=Math.sqrt(Math.random());return{x:W*(.46+Math.cos(a)*d*.3),y:H*(.44+Math.sin(a)*d*.28),r:.6+Math.random()*1.4,vx:(Math.random()-.5)*.12,vy:-.04-Math.random()*.1,p:Math.random()*6.283,l:f?Math.random():0}}
function init(){size();P=[];for(var i=0;i<36;i++)P.push(mk(1))}
function step(t){raf=requestAnimationFrame(step);if(t-last<33)return;last=t;x.clearRect(0,0,W,H);
for(var i=0;i<P.length;i++){var m=P[i];m.p+=.02;m.x+=m.vx+Math.sin(m.p)*.08;m.y+=m.vy;m.l+=.0025;if(m.l>=1){P[i]=mk(0);continue}
var dx=(m.x/W-.46)/.34,dy=(m.y/H-.44)/.32,f=Math.max(0,1-(dx*dx+dy*dy)),a=Math.sin(m.l*3.1416)*f*(.55+.25*Math.sin(m.p*1.7));if(a<=.01)continue;
x.globalAlpha=a;x.fillStyle='#f1d48f';x.beginPath();x.arc(m.x,m.y,m.r,0,6.283);x.fill()}}
function upd(){var go=vis&&!mq.matches&&!sm.matches&&!document.hidden;if(go&&!run){run=true;last=0;raf=requestAnimationFrame(step)}else if(!go&&run){run=false;cancelAnimationFrame(raf);x.clearRect(0,0,W,H)}}
init();addEventListener('resize',function(){size();upd()});document.addEventListener('visibilitychange',upd);
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;upd()}).observe(c);upd()})();
