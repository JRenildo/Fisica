/* Simuladores da 3ª série (Eletricidade e Magnetismo).
   Usa as funções de desenho do livro (index.html), recebidas em LBK. */
window.mkSims3 = function (LBK) {
const S3 = {};
const {txt, ink, arrow, hud, line, fmt, INK, C} = LBK;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const V = () => LBK.VIEW();
const SER = '3ª série';
function rr(c, x, y, w, h, r, fill, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } ink(c, lw || 2.4); }
function circ(c, x, y, r, fill, lw) { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (lw !== 0) ink(c, lw || 2.4); }
function sci(v, d) { if (v === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(v))); if (e >= -2 && e < 4) return fmt(v, d == null ? 2 : d); const m = v / Math.pow(10, e); return fmt(m, d == null ? 2 : d) + ' · 10^' + e; }
function chg(c, x, y, q, r) { // bolinha de carga + ou −
  const R = r || 7; circ(c, x, y, R, q > 0 ? '#ff5a4d' : '#3f8cff', 1.6);
  c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - R * .5, y); c.lineTo(x + R * .5, y); if (q > 0) { c.moveTo(x, y - R * .5); c.lineTo(x, y + R * .5); } c.stroke();
}
function bulb(c, x, y, k, r) { // lâmpada com brilho k (0..1+)
  const R = r || 16, g = clamp(k, 0, 1.4);
  if (g > .02) { const gr = c.createRadialGradient(x, y, 2, x, y, R * (2 + 2 * g)); gr.addColorStop(0, 'rgba(255,230,120,' + (.75 * Math.min(1, g)) + ')'); gr.addColorStop(1, 'rgba(255,230,120,0)'); c.fillStyle = gr; c.beginPath(); c.arc(x, y, R * (2 + 2 * g), 0, 7); c.fill(); }
  circ(c, x, y, R, g > .02 ? 'rgb(255,' + Math.round(200 + 50 * Math.min(1, g)) + ',' + Math.round(90 + 120 * Math.min(1, g)) + ')' : '#e8eef6', 2.2);
  rr(c, x - R * .45, y + R * .8, R * .9, R * .6, 2, '#9aa7b8', 2);
}
function zig(c, x1, y1, x2, y2, col, n) { // resistor em zigue-zague
  const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), k = n || 6, w = 7; c.save(); c.translate(x1, y1); c.rotate(a);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(L * .2, 0); for (let i = 0; i < k; i++) c.lineTo(L * .2 + (i + .5) * L * .6 / k, i % 2 ? w : -w); c.lineTo(L * .8, 0); c.lineTo(L, 0); ink(c, 3, col || '#ffd84a'); c.restore();
}
function batt(c, x, y, h, lab) { // pilha vertical: + em cima
  line(c, x - 16, y - 6, x + 16, y - 6, '#fff', 4); line(c, x - 9, y + 6, x + 9, y + 6, '#fff', 7);
  txt(c, '+', x + 20, y - 4, C.coral, 15); txt(c, '−', x + 20, y + 14, C.blue, 15); if (lab) txt(c, lab, x - 22, y + 5, C.sun, 14, true, 'right');
}
function flowDots(c, pts, t, speed, col) { // pontinhos andando ao longo de uma poligonal (corrente convencional)
  let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  if (!L || !speed) return; const gap = 22, off = ((t * speed * 60) % gap + gap) % gap; c.fillStyle = col || '#ffd84a';
  for (let s = off; s < L; s += gap) { let r = s, i = 0; while (i < seg.length && r > seg[i]) { r -= seg[i]; i++; } if (i >= seg.length) break; const k = r / seg[i], p = pts[i], q = pts[i + 1]; c.beginPath(); c.arc(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, 3, 0, 7); c.fill(); }
}
function poly(c, pts, col, w) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); ink(c, w || 3, col || '#cfd8e3'); }

/* ---------- 1. Eletrização ---------- */
S3.eletriza = {nome:'Eletrização: atrito, contato e indução', sub:'Esfregue, encoste e aterre: veja os elétrons mudarem de lugar', tema:'carga', serie:SER, tall:true, live:true,
 ctr:[['modo','Processo',['Atrito','Contato','Indução'],0],['qa','Carga inicial da esfera A (contato)',-8,8,1,6,' e'],['qb','Carga inicial da esfera B (contato)',-8,8,1,0,' e']],
 init(s){s.n=0;s.st=0;s.anim=0;s.m=s.modo},
 btns:[['▶ Fazer o próximo passo',s=>{s.anim=1;if(s.modo==0)s.n=Math.min(8,s.n+2);else if(s.modo==1)s.st=s.st?0:1;else s.st=(s.st+1)%5}],['↺ Recomeçar',s=>{s.n=0;s.st=0}]],
 step(s,dt){if(s.m!==s.modo){s.m=s.modo;s.n=0;s.st=0}s.anim=Math.max(0,s.anim-dt*1.5)},
 draw(c,W,H,s){const t=s.t,cy=H*.42;
  if(s.modo==0){ // balão e lã
   const bx=W*.62,lx=W*.3,rub=s.anim>0?Math.sin(t*30)*10*s.anim:0;
   // lã
   c.save();c.translate(lx+rub,cy);rr(c,-70,-60,120,120,26,'#e9d7b5',2.6);for(let i=0;i<6;i++){c.beginPath();c.arc(-50+i*20,-60,10,Math.PI,0);ink(c,2)}
   const nl=10,nb=8;for(let i=0;i<nl;i++){const a=i/nl*6.28,x=-10+Math.cos(a)*38,y=Math.sin(a)*38;chg(c,x,y,1,7)}for(let i=0;i<nl-s.n;i++){const a=(i+.5)/nl*6.28,x=-10+Math.cos(a)*22,y=Math.sin(a)*22;chg(c,x,y,-1,6)}c.restore();
   txt(c,'lã',lx-10,cy+90,C.ink,15,true,'center');
   // balão
   c.save();c.translate(bx,cy);c.beginPath();c.ellipse(0,0,62,76,0,0,7);c.fillStyle='#ff7aa8';c.fill();ink(c,2.8);c.beginPath();c.moveTo(-6,76);c.lineTo(6,76);c.lineTo(0,86);c.closePath();c.fillStyle='#ff7aa8';c.fill();ink(c,2);
   for(let i=0;i<nb;i++){const a=i/nb*6.28;chg(c,Math.cos(a)*40,Math.sin(a)*48,1,7)}for(let i=0;i<nb+s.n;i++){const a=(i+.5)/(nb+s.n)*6.28,rad=i<nb?22:52;chg(c,Math.cos(a)*rad*.85,Math.sin(a)*rad,-1,6)}c.restore();
   txt(c,'balão',bx,cy+108,C.ink,15,true,'center');
   if(s.anim>0)for(let i=0;i<2;i++){const k=1-s.anim,x=lx+(bx-lx)*k,y=cy-20+i*40;chg(c,x,y,-1,6)}
   hud(c,14,H-118,[['Elétrons passaram da lã para o balão: '+s.n,'#cfe3f5',13],['balão: '+(s.n?'−'+s.n+' e (negativo)':'neutro'),C.blue,14],['lã: '+(s.n?'+'+s.n+' e (positiva)':'neutra'),C.coral,14],['A soma continua zero: a carga se conserva',C.ok,13]]);
  }else if(s.modo==1){ // contato entre esferas
   const k=s.st?clamp(1-s.anim,0,1):0,touch=s.st&&s.anim>0?Math.sin((1-s.anim)*Math.PI):0,qa=s.qa,qb=s.qb,fin=(qa+qb)/2;
   const ax=W*.3+touch*(W*.2-48),bx=W*.7-touch*(W*.2-48),R=46;
   const A=s.st&&s.anim<.5?fin:qa,B=s.st&&s.anim<.5?fin:qb;
   [[ax,A,'A'],[bx,B,'B']].forEach(([x,q,l])=>{line(c,x,cy+R,x,cy+R+80,'#9aa7b8',4);circ(c,x,cy,R,'#d7dee8',2.8);const n=Math.round(Math.abs(q)*2)/2;for(let i=0;i<Math.floor(n);i++){const a=i/Math.max(1,Math.floor(n))*6.28-1.57;chg(c,x+Math.cos(a)*(R-9),cy+Math.sin(a)*(R-9),q,7)}
    txt(c,l,x,cy-R-14,C.ink,16,true,'center');txt(c,(q>0?'+':'')+fmt(q,1)+' e',x,cy+R+102,q>0?C.coral:q<0?C.blue:C.mute,15,true,'center')});
   hud(c,14,14,[['Esferas iguais dividem a soma ao meio',C.mute,12],['Q final = (Q_A + Q_B) / 2',C.ok,15],['= ('+fmt(qa,0)+' + '+fmt(qb,0)+') / 2 = '+fmt(fin,1)+' e',C.sun,14]]);
  }else{ // indução
   const st=s.st,ex=W*.55,R=56;const near=st>=1&&st<=3,ground=st==2,charged=st>=3;
   // bastão positivo
   const rx=near?ex-R-120:24;rr(c,rx-150,cy-14,150,28,10,'#ffcf6a',2.6);for(let i=0;i<5;i++)chg(c,rx-125+i*26,cy,1,7);txt(c,'bastão (+)',rx-75,cy-26,C.ink,13,true,'center');
   circ(c,ex,cy,R,'#d7dee8',2.8);line(c,ex,cy+R,ex,cy+R+60,'#9aa7b8',4);
   // cargas na esfera
   const pos=[];for(let i=0;i<6;i++)pos.push(1);let neg=6;if(charged&&!ground)neg=8;if(ground)neg=8;
   for(let i=0;i<6;i++){const a=-1.2+i*.48;chg(c,ex+Math.cos(a)*(R-10)*(near?1:.5)*(near?1:1),cy+Math.sin(a)*(R-10)*.95,1,7)}
   for(let i=0;i<neg;i++){const a=Math.PI-1.1+i*(2.2/(neg-1||1));const side=near?1:(st===4?.0:.5);const x=ex+Math.cos(a)*(R-10)*(near?1:.55),y=cy+Math.sin(a)*(R-12);chg(c,x,y,-1,6)}
   if(ground){line(c,ex+R*.7,cy+R*.7,ex+R+40,cy+R+40,'#cfd8e3',3);for(let i=0;i<3;i++)line(c,ex+R+24-i*0+i*4,cy+R+42+i*7,ex+R+56-i*4,cy+R+42+i*7,'#cfd8e3',3);txt(c,'terra',ex+R+40,cy+R+76,C.mute,12,true,'center');
    const ph=(t*1.2)%1;chg(c,ex+R+40-ph*(R*.3+40),cy+R+40-ph*(R*.3+40),-1,6)}
   const msg=['Esfera neutra: cargas + e − espalhadas.','O bastão (+) atrai elétrons para perto: polarização.','Ligando a terra, sobem elétrons para a esfera.','Corta-se a terra com o bastão ainda perto: os elétrons ficam presos.','Afastando o bastão: a esfera ficou NEGATIVA (sinal oposto ao do indutor).'][st];
   hud(c,14,H-84,[['Passo '+(st+1)+' de 5',C.sun,13],[msg,'#cfe3f5',13]]);
  }},
 res(s){if(s.modo==0)return[[s.n+' e','passaram para o balão'],['opostos','sinais no atrito']];if(s.modo==1)return[[fmt((s.qa+s.qb)/2,1)+' e','cada esfera no fim'],['mesmo sinal','no contato']];return[['passo '+(s.st+1),'de 5'],['oposto','sinal do induzido']]},
 nota:'No atrito, elétrons passam de um material para o outro e os dois ficam com cargas opostas. No contato, esferas iguais dividem a soma das cargas. Na indução, o bastão nem encosta: é a terra que fornece os elétrons. Em todos os casos, a carga total se conserva.'};

/* ---------- 2. Lei de Coulomb ---------- */
S3.coulomb = {nome:'Lei de Coulomb: força entre cargas', sub:'Mude as cargas e a distância e veja as forças (ação e reação)', tema:'coulomb', serie:SER, tall:true, live:true,
 ctr:[['q1','Carga 1',-10,10,1,4,' µC'],['q2','Carga 2',-10,10,1,-6,' µC'],['d','Distância',.1,1,.05,.4,' m']],
 F(s){return 9e9*Math.abs(s.q1*s.q2)*1e-12/(s.d*s.d)},
 pointer(ev,x,y,s,W,H){const cx=W/2,sc=W*.8;if(ev==='down'){const x2=cx+s.d*sc/2;if(Math.abs(x-x2)<40&&Math.abs(y-H*.4)<50){s.drag=1;return true}return false}if(!s.drag)return false;if(ev==='up'){s.drag=0;return true}s.d=clamp(Math.round(((x-cx)*2/sc)*20)/20,.1,1);return true},
 draw(c,W,H,s){const cx=W/2,cy=H*.4,sc=W*.8,x1=cx-s.d*sc/2,x2=cx+s.d*sc/2,F=this.F(s),att=s.q1*s.q2<0;
  line(c,x1,cy+60,x2,cy+60,C.mute,1.5,[5,5]);txt(c,'d = '+fmt(s.d,2)+' m',cx,cy+80,C.mute,13,true,'center');
  const L=clamp(Math.log10(1+F*20)*55,0,W*.28);
  if(s.q1&&s.q2){const dir=att?1:-1;arrow(c,x1,cy,x1+dir*L,cy,C.sun,4);arrow(c,x2,cy,x2-dir*L,cy,C.sun,4);txt(c,'F',x1+dir*L/2,cy-16,C.sun,15,true,'center');txt(c,'F',x2-dir*L/2,cy-16,C.sun,15,true,'center')}
  [[x1,s.q1,'q₁',-1],[x2,s.q2,'q₂',1]].forEach(([x,q,l,sd])=>{const r=10+Math.abs(q)*1.3;if(q)chg(c,x,cy,q,r);else circ(c,x,cy,12,'#9aa7b8',2);txt(c,l+' = '+(q>0?'+':'')+q+' µC',x,sd<0?cy-r-30:cy+r+36,C.ink,12,true,'center')});
  // gráfico F × d
  const gx=W*.08,gy=H*.68,gw=W*.84,gh=H*.24;if(s.q1&&s.q2){c.strokeStyle=C.mute;c.lineWidth=1.5;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx,gy+gh);c.lineTo(gx+gw,gy+gh);c.stroke();
   const Fm=9e9*Math.abs(s.q1*s.q2)*1e-12/(.1*.1);c.beginPath();for(let i=0;i<=60;i++){const d=.1+i*.9/60,f=9e9*Math.abs(s.q1*s.q2)*1e-12/(d*d),X=gx+(d-.1)/.9*gw,Y=gy+gh-f/Fm*gh;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.strokeStyle=C.blue;c.lineWidth=2.5;c.stroke();
   const X=gx+(s.d-.1)/.9*gw,Y=gy+gh-F/Fm*gh;c.fillStyle=C.sun;c.beginPath();c.arc(X,Y,5,0,7);c.fill();txt(c,'F × d (cai com 1/d²)',gx+8,gy+10,C.mute,12)}
  hud(c,14,14,[['F = k·|q₁|·|q₂| / d²',C.ok,15],['= 9·10⁹ × '+Math.abs(s.q1)+'·10⁻⁶ × '+Math.abs(s.q2)+'·10⁻⁶ / '+fmt(s.d,2)+'²','#cfe3f5',12],['= '+fmt(F,3)+' N  ('+(!s.q1||!s.q2?'sem força':att?'atração':'repulsão')+')',C.sun,15]])},
 res(s){const F=S3.coulomb.F(s);return[[fmt(F,3)+' N','força em cada carga'],[s.q1*s.q2<0?'atração':s.q1*s.q2>0?'repulsão':'—','tipo']]},
 nota:'Arraste a carga da direita ou use o controle da distância. Dobre a distância e a força cai para um quarto. As duas setas têm sempre o mesmo tamanho: é a ação e reação da 3ª lei de Newton.'};

/* ---------- 3. Potencial elétrico ---------- */
S3.potencial = {nome:'Potencial elétrico e equipotenciais', sub:'Mapa de potencial de duas cargas; arraste a carga de prova', tema:'potencial', serie:SER, tall:true, live:true,
 ctr:[['Q1','Carga da esquerda',-5,5,1,3,' µC'],['Q2','Carga da direita',-5,5,1,-3,' µC']],
 init(s){if(!s.P)s.P={x:.5,y:.25}},
 pos(W,H){return[[W*.32,H*.45],[W*.68,H*.45]]},
 Vat(s,x,y,W,H){const p=this.pos(W,H),m=4/W;let v=0;[[s.Q1,p[0]],[s.Q2,p[1]]].forEach(([q,pp])=>{const d=Math.max(.012,Math.hypot(x-pp[0],y-pp[1])*m);v+=9e9*q*1e-6/d});return v},
 pointer(ev,x,y,s,W,H){if(ev==='down'){if(Math.hypot(x-s.P.x*W,y-s.P.y*H)<30){s.drag=1;return true}return false}if(!s.drag)return false;if(ev==='up'){s.drag=0;return true}s.P.x=clamp(x/W,.03,.97);s.P.y=clamp(y/H,.03,.97);return true},
 draw(c,W,H,s){const key=s.Q1+'|'+s.Q2+'|'+W+'|'+H;if(s.k!==key){s.k=key;const cw=Math.ceil(W/6),ch=Math.ceil(H/6),cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const cx=cv.getContext('2d'),im=cx.createImageData(cw,ch);
   for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const v=this.Vat(s,i*6,j*6,W,H),k=Math.tanh(v/4e5),o=(j*cw+i)*4,Lg=Math.log10(Math.abs(v)+1)*3,band=Math.abs(v)>8e3&&Math.abs(Lg-Math.round(Lg))<.07&&Math.abs(k)<.985;
    im.data[o]=k>0?60+180*k:40;im.data[o+1]=60-Math.abs(k)*10;im.data[o+2]=k<0?70-180*k:50;im.data[o+3]=band?255:170;if(band){im.data[o]=im.data[o+1]=im.data[o+2]=235}}
   cx.putImageData(im,0,0);s.img=cv}
  c.imageSmoothingEnabled=true;c.drawImage(s.img,0,0,W,H);const p=this.pos(W,H);
  [[s.Q1,p[0]],[s.Q2,p[1]]].forEach(([q,pp])=>{if(q)chg(c,pp[0],pp[1],q,12+Math.abs(q)*2);else circ(c,pp[0],pp[1],10,'#9aa7b8',2)});
  const px=s.P.x*W,py=s.P.y*H,v=this.Vat(s,px,py,W,H);circ(c,px,py,11,'#ffd84a',2.4);txt(c,'P',px,py+5,INK,13,true,'center');
  hud(c,14,H-108,[['V = k·Q₁/d₁ + k·Q₂/d₂ (soma com sinal)',C.mute,12],['V em P = '+(Math.abs(v)<1?'0':sci(v,2))+' V',C.sun,15],['linhas claras: equipotenciais',C.ok,12],['vermelho: V > 0 · azul: V < 0','#cfe3f5',12]])},
 res(s){return[['escalar','o potencial soma com sinal'],['⊥','equipotenciais × linhas de força']]},
 nota:'Arraste o ponto P. As faixas claras ligam pontos de mesmo potencial (equipotenciais). Com cargas de sinais opostos e iguais, a linha do meio tem potencial zero, embora o campo ali não seja zero.'};

/* ---------- 4. Lei de Ohm ---------- */
const MAT3=[['Cobre',1.7e-8],['Alumínio',2.8e-8],['Níquel-cromo',1.1e-6]];
S3.ohm = {nome:'Lei de Ohm: tensão, corrente e resistência', sub:'Mude a pilha e o fio e veja a corrente (e o calor) mudarem', tema:'corrente', serie:SER, tall:true, live:true,
 ctr:[['U','Tensão da fonte',0,24,1,12,' V'],['mat','Material do fio',MAT3.map(m=>m[0]),2],['L','Comprimento do fio',1,20,1,5,' m'],['A','Área da seção',.1,2,.1,.5,' mm²']],
 R(s){return MAT3[s.mat][1]*s.L/(s.A*1e-6)},
 draw(c,W,H,s){const R=this.R(s),i=s.U/R,P=s.U*i,x0=W*.15,x1=W*.85,y0=H*.18,y1=H*.55;
  const loop=[[x0,y1],[x0,y0],[x1,y0],[x1,y1],[x0,y1]];poly(c,[[x0,y1-30],[x0,y0],[W*.3,y0]],'#cfd8e3',3);poly(c,[[W*.7,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y1-60]],'#cfd8e3',3);
  const hot=clamp(Math.log10(1+P)/2.5,0,1);zig(c,W*.3,y0,W*.7,y0,'rgb(255,'+Math.round(216-150*hot)+','+Math.round(74-50*hot)+')',8);
  if(hot>.3){c.globalAlpha=hot*.5;for(let k=0;k<5;k++){const ph=(s.t*.6+k/5)%1;c.fillStyle='#ff9a4a';c.beginPath();c.arc(W*.35+k*W*.07,y0-14-ph*40,3,0,7);c.fill()}c.globalAlpha=1}
  batt(c,x0,y1-45,30,s.U+' V');flowDots(c,[[x0,y1-60],[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y1-30]],s.t,clamp(i*.4,0,4));
  txt(c,'R = '+fmt(R,2)+' Ω',W/2,y0+34,C.sun,15,true,'center');txt(c,'i = '+fmt(i,2)+' A',W/2,y1+24,'#ffd84a',15,true,'center');
  // gráfico U × i
  const gx=W*.12,gy=H*.68,gw=W*.36,gh=H*.24;c.strokeStyle=C.mute;c.lineWidth=1.5;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx,gy+gh);c.lineTo(gx+gw,gy+gh);c.stroke();txt(c,'U',gx-12,gy+8,C.mute,12);txt(c,'i',gx+gw+4,gy+gh+4,C.mute,12);
  const im=24/R;line(c,gx,gy+gh,gx+gw,gy,C.blue,2.5);const X=gx+(i/im)*gw,Y=gy+gh-(s.U/24)*gh;c.fillStyle=C.sun;c.beginPath();c.arc(X,Y,5,0,7);c.fill();txt(c,'reta: R constante',gx+6,gy+gh-6,C.mute,11);
  hud(c,W*.54,H*.64,[['R = ρ·L / A',C.ok,14],['= '+String(MAT3[s.mat][1]).replace('.',',')+' × '+s.L+' / '+fmt(s.A,1)+'·10⁻⁶','#cfe3f5',11],['i = U / R = '+fmt(i,2)+' A',C.sun,14],['P = U·i = '+fmt(P,1)+' W (calor)','#ff9a4a',13]])},
 res(s){const R=S3.ohm.R(s);return[[fmt(R,2)+' Ω','resistência'],[fmt(s.U/R,2)+' A','corrente'],[fmt(s.U*s.U/R,1)+' W','potência']]},
 nota:'Fio mais longo ou mais fino: mais resistência, menos corrente. Troque o níquel-cromo (usado em resistências de chuveiro) por cobre e veja a corrente disparar: é quase um curto-circuito.'};

/* ---------- 5. Consumo de energia ---------- */
const APS=[['Chuveiro inverno',5500],['Chuveiro verão',3500],['Ar-condicionado',1000],['Geladeira',150],['TV',100],['Lâmpada LED',9]];
S3.consumo = {nome:'Conta de luz: quanto gasta cada aparelho', sub:'Escolha o aparelho, o tempo de uso e a tarifa', tema:'potencia', serie:SER, tall:true, live:true,
 init(s){if(s.ap==null)s.ap=0},
 btns:APS.map((a,i)=>[a[0],s=>{s.ap=i}]),
 ctr:[['h','Horas por dia',.25,24,.25,.75,' h'],['d','Dias no mês',1,31,1,30,''],['tar','Tarifa',.5,1.2,.05,.8,' R$/kWh']],
 draw(c,W,H,s){const P=APS[s.ap][1],E=P/1000*s.h*s.d,cus=E*s.tar,cx=W*.3,cy=H*.38,R=Math.min(W*.2,110);
  // medidor com disco girando
  rr(c,cx-R,cy-R*1.1,2*R,2.2*R,18,'#e8eef6',2.8);rr(c,cx-R*.75,cy-R*.8,R*1.5,R*.45,6,'#1b2433',2);txt(c,String(Math.round(E)).padStart(5,'0'),cx,cy-R*.47,'#7dffa8',22,true,'center');txt(c,'kWh no mês',cx,cy-R*.88,INK,11,true,'center');
  s.ang=(s.ang||0);const w=P/1000*3;s.ang+=w*.016;c.save();c.translate(cx,cy+R*.3);c.scale(1,.32);circ(c,0,0,R*.7,'#b8c3d1',2.4);c.fillStyle='#e14b3b';c.fillRect(Math.cos(s.ang)*R*.6-6,Math.sin(s.ang)*R*.6-6,12,12);c.restore();txt(c,'disco gira mais rápido com mais potência',cx,cy+R*.95,INK,10,true,'center');
  hud(c,W*.56,H*.12,[[APS[s.ap][0],C.sun,15],['P = '+P+' W = '+fmt(P/1000,3)+' kW','#cfe3f5',13],['E = P × horas × dias',C.ok,14],['= '+fmt(P/1000,3)+' × '+fmt(s.h,2)+' × '+s.d,'#cfe3f5',13],['= '+fmt(E,1)+' kWh',C.sun,16],['Custo = '+fmt(E,1)+' × R$ '+fmt(s.tar,2),'#cfe3f5',13],['= R$ '+fmt(cus,2)+' por mês',C.ok,17]]);
  // barras comparativas (mesmo tempo de uso)
  const bx=W*.06,by=H*.74,bw=W*.88,bh=H*.2,mx=APS[0][1];APS.forEach((a,i)=>{const h=Math.max(2,a[1]/mx*bh),x=bx+i*bw/APS.length+4,w=bw/APS.length-8;c.fillStyle=i==s.ap?C.sun:'rgba(160,190,230,.5)';c.fillRect(x,by+bh-h,w,h);});
  txt(c,'potência de cada aparelho (o selecionado em amarelo)',bx,by-6,C.mute,11)},
 res(s){const P=APS[s.ap][1],E=P/1000*s.h*s.d;return[[fmt(E,1)+' kWh','energia no mês'],['R$ '+fmt(E*s.tar,2),'custo no mês']]},
 nota:'Compare o chuveiro com a lâmpada LED: a mesma hora de uso custa centenas de vezes mais. Repare também na diferença entre o chuveiro no inverno e no verão.'};

/* ---------- 6. Associação de resistores ---------- */
S3.resistores = {nome:'Lâmpadas em série e em paralelo', sub:'Compare o brilho, as correntes e a resistência equivalente', tema:'resistores', serie:SER, tall:true, live:true,
 ctr:[['modo','Ligação',['Série','Paralelo','Misto (1 + paralelo de 2)'],0],['U','Tensão da fonte',0,24,1,12,' V'],['R1','R₁',1,30,1,6,' Ω'],['R2','R₂',1,30,1,6,' Ω'],['R3','R₃',1,30,1,6,' Ω']],
 calc(s){const{R1,R2,R3,U}=s;let Req,I=[],Uv=[];if(s.modo==0){Req=R1+R2+R3;const i=U/Req;I=[i,i,i];Uv=[R1*i,R2*i,R3*i]}else if(s.modo==1){Req=1/(1/R1+1/R2+1/R3);I=[U/R1,U/R2,U/R3];Uv=[U,U,U]}else{const p=R2*R3/(R2+R3);Req=R1+p;const i=U/Req;const up=p*i;I=[i,up/R2,up/R3];Uv=[R1*i,up,up]}return{Req,I,Uv,It:U/Req}},
 draw(c,W,H,s){const r=this.calc(s),P=r.I.map((i,k)=>i*r.Uv[k]),k=p=>p/12,x0=W*.1,x1=W*.9,yT=H*.2,yB=H*.62;
  batt(c,x0,(yT+yB)/2,30,s.U+' V');
  const lamp=(x,y,j)=>{bulb(c,x,y,k(P[j]),17);txt(c,'R'+(j+1)+' = '+s['R'+(j+1)]+' Ω',x,y-28,C.ink,12,true,'center');txt(c,fmt(r.I[j],2)+' A',x,y+44,'#ffd84a',12,true,'center')};
  if(s.modo==0){poly(c,[[x0,(yT+yB)/2-12],[x0,yT],[x1,yT],[x1,yB],[x0,yB],[x0,(yT+yB)/2+12]]);flowDots(c,[[x0,(yT+yB)/2-12],[x0,yT],[x1,yT],[x1,yB],[x0,yB]],s.t,clamp(r.It*.5,0,4));[.3,.55,.8].forEach((f,j)=>lamp(x0+(x1-x0)*f-W*.04,yT,j))}
  else if(s.modo==1){poly(c,[[x0,(yT+yB)/2-12],[x0,yT],[x1,yT]]);poly(c,[[x0,(yT+yB)/2+12],[x0,yB],[x1,yB]]);[.35,.6,.85].forEach((f,j)=>{const x=x0+(x1-x0)*f;line(c,x,yT,x,yB,'#cfd8e3',3);lamp(x,(yT+yB)/2,j);flowDots(c,[[x,yT],[x,yB]],s.t,clamp(r.I[j]*.5,0,4))});flowDots(c,[[x0,(yT+yB)/2-12],[x0,yT],[x1,yT]],s.t,clamp(r.It*.4,0,4))}
  else{const xm=x0+(x1-x0)*.5;poly(c,[[x0,(yT+yB)/2-12],[x0,yT],[x1*.98,yT]]);poly(c,[[x0,(yT+yB)/2+12],[x0,yB],[x1*.98,yB]]);lamp(x0+(x1-x0)*.25,yT,0);[.62,.88].forEach((f,j)=>{const x=x0+(x1-x0)*f;line(c,x,yT,x,yB,'#cfd8e3',3);lamp(x,(yT+yB)/2,j+1)});flowDots(c,[[x0,(yT+yB)/2-12],[x0,yT],[xm,yT]],s.t,clamp(r.It*.4,0,4))}
  const f=s.modo==0?'R_eq = R₁ + R₂ + R₃':s.modo==1?'1/R_eq = 1/R₁ + 1/R₂ + 1/R₃':'R_eq = R₁ + (R₂·R₃)/(R₂ + R₃)';
  hud(c,14,H-108,[[f,C.ok,14],['R_eq = '+fmt(r.Req,2)+' Ω',C.sun,15],['corrente na fonte: '+fmt(r.It,2)+' A','#ffd84a',13],[s.modo==0?'mesma corrente em todas':s.modo==1?'mesma tensão em todas':'R₁ leva a corrente toda','#cfe3f5',12]])},
 res(s){const r=S3.resistores.calc(s);return[[fmt(r.Req,2)+' Ω','resistência equivalente'],[fmt(r.It,2)+' A','corrente total']]},
 nota:'Com três lâmpadas iguais, em paralelo cada uma brilha muito mais do que em série: em paralelo cada lâmpada recebe a tensão inteira. É assim que a casa é ligada.'};

/* ---------- 7. Gerador real ---------- */
S3.gerador = {nome:'Gerador real: fem, resistência interna e potência', sub:'Ache a resistência externa que tira mais potência da bateria', tema:'geradores', serie:SER, tall:true, live:true,
 ctr:[['E','Força eletromotriz ε',1,24,1,12,' V'],['r','Resistência interna r',.5,5,.5,2,' Ω'],['R','Resistência externa R',0,20,.5,4,' Ω']],
 draw(c,W,H,s){const i=s.E/(s.R+s.r),U=s.E-s.r*i,Pu=U*i,Pt=s.E*i,eta=Pt?Pu/Pt:0,x0=W*.12,x1=W*.55,yT=H*.18,yB=H*.5;
  rr(c,x0-34,yT+10,68,yB-yT-20,10,'rgba(255,255,255,.06)',2);txt(c,'gerador',x0,yT+4,C.mute,11,true,'center');batt(c,x0,yT+40,30,'ε');zig(c,x0,yT+70,x0,yB-20,'#ff9a4a',4);txt(c,'r',x0+14,yT+110,'#ff9a4a',13);
  poly(c,[[x0,yT+28],[x0,yT],[x1,yT],[x1,yB],[x0,yB],[x0,yB-20]]);bulb(c,x1,(yT+yB)/2,Pu/30,18);txt(c,'R = '+fmt(s.R,1)+' Ω',x1+26,(yT+yB)/2+5,C.ink,13);
  flowDots(c,[[x0,yT+28],[x0,yT],[x1,yT],[x1,yB],[x0,yB]],s.t,clamp(i*.3,0,4));
  hud(c,W*.6,H*.06,[['i = ε / (R + r) = '+fmt(i,2)+' A',C.sun,14],['U = ε − r·i = '+fmt(U,2)+' V','#cfe3f5',13],['P útil = U·i = '+fmt(Pu,1)+' W',C.ok,14],['P perdida = r·i² = '+fmt(s.r*i*i,1)+' W','#ff9a4a',13],['η = U/ε = '+fmt(eta*100,0)+'%','#cfe3f5',13]]);
  const gx=W*.1,gy=H*.64,gw=W*.8,gh=H*.27,Pm=s.E*s.E/(4*s.r);c.strokeStyle=C.mute;c.lineWidth=1.5;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx,gy+gh);c.lineTo(gx+gw,gy+gh);c.stroke();
  c.beginPath();for(let k=0;k<=80;k++){const R=k*20/80,ii=s.E/(R+s.r),p=R*ii*ii,X=gx+R/20*gw,Y=gy+gh-p/Pm*gh*.92;k?c.lineTo(X,Y):c.moveTo(X,Y)}c.strokeStyle=C.blue;c.lineWidth=2.5;c.stroke();
  const Xr=gx+s.r/20*gw;line(c,Xr,gy,Xr,gy+gh,C.ok,1.5,[5,5]);txt(c,'R = r',Xr+4,gy+12,C.ok,12);const X=gx+s.R/20*gw,Y=gy+gh-Pu/Pm*gh*.92;c.fillStyle=C.sun;c.beginPath();c.arc(X,Y,5,0,7);c.fill();txt(c,'P útil × R',gx+6,gy+gh-6,C.mute,11)},
 res(s){const i=s.E/(s.R+s.r),U=s.E-s.r*i;return[[fmt(i,2)+' A','corrente'],[fmt(U*i,1)+' W','potência útil'],[fmt(U/s.E*100,0)+'%','rendimento']]},
 nota:'Mova R e observe o ponto no gráfico: a potência útil é máxima quando R = r, e aí o rendimento é 50%. Com R = 0 (curto-circuito), toda a potência vira calor dentro do gerador.'};

/* ---------- 8. Capacitor ---------- */
S3.capacitor = {nome:'Capacitor de placas: carga e energia', sub:'Mude a área, a distância e a tensão; carregue e dispare o flash', tema:'kirchhoff', serie:SER, tall:true, live:true,
 ctr:[['A','Área das placas',10,400,10,200,' cm²'],['dmm','Distância entre as placas',1,10,.5,2,' mm'],['U','Tensão da bateria',0,300,10,100,' V']],
 init(s){s.ch=0;s.flash=0},
 btns:[['⚡ Carregar',s=>{s.go=1}],['📸 Descarregar (flash)',s=>{if(s.ch>.05){s.flash=s.ch;s.ch=0;s.go=0}}]],
 C(s){return 8.85e-12*s.A*1e-4/(s.dmm*1e-3)},
 step(s,dt){if(s.go)s.ch=Math.min(1,s.ch+dt*.8);s.flash=Math.max(0,s.flash-dt*2)},
 draw(c,W,H,s){const Cp=this.C(s),u=s.U*s.ch,Q=Cp*u,E=Cp*u*u/2,cx=W*.38,cy=H*.4,ph=40+s.A*.35,gap=10+s.dmm*12;
  if(s.flash>0){c.fillStyle='rgba(255,255,230,'+(s.flash*.8)+')';c.fillRect(0,0,W,H)}
  rr(c,cx-gap/2-10,cy-ph/2,10,ph,2,'#d7dee8',2);rr(c,cx+gap/2,cy-ph/2,10,ph,2,'#d7dee8',2);
  const n=Math.round(s.ch*Math.min(10,2+s.U/40));for(let k=0;k<n;k++){const y=cy-ph/2+(k+.5)*ph/n;chg(c,cx-gap/2-5,y,1,5);chg(c,cx+gap/2+5,y,-1,5);if(V().vec&&gap>24)arrow(c,cx-gap/2+3,y,cx+gap/2-3,y,'rgba(255,216,74,.6)',1.5)}
  poly(c,[[cx-gap/2-10,cy],[cx-90,cy],[cx-90,cy+ph/2+50],[cx-20,cy+ph/2+50]]);poly(c,[[cx+gap/2+10,cy],[cx+90,cy],[cx+90,cy+ph/2+50],[cx+20,cy+ph/2+50]]);
  c.save();c.translate(cx,cy+ph/2+50);c.rotate(Math.PI/2);batt(c,0,0,30,'');c.restore();txt(c,s.U+' V',cx,cy+ph/2+84,C.sun,13,true,'center');
  hud(c,W*.62,H*.1,[['C ≈ ε₀·A/d = '+sci(Cp*1e12,1)+' pF',C.ok,14],['carga: '+fmt(s.ch*100,0)+'%','#cfe3f5',13],['Q = C·U = '+sci(Q*1e9,2)+' nC',C.sun,14],['E = C·U²/2 = '+sci(E*1e9,2)+' nJ',C.sun,14],['placas maiores e mais próximas: C maior','#cfe3f5',12]])},
 res(s){const Cp=S3.capacitor.C(s);return[[fmt(Cp*1e12,1)+' pF','capacitância'],[fmt(Cp*s.U*s.ch*1e9,2)+' nC','carga'],[fmt(Cp*Math.pow(s.U*s.ch,2)/2*1e9,2)+' nJ','energia']]},
 nota:'Aumente a área ou aproxime as placas: a capacitância cresce. Dobre a tensão: a carga dobra, mas a energia quadruplica (U²). O flash do celular guarda energia num capacitor e solta de uma vez.'};

/* ---------- 9. Campo magnético de fio e solenoide ---------- */
S3.fio = {nome:'Oersted: o campo da corrente', sub:'Corrente num fio (ou bobina) e as bússolas em volta', tema:'magnetismo', serie:SER, tall:true, live:true,
 ctr:[['modo','Condutor',['Fio reto (visto de cima)','Solenoide (bobina)'],0],['i','Corrente',-20,20,1,10,' A'],['N','Voltas do solenoide',5,40,1,12,'']],
 draw(c,W,H,s){const cx=W/2,cy=H*.44,i=s.i,Bt=2e-5;
  if(s.modo==0){for(let k=1;k<=4;k++){const r=k*Math.min(W,H)*.09;c.beginPath();c.arc(cx,cy,r,0,7);c.strokeStyle='rgba(120,200,255,'+(Math.abs(i)/20*.6+.1)+')';c.lineWidth=2;c.stroke();if(i&&V().vec){const a=s.t*Math.sign(i)*.6+k;const x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),d=Math.sign(i);arrow(c,x,y,x-d*14*Math.sin(a),y+d*14*Math.cos(a),'rgba(120,200,255,.9)',2)}}
   circ(c,cx,cy,16,'#e0a060',2.6);if(i>0){circ(c,cx,cy,4,'#1d2238',0)}else if(i<0){line(c,cx-7,cy-7,cx+7,cy+7,INK,3);line(c,cx+7,cy-7,cx-7,cy+7,INK,3)}
   txt(c,i>0?'corrente saindo da tela (⊙)':i<0?'corrente entrando na tela (⊗)':'sem corrente',cx,cy+38,C.ink,12,true,'center');
   const R0=Math.min(W,H)*.25;for(let k=0;k<8;k++){const a=k*Math.PI/4,x=cx+R0*1.25*Math.cos(a),y=cy+R0*1.25*Math.sin(a),d=Math.hypot(x-cx,y-cy)/(Math.min(W,H)*.09)*.05,B=2e-7*Math.abs(i)/Math.max(.01,d);
    const bx=-Math.sign(i)*Math.sin(a)*B,by=Math.sign(i)*Math.cos(a)*B-Bt,ang=Math.atan2(by,bx);c.save();c.translate(x,y);circ(c,0,0,15,'#f3f7ff',2);c.rotate(ang);c.beginPath();c.moveTo(12,0);c.lineTo(0,4);c.lineTo(0,-4);c.closePath();c.fillStyle='#e14b3b';c.fill();c.beginPath();c.moveTo(-12,0);c.lineTo(0,4);c.lineTo(0,-4);c.closePath();c.fillStyle='#3f6fd8';c.fill();c.restore()}
   const B5=2e-7*Math.abs(i)/.05;hud(c,14,H-104,[['B = μ₀·i / (2π·d)',C.ok,14],['a 5 cm: B = '+sci(B5,2)+' T',C.sun,14],['campo da Terra ≈ 2·10⁻⁵ T (para cima na tela)','#cfe3f5',12],['regra da mão direita: polegar = corrente','#cfe3f5',12]])}
  else{const L=W*.56,x0=cx-L/2,r=H*.13;for(let k=0;k<s.N;k++){const x=x0+k*L/(s.N-1);c.beginPath();c.ellipse(x,cy,6,r,0,0,7);c.strokeStyle='#e0a060';c.lineWidth=2.5;c.stroke()}
   const B=4*Math.PI*1e-7*s.N*Math.abs(i)/.2;if(i){for(let k=-2;k<=2;k++){const y=cy+k*r*.35;line(c,x0-40,y,x0+L+40,y,'rgba(120,200,255,.7)',2);const ph=(s.t*.5*Math.sign(i)%1+1)%1;for(let m=0;m<3;m++){const x=x0-30+((ph+m/3)%1)*(L+60),d=Math.sign(i);arrow(c,x-d*8,y,x+d*8,y,'rgba(120,200,255,.95)',2)}}
    const nl=i>0?['S','N']:['N','S'];txt(c,nl[0],x0-60,cy+6,nl[0]=='N'?C.coral:C.blue,20,true,'center');txt(c,nl[1],x0+L+60,cy+6,nl[1]=='N'?C.coral:C.blue,20,true,'center')}
   hud(c,14,H-90,[['B = μ₀·N·i / L (L = 20 cm)',C.ok,14],['B = '+sci(B,2)+' T',C.sun,15],['por fora, parece um ímã em barra','#cfe3f5',12]])}},
 res(s){return s.modo==0?[[sci(2e-7*Math.abs(s.i)/.05,2)+' T','campo a 5 cm do fio']]:[[sci(4*Math.PI*1e-7*s.N*Math.abs(s.i)/.2,2)+' T','campo dentro da bobina']]},
 nota:'Zere a corrente: as bússolas apontam todas para o norte (o campo da Terra). Ligue a corrente e elas giram em volta do fio, como Oersted viu em 1820. Inverta a corrente e o sentido das linhas inverte.'};

/* ---------- 10. Força magnética sobre carga ---------- */
S3.lorentz = {nome:'Carga num campo magnético: MCU', sub:'Lance a partícula e veja a força magnética curvar a trajetória', tema:'forcamag', serie:SER, tall:true, live:true,
 ctr:[['q','Sinal da carga',['Positiva (próton)','Negativa (elétron)'],0],['v','Velocidade',1,10,.5,5,' ×10⁵ m/s'],['B','Campo (entrando na tela ⊗)',.1,1,.05,.4,' T'],['m','Massa (em massas do próton)',1,4,1,1,'']],
 init(s){s.tr=[];s.p=null},
 btns:[['🚀 Lançar',s=>{s.tr=[];s.p={x:.08,y:.5,a:0,on:1}}]],
 step(s,dt){if(!s.p||!s.p.on)return;const R=this.Rpx(s),sg=s.q==0?1:-1,w=(s.v*30)/R;for(let k=0;k<4;k++){const h=dt/4;s.p.a+=sg*w*h;s.p.x+=Math.cos(s.p.a)*s.v*30*h/s.W;s.p.y-=Math.sin(s.p.a)*s.v*30*h/s.H;s.tr.push([s.p.x,s.p.y])}if(s.tr.length>3000)s.tr.shift();if(s.p.x<-.1||s.p.x>1.1||s.p.y<-.1||s.p.y>1.1)s.p.on=0},
 Rreal(s){return 1.67e-27*s.m*s.v*1e5/(1.6e-19*s.B)},
 Rpx(s){return this.Rreal(s)*2400},
 draw(c,W,H,s){s.W=W;s.H=H;const x0=W*.2;c.fillStyle='rgba(120,200,255,.06)';c.fillRect(x0,0,W-x0,H);for(let x=x0+20;x<W;x+=40)for(let y=20;y<H;y+=40){line(c,x-5,y-5,x+5,y+5,'rgba(120,200,255,.5)',2);line(c,x+5,y-5,x-5,y+5,'rgba(120,200,255,.5)',2)}
  txt(c,'B (⊗)',x0+8,18,'#9fd3ff',13);
  if(s.tr.length>1){c.beginPath();s.tr.forEach((p,i)=>i?c.lineTo(p[0]*W,p[1]*H):c.moveTo(p[0]*W,p[1]*H));c.strokeStyle='rgba(255,216,74,.7)';c.lineWidth=2.5;c.stroke()}
  if(s.p){const x=s.p.x*W,y=s.p.y*H;chg(c,x,y,s.q==0?1:-1,9);if(x>x0){const vx=Math.cos(s.p.a),vy=-Math.sin(s.p.a);arrow(c,x,y,x+vx*36,y+vy*36,'#7dffa8',3,'v');const sg=s.q==0?1:-1;arrow(c,x,y,x-sg*vy*36,y+sg*vx*36,C.coral,3,'F')}}
  else txt(c,'aperte “Lançar”',W*.08,H*.5-20,C.mute,13);
  // a força só age dentro do campo: antes de x0 a partícula segue reta
  const R=this.Rreal(s),T=2*Math.PI*1.67e-27*s.m/(1.6e-19*s.B);
  hud(c,14,H-108,[['F = |q|·v·B (v ⊥ B)',C.ok,14],['R = m·v / (|q|·B) = '+fmt(R*100,2)+' cm',C.sun,14],['T = 2π·m / (|q|·B) = '+sci(T,2)+' s','#cfe3f5',13],['a força não muda o módulo de v','#cfe3f5',12]])},
 res(s){return[[fmt(S3.lorentz.Rreal(s)*100,2)+' cm','raio da trajetória'],[s.q==0?'anti-horário':'horário','sentido do giro']]},
 nota:'A força (vermelha) é sempre perpendicular à velocidade (verde): a partícula faz um círculo. Dobre a velocidade e o raio dobra; dobre o campo e o raio cai pela metade. Troque o sinal da carga e o giro inverte.'};
// a partícula só curva dentro do campo
{const st=S3.lorentz.step;S3.lorentz.step=function(s,dt){if(s.p&&s.p.on&&s.W&&s.p.x*s.W<s.W*.2){s.p.x+=s.v*30*dt/s.W;s.tr.push([s.p.x,s.p.y]);return}st.call(this,s,dt)}}

/* ---------- 11. Indução eletromagnética ---------- */
S3.inducao = {nome:'Indução: ímã, bobina e gerador', sub:'Arraste o ímã para dentro e para fora da bobina; ou gire o gerador', tema:'inducao', serie:SER, tall:true, live:true,
 ctr:[['modo','Experiência',['Ímã e bobina (arraste o ímã)','Gerador (bobina girando)'],0],['N','Voltas da bobina',5,40,5,20,''],['f','Rotação do gerador',0,5,.5,1,' voltas/s']],
 init(s){if(s.mx==null){s.mx=.15;s.emf=0;s.hist=[];s.ang=0}},
 flux(x){const d=(x-.55)/.12;return Math.exp(-d*d)}, // fluxo (0..1) conforme a posição do ímã
 pointer(ev,x,y,s,W,H){if(s.modo!=0)return false;if(ev==='down'){if(Math.abs(x-s.mx*W)<70&&Math.abs(y-H*.36)<40){s.drag=1;return true}return false}if(!s.drag)return false;if(ev==='up'){s.drag=0;return true}s.mx=clamp(x/W,.08,.95);return true},
 step(s,dt){if(!dt)return;if(s.modo==0){const f=this.flux(s.mx),e=-(f-(s.pf==null?f:s.pf))/dt*s.N*.02;s.pf=f;s.emf+=(e-s.emf)*Math.min(1,dt*12)}else{s.ang+=s.f*2*Math.PI*dt;s.emf=s.N*.05*s.f*Math.sin(s.ang)*2*Math.PI}s.hist.push(s.emf);if(s.hist.length>240)s.hist.shift()},
 draw(c,W,H,s){const cy=H*.36,e=s.emf;
  if(s.modo==0){const bx=W*.55,r=H*.12;for(let k=0;k<Math.min(s.N,20);k++){const x=bx-60+k*120/Math.min(s.N,20);c.beginPath();c.ellipse(x,cy,7,r,0,0,7);c.strokeStyle='#e0a060';c.lineWidth=2.5;c.stroke()}
   const mx=s.mx*W;c.save();c.translate(mx,cy);rr(c,-60,-18,60,36,4,'#e14b3b',2.4);rr(c,0,-18,60,36,4,'#3f6fd8',2.4);txt(c,'S',-30,6,'#fff',16,true,'center');txt(c,'N',30,6,'#fff',16,true,'center');c.restore();
   if(Math.abs(e)>.05){const face=e<0?'N':'S';txt(c,face,bx-82,cy-r-8,face=='N'?C.coral:C.blue,18,true,'center');txt(c,'face da bobina vira '+face+' (Lenz)',bx,cy+r+24,C.ink,12,true,'center')}else txt(c,'arraste o ímã',mx,cy-30,C.mute,12,true,'center')}
  else{const cx=W*.35,R=H*.16;rr(c,cx-R-50,cy-R,34,2*R,6,'#e14b3b',2.4);rr(c,cx+R+16,cy-R,34,2*R,6,'#3f6fd8',2.4);txt(c,'N',cx-R-33,cy+6,'#fff',16,true,'center');txt(c,'S',cx+R+33,cy+6,'#fff',16,true,'center');
   c.save();c.translate(cx,cy);c.scale(Math.cos(s.ang),1);rr(c,-R*.8,-R*.8,R*1.6,R*1.6,8,null,4);c.restore();line(c,cx,cy-R*.8,cx,cy-R-30,'#cfd8e3',3);txt(c,'a bobina gira entre os polos',cx,cy+R+28,C.ink,12,true,'center')}
  // galvanômetro e lâmpada
  const gx=W*.84,gy=cy,gR=46;circ(c,gx,gy,gR,'#f3f7ff',2.6);const a=clamp(e/3,-1,1)*1.1;line(c,gx,gy+gR*.6,gx+Math.sin(a)*gR*.85,gy+gR*.6-Math.cos(a)*gR*.85,'#e14b3b',3);txt(c,'0',gx,gy-gR+16,INK,11,true,'center');txt(c,'galvanômetro',gx,gy+gR+16,C.mute,11,true,'center');
  // gráfico da fem
  const px=W*.06,py=H*.66,pw=W*.88,ph=H*.26;line(c,px,py+ph/2,px+pw,py+ph/2,C.mute,1);c.beginPath();s.hist.forEach((v,k)=>{const X=px+k/240*pw,Y=py+ph/2-clamp(v/4,-1,1)*ph/2;k?c.lineTo(X,Y):c.moveTo(X,Y)});c.strokeStyle=C.sun;c.lineWidth=2.5;c.stroke();txt(c,'fem induzida × tempo',px+6,py+12,C.mute,12);
  hud(c,14,14,[['ε = −N·ΔΦ/Δt',C.ok,14],['fem agora: '+fmt(e,2)+' V',C.sun,14],[s.modo==0?'ímã parado → fem zero':'corrente alternada','#cfe3f5',12]])},
 res(s){return[[fmt(s.emf,2)+' V','fem induzida agora'],[s.N+' voltas','bobina']]},
 nota:'Com o ímã parado não há corrente, mesmo dentro da bobina. Mexa rápido e a agulha salta mais; inverta o movimento e ela vai para o outro lado. No modo gerador, a fem sobe e desce sem parar: é a corrente alternada das usinas e das eólicas do RN.'};

return S3;
};
