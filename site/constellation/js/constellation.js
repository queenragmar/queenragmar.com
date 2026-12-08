/* The Constellation: self-hosted canvas force graph (no third-party code). */
(function(){
'use strict';
var D=JSON.parse(document.getElementById('data').textContent),L=D.lookup;
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)'),coarse=window.matchMedia('(pointer: coarse)').matches,ys=1;
var cv=document.getElementById('map'),ctx=cv.getContext('2d');
var byId={},nodes=[],links=[],lk={};
var LIB='https://library.queenragmar.com/';
function slugify(s){return String(s).toLowerCase().replace(/['\u2019]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'');}
function resolve(k){var p=k.split(':'),t=p[0],v=p.slice(1).join(':');
  if(t==='tt')return{type:'TikTok',title:L.tt[v].title,url:L.tt[v].url};
  if(t==='ss')return{type:'Essay',title:L.ss[v].title,url:L.ss[v].url};
  if(t==='gr')return{type:'Guide',title:L.gr[v].title,url:L.gr[v].url};
  if(t==='ig')return{type:'The Stacks',title:L.ig[v].title,url:L.ig[v].url};
  if(t==='ri')return{lib:true,type:'Reading Index',title:v+' \u00b7 '+L.ri[v].title,ig:L.ri[v].ig,libUrl:LIB+'#index/'+v};
  if(t==='rh')return{lib:true,type:'Rabbit hole',title:L.rh[+v],libUrl:LIB+'#trail/'+slugify(L.rh[+v])};}
function isMember(){return /(?:^|;\s*)sq_member=1(?:;|$)/.test(document.cookie);}
function syncMemberUI(){
  var deeper=document.querySelector('.deeper'), cta=document.getElementById('p-cta'), note=document.getElementById('p-member');
  if(!deeper||!cta)return;
  if(isMember()){
    deeper.classList.add('member');
    if(note){note.hidden=false; note.textContent="You're signed in to the Library.";}
    cta.textContent='Open the Library';
    cta.href=LIB;
  }else{
    deeper.classList.remove('member');
    if(note)note.hidden=true;
    cta.textContent='Join Society Q';
    cta.href=(D.subscribe||'https://queenragmar.substack.com/subscribe');
  }
}
D.hubs.forEach(function(h,i){var n={id:h.id,label:h.label,desc:h.desc,tint:h.tint,hub:true,kids:[],nb:{},items:[],i:i,pin:h.pos||null};byId[h.id]=n;nodes.push(n);});
D.stars.forEach(function(s,i){var h=byId[s.hub],n={id:s.id,label:s.label,desc:s.desc,tint:h.tint,hubNode:h,nb:{},items:s.sources.map(resolve),src:s.sources,i:i};byId[s.id]=n;h.kids.push(n);nodes.push(n);});
function addLink(a,b,w,kind){if(a===b)return;var k=a.id<b.id?a.id+'|'+b.id:b.id+'|'+a.id;if(lk[k]){lk[k].w+=w;return;}var l={s:a,t:b,w:w,kind:kind};lk[k]=l;links.push(l);a.nb[b.id]=b;b.nb[a.id]=a;}
nodes.forEach(function(n){if(n.hubNode)addLink(n,n.hubNode,1,'tree');});
(D.links||[]).forEach(function(p){addLink(byId[p[0]],byId[p[1]],0.6,byId[p[0]].hub&&byId[p[1]].hub?'hub':'theme');});
var bySrc={};D.stars.forEach(function(s){s.sources.forEach(function(k){if(/^(tt|ss|gr|ig):/.test(k))(bySrc[k]=bySrc[k]||[]).push(byId[s.id]);});});
Object.keys(bySrc).forEach(function(k){var a=bySrc[k];if(a.length<2||a.length>4)return;for(var i=0;i<a.length;i++)for(var j=i+1;j<a.length;j++)if(a[i].hubNode!==a[j].hubNode)addLink(a[i],a[j],0.3,'shared');});
nodes.forEach(function(n){if(!n.hub){n.weight=n.items.reduce(function(s,x){return s+(x.lib?0.5:1);},0);n.r=2.6+Math.sqrt(n.weight)*1.9;}});
nodes.forEach(function(n){if(n.hub){n.weight=n.kids.reduce(function(s,k){return s+k.weight;},0);n.r=7+Math.sqrt(n.weight)*1.25;}});
/* initial layout: hubs on a ring, stars around their hub */
var NH=D.hubs.length;nodes.forEach(function(n){if(n.hub){var a=n.i/NH*6.283;n.x=Math.cos(a)*330;n.y=Math.sin(a)*330;if(n.pin){n.x=n.pin[0];n.y=n.pin[1];}}});
nodes.forEach(function(n){if(!n.hub){var h=n.hubNode,k=h.kids.indexOf(n),a=k*2.39996;n.x=h.x+Math.cos(a)*(30+6*Math.sqrt(k));n.y=h.y+Math.sin(a)*(30+6*Math.sqrt(k));}n.vx=n.vy=0;n.ph=Math.random()*6.28;});
nodes.forEach(function(n){n.layer=n.hub?0:(n.weight>=3?1:(n.weight>=1.5?2:3));});var N=nodes.length;var order;
function tick(al){var i,j,n,m,dx,dy,d2,d,f,mn;
  for(i=0;i<N;i++){n=nodes[i];for(j=i+1;j<N;j++){m=nodes[j];dx=m.x-n.x;dy=m.y-n.y;d2=dx*dx+dy*dy+0.01;if(d2>90000)continue;
    f=(n.hub&&m.hub?2600:420)/d2*al;d=Math.sqrt(d2);dx/=d;dy/=d;n.vx-=dx*f;n.vy-=dy*f;m.vx+=dx*f;m.vy+=dy*f;
    mn=n.r+m.r+(n.hub||m.hub?14:5);if(d<mn){f=(mn-d)*0.4;n.vx-=dx*f;n.vy-=dy*f;m.vx+=dx*f;m.vy+=dy*f;}}}
  for(i=0;i<links.length;i++){var l=links[i];dx=l.t.x-l.s.x;dy=l.t.y-l.s.y;d=Math.sqrt(dx*dx+dy*dy)||1;
    var len=l.kind==='tree'?38+l.s.r*1.2+l.t.r:(l.kind==='hub'?300:160),k=l.kind==='tree'?0.06:(l.kind==='hub'?0.004:0.0025);
    f=(d-len)*k*al;dx/=d;dy/=d;l.s.vx+=dx*f;l.s.vy+=dy*f;l.t.vx-=dx*f;l.t.vy-=dy*f;}
  for(i=0;i<N;i++){n=nodes[i];n.vx-=n.x*0.0018*al;n.vy-=n.y*0.0018*al;if(n===drag)continue;if(n.pin){n.x=n.pin[0];n.y=n.pin[1];n.vx=n.vy=0;continue;}n.vx*=0.78;n.vy*=0.78;n.x+=n.vx;n.y+=n.vy;}}
var drag=null;for(var t0=0;t0<420;t0++)tick(t0<300?1:0.5);

function _sel(n,x,y,r,a,col){if(n===a){ctx.strokeStyle=col||'rgba(239,228,203,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,r+6,0,6.283);ctx.stroke();}}
function _star(x,y,R,ri,pts,rot0){ctx.beginPath();for(var k=0;k<pts*2;k++){var ang=rot0+k*Math.PI/pts,rr=k%2?ri:R;ctx.lineTo(x+Math.cos(ang)*rr,y+Math.sin(ang)*rr);}ctx.closePath();}

function STAR(n,x,y,r,on,a){r*=1-0.13*n.layer;ctx.globalAlpha=(on?1:(a?0.12:0.22))*(a&&on?1:1-0.17*n.layer);ctx.fillStyle=n===a?'#C9A877':(n.hub?'#B08D57':'#ece2c8');ctx.beginPath();ctx.arc(x,y,Math.max(1.1,r*(n.hub?0.42:0.5)),0,6.283);ctx.fill();
 if(n.hub){ctx.strokeStyle='#B08D57';ctx.lineWidth=0.8;ctx.beginPath();ctx.arc(x,y,r*0.85,0,6.283);ctx.stroke();}
 ctx.globalAlpha=1;_sel(n,x,y,r*1.4,a,'rgba(201,168,119,.85)');}
function rgba(t,a){return'rgba('+parseInt(t.slice(1,3),16)+','+parseInt(t.slice(3,5),16)+','+parseInt(t.slice(5,7),16)+','+a+')';}
var W=0,H=0,dpr=1,scale=1,fit=1,ox=0,oy=0,rot=0,alpha=0,hover=null,sel=null,last=performance.now(),mobile=false,fitted=false,TOP=0,pvx=0,pvy=0,pmx=0,pmy=0,idleAt=-1e9,cam=null,selT=-1e9,labA={};
function ping(){idleAt=performance.now();}
function ease(u){return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;}
function resize(){dpr=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;mobile=W<640;TOP=mobile?140:110;
  if(!fitted){var R=0;nodes.forEach(function(n){R=Math.max(R,Math.hypot(n.x,n.y)+n.r);});if(!mobile&&D.fitR)R=D.fitR;var mx=mobile?46:120;fit=scale=Math.min((W-mx)/2,(H-TOP-(mobile?70:50))/2)/R;ys=1;
    if(mobile){var aw=W-40,ah=H-TOP-64,best=0,bt=0,bb=null;for(var th=0;th<3.1416;th+=0.08){var c=Math.cos(th),s=Math.sin(th),x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;nodes.forEach(function(n){var X=n.x*c-n.y*s,Y=n.x*s+n.y*c;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y);});var sc=Math.min(aw/(x1-x0),ah/(y1-y0));if(sc>best){best=sc;bt=th;bb=[x1-x0,y1-y0];}}
      rot=bt;fit=scale=best;ys=Math.max(1,Math.min(1.35,(ah/bb[1])/best));scale=fit*1.45;}
    ox=0;oy=0;fitted=true;}}
function cy(){return TOP+(H-TOP)/2-8;}
var P=new Float32Array(N*2);
function project(t){var c=Math.cos(rot),s=Math.sin(rot),mv=!reduce.matches;for(var i=0;i<N;i++){var n=nodes[i],x=n.x,y=n.y;
  if(mv&&n!==drag){x+=Math.sin(t/2600+n.ph)*1.6;y+=Math.cos(t/3100+n.ph*1.3)*1.6;}
  var f=mv?n.layer*0.045:0,bx=0,by=0;if(mv&&n.layer){var A=coarse?1:0.4;bx=Math.sin(t/4200+n.layer*1.7)*n.layer*1.5*A;by=Math.cos(t/5100+n.layer*0.9)*n.layer*2.1*A;}
  P[i*2]=W/2+ox*(1-f)-pvx*n.layer+bx+(x*c-y*s)*scale;P[i*2+1]=cy()+oy*(1-f)-pvy*n.layer+by+(x*s+y*c)*scale*ys;}}
function toWorld(px,py){var x=(px-W/2-ox)/scale,y=(py-cy()-oy)/(scale*ys),c=Math.cos(-rot),s=Math.sin(-rot);return[x*c-y*s,x*s+y*c];}
function idx(n){return nodes.indexOf(n);}
nodes.forEach(function(n,i){n.k=i;});order=nodes.slice().sort(function(a,b){return (sel===a?-1:0)||(b.hub-a.hub)||(b.weight-a.weight);});
var MS=[],nextM=performance.now()+1800,mCount=0;
function spawnM(t,near){var d=Math.random()<0.5?1:-1,base=(Math.random()<0.5?Math.PI*0.25:Math.PI*0.75)+(Math.random()-0.5)*0.6,a=base*(Math.random()<0.2?-1:1);
  var k=mobile?0.7+Math.random()*0.6:1;MS.push({k:k,x:W*(0.1+Math.random()*0.8),y:H*(0.12+Math.random()*0.6),dx:Math.cos(a),dy:Math.sin(a),near:near,t0:t,life:near?(1000+Math.random()*400):(1300+Math.random()*500),sp:(near?0.48:0.22)*k,len:(near?(mobile?115:170):(mobile?55:80))*k,tint:Math.random()<0.4?'201,168,119':'240,232,212'});mCount++;}
function drawM(t,near){for(var i=MS.length-1;i>=0;i--){var m=MS[i];if(m.near!==near)continue;var u=(t-m.t0)/m.life;if(u>=1){MS.splice(i,1);continue;}if(u<0)continue;
  var e=Math.sin(Math.PI*Math.min(1,u*1.1)),hx=m.x+m.dx*m.sp*(t-m.t0),hy=m.y+m.dy*m.sp*(t-m.t0),L=m.len*Math.min(1,u*2.5+0.2),tx=hx-m.dx*L,ty=hy-m.dy*L,A=(near?0.95:0.55)*e;
  var g=ctx.createLinearGradient(tx,ty,hx,hy);g.addColorStop(0,'rgba('+m.tint+',0)');g.addColorStop(1,'rgba('+m.tint+','+A+')');ctx.strokeStyle=g;ctx.lineWidth=(near?1.6:0.9)*(mobile?Math.min(1.2,m.k):1);ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(hx,hy);ctx.stroke();
  ctx.fillStyle='rgba(248,242,228,'+(A*(0.75+0.25*Math.sin(t/37+i)))+')';ctx.beginPath();ctx.arc(hx,hy,near?1.6:0.9,0,6.283);ctx.fill();}}

var SF=null,SFT=[],NEB=null;
function rnd(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function buildSky(){var r=rnd(1234567),m=80,w=W+m*2,h=H+m*2,c=document.createElement('canvas');c.width=w*dpr;c.height=h*dpr;var g=c.getContext('2d');g.scale(dpr,dpr);
  var n=Math.round(w*h/(mobile?1300:1450));SFT=[];
  /* Oct 21 deep space: soft Milky Way band + faint nebula colour, kept well under the topic stars */
  if(mobile)[[0.22,0.3,'120,70,110'],[0.8,0.72,'60,95,130'],[0.68,0.2,'150,110,70']].forEach(function(nb){var rx=Math.max(w,h)*0.32,gr=g.createRadialGradient(w*nb[0],h*nb[1],0,w*nb[0],h*nb[1],rx);gr.addColorStop(0,'rgba('+nb[2]+',0.055)');gr.addColorStop(0.5,'rgba('+nb[2]+',0.02)');gr.addColorStop(1,'rgba('+nb[2]+',0)');g.fillStyle=gr;g.fillRect(0,0,w,h);});
  if(mobile){var ang=-0.5,cx=w*0.5,cy2=h*0.55,L=Math.hypot(w,h);
    for(var i=0;i<70;i++){var u=r()*1.2-0.6,x=cx+Math.cos(ang)*u*L+(r()-0.5)*90,y=cy2+Math.sin(ang)*u*L+(r()-0.5)*90,rad=60+r()*170,col=r()<0.55?'70,92,150':(r()<0.75?'110,84,150':'176,141,87'),gr=g.createRadialGradient(x,y,0,x,y,rad);
      gr.addColorStop(0,'rgba('+col+','+(col==='176,141,87'?0.02:0.032)+')');gr.addColorStop(1,'rgba('+col+',0)');g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2);}
    for(var j=0;j<n*0.8;j++){var u2=r()*1.2-0.6,off=(r()+r()+r()-1.5)*80;g.fillStyle='rgba(225,228,240,'+(0.06+r()*0.14)+')';g.fillRect(cx+Math.cos(ang)*u2*L-Math.sin(ang)*off,cy2+Math.sin(ang)*u2*L+Math.cos(ang)*off,0.7,0.7);}}
  for(var k=0;k<n;k++){var x2=r()*w,y2=r()*h,s=r(),rr=s<0.85?0.4+r()*0.35:(s<0.97?0.75+r()*0.4:1.1+r()*0.4),a=s<0.97?0.1+r()*(s<0.85?0.22:0.33):0.5+r()*0.2;
    if(r()<0.22){SFT.push([x2,y2,rr,a,r()*6.28,0.35+r()*1.6]);continue;}
    g.fillStyle='rgba(232,230,238,'+a+')';g.beginPath();g.arc(x2,y2,rr,0,6.283);g.fill();}
  for(var q=0;q<n;q++){g.fillStyle='rgba(225,226,234,'+(0.05+r()*0.12)+')';var dd=0.45+r()*0.5;g.fillRect(r()*w,r()*h,dd,dd);}
  SF={c:c,m:m,w:w,h:h};}
function drawSky(t){if(!SF||SF.dw!==W||SF.dh!==H){buildSky();SF.dw=W;SF.dh=H;}var px=-pvx*4.5-ox*0.02,py=-pvy*4.5-oy*0.02;
  ctx.drawImage(SF.c,px-SF.m,py-SF.m,SF.w,SF.h);var tw=!reduce.matches;
  for(var i=0;i<SFT.length;i++){var s=SFT[i],a=s[3]*(tw?0.55+0.45*Math.sin(t/1000*s[5]+s[4]):1);ctx.fillStyle='rgba(240,236,226,'+a+')';ctx.beginPath();ctx.arc(s[0]+px-SF.m,s[1]+py-SF.m,s[2],0,6.283);ctx.fill();}}
function draw(t){if(!reduce.matches&&t>nextM){spawnM(t,Math.random()<0.45);if(mobile){if(Math.random()<0.2)spawnM(t+250+Math.random()*700,Math.random()<0.5);nextM=t+4200+Math.random()*1600;}else{if(Math.random()<0.15)spawnM(t,Math.random()<0.5);nextM=t+3000+Math.random()*5000;}}project(t);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);drawSky(t);
  var a=sel||hover,z=scale/fit,i,n,x,y,ink=sel?(reduce.matches?1:ease(Math.min(1,(t-selT)/600))):1;
  ctx.lineCap='round';
  for(i=0;i<links.length;i++){var l=links[i],on=a&&(l.s===a||l.t===a),x1=P[l.s.k*2],y1=P[l.s.k*2+1],x2=P[l.t.k*2],y2=P[l.t.k*2+1];
    var base=l.kind==='tree'?0.16:(l.kind==='hub'?0.1:0.06);
    if(on){if(l.t===a){var q1=x1,q2=y1;x1=x2;y1=y2;x2=q1;y2=q2;}if(a===sel){x2=x1+(x2-x1)*ink;y2=y1+(y2-y1)*ink;}ctx.strokeStyle='rgba(236,226,200,.72)';ctx.lineWidth=1.1;}
    else{ctx.strokeStyle=rgba('#ece2c8',(a?base*(sel?0.22:0.35):base)*1.1*(1-0.12*Math.max(l.s.layer,l.t.layer)));ctx.lineWidth=l.kind==='hub'?0.9:0.6;}
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
  drawM(t,false);
  var rs=Math.sqrt(z)*Math.min(1.3,Math.max(0.75,fit*1.6));
  for(var L2=3;L2>=0;L2--)for(i=0;i<N;i++){n=nodes[i];if(n.layer!==L2)continue;x=P[i*2];y=P[i*2+1];if(x<-40||y<-40||x>W+40||y>H+40)continue;var on=!a||n===a||a.nb[n.id];
    if(sel&&on&&n!==sel&&ink<1){var di=Math.hypot(x-P[sel.k*2],y-P[sel.k*2+1]),D2=Math.max(1,Math.hypot(P[sel.k*2]-x,P[sel.k*2+1]-y));}
    STAR(n,x,y,n.r*rs,on,a);}
  drawM(t,true);ctx.lineCap='round';
  ctx.textAlign='center';var boxes=[];
  if(mobile){var rsd=rs;for(var hb=0;hb<N;hb++){var hn=nodes[hb];if(!hn.hub)continue;var hx=P[hb*2],hy=P[hb*2+1],hr=hn.r*rsd*(1-0.13*hn.layer)+4;boxes.push([hx-hr,hy-hr,hx+hr,hy+hr,hn]);}}
  for(var o=0;o<N;o++){n=order[o];i=n.k;var on2=n===a||(a&&a.nb[n.id]);var thr=(mobile?2.1:1.9)-Math.min(n.weight,6)*0.12;
    var want=n.hub?(!a||on2):(on2||(!a&&z>thr)),k0=labA[n.id]||0;
    var tgt=want?(n.hub||on2?1:Math.min(1,(z-thr)/0.35)):0;k0+=(tgt-k0)*(reduce.matches?1:0.18);labA[n.id]=k0;if(k0<0.03)continue;
    x=P[i*2];y=P[i*2+1];if(x<-80||y<-20||x>W+80||y>H+20)continue;var r2=n.r*rs*(1-0.13*n.layer),txt=n.label,fs=(n===a?19:(n.hub?(mobile?(W<380?10.5:11):14.5):(mobile?12:13.5)));
    if(n.hub&&!a)txt=n.label.toUpperCase();
    ctx.font=fs+'px QGaramond, Georgia, serif';if('letterSpacing' in ctx)ctx.letterSpacing=(n.hub&&!a)?(mobile?'1px':'1.5px'):'0px';var w=ctx.measureText(txt).width;
    x=Math.max(w/2+6,Math.min(W-w/2-6,x));
    var sx=r2+6+w/2,cands=[[x,y+r2+fs],[x,y-r2-6],[x+sx,y+fs*0.35],[x-sx,y+fs*0.35],[x,y+r2+fs*2.05],[x,y-r2-6-fs*1.05],[x+sx*0.6,y+r2+fs],[x-sx*0.6,y+r2+fs],[x+sx*0.6,y-r2-6],[x-sx*0.6,y-r2-6]],ty=null,pad=mobile?5:3;
    if(!mobile)cands=n.hub?cands.slice(0,6):[[x,y+r2+fs],[x,y-r2-6],[x,y+r2+fs*2.05]];var best=null,bh=1e9;
    for(var c2=0;c2<cands.length;c2++){var xx=Math.max(w/2+6,Math.min(W-w/2-6,cands[c2][0])),yy=cands[c2][1],bx=[xx-w/2-pad,yy-fs,xx+w/2+pad,yy+4],hits=0,side=(c2===2||c2===3);
      if(mobile&&n!==a&&(yy-fs<TOP-6||yy>H-34)){if(!n.hub)break;continue;}
      if(n!==a)for(var q=0;q<boxes.length;q++){var B=boxes[q];if(B[4]===n&&!side)continue;if(bx[0]<B[2]&&bx[2]>B[0]&&bx[1]<B[3]&&bx[3]>B[1])hits+=B[4]?1:100;}
      if(!hits){ty=yy;x=xx;boxes.push(bx);break;}if(hits<100&&hits<bh){bh=hits;best=[xx,yy,bx];}if(!n.hub)break;}
    if(ty===null&&n.hub&&best){x=best[0];ty=best[1];boxes.push(best[2]);}
    if(ty===null)continue;
    ctx.globalAlpha=k0;ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='#040406';ctx.strokeText(txt,x,ty);
    ctx.fillStyle=n.hub&&!a?'#C9A877':(n.hub||n===a?'rgba(243,233,210,.97)':'rgba(226,214,188,.9)');ctx.fillText(txt,x,ty);ctx.globalAlpha=1;}
  if('letterSpacing' in ctx)ctx.letterSpacing='0px';}
function hit(px,py){var best=null,bd=1e9,rs=Math.sqrt(scale/fit)*Math.min(1.3,Math.max(0.75,fit*1.6));for(var i=0;i<N;i++){var n=nodes[i],dx=P[i*2]-px,dy=P[i*2+1]-py,d=dx*dx+dy*dy,r=Math.max(n.r*rs+6,mobile?16:9);if(d<r*r&&d<bd){bd=d;best=n;}}return best;}
var raf=0,ptrs=new Map();
function loop(t){var dt=Math.min(t-last,50);last=t;
  if(drag||alpha>0.02){tick(Math.max(alpha,drag?0.25:0));alpha*=0.96;}
  if(cam){var u=reduce.matches?1:Math.min(1,(t-cam.t0)/cam.d),e=ease(u);ox=cam.o[0]+(cam.n[0]-cam.o[0])*e;oy=cam.o[1]+(cam.n[1]-cam.o[1])*e;scale=cam.o[2]+(cam.n[2]-cam.o[2])*e;if(u>=1)cam=null;}
  if(!reduce.matches){if(!drag&&!sel&&!ptrs.size&&!cam&&t-idleAt>(coarse?2500:3500))rot+=dt*(coarse?0.00005:0.000022);
    if(coarse&&!tilt){pmx=Math.sin(t/5200)*5.5;pmy=Math.cos(t/6600)*4.5;}
    pvx+=(pmx-pvx)*0.06;pvy+=(pmy-pvy)*0.06;
    if(!ptrs.size&&(Math.abs(pv[0])+Math.abs(pv[1])>0.005)){ox+=pv[0]*dt;oy+=pv[1]*dt;var kk=Math.pow(0.9945,dt);pv[0]*=kk;pv[1]*=kk;}}
  if(tS!==null){var ns=reduce.matches?tS:scale+(tS-scale)*0.35,mx2=pinchMid[0]-W/2-ox,my2=pinchMid[1]-cy()-oy;ox-=mx2*(ns/scale-1);oy-=my2*(ns/scale-1);scale=ns;if(Math.abs(tS-scale)<1e-4*fit)tS=null;}
  draw(t);raf=(document.hidden||(reduce.matches&&!drag&&alpha<=0.02&&!cam&&tS===null))?0:requestAnimationFrame(loop);}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(loop);}}
function redraw(){if(reduce.matches)kick();}
document.addEventListener('visibilitychange',function(){if(!document.hidden)kick();});
var panStart=null,moved=0,pinch=null,tilt=false,askedTilt=false,pv=[0,0],lastPan=null,tS=null,pinchMid=null;
function addTilt(){addEventListener('deviceorientation',function(e){if(e.gamma==null||reduce.matches)return;tilt=true;pmx=Math.max(-1,Math.min(1,e.gamma/25))*7;pmy=Math.max(-1,Math.min(1,(e.beta-40)/25))*6;});}
if(coarse&&window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission!=='function')addTilt();
cv.addEventListener('pointerdown',function(e){ping();cam=null;pv=[0,0];lastPan=null;cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);moved=0;
  if(ptrs.size===2){var v=Array.from(ptrs.values());pinch={d:Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]),s:scale};drag=null;panStart=null;return;}
  var n=hit(e.clientX,e.clientY);if(n){drag=n;n.pin=null;alpha=Math.max(alpha,0.2);kick();}else panStart=[e.clientX-ox,e.clientY-oy];cv.classList.add('dragging');});
cv.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&!reduce.matches){pmx=(e.clientX-W/2)/W*10;pmy=(e.clientY-H/2)/H*10;}if(ptrs.size)ping();if(ptrs.has(e.pointerId)){var pr=ptrs.get(e.pointerId);moved+=Math.abs(e.clientX-pr[0])+Math.abs(e.clientY-pr[1]);ptrs.set(e.pointerId,[e.clientX,e.clientY]);}
  if(pinch&&ptrs.size===2){var v=Array.from(ptrs.values());tS=clamp(pinch.s*Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1])/pinch.d);pinchMid=[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2];kick();return;}
  if(drag&&moved>4){var w=toWorld(e.clientX,e.clientY);drag.x=w[0];drag.y=w[1];drag.vx=drag.vy=0;alpha=Math.max(alpha,0.2);}
  else if(panStart){var nx=e.clientX-panStart[0],ny=e.clientY-panStart[1],now=performance.now();if(lastPan&&!reduce.matches){var dd=Math.max(1,now-lastPan[2]);pv=[(nx-ox)/dd*0.7+pv[0]*0.3,(ny-oy)/dd*0.7+pv[1]*0.3];}lastPan=[nx,ny,now];ox=nx;oy=ny;redraw();}
  else if(e.pointerType==='mouse'){var h=hit(e.clientX,e.clientY);if(h!==hover){hover=h;cv.style.cursor=h?'pointer':'grab';redraw();}}});
cv.addEventListener('pointerup',function(e){ptrs.delete(e.pointerId);if(lastPan&&performance.now()-lastPan[2]>90)pv=[0,0];lastPan=null;
  if(!askedTilt&&coarse&&!reduce.matches&&window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){askedTilt=true;try{DeviceOrientationEvent.requestPermission().then(function(s){if(s==='granted')addTilt();}).catch(function(){});}catch(_){}}if(pinch){if(ptrs.size<2)pinch=null;return;}cv.classList.remove('dragging');
  if(moved<8){var h=hit(e.clientX,e.clientY);if(h)open(h);else if(sel)closeP();}drag=null;panStart=null;redraw();});
cv.addEventListener('pointercancel',function(e){ptrs.delete(e.pointerId);drag=null;panStart=null;pinch=null;});
cv.addEventListener('pointerleave',function(){if(!drag){hover=null;redraw();}});
function clamp(s){return Math.max(fit*0.6,Math.min(fit*(mobile?10:6),s));}
cv.addEventListener('wheel',function(e){e.preventDefault();ping();cam=null;var ns=clamp(scale*Math.exp(-e.deltaY*0.0015)),mx=e.clientX-W/2-ox,my=e.clientY-cy()-oy;ox-=mx*(ns/scale-1);oy-=my*(ns/scale-1);scale=ns;redraw();},{passive:false});
/* panel */
var panel=document.getElementById('panel');
function el(tag,txt,cls){var x=document.createElement(tag);if(txt)x.textContent=txt;if(cls)x.className=cls;return x;}
var groups=[['TikTok','On TikTok'],['Essay','Society Q essays'],['Guide','Field guides'],['The Stacks','The Stacks on Instagram']];
function uniq(a,key){var s={};return a.filter(function(x){var k=key(x);if(s[k])return false;s[k]=1;return true;});}
function flyTo(n){var pw=(!mobile&&W>900)?Math.min(400,W*0.92):0,S=n.hub?Math.max(scale,clamp(fit*(mobile?2.2:2.5))):Math.max(scale,clamp(fit*1.4)),c=Math.cos(rot),s=Math.sin(rot),rx=n.x*c-n.y*s,ry=n.x*s+n.y*c;
  var tcy=mobile?cy()-H*0.18:cy();cam={t0:performance.now(),d:900,o:[ox,oy,scale],n:[(W-pw)/2-W/2-rx*S,tcy-cy()-ry*S,S]};kick();}
function open(n){sel=n;selT=performance.now();ping();flyTo(n);panel.querySelector('.kicker').textContent=n.hub?'Constellation':n.hubNode.label;
  document.getElementById('p-title').textContent=n.label;document.getElementById('p-desc').textContent=n.desc;
  var items=n.hub?[].concat.apply([],n.kids.map(function(k){return k.items;})):n.items;
  var pub=items.filter(function(x){return!x.lib;});items.forEach(function(x){if(x.lib&&x.ig&&L.ig[x.ig])pub.push({type:'The Stacks',title:L.ig[x.ig].title,url:L.ig[x.ig].url});});
  pub=uniq(pub,function(x){return x.url;});var lib=uniq(items.filter(function(x){return x.lib;}),function(x){return x.title;});
  var pc=document.getElementById('p-content');pc.textContent='';
  groups.forEach(function(g){var it=pub.filter(function(c){return c.type===g[0];});if(!it.length)return;if(n.hub)it=it.slice(0,6);pc.appendChild(el('h3',g[1]));var ul=el('ul');
    it.forEach(function(c){var li=el('li'),a=el('a',c.title);a.href=c.url;a.rel='noopener';a.target='_blank';li.appendChild(a);ul.appendChild(li);});pc.appendChild(ul);});
  if(!pub.length)pc.appendChild(el('p','This one lives in the Library for now.','none'));
  syncMemberUI();
  var lu=document.getElementById('p-lib');lu.textContent='';
  if(lib.length)lib.slice(0,n.hub?6:8).forEach(function(l){
    var li=el('li');li.appendChild(el('span',l.type,'t'));
    if(isMember()&&l.libUrl){var a=el('a',l.title);a.href=l.libUrl;a.rel='noopener';a.target='_blank';li.appendChild(a);}
    else li.appendChild(document.createTextNode(l.title));
    lu.appendChild(li);
  });
  else lu.appendChild(el('li',isMember()?'Nothing deeper filed here yet — open the Library to browse.':'Members get the full Reading Index and every rabbit hole.'));
  var rel=document.getElementById('p-rel');rel.textContent='';rel.className='rel';rel.appendChild(el('h3',n.hub?'Stars in this constellation':'Connected stars'));
  var nb=n.hub?n.kids.slice():Object.keys(n.nb).map(function(k){return n.nb[k];});
  nb.sort(function(a,b){return (b.hub-a.hub)||(b.weight-a.weight);}).forEach(function(m){var b=el('button',m.label);b.type='button';if(m.hub)b.className='hubbtn';b.onclick=function(){open(m);};rel.appendChild(b);});
  panel.hidden=false;panel.scrollTop=0;redraw();}
function closeP(){sel=null;panel.hidden=true;redraw();}
panel.querySelector('.close').onclick=closeP;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeP();});
var list=document.getElementById('list');D.hubs.forEach(function(h){var li=el('li'),b=el('button',h.label);b.type='button';b.onclick=function(){open(byId[h.id]);};li.appendChild(b);var ul=el('ul');
  byId[h.id].kids.forEach(function(k){var l2=el('li'),b2=el('button',k.label);b2.type='button';b2.onclick=function(){open(k);};l2.appendChild(b2);ul.appendChild(l2);});li.appendChild(ul);list.appendChild(li);});
addEventListener('resize',function(){fitted=false;resize();redraw();});
resize();kick();syncMemberUI();
window.__constellation={nodes:nodes,links:links,open:open,setHover:function(id){hover=byId[id]||null;redraw();},zoom:function(f){scale=clamp(fit*f);redraw();},meteors:function(){return mCount},spawnMeteor:function(n){spawnM(performance.now(),!!n);kick();},pos:function(id){var n=byId[id];return[P[n.k*2],P[n.k*2+1]];},state:function(){return{ys:ys,rot:rot,ox:ox,oy:oy,scale:scale,fit:fit}}};
})();
