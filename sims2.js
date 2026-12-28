/* Simuladores da 2ª série. As funções de desenho (txt, ink, arrow, hud, line, dot, blob, C, fmt, INK)
   são do livro (index.html) e só são usadas quando o simulador é desenhado. */
window.mkSims2 = function (LBK) {
const S2 = {};
const {txt,ink,arrow,hud,line,dot,blob,fmt,INK,cloud,C,person} = LBK;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
function rr(c, x, y, w, h, r, fill, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } ink(c, lw || 2.4); }
function axes(c, x, y, w, h, xl, yl) {
  c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.stroke();
  c.fillStyle = C.mute; c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x - 5, y + 4); c.lineTo(x + 5, y + 4); c.fill();
  c.beginPath(); c.moveTo(x + w + 6, y + h); c.lineTo(x + w - 4, y + h - 5); c.lineTo(x + w - 4, y + h + 5); c.fill();
  txt(c, yl, x + 8, y + 4, C.mute, 12); txt(c, xl, x + w - 4, y + h + 18, C.mute, 12, true, 'right');
}
function flame(c, x, y, s, t) {
  const f = 1 + .12 * Math.sin(t * 17) + .08 * Math.sin(t * 29);
  c.beginPath(); c.moveTo(x, y - 34 * s * f); c.bezierCurveTo(x + 16 * s, y - 16 * s, x + 14 * s, y, x, y); c.bezierCurveTo(x - 14 * s, y, x - 16 * s, y - 16 * s, x, y - 34 * s * f);
  c.fillStyle = '#ff7a2f'; c.fill(); ink(c, 2);
  c.beginPath(); c.moveTo(x, y - 20 * s * f); c.bezierCurveTo(x + 8 * s, y - 9 * s, x + 7 * s, y, x, y); c.bezierCurveTo(x - 7 * s, y, x - 8 * s, y - 9 * s, x, y - 20 * s * f); c.fillStyle = '#ffd84a'; c.fill();
}
function sparks(c, x, y, w, t, n, col, up, sz) { // partículas leves, sem estado: sobem (up>0) ou descem
  for (let i = 0; i < n; i++) {
    const r = Math.sin(i * 91.7) * .5 + .5, ph = (t * (.35 + r * .3) + i / n) % 1, dx = Math.sin(t * 1.3 + i * 2.1) * 6;
    c.globalAlpha = Math.sin(ph * Math.PI) * .85; c.fillStyle = col;
    c.beginPath(); c.arc(x + (r - .5) * w + dx, y - up * ph, (sz || 2.4) * (1 - ph * .4), 0, 7); c.fill();
  }
  c.globalAlpha = 1;
}
function steam(c, x, y, w, t, k) { // vapor subindo (k = 0..1 intensidade)
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const ph = (t * .45 + i / 3) % 1; c.globalAlpha = (1 - ph) * .7 * k; cloud(c, x - w / 3 + i * w / 3 + Math.sin(t + i) * 5, y - ph * 50, .3 + ph * .35); }
  c.globalAlpha = 1;
}
function tempCol(T) { // °C → cor
  const k = clamp((T + 20) / 140, 0, 1);
  const a = [63, 160, 255], b = [255, 205, 70], d = [255, 80, 60];
  const m = k < .5 ? a.map((v, i) => lerp(v, b[i], k * 2)) : b.map((v, i) => lerp(v, d[i], (k - .5) * 2));
  return 'rgb(' + m.map(Math.round).join(',') + ')';
}
function thermo(c, x, y, h, frac, col, lab) { // termômetro vertical simples
  rr(c, x - 7, y, 14, h, 7, '#fffaf0', 2);
  c.beginPath(); c.arc(x, y + h + 6, 11, 0, 7); c.fillStyle = col; c.fill(); ink(c, 2);
  const hh = clamp(frac, 0, 1) * (h - 10); c.fillStyle = col; c.beginPath(); c.roundRect(x - 3.5, y + h - hh - 2, 7, hh + 8, 3); c.fill();
  if (lab) txt(c, lab, x, y - 8, C.ink, 13, true, 'center');
}

/* ---------- 1. Três termômetros ---------- */
S2.termometro = {nome:'Celsius, Fahrenheit e Kelvin', sub:'Arraste a coluna (ou use o controle) e compare as três escalas', tema:'termometria', serie:'2ª série', tall:true, live:true,
 ctr:[['T','Temperatura',-100,150,1,30,'°C']],
 btns:[['🧊 Gelo fundindo',s=>{s.T=0}],['🤒 Febre',s=>{s.T=39}],['♨ Água fervendo',s=>{s.T=100}],['💉 Vacina',s=>{s.T=-70}]],
 init(s){s.Tv=s.T},
 step(s,dt){s.Tv=s.Tv==null?s.T:s.Tv+(s.T-s.Tv)*Math.min(1,dt*6)},
 geo(W,H){const top=60,bot=H-104,cols=W<440?[W*.2,W*.5,W*.8]:[W*.14,W*.33,W*.52];return{top,bot,cols}},
 y(T,g){return g.bot-(T+100)/250*(g.bot-g.top)},
 pointer(ev,x,y,s,W,H){const g=this.geo(W,H);if(ev==='down'){if(y<g.top-20||y>g.bot+20)return false;s.drag=1}if(!s.drag)return false;if(ev==='up'){s.drag=0;return true}
  s.T=Math.round(clamp(-100+(g.bot-y)/(g.bot-g.top)*250,-100,150));return true},
 draw(c,W,H,s){const g=this.geo(W,H),T=s.Tv==null?s.T:s.Tv,F=T*9/5+32,K=T+273,yv=this.y(T,g),col='#ff4d3d';
  const sc=[['°C',v=>v,[[0,'0'],[100,'100'],[-100,'−100'],[150,'150'],[50,'50'],[-50,'−50']]],['°F',v=>(v-32)*5/9,[[32,'32'],[212,'212'],[-148,'−148'],[302,'302'],[122,'122'],[-58,'−58']]],['K',v=>v-273,[[273,'273'],[373,'373'],[173,'173'],[423,'423'],[323,'323'],[223,'223']]]];
  // pontos fixos
  [[0,'gelo fundindo'],[100,'água fervendo']].forEach(([v,l])=>{const yy=this.y(v,g);line(c,g.cols[0]-40,yy,g.cols[2]+40,yy,'rgba(255,255,255,.22)',1.5,[6,6]);txt(c,l,g.cols[2]+44,yy-6,C.mute,11)});
  {const yy=this.y(-273,g);}
  sc.forEach(([u,toC,ticks],i)=>{const x=g.cols[i];rr(c,x-13,g.top-14,26,g.bot-g.top+28,13,'#f3f7ff',2.6);
   c.beginPath();c.arc(x,g.bot+30,20,0,7);c.fillStyle=col;c.fill();ink(c,2.6);
   c.fillStyle=col;c.beginPath();c.roundRect(x-6,yv,12,g.bot+16-yv,5);c.fill();
   ticks.forEach(([v,l])=>{const yy=this.y(toC(v),g);if(yy<g.top-10||yy>g.bot+10)return;line(c,x+13,yy,x+22,yy,C.ink,2);txt(c,l,x+26,yy+4,C.ink,12,false)});
   txt(c,u,x,g.top-26,C.sun,18,true,'center')});
  line(c,g.cols[0]-30,yv,g.cols[2]+30,yv,C.coral,2.5);
  const vals=[fmt(T,1)+' °C',fmt(F,1)+' °F',fmt(K,1)+' K'];
  vals.forEach((v,i)=>{const x=g.cols[i];c.font='bold 15px Atkinson Hyperlegible,sans-serif';const w=c.measureText(v).width+14;c.fillStyle='rgba(5,12,22,.88)';c.beginPath();c.roundRect(x-w/2,g.bot+58,w,24,8);c.fill();txt(c,v,x,g.bot+75,C.sun,15,true,'center')});
  if(W>=440&&LBK.VIEW().val){hud(c,g.cols[2]+62,g.top+150,[['A mesma altura nas três:',C.mute,12],['T(C)/5 = (T(F) − 32)/9',C.ok,14],['= (T(K) − 273)/5',C.ok,14],['',C.mute,4],['C ÷ 5 = '+fmt(T/5,2),'#cfe3f5',13],['(F − 32) ÷ 9 = '+fmt((F-32)/9,2),'#cfe3f5',13],['(K − 273) ÷ 5 = '+fmt((K-273)/5,2),'#cfe3f5',13]])}},
 res:s=>[[fmt(s.T*9/5+32,1)+' °F','Fahrenheit'],[fmt(s.T+273,0)+' K','Kelvin'],[fmt(s.T/5,1),'T(C) ÷ 5 (igual nas três)']],
 nota:'Arraste a coluna vermelha. As três colunas ficam sempre na mesma altura: elas medem a mesma coisa, só mudam os números da régua. Repare que −40 °C = −40 °F e que não existe kelvin negativo.'};

/* ---------- 2. Dilatação ---------- */
const MAT=[['Aço',1.2e-5,'#9fb3c8'],['Alumínio',2.3e-5,'#d8dee6'],['Latão',2.0e-5,'#e8c35a']];
S2.dilatacao = {nome:'Dilatação: barra, lâmina e chapa', sub:'Aqueça e veja crescer (exagerado para dar para ver)', tema:'dilatacao', serie:'2ª série', tall:true, live:true,
 ctr:[['modo','O que aquecer',['Barra','Lâmina bimetálica','Chapa com furo'],0],['mat','Material',['Aço','Alumínio','Latão'],0],['dT','Aquecimento ΔT',0,500,10,200,'°C']],
 init(s){s.v=0},step(s,dt){s.v+=(s.dT-s.v)*Math.min(1,dt*3)},
 draw(c,W,H,s){const dT=s.v,m=MAT[s.mat],X=30,gy=H-70,t=s.t;
  // chama
  const fx=W/2;if(dT>5){const n=Math.min(5,1+Math.floor(dT/100));for(let i=0;i<n;i++)flame(c,fx+(i-(n-1)/2)*30,gy+44,.7+dT/900,t+i)}
  rr(c,fx-90,gy+44,180,12,4,'#5a6476',2);
  if(s.modo===0){const L0=Math.min(W*.6,420),dL=L0*m[1]*dT,dLr=m[1]*dT,x0=W/2-L0/2,y=gy-40;
   rr(c,x0-26,y-46,26,110,4,'#7a5a3a',2.4);
   c.setLineDash([7,6]);c.strokeStyle=C.mute;c.lineWidth=2;c.strokeRect(x0,y,L0,26);c.setLineDash([]);
   rr(c,x0,y,L0+dL*X,26,5,dT>0?lerpCol(m[2],'#ff8a3d',Math.min(1,dT/600)):m[2],2.6);
   if(dL>0){arrow(c,x0+L0,y-18,x0+L0+dL*X,y-18,C.coral,3);txt(c,'ΔL',x0+L0+dL*X/2,y-26,C.coral,14,true,'center')}
   txt(c,'L₀ = 1 m de '+m[0].toLowerCase(),x0,y+52,C.ink,14);
   hud(c,14,14,[['ΔL = L₀·α·ΔT',C.ok,15],['= 1 × '+sci(m[1])+' × '+fmt(dT,0),'#cfe3f5',13],['= '+fmt(dLr*1000,2)+' mm',C.sun,16],['(no desenho, ΔL ampliado '+X+'×)',C.mute,11]])}
  else if(s.modo===1){const L=Math.min(W*.55,380),x0=W/2-L/2,y=gy-110,a1=MAT[2][1],a2=MAT[0][1],th=(a1-a2)*dT*300;
   rr(c,x0-26,y-50,26,120,4,'#7a5a3a',2.4);
   const curv=th/L;
   const pts=[];for(let i=0;i<=40;i++){const sx=i/40*L,th=curv*sx;pts.push([x0+(Math.abs(curv)<1e-6?sx:Math.sin(th)/curv),y+(Math.abs(curv)<1e-6?0:(1-Math.cos(th))/curv),th])}
   const strip=(off,col)=>{c.beginPath();pts.forEach(([x,yy,th],i)=>{const nx=-Math.sin(th),ny=Math.cos(th);const X1=x+nx*off,Y1=yy+ny*off;i?c.lineTo(X1,Y1):c.moveTo(X1,Y1)});for(let i=pts.length-1;i>=0;i--){const[x,yy,th]=pts[i];const nx=-Math.sin(th),ny=Math.cos(th);c.lineTo(x+nx*(off+12),yy+ny*(off+12))}c.closePath();c.fillStyle=col;c.fill();ink(c,2.2)};
   strip(-12,MAT[2][2]);strip(0,MAT[0][2]);
   txt(c,'latão (α maior) em cima',x0,y-62,'#e8c35a',13);txt(c,'aço (α menor) embaixo',x0,y+80,'#9fb3c8',13);
   hud(c,14,14,[['O latão cresce mais:','#cfe3f5',13],['a lâmina curva para o lado','#cfe3f5',13],['do aço (menor α).',C.ok,14],['Contato elétrico abre/fecha',C.mute,12]]);
   const e=pts[40];dot(c,e[0],e[1],4,C.coral);}
  else{const S0=Math.min(W*.34,220),f=1+m[1]*dT*X,Sx=S0*f,cx=W/2,cy=gy-120,r0=S0*.28;
   c.setLineDash([7,6]);c.strokeStyle=C.mute;c.lineWidth=2;c.strokeRect(cx-S0/2,cy-S0/2,S0,S0);c.beginPath();c.arc(cx,cy,r0,0,7);c.stroke();c.setLineDash([]);
   c.beginPath();c.rect(cx-Sx/2,cy-Sx/2,Sx,Sx);c.arc(cx,cy,r0*f,0,7,true);c.fillStyle=dT>0?lerpCol(m[2],'#ff8a3d',Math.min(1,dT/600)):m[2];c.fill('evenodd');c.strokeStyle=INK;c.lineWidth=2.6;c.strokeRect(cx-Sx/2,cy-Sx/2,Sx,Sx);c.beginPath();c.arc(cx,cy,r0*f,0,7);c.stroke();
   const dA=m[1]*2*dT;hud(c,14,14,[['O furo também cresce!',C.sun,14],['ΔA/A₀ = β·ΔT = 2α·ΔT',C.ok,14],['= '+fmt(dA*100,3)+' %','#cfe3f5',13],['(desenho ampliado)',C.mute,11]])}},
 res:s=>{const m=MAT[s.mat];return[[m[0],'material'],[sci(m[1])+' °C⁻¹','α (linear)'],[fmt(m[1]*s.dT*1000,2)+' mm','ΔL de 1 m']]},
 nota:'Na barra, o crescimento real é de milímetros: o desenho exagera. Na lâmina, o latão dilata mais que o aço e ela se curva. Na chapa, repare que o furo aumenta junto, como se fosse feito do mesmo metal.'};
function lerpCol(a,b,k){const p=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};const A=p(a),B=p(b);return 'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],k))).join(',')+')'}
function sci(x){const e=Math.floor(Math.log10(x)),m=x/Math.pow(10,e);return fmt(m,1)+'·10'+String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}

/* ---------- 3. Calorímetro: mistura de água ---------- */
S2.calorimetro = {nome:'Calorímetro: misture água quente e fria', sub:'Quem cede, quem recebe e onde as temperaturas se encontram', tema:'calorimetria', serie:'2ª série', tall:true,
 ctr:[['m1','Massa de água quente',50,500,10,200,'g'],['T1','Temperatura da quente',40,100,1,80,'°C'],['m2','Massa de água fria',50,500,10,300,'g'],['T2','Temperatura da fria',0,39,1,20,'°C']],
 init(s){s.Ta=s.T1;s.Tb=s.T2;s.hist=[];s.ht=0},
 step(s,dt){const Te=(s.m1*s.T1+s.m2*s.T2)/(s.m1+s.m2),k=Math.exp(-s.t*.55);s.Ta=Te+(s.T1-Te)*k;s.Tb=Te+(s.T2-Te)*k;s.ht+=dt;if(s.ht>.08){s.ht=0;if(s.hist.length<200&&s.t<14)s.hist.push([s.t,s.Ta,s.Tb])}},
 draw(c,W,H,s){const n=W<560,Te=(s.m1*s.T1+s.m2*s.T2)/(s.m1+s.m2),Ta=s.Ta??s.T1,Tb=s.Tb??s.T2,t=s.t;
  const bw=n?W-40:W*.46,bx=20,by=70,bh=n?H*.38:H-210;
  // caixa de isopor
  rr(c,bx-12,by-12,bw+24,bh+24,14,'#f2f2ea',3);txt(c,'isopor (isolado)',bx,by-20,C.mute,12);
  const wa=bw*s.m1/(s.m1+s.m2);
  rr(c,bx,by,wa,bh,6,tempCol(Ta),2.4);rr(c,bx+wa,by,bw-wa,bh,6,tempCol(Tb),2.4);
  c.fillStyle='#b98b4a';c.fillRect(bx+wa-3,by,6,bh);ink(c,1);
  steam(c,bx+wa*.5,by-26,Math.min(wa,120),t,clamp((Ta-40)/50,0,1));
  thermo(c,bx+wa*.5,by+14,bh*.5,(Ta)/100,'#ff5040');thermo(c,bx+wa+(bw-wa)*.5,by+14,bh*.5,(Tb)/100,'#ff5040');
  txt(c,fmt(Ta,1)+' °C',bx+wa*.5,by+bh-14,INK,15,true,'center');txt(c,fmt(Tb,1)+' °C',bx+wa+(bw-wa)*.5,by+bh-14,INK,15,true,'center');
  // calor fluindo
  const fl=Math.abs(Ta-Tb);if(fl>.5&&LBK.VIEW().vec){for(let i=0;i<3;i++){const ph=((t*1.2+i/3)%1);const xx=bx+wa-30+60*ph,yy=by+bh*.25+i*bh*.22;arrow(c,xx-14,yy,xx+14,yy,'rgba(255,120,60,'+(Math.min(1,fl/20)).toFixed(2)+')',4)}txt(c,'calor',bx+wa,by+bh*.2-6,C.coral,13,true,'center')}
  // gráfico
  const gx=n?40:W*.56,gy=n?by+bh+50:by,gw=n?W-70:W*.4,gh=n?H-gy-40:bh-20;axes(c,gx,gy,gw,gh,'tempo','T (°C)');
  const X=tt=>gx+tt/14*gw,Y=v=>gy+gh-v/100*gh;line(c,gx,Y(Te),gx+gw,Y(Te),C.ok,1.5,[5,5]);txt(c,'equilíbrio '+fmt(Te,1)+' °C',gx+gw,Y(Te)-6,C.ok,12,true,'right');
  [[1,'#ff6b5a'],[2,'#3fa0ff']].forEach(([j,col])=>{c.strokeStyle=col;c.lineWidth=3;c.beginPath();s.hist.forEach((p,i)=>i?c.lineTo(X(p[0]),Y(p[j])):c.moveTo(X(p[0]),Y(p[j])));c.stroke()});
  if(!n)hud(c,bx,by+bh+26,[['Q cedido (quente) = '+fmt(-s.m1*(s.T1-Te),0)+' cal',C.coral,13],['Q recebido (fria) = +'+fmt(s.m2*(Te-s.T2),0)+' cal',C.blue,13],['soma = 0 ✓',C.ok,14]])},
 res:s=>{const Te=(s.m1*s.T1+s.m2*s.T2)/(s.m1+s.m2);return[[fmt(Te,1)+' °C','temperatura de equilíbrio'],[fmt(s.m1*(s.T1-Te),0)+' cal','calor trocado'],['m₁T₁+m₂T₂ / (m₁+m₂)','média ponderada']]},
 nota:'O calor passa da água quente para a fria até as temperaturas se igualarem. A final fica mais perto da temperatura de quem tem mais massa. O calor que uma cede é exatamente o que a outra recebe.'};

/* ---------- 4. Curva de aquecimento ---------- */
S2.aquecimento = {nome:'Do gelo ao vapor: curva de aquecimento', sub:'Gelo a −20 °C no fogo: veja os patamares das mudanças de fase', tema:'fases', serie:'2ª série', tall:true,
 ctr:[['m','Massa',50,500,10,100,'g'],['P','Potência do fogo',50,600,10,300,'cal/s'],['pr','Pressão',['Nível do mar','Panela de pressão','Alto da serra'],0]],
 init(s){s.Q=0},
 step(s,dt){s.Q+=s.P*dt*3;const tot=this.tot(s);if(s.Q>tot)s.Q=tot},
 Teb(s){return[100,120,96][s.pr]},
 tot(s){const m=s.m;return m*.5*20+m*80+m*this.Teb(s)+m*(this.Teb(s)===120?540-20:540)*1+m*.48*30},
 st(s){const m=s.m,Tb=this.Teb(s),Lv=540,q=[m*.5*20,m*80,m*Tb,m*Lv,m*.48*30];let Q=s.Q,T=-20,ph='sólido (gelo)',f=0;
  if(Q<q[0]){T=-20+Q/(m*.5)}else if((Q-=q[0])<q[1]){T=0;f=Q/q[1];ph='fusão'}else if((Q-=q[1])<q[2]){T=Q/m;f=1;ph='líquido'}else if((Q-=q[2])<q[3]){T=Tb;f=1+Q/q[3];ph='vaporização'}else{Q-=q[3];T=Tb+Q/(m*.48);f=2;ph='vapor'}return{T,f,ph,q,Tb}},
 draw(c,W,H,s){const n=W<560,S=this.st(s),t=s.t;
  const px=n?W/2:W*.22,py=n?H*.36:H*.62;
  // fogo e panela
  flame(c,px-20,py+60,1,t);flame(c,px+20,py+60,1,t+1);rr(c,px-70,py+58,140,10,3,'#5a6476',2);
  if(s.pr===1){rr(c,px-58,py-80,116,20,8,'#c8ccd4',2.4);rr(c,px-6,py-100,12,22,3,'#555',2)}
  c.beginPath();c.moveTo(px-60,py-60);c.lineTo(px-55,py+50);c.lineTo(px+55,py+50);c.lineTo(px+60,py-60);c.closePath();c.fillStyle='#c8ccd4';c.fill();ink(c,2.6);
  const lvl=py+48-60*Math.min(1,Math.max(.2,S.f<=1?.6:(2-S.f)*.6+.02));
  if(S.f<1){const k=1-S.f;// cubos de gelo
   if(S.f>0){c.fillStyle='rgba(90,170,255,.55)';c.fillRect(px-54,py+48-60*.6*S.f,108,60*.6*S.f)}
   for(let i=0;i<4;i++){const sz=22*Math.sqrt(k)+2;rr(c,px-46+i*24,py+40-sz-(i%2)*10,sz,sz,4,'#e4f6ff',2)}}
  else{c.fillStyle='rgba(90,170,255,.6)';c.fillRect(px-54,lvl,108,py+48-lvl);if(S.ph==='vaporização'||S.T>85){for(let i=0;i<8;i++){const ph=(t*1.5+i*.13)%1;dot(c,px-44+((i*37)%90),py+44-ph*(py+44-lvl),2.5+ph*2,'rgba(255,255,255,.8)')}}
   if(S.ph==='vaporização'||S.ph==='vapor'){for(let i=0;i<3;i++){const ph=(t*.6+i/3)%1;c.globalAlpha=1-ph;cloud(c,px-20+i*20,py-70-ph*60,.5+ph*.4);c.globalAlpha=1}}}
  thermo(c,px+80,py-70,110,(S.T+20)/160,tempCol(S.T),'');txt(c,fmt(S.T,1)+' °C',px+80,py-82,C.sun,15,true,'center');
  txt(c,S.ph,px,py+92,C.sun,16,true,'center');
  // gráfico
  const tot=this.tot(s),gx=n?40:W*.45,gy=n?H*.6:60,gw=n?W-70:W*.5,gh=n?H*.32:H-140;axes(c,gx,gy,gw,gh,'Q (cal)','T (°C)');
  const X=q=>gx+q/tot*gw,Y=T=>gy+gh-(T+30)/170*gh;line(c,gx,Y(0),gx+gw,Y(0),'rgba(255,255,255,.18)',1,[4,4]);line(c,gx,Y(S.Tb),gx+gw,Y(S.Tb),'rgba(255,255,255,.18)',1,[4,4]);
  txt(c,'0',gx-8,Y(0)+4,C.mute,11,true,'right');txt(c,String(S.Tb),gx-8,Y(S.Tb)+4,C.mute,11,true,'right');
  const q=S.q,pts=[[0,-20],[q[0],0],[q[0]+q[1],0],[q[0]+q[1]+q[2],S.Tb],[q[0]+q[1]+q[2]+q[3],S.Tb],[tot,S.Tb+30]];
  c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=2;c.setLineDash([3,4]);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])));c.stroke();c.setLineDash([]);
  c.strokeStyle=C.coral;c.lineWidth=3.5;c.beginPath();let done=false;pts.forEach((p,i)=>{if(done)return;if(i===0){c.moveTo(X(p[0]),Y(p[1]));return}if(p[0]<=s.Q)c.lineTo(X(p[0]),Y(p[1]));else{c.lineTo(X(s.Q),Y(S.T));done=true}});c.stroke();
  dot(c,X(s.Q),Y(S.T),6,C.sun);
  if(!n&&LBK.VIEW().val){txt(c,'fusão · Q = m·L',X(q[0]+q[1]/2),Y(0)-10,C.ok,12,true,'center');txt(c,'vaporização · Q = m·L',X(q[0]+q[1]+q[2]+q[3]/2),Y(S.Tb)-10,C.ok,12,true,'center');txt(c,'Q = m·c·ΔT',X(q[0]+q[1]+q[2]/2)+10,Y(S.Tb/2),C.blue,12)}},
 res(s){const S=this.st?this.st(s):S2.aquecimento.st(s);return[[fmt(S.T,1)+' °C','temperatura'],[fmt(s.Q,0)+' cal','calor recebido'],[S.ph,'fase agora']]},
 nota:'Nos patamares a temperatura não muda: o calor está desfazendo as ligações entre as moléculas (calor latente). O patamar da vaporização é bem mais longo que o da fusão. Mude a pressão: na panela de pressão a água ferve a 120 °C; no alto da serra, abaixo de 100 °C.'};

/* ---------- 5. Condução (Fourier) ---------- */
const MK=[['Cobre',400,'#e0884a'],['Alumínio',235,'#d8dee6'],['Ferro',80,'#9fb3c8'],['Vidro',0.8,'#bfe6f2'],['Madeira',0.15,'#b07a45'],['Isopor',0.035,'#f4f4f4']];
S2.conducao = {nome:'Condução do calor numa barra', sub:'Lei de Fourier: material, área, comprimento e diferença de temperatura', tema:'propagacao', serie:'2ª série', tall:true, live:true,
 ctr:[['mat','Material',MK.map(m=>m[0]),0],['dT','Diferença de temperatura',0,100,5,80,'°C'],['A','Área da seção',1,10,1,4,'cm²'],['L','Comprimento',10,100,5,40,'cm']],
 init(s){s.P=[];s.acc=0;s.Tb=null},
 heat(s,dt){const N=40,key=s.mat+'|'+s.L+'|'+s.dT;if(!s.Tb||s.hk!==key){if(!s.Tb||s.hk.split('|')[0]!==String(s.mat)||s.hk.split('|')[1]!==String(s.L))s.Tb=new Array(N).fill(0);s.hk=key;s.hacc=0}
  const T=s.Tb,f=clamp((Math.log10(MK[s.mat][1])+1.6)/4.2,.015,1)/Math.pow(s.L/40,2);s.hacc+=dt*f*160;let it=0;while(s.hacc>1&&it<240){s.hacc--;it++;T[0]=s.dT;T[N-1]=0;const o=T.slice();for(let i=1;i<N-1;i++)T[i]=o[i]+.45*(o[i-1]-2*o[i]+o[i+1])}T[0]=s.dT;T[N-1]=0},
 phi(s){const k=MK[s.mat][1];return k*(s.A*1e-4)*s.dT/(s.L*1e-2)},
 step(s,dt){const ph=this.phi(s),rate=clamp(Math.log10(1+ph*100)*4,0,20);s.acc+=rate*dt;while(s.acc>1){s.acc--;s.P.push({x:0,y:Math.random()})}s.P.forEach(p=>p.x+=dt*(.25+rate*.03));s.P=s.P.filter(p=>p.x<1);this.heat(s,dt)},
 draw(c,W,H,s){const m=MK[s.mat],ph=this.phi(s),y=H*.42,bx=W*.18,bw=W*.64*(s.L/100*.7+.3),bh=8+s.A*4,t=s.t;
  // fontes
  rr(c,bx-70,y-70,70,140,12,'#ff6a3d',2.8);txt(c,'quente',bx-35,y-80,C.coral,13,true,'center');txt(c,'T + '+s.dT+'°',bx-35,y+5,INK,14,true,'center');
  rr(c,bx+bw,y-70,70,140,12,'#7cc8ff',2.8);txt(c,'frio',bx+bw+35,y-80,C.blue,13,true,'center');txt(c,'T',bx+bw+35,y+5,INK,14,true,'center');
  if(!s.Tb)S2.conducao.heat(s,0);const TB=s.Tb,NN=TB.length,hc=v=>{const k=clamp(v/100,0,1),st=[[40,70,200],[60,190,255],[80,220,140],[255,215,60],[255,120,40],[230,40,40]],q=k*(st.length-1),i=Math.min(st.length-2,Math.floor(q)),u=q-i;return'rgb('+st[i].map((a,j)=>Math.round(a+(st[i+1][j]-a)*u)).join(',')+')'};
  c.save();c.beginPath();c.roundRect(bx,y-bh/2,bw,bh,4);c.clip();const gr=c.createLinearGradient(bx,0,bx+bw,0);for(let i=0;i<NN;i++)gr.addColorStop(i/(NN-1),hc(TB[i]));c.fillStyle=gr;c.fillRect(bx,y-bh/2,bw,bh);c.globalAlpha=.25;c.fillStyle=m[2];c.fillRect(bx,y-bh/2,bw,bh*.35);c.globalAlpha=1;c.restore();c.beginPath();c.roundRect(bx,y-bh/2,bw,bh,4);ink(c,2.6);
  if(LBK.VIEW().val){const lw=Math.min(180,bw*.8),lx=bx+bw/2-lw/2,ly=y+92;const lg=c.createLinearGradient(lx,0,lx+lw,0);for(let i=0;i<=10;i++)lg.addColorStop(i/10,hc(i*10));c.fillStyle=lg;c.fillRect(lx,ly,lw,8);ink(c,1);txt(c,'+0°',lx-5,ly+8,C.mute,11,true,'right');txt(c,'+100°',lx+lw+5,ly+8,C.mute,11,true,'left');txt(c,'câmera térmica',lx+lw/2,ly+22,C.mute,11,true,'center');
   const mid=TB[Math.floor(NN/2)];}
  c.fillStyle='#ffd84a';s.P.forEach(p=>{c.beginPath();c.arc(bx+p.x*bw,y-bh/2+4+p.y*(bh-8),3,0,7);c.fill()});
  txt(c,m[0]+' · k = '+String(m[1]).replace('.',',')+' W/(m·°C)',bx+bw/2,y+84,C.ink,14,true,'center');
  arrow(c,bx+10,y-bh/2-24,bx+bw-10,y-bh/2-24,C.sun,3);txt(c,'φ',bx+bw/2,y-bh/2-32,C.sun,16,true,'center');
  hud(c,14,Math.max(H-130,y+128),[['🌡 meio da barra: +'+fmt(s.Tb?s.Tb[20]:0,1)+'°','#ffd84a',13],['φ = k·A·ΔT / L',C.ok,15],['= '+String(m[1]).replace('.',',')+' × '+fmt(s.A*1e-4,4)+' × '+s.dT+' / '+fmt(s.L/100,2),'#cfe3f5',12],['= '+(ph>=1?fmt(ph,1):fmt(ph,4))+' W',C.sun,16]])},
 res(s){const ph=S2.conducao.phi(s);return[[(ph>=1?fmt(ph,1):fmt(ph,4))+' W','fluxo de calor φ'],[fmt(ph*60,1)+' J','calor por minuto'],[MK[s.mat][0],'material']]},
 nota:'As cores são como numa câmera térmica: veja o calor avançar pela barra. No cobre ele corre; na madeira e no isopor quase não sai do lugar. Troque o cobre por madeira ou isopor e veja o fluxo despencar: é por isso que cabo de panela é de madeira e caixa térmica é de isopor. Barra mais grossa conduz mais; barra mais comprida, menos.'};

/* ---------- 6. Transformações gasosas no gráfico p × V ---------- */
const PR=['Isobárica','Isotérmica','Isovolumétrica','Adiabática','Ciclo'];
S2.pvgas = {nome:'Transformações gasosas e a 1ª lei', sub:'Êmbolo, gráfico p × V e o balanço Q = W + ΔU (1 mol de gás monoatômico)', tema:'primeiralei', serie:'2ª série', tall:true,
 ctr:[['tp','Transformação',PR,0],['sent','Sentido',['Expansão / horário','Compressão / anti-horário'],0]],
 init(s){s.P=[];for(let i=0;i<40;i++)s.P.push({x:Math.random(),y:Math.random(),a:Math.random()*6.28})},
 path(tp){// retorna função u∈[0,1] → {V,p}
  if(tp===0)return u=>({V:12+24*u,p:2});
  if(tp===1)return u=>{const V=12+24*u;return{V,p:48/V}};
  if(tp===2)return u=>({V:24,p:1+2*u});
  if(tp===3)return u=>{const V=12+24*u;return{V,p:3*Math.pow(12/V,5/3)}};
  return u=>{const q=u*4,k=q-Math.floor(q),i=Math.min(3,Math.floor(q));return[{V:12,p:1+2*k},{V:12+24*k,p:3},{V:36,p:3-2*k},{V:36-24*k,p:1}][i]}},
 bal(tp){// Q, W, ΔU em atm·L para o sentido direto
  if(tp===0)return{W:48,dU:72,Q:120};if(tp===1){const W=48*Math.log(3);return{W,dU:0,Q:W}}
  if(tp===2)return{W:0,dU:72,Q:72};if(tp===3){const p2=3*Math.pow(1/3,5/3),dU=1.5*(p2*36-36);return{W:-dU,dU,Q:0}}
  return{W:48,dU:0,Q:48}},
 draw(c,W,H,s){const n=W<560,tp=s.tp,rev=s.sent===1,f=this.path(tp),dur=tp===4?8:4,ph=(s.t%(dur+1.2))/dur,u0=Math.min(1,ph),u=rev?1-u0:u0,st=f(u),T=st.p*st.V/0.082;
  const B=this.bal(tp),sg=rev?-1:1,bal={W:B.W*sg,dU:B.dU*sg,Q:B.Q*sg};
  // cilindro
  const cx=n?20:24,cy=n?20:60,cw=n?W*.42:W*.3,ch=n?H*.4:H-170,py=cy+ch-(st.V/40)*ch;
  rr(c,cx,cy,cw,ch,6,'rgba(255,255,255,.05)',3);
  c.fillStyle='rgba(63,208,232,.08)';c.fillRect(cx+3,py,cw-6,cy+ch-py);
  const sp=Math.sqrt(T/300);s.P.forEach((p,i)=>{p.a+=.02;const xx=cx+8+((p.x+s.t*.07*sp*(1+i%3))%1)*(cw-16),yy=py+6+((p.y+s.t*.05*sp*(1+i%4)+Math.sin(p.a)*.02)%1)*(cy+ch-py-12);dot(c,xx,yy,3.4,T>600?'#ff7a5a':T>350?'#ffc94a':'#5ac8ff')});
  rr(c,cx+2,py-14,cw-4,14,3,'#e0b070',2.4);rr(c,cx+cw/2-5,py-60,10,46,2,'#cfd8e3',2);
  // calor entrando/saindo neste trecho
  const eps=.01,a=f(Math.max(0,Math.min(1,u-eps))),b=f(Math.max(0,Math.min(1,u+eps)));let dQ=0;{const dV=(b.V-a.V)*(rev?-1:1),dP=(b.p-a.p)*(rev?-1:1),pm=(a.p+b.p)/2;dQ=pm*dV+1.5*((b.p*b.V)-(a.p*a.V))*(rev?-1:1);if(tp===3)dQ=0}
  if(u0<1){if(dQ>1e-4)flame(c,cx+cw/2,cy+ch+40,1.1,s.t);else if(dQ<-1e-4){rr(c,cx+cw/2-28,cy+ch+8,56,26,6,'#cfefff',2.4);txt(c,'gelo',cx+cw/2,cy+ch+26,INK,12,true,'center')}else if(tp===3)txt(c,'isolado: Q = 0',cx+cw/2,cy+ch+28,C.mute,12,true,'center')}
  // gráfico
  const gx=n?40:W*.42,gy=n?H*.52:40,gw=n?W-70:W*.52,gh=n?H*.36:H-130;axes(c,gx,gy,gw,gh,'V (L)','p (atm)');
  const X=V=>gx+V/42*gw,Y=p=>gy+gh-p/3.6*gh;
  [12,24,36].forEach(v=>txt(c,String(v),X(v),gy+gh+16,C.mute,11,true,'center'));[1,2,3].forEach(p=>txt(c,String(p),gx-8,Y(p)+4,C.mute,11,true,'right'));
  // área (trabalho)
  if(tp!==2){c.beginPath();if(tp===4){[0,.25,.5,.75,1].forEach((k,i)=>{const q=f(k);i?c.lineTo(X(q.V),Y(q.p)):c.moveTo(X(q.V),Y(q.p))})}else{const N=40;c.moveTo(X(f(0).V),Y(0));for(let i=0;i<=N;i++){const q=f(i/N);c.lineTo(X(q.V),Y(q.p))}c.lineTo(X(f(1).V),Y(0))}c.closePath();c.fillStyle='rgba(255,201,74,.18)';c.fill()}
  c.strokeStyle=C.coral;c.lineWidth=3;c.beginPath();for(let i=0;i<=60;i++){const q=f(i/60);i?c.lineTo(X(q.V),Y(q.p)):c.moveTo(X(q.V),Y(q.p))}c.stroke();
  // seta de sentido
  {const q1=f(rev?.62:.38),q2=f(rev?.58:.42);arrow(c,X(q1.V),Y(q1.p),X(q2.V),Y(q2.p),C.coral,3)}
  dot(c,X(st.V),Y(st.p),7,C.sun);
  if(tp!==2&&LBK.VIEW().val)txt(c,tp===4?'área = W do ciclo':'área = W',X(24),Y(tp===4?2:0.5),C.sun,13,true,'center');
  const J=v=>fmt(v*101.3,0)+' J';
  hud(c,n?W-190:gx+gw-190,n?14:gy+4,[[PR[tp]+(tp===4?(rev?' (anti-horário)':' (horário)'):(rev?' · compressão':' · expansão')),C.sun,13],['Q = '+J(bal.Q),C.coral,14],['W = '+J(bal.W),C.ok,14],['ΔU = '+J(bal.dU),C.blue,14],['Q = W + ΔU ✓','#cfe3f5',12]]);
  txt(c,'T = '+fmt(T,0)+' K',cx+8,cy+ch-10,C.sun,14)},
 res(s){const B=S2.pvgas.bal(s.tp),sg=s.sent?-1:1,J=v=>fmt(v*sg*101.3,0)+' J';return[[J(B.Q),'calor Q'],[J(B.W),'trabalho W'],[J(B.dU),'ΔU']]},
 nota:'A área amarela é o trabalho. Na isotérmica a temperatura não muda (ΔU = 0) e todo calor vira trabalho; na isovolumétrica não há trabalho (o êmbolo nem se mexe); na adiabática não entra calor, e o gás esfria ao expandir. No ciclo horário o gás funciona como motor.'};

/* ---------- 7. Máquina térmica e geladeira ---------- */
S2.motor = {nome:'Máquina térmica e geladeira', sub:'Fonte quente, fonte fria e o limite de Carnot', tema:'maquinas', serie:'2ª série', tall:true, live:true,
 ctr:[['modo','Funcionando como',['Motor','Geladeira'],0],['T1','Fonte quente',350,1200,10,800,'K'],['T2','Fonte fria',250,340,5,300,'K'],['r','Qualidade da máquina (% de Carnot)',20,100,5,60,'%']],
 draw(c,W,H,s){const n=W<560,eC=1-s.T2/s.T1,ger=s.modo===1,t=s.t;const cx=W/2,top=40,bot=H-50,mid=(top+bot)/2;
  let Q1,Q2,Wk,lab;if(!ger){Q1=1000;Wk=Q1*eC*s.r/100;Q2=Q1-Wk;lab=[['η de Carnot = 1 − T₂/T₁ = '+fmt(eC*100,1)+'%',C.mute,12],['η real = W/Q₁ = '+fmt(Wk/Q1*100,1)+'%',C.sun,15],['Q₁ = W + Q₂',C.ok,13]]}
  else{Q2=1000;const eCar=s.T2/(s.T1-s.T2),e=eCar*s.r/100;Wk=Q2/e;Q1=Q2+Wk;lab=[['eficiência máx = T₂/(T₁ − T₂) = '+fmt(eCar,2),C.mute,12],['e = Q₂/W = '+fmt(e,2),C.sun,15],['Q₁ = W + Q₂',C.ok,13]]}
  const bw=Math.min(W*.5,300);rr(c,cx-bw/2,top,bw,54,12,'#ff6a3d',3);txt(c,'FONTE QUENTE  T₁ = '+s.T1+' K',cx,top+33,INK,15,true,'center');
  sparks(c,cx,top+4,bw*.9,t,10,'#ffb347',26+s.T1/40,2.6);
  rr(c,cx-bw/2,bot-54,bw,54,12,'#7cc8ff',3);sparks(c,cx,bot+20,bw*.9,t,8,'#e8f6ff',-14,2.2);txt(c,'FONTE FRIA  T₂ = '+s.T2+' K',cx,bot-21,INK,15,true,'center');
  // engrenagem
  c.save();c.translate(cx,mid);c.rotate(t*(ger?-1:1)*1.2);c.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283;c.lineTo(Math.cos(a)*44,Math.sin(a)*44);c.lineTo(Math.cos(a+.2)*44,Math.sin(a+.2)*44);c.lineTo(Math.cos(a+.33)*34,Math.sin(a+.33)*34);c.lineTo(Math.cos(a+.6)*34,Math.sin(a+.6)*34)}c.closePath();c.fillStyle='#c8ccd4';c.fill();ink(c,2.6);c.beginPath();c.arc(0,0,10,0,7);c.fillStyle='#6b7385';c.fill();ink(c,2);c.restore();
  const wd=q=>3+q/1000*22;
  const flow=(x1,y1,x2,y2,q,col,lb)=>{c.strokeStyle=col;c.lineWidth=wd(q);c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();const L=Math.hypot(x2-x1,y2-y1);for(let i=0;i<4;i++){const k=((t*.5+i/4)%1);dot(c,x1+(x2-x1)*k,y1+(y2-y1)*k,3,'rgba(255,255,255,.85)')}arrow(c,x1+(x2-x1)*.8,y1+(y2-y1)*.8,x2,y2,col,3);txt(c,lb+' = '+fmt(q,0)+' J',(x1+x2)/2+(Math.abs(x2-x1)>Math.abs(y2-y1)?-30:16),(y1+y2)/2+(Math.abs(x2-x1)>Math.abs(y2-y1)?-18:4),col,14)};
  if(!ger){flow(cx,top+56,cx,mid-46,Q1,'#ff7a45','Q₁');flow(cx,mid+46,cx,bot-56,Q2,'#5ab8ff','Q₂');flow(cx+46,mid,cx+(n?W/2-20:170),mid,Wk,C.ok,'W')}
  else{flow(cx,bot-56,cx,mid+46,Q2,'#5ab8ff','Q₂');flow(cx,mid-46,cx,top+56,Q1,'#ff7a45','Q₁');flow(cx+(n?W/2-20:170),mid,cx+46,mid,Wk,C.ok,'W')}
  hud(c,12,mid-40,lab)},
 res:s=>{const eC=1-s.T2/s.T1;if(s.modo===0){const e=eC*s.r/100;return[[fmt(e*100,1)+'%','rendimento η'],[fmt(eC*100,1)+'%','limite de Carnot'],[fmt(1000*e,0)+' J','trabalho por 1000 J']]}const eCar=s.T2/(s.T1-s.T2),e=eCar*s.r/100;return[[fmt(e,2),'eficiência e'],[fmt(1000/e,0)+' J','trabalho para tirar 1000 J'],[fmt(1000+1000/e,0)+' J','calor jogado fora']]},
 nota:'Como motor, a máquina nunca transforma todo o calor em trabalho: sempre sobra Q₂ para a fonte fria (2ª lei). Aumente T₁ ou diminua T₂ e o limite de Carnot sobe. Como geladeira, ela gasta trabalho para levar calor do frio para o quente.'};

/* ================= ÓPTICA ================= */
function ray(c,x1,y1,x2,y2,col,w,dash){c.save();c.strokeStyle=col;c.lineCap='round';if(!dash){c.globalAlpha=.16;c.lineWidth=(w||2.4)*5;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.globalAlpha=.3;c.lineWidth=(w||2.4)*2.4;c.stroke();c.globalAlpha=1}c.lineWidth=w||2.4;c.setLineDash(dash||[]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore();if(!dash){const mx=(x1+x2)/2,my=(y1+y2)/2,a=Math.atan2(y2-y1,x2-x1);c.fillStyle=col;c.beginPath();c.moveTo(mx+7*Math.cos(a),my+7*Math.sin(a));c.lineTo(mx-5*Math.cos(a)+5*Math.sin(a),my-5*Math.sin(a)-5*Math.cos(a));c.lineTo(mx-5*Math.cos(a)-5*Math.sin(a),my-5*Math.sin(a)+5*Math.cos(a));c.fill()}}
function extend(x1,y1,x2,y2,W,H){// prolonga o segmento até sair da tela
 const dx=x2-x1,dy=y2-y1;let t=1e9;if(dx>0)t=Math.min(t,(W-x1)/dx);if(dx<0)t=Math.min(t,-x1/dx);if(dy>0)t=Math.min(t,(H-y1)/dy);if(dy<0)t=Math.min(t,-y1/dy);if(!isFinite(t)||t>1e8)t=1;return[x1+dx*t,y1+dy*t]}
function seta(c,x,y0,y1,col,dash,lw){c.save();c.setLineDash(dash?[6,5]:[]);line(c,x,y0,x,y1,col,lw||4);c.restore();const d=y1<y0?-1:1;c.fillStyle=col;c.beginPath();c.moveTo(x,y1);c.lineTo(x-7,y1-9*d);c.lineTo(x+7,y1-9*d);c.fill()}
const RC=['#ffd84a','#4be3a0','#ff6b8a'];

/* ---------- Câmara escura e sombras ---------- */
S2.camara = {nome:'Câmara escura e sombras', sub:'A luz em linha reta forma imagens invertidas e sombras', tema:'optica', serie:'2ª série', tall:true, live:true,
 ctr:[['modo','Experimento',['Câmara escura','Sombra e penumbra'],0],['p','Distância do objeto',1,6,0.5,2,'m'],['q','Comprimento da caixa / tamanho da lâmpada',0.2,1.2,0.05,0.8,'m']],
 draw(c,W,H,s){const y0=H*.55;
  if(s.modo===0){const o=1.8,k=Math.min((W-60)/(s.p+s.q+.6),70),xh=30+(s.p+.3)*k,xo=xh-s.p*k,xb=xh+s.q*k,i=o*s.q/s.p;
   const yt=y0-o*k*.5,yb=y0+o*k*.5;
   // objeto: árvore
   c.beginPath();c.rect(xo-4,y0-o*k*.15,8,o*k*.65);c.fillStyle='#8a5a34';c.fill();ink(c,2);blob(c,[[xo,yt+o*k*.18,o*k*.2],[xo-o*k*.13,yt+o*k*.3,o*k*.15],[xo+o*k*.13,yt+o*k*.3,o*k*.15]],'#3fae5a',2);
   line(c,xo-40,yb,xo+40,yb,'#3d6b3d',3);
   // caixa
   rr(c,xh,y0-o*k*.6,xb-xh,o*k*1.2,4,'rgba(52,60,90,.95)',3);line(c,xb-3,y0-o*k*.55,xb-3,y0+o*k*.55,'#f3f0e0',4);c.fillStyle='#000';c.fillRect(xh-3,y0-4,6,8);
   ray(c,xo,yt,xh,y0,RC[0],2.2);ray(c,xh,y0,xb,y0+(y0-yt)*s.q/s.p,RC[0],2.2);
   ray(c,xo,yb,xh,y0,RC[1],2.2);ray(c,xh,y0,xb,y0-(yb-y0)*s.q/s.p,RC[1],2.2);
   // imagem invertida (árvore de cabeça para baixo)
   const ih=i*k;c.save();c.translate(xb-6,y0);c.scale(1,-1);c.globalAlpha=.85;c.fillStyle='#8a5a34';c.fillRect(-3,-ih*.15,6,ih*.65);blob(c,[[0,-ih*.5+ih*.18,ih*.2],[-ih*.13,-ih*.5+ih*.3,ih*.15],[ih*.13,-ih*.5+ih*.3,ih*.15]],'#3fae5a',1.2);c.restore();
   hud(c,12,12,[['o/i = p/p′',C.ok,15],['i = '+fmt(o,1)+' × '+fmt(s.q,2)+' / '+fmt(s.p,1)+' = '+fmt(i*100,0)+' cm',C.sun,14],['imagem invertida',C.mute,12]])}
  else{const k=Math.min((W-80)/(s.p+3.2),60),xl=40,xd=xl+s.p*k,xs=xd+2.5*k,L=s.q*k*1.2,r=.5*k;
   // lâmpada extensa
   rr(c,xl-10,y0-L/2,20,L,8,'#fff3a0',2.4);c.fillStyle='rgba(255,240,150,.08)';c.fillRect(xl,0,W,H);
   // disco opaco
   rr(c,xd-5,y0-r,10,2*r,3,'#555',2.4);line(c,xs,20,xs,H-20,C.mute,3);
   const proj=(ya,yb)=>ya+(yb-ya)*(xs-xl)/(xd-xl);
   const umT=proj(y0-L/2,y0-r),umB=proj(y0+L/2,y0+r),peT=proj(y0+L/2,y0-r),peB=proj(y0-L/2,y0+r);
   c.fillStyle='rgba(80,80,110,.55)';c.fillRect(xs-12,Math.min(peT,umT),12,Math.abs(umT-peT));c.fillRect(xs-12,Math.min(peB,umB),12,Math.abs(umB-peB));
   if(umB>umT){c.fillStyle='#05070d';c.fillRect(xs-12,umT,12,umB-umT)}
   [[y0-L/2,y0-r,RC[0]],[y0+L/2,y0+r,RC[0]],[y0+L/2,y0-r,RC[2]],[y0-L/2,y0+r,RC[2]]].forEach(([a,b,col])=>{const yy=proj(a,b);ray(c,xl,a,xs,yy,col,1.6)});
   txt(c,'sombra',xs+8,(umT+umB)/2+4,C.ink,13);txt(c,'penumbra',xs+8,Math.min(peT,umT)-4,C.mute,12);
   hud(c,12,12,[['Fonte extensa → sombra + penumbra',C.ok,13],['Diminua a lâmpada: a penumbra some',C.mute,12]])}},
 res(s){return s.modo===0?[[fmt(1.8*s.q/s.p*100,0)+' cm','imagem de árvore de 1,8 m'],['invertida','orientação']]:[['fonte extensa','sombra e penumbra']]},
 nota:'Na câmara escura, cada ponto do objeto manda um raio em linha reta pelo furo: a imagem sai invertida. Afaste a árvore e a imagem diminui. Nas sombras, uma lâmpada grande cria a penumbra, região que recebe luz só de parte da lâmpada: é o que acontece nos eclipses.'};

/* ---------- Espelho plano ---------- */
S2.espelhoplano = {nome:'Espelho plano: arraste o objeto e o olho', sub:'Leis da reflexão, imagem simétrica e associação de espelhos', tema:'espelhosplanos', serie:'2ª série', tall:true, live:true,
 ctr:[['modo','Experimento',['Um espelho','Dois espelhos'],0],['ang','Ângulo entre os espelhos',['90°','72°','60°','45°'],0]],
 init(s){if(!s.ob){s.ob={x:.25,y:.35};s.ol={x:.3,y:.75}}},
 pointer(ev,x,y,s,W,H){if(s.modo!==0)return false;if(ev==='down'){const d=(q)=>Math.hypot(q.x*W*.5-x,q.y*H-y);s.dr=d(s.ob)<35?'ob':d(s.ol)<35?'ol':null;return !!s.dr}if(!s.dr)return false;if(ev==='up'){s.dr=null;return true}s[s.dr]={x:clamp(x/(W*.5),.05,.92),y:clamp(y/H,.08,.92)};return true},
 draw(c,W,H,s){if(s.modo===0){const mx=W*.5,o={x:s.ob.x*mx,y:s.ob.y*H},e={x:s.ol.x*mx,y:s.ol.y*H},im={x:2*mx-o.x,y:o.y};
   c.fillStyle='rgba(160,210,255,.12)';c.fillRect(mx,0,W-mx,H);line(c,mx,10,mx,H-10,'#bfe6ff',5);for(let y=20;y<H;y+=18)line(c,mx+3,y,mx+12,y+10,'#7a8aa0',1.5);
   // ponto de reflexão: reta olho → imagem cruza o espelho
   const t=(mx-e.x)/(im.x-e.x),ry=e.y+(im.y-e.y)*t;
   ray(c,o.x,o.y,mx,ry,RC[0],3);ray(c,mx,ry,e.x,e.y,RC[0],3);ray(c,mx,ry,im.x,im.y,'rgba(255,216,74,.6)',2,[6,5]);
   line(c,mx-60,ry,mx+10,ry,C.mute,1.5,[4,4]);
   const ai=Math.atan2(Math.abs(o.y-ry),mx-o.x)*180/Math.PI,ar=Math.atan2(Math.abs(e.y-ry),mx-e.x)*180/Math.PI;
   txt(c,'i = '+fmt(90-ai,0)+'°',mx-62,ry-(o.y<ry?8:-18),C.sun,13);txt(c,'r = '+fmt(90-ar,0)+'°',mx-62,ry+(e.y>ry?20:-8),C.ok,13);
   line(c,o.x,o.y,im.x,im.y,'rgba(255,255,255,.18)',1.5,[3,6]);
   flameObj(c,o.x,o.y,1);c.save();c.globalAlpha=.55;flameObj(c,im.x,im.y,1);c.restore();txt(c,'imagem (virtual)',im.x,im.y+40,C.mute,12,true,'center');
   eye(c,e.x,e.y);txt(c,'arraste a vela e o olho',12,H-12,C.mute,12);
   hud(c,W-180,12,[['distância ao espelho',C.mute,12],['objeto: '+fmt((mx-o.x)/40,1)+' u',C.sun,13],['imagem: '+fmt((im.x-mx)/40,1)+' u',C.sun,13],['i = r sempre',C.ok,13]])}
  else{const A=[90,72,60,45][s.ang],cx=W/2,cy=H*.6,R=Math.min(W,H)*.42,n=360/A-1,a0=-90-A/2;
   const m1=a0*Math.PI/180,m2=(a0+A)*Math.PI/180;[m1,m2].forEach(m=>line(c,cx,cy,cx+Math.cos(m)*R,cy+Math.sin(m)*R,'#bfe6ff',5));
   const th0=(a0+A*.35);const ang=[];for(let k=-6;k<=6;k++){ang.push(2*k*A+th0);ang.push(2*k*A+2*a0-th0+0)}
   const seen=new Set();ang.forEach(a=>{const b=((a%360)+360)%360;const key=Math.round(b*10);if(seen.has(key))return;seen.add(key);const isObj=Math.abs(b-((th0%360)+360)%360)<.5;const x=cx+Math.cos(b*Math.PI/180)*R*.6,y=cy+Math.sin(b*Math.PI/180)*R*.6;c.save();c.globalAlpha=isObj?1:.5;flameObj(c,x,y,.8);c.restore()});
   hud(c,12,12,[['n = 360°/α − 1',C.ok,15],['= 360/'+A+' − 1 = '+n+' imagens',C.sun,15]])}},
 res(s){const A=[90,72,60,45][s.ang];return s.modo===0?[['i = r','lei da reflexão'],['simétrica','imagem']]:[[String(360/A-1),'imagens com '+A+'°']]},
 nota:'Arraste a vela e o olho: o raio sai da vela, bate no espelho e chega ao olho com ângulos iguais. Prolongado para trás, ele parece vir da imagem, que está à mesma distância do espelho que a vela. Com dois espelhos em ângulo, aparecem várias imagens (caleidoscópio).'};
function flameObj(c,x,y,s){rr(c,x-7*s,y,14*s,30*s,3,'#f4f0e0',2);flame(c,x,y+2,.6*s,performance.now()/1000)}
function eye(c,x,y){c.beginPath();c.ellipse(x,y,18,11,0,0,7);c.fillStyle='#fff';c.fill();ink(c,2.4);c.beginPath();c.arc(x+5,y,6,0,7);c.fillStyle='#3a7bd5';c.fill();c.beginPath();c.arc(x+6,y,2.6,0,7);c.fillStyle='#111';c.fill()}

/* ---------- Espelhos esféricos e lentes (traçado de raios) ---------- */
function optico(lente){return{nome:lente?'Lentes: traçado de raios':'Espelhos esféricos: traçado de raios', sub:'Mova o objeto e veja a imagem pelos raios notáveis', tema:lente?'lentes':'espelhosesfericos', serie:'2ª série', tall:true, live:true,
 ctr:[['tp','Tipo',lente?['Convergente','Divergente']:['Côncavo','Convexo'],0],['p','Distância do objeto',4,60,1,30,'cm'],['f','Distância focal (módulo)',5,25,1,10,'cm']],
 draw(c,W,H,s){const f=s.tp===0?s.f:-s.f,p=s.p,pp=Math.abs(p-f)<.05?1e5:1/(1/f-1/p),A=-pp/p,y0=H*.55,o=34;
  const span=lente?Math.max(p,Math.min(Math.abs(pp),70))*2.2:Math.max(p,2*Math.abs(f))+Math.min(Math.abs(pp),60)+10,k=Math.min((W-40)/(lente?span:span+10),12);
  const xv=lente?W*.5:W-60-(pp<0?Math.min(-pp,60)*k:0),X=d=>lente?xv+d*k:xv-d*k;// lente: + para a direita; espelho: + para a esquerda (frente)
  line(c,10,y0,W-10,y0,'rgba(255,255,255,.25)',1.5);
  // elemento óptico
  if(lente){c.beginPath();const h=110;if(s.tp===0){c.moveTo(xv,y0-h);c.quadraticCurveTo(xv+16,y0,xv,y0+h);c.quadraticCurveTo(xv-16,y0,xv,y0-h)}else{c.moveTo(xv-10,y0-h);c.lineTo(xv+10,y0-h);c.quadraticCurveTo(xv+2,y0,xv+10,y0+h);c.lineTo(xv-10,y0+h);c.quadraticCurveTo(xv-2,y0,xv-10,y0-h)}c.fillStyle='rgba(150,220,255,.35)';c.fill();ink(c,2.4,'#bfe6ff')}
  else{const Rp=2*s.f*k*3,h=110,cxm=s.tp===0?xv-Rp:xv+Rp,a=Math.asin(Math.min(1,h/Rp));c.beginPath();if(s.tp===0)c.arc(cxm,y0,Rp,-a,a);else c.arc(cxm,y0,Rp,Math.PI-a,Math.PI+a);c.strokeStyle='#bfe6ff';c.lineWidth=5;c.stroke();for(let i=-5;i<=5;i++){const yy=y0+i*20;line(c,xv+(s.tp===0?4:4),yy,xv+12,yy+8,'#7a8aa0',1.5)}}
  // focos
  const mk=(d,l)=>{const x=X(d);if(x<5||x>W-5)return;dot(c,x,y0,4,C.coral);txt(c,l,x,y0+18,C.coral,12,true,'center')};
  if(lente){mk(-s.f,'F');mk(s.f,'F′');mk(-2*s.f,'A');mk(2*s.f,'A′')}else{mk(s.tp===0?s.f:-s.f,'F');mk(s.tp===0?2*s.f:-2*s.f,'C')}
  dot(c,xv,y0,3,'#fff');
  // objeto
  const xo=lente?X(-p):X(p),yt=y0-o;seta(c,xo,y0,yt,C.sun);
  // imagem
  const real=pp>0,inf=Math.abs(pp)>5e4,xi=lente?X(pp):X(pp),yi=y0+(-A)*(-o)*-1;// altura = A*o
  const hi=A*o;
  // raios
  const out=(hx,hy,tx,ty,col,virt)=>{// raio de saída a partir de (hx,hy) na direção do ponto (tx,ty) ou oposta (virt)
   let dx=tx-hx,dy=ty-hy;if(virt){dx=-dx;dy=-dy}const e=extend(hx,hy,hx+dx,hy+dy,W,H);ray(c,hx,hy,e[0],e[1],col,2.4);if(virt)ray(c,hx,hy,tx,ty,col,1.4,[5,5])};
  if(lente){// 1 paralelo
   ray(c,xo,yt,xv,yt,RC[0]);if(s.tp===0)out(xv,yt,X(s.f),y0,RC[0],false);else out(xv,yt,X(-s.f),y0,RC[0],true);
   // 2 centro
   {const e=extend(xo,yt,xv,y0,W,H);ray(c,xo,yt,xv,y0,RC[1]);ray(c,xv,y0,e[0],e[1],RC[1]);if(!real&&!inf)ray(c,xv,y0,xi,y0-hi,RC[1],1.4,[5,5])}
   // 3 pelo foco objeto → paralelo
   {const fx=s.tp===0?X(-s.f):X(s.f);const m=(y0-yt)/(fx-xo);const hy=yt+m*(xv-xo);if(Math.abs(fx-xo)>2&&Math.abs(hy-y0)<140){ray(c,xo,yt,xv,hy,RC[2]);ray(c,xv,hy,W-10,hy,RC[2]);if(!real&&!inf)ray(c,xv,hy,xi,hy,RC[2],1.4,[5,5]);if(s.tp===1)ray(c,xv,hy,fx,y0,RC[2],1.2,[3,5])}}}
  else{// espelho: frente à esquerda
   ray(c,xo,yt,xv,yt,RC[0]);if(s.tp===0)out(xv,yt,X(s.f),y0,RC[0],false);else out(xv,yt,X(-s.f),y0,RC[0],true);
   {ray(c,xo,yt,xv,y0,RC[1]);const e=extend(xv,y0,xo,2*y0-yt,W,H);ray(c,xv,y0,e[0],e[1],RC[1]);if(!real&&!inf){const e2=[xv+(xv-xo),yt];ray(c,xv,y0,xi,y0-hi,RC[1],1.4,[5,5])}}
   {const cx2=s.tp===0?X(2*s.f):X(-2*s.f),m=(yt-y0)/(xo-cx2),hy=y0+m*(xv-cx2);if(Math.abs(hy-y0)<140&&Math.abs(xo-cx2)>2){ray(c,xo,yt,xv,hy,RC[2]);const e=extend(xv,hy,xo,yt,W,H);ray(c,xv,hy,e[0],e[1],RC[2]);if(!real&&!inf)ray(c,xv,hy,cx2,y0,RC[2],1.2,[3,5])}}}
  if(!inf&&Math.abs(hi)<H)seta(c,xi,y0,y0-hi,real?C.ok:'#9ad8ff',!real,4);
  const car=inf?'imprópria (no infinito)':(real?'real':'virtual')+', '+(A>0?'direita':'invertida')+', '+(Math.abs(A)>1.02?'maior':Math.abs(A)<.98?'menor':'do mesmo tamanho');
  hud(c,12,12,[['1/f = 1/p + 1/p′',C.ok,14],['f = '+fmt(f,0)+' cm · p = '+fmt(p,0)+' cm',C.mute,12],['p′ = '+(inf?'∞':fmt(pp,1)+' cm'),C.sun,15],['A = −p′/p = '+(inf?'—':fmt(A,2)),C.sun,14],[car,'#cfe3f5',13]])},
 res(s){const f=s.tp===0?s.f:-s.f,pp=Math.abs(s.p-f)<.05?Infinity:1/(1/f-1/s.p);return[[isFinite(pp)?fmt(pp,1)+' cm':'∞','p′ (imagem)'],[isFinite(pp)?fmt(-pp/s.p,2):'—','aumento A'],[isFinite(pp)?(pp>0?'real':'virtual'):'imprópria','natureza']]},
 nota:lente?'Raio amarelo: paralelo ao eixo, sai pelo foco. Verde: pelo centro, não desvia. Vermelho: pelo foco, sai paralelo. Onde os raios (ou seus prolongamentos tracejados) se cruzam está a imagem. Coloque o objeto entre o foco e a lente: é a lupa.':'Raio amarelo: paralelo ao eixo, reflete pelo foco. Verde: no vértice, reflete simétrico. Vermelho: pelo centro, volta sobre si. No côncavo, ponha o objeto entre F e o espelho: imagem virtual e maior (espelho de maquiagem). O convexo dá sempre imagem menor.'}}
S2.espelhoesferico=optico(false);S2.lente=optico(true);
/* ---------- Tabela de Snellen: o olho e os óculos ---------- */
S2.snellen = {nome:'Tabela de Snellen: teste de vista e óculos', sub:'Escolha o olho, mude o grau da lente e veja as letras ficarem nítidas', tema:'lentes', serie:'2ª série', tall:true, live:true,
 ctr:[['def','Olho da pessoa',['Míope','Hipermetrope','Normal'],0],['g','Grau do problema',0.5,4,0.25,2,'di'],['L','Lente dos óculos',-5,5,0.25,0,'di'],['dist','Olhando para',['Longe (quadro)','Perto (livro)'],0]],
 E(s){return s.def===0?s.g:s.def===1?-s.g:0},
 foco(s){const V=s.dist===0?-0.17:-4,b=this.E(s)+s.L+V,acc=clamp(-b,0,4);return{e:b+acc,acc}},
 ROWS:['E','F P','T O Z','L P E D','P E C F D','E D F C Z P','F E L O P Z D'],SZ:[1,.62,.46,.36,.28,.22,.17],AC:['20/200','20/100','20/70','20/50','20/40','20/30','20/20'],
 linha(s,hh){const b=Math.abs(this.foco(s).e)*3.2;let k=-1;this.SZ.forEach((z,i)=>{if(b<z*hh*.2)k=i});return k},
 draw(c,W,H,s){const S=S2.snellen,n=W<560,F=S.foco(s),e=F.e,t=s.t;
  // ---- tabela ----
  const cw=n?Math.min(W-40,300):Math.min(W*.42,330),ch=n?H*.5:H-90,cx0=n?(W-cw)/2:W-cw-30,cy0=n?16:40;
  rr(c,cx0,cy0,cw,ch,10,'#fbfaf4',3);const hh=(ch-50)/3.25,blur=Math.abs(e)*3.2,ok=S.linha(s,hh);s._ok=ok;
  let y=cy0+14;c.textAlign='center';
  S.ROWS.forEach((r,i)=>{const fs=S.SZ[i]*hh;y+=fs*1.02+4;c.font=fs.toFixed(1)+'px Georgia,"Times New Roman",serif';
   const draw1=(dx,dy,a)=>{c.globalAlpha=a;c.fillStyle='#1d2238';c.fillText(r,cx0+cw/2+dx,y+dy)};
   if(blur<.5)draw1(0,0,1);else{const N=12;for(let j=0;j<N;j++){const a=j/N*6.283;draw1(Math.cos(a)*blur,Math.sin(a)*blur,.17)}for(let j=0;j<6;j++){const a=j/6*6.283+.5;draw1(Math.cos(a)*blur*.5,Math.sin(a)*blur*.5,.16)}draw1(0,0,.12)}
   c.globalAlpha=1;if(LBK.VIEW().val){c.font='bold 10px Atkinson Hyperlegible,sans-serif';c.fillStyle=i<=ok?'#2a9d5c':'#b0a99a';c.textAlign='right';c.fillText(S.AC[i],cx0+cw-6,y-2);c.textAlign='center'}});
  c.textAlign='left';c.globalAlpha=1;
  // ---- olho e raios ----
  const ex=n?W*.56:W*.3,ey=n?cy0+ch+(H-cy0-ch)/2-6:H*.48,R=n?Math.min(52,(H-cy0-ch)/2-22):Math.min(92,W*.11),xc=ex-R*.78,xr=ex+R*.97,gx=xc-R*.95;
  c.beginPath();c.arc(ex,ey,R,0,7);c.fillStyle='#fffaf0';c.fill();ink(c,2.8);
  c.beginPath();c.arc(ex,ey,R*.93,-.9,.9);c.strokeStyle='#ff8a8a';c.lineWidth=4;c.stroke();if(!n)txt(c,'retina',xr+8,ey-R*.55,'#ff8a8a',12);
  c.beginPath();c.ellipse(xc,ey,R*.13,R*.42,0,0,7);c.fillStyle='rgba(120,200,255,.55)';c.fill();ink(c,2);if(!n)txt(c,'cristalino',xc-28,ey+R*.62,C.mute,12);
  const xf=clamp(xr-e*R*.32,xc+R*.25,xr+R*1.6),srcx=s.dist===0?null:gx-R*1.1;
  [-.32,0,.32].forEach((k,i)=>{const yh=ey+k*R,col=RC[i];let ya=yh,xa=n?6:30;if(srcx!==null){xa=srcx;ya=ey}
   ray(c,xa,ya,xc,yh,col,2);const sl=(ey-yh)/(xf-xc),xe=Math.min(xf,xr),ye=yh+sl*(xe-xc);line(c,xc,yh,xe,ye,col,2);if(xf<xr){line(c,xf,ey,xr,ey+(ey-yh)*(xr-xf)/(xf-xc),col,1.6)}});
  dot(c,xf,ey,4.5,'#fff');
  if(Math.abs(e)>.12){const sp=Math.abs(e)*R*.1;c.strokeStyle='#ffd84a';c.lineWidth=6;c.beginPath();c.moveTo(xr,ey-sp);c.lineTo(xr,ey+sp);c.stroke()}
  if(srcx!==null){txt(c,'📖',srcx-12,ey+6,'#fff',18)}
  // óculos
  if(Math.abs(s.L)>.01){const lh=R*.75,cv=clamp(s.L/5,-1,1)*R*.16;c.beginPath();c.moveTo(gx-7-(cv<0?-cv:0),ey-lh);c.quadraticCurveTo(gx-7-cv*1.6,ey,gx-7-(cv<0?-cv:0),ey+lh);c.lineTo(gx+7+(cv<0?-cv:0),ey+lh);c.quadraticCurveTo(gx+7+cv*1.6,ey,gx+7+(cv<0?-cv:0),ey-lh);c.closePath();c.fillStyle='rgba(180,230,255,.45)';c.fill();ink(c,2.2);
   txt(c,(s.L>0?'+':'')+fmt(s.L,2)+' di',gx,ey-lh-8,s.L<0?C.blue:C.coral,13,true,'center')}
  // situação
  const ttl=Math.abs(e)<.15?'✓ Foco na retina: nítido!':e>0?'Foco ANTES da retina: embaçado':'Foco DEPOIS da retina: embaçado';
  if(n)txt(c,ttl,W/2,H-8,Math.abs(e)<.15?C.ok:C.sun,13,true,'center');
  else hud(c,16,H-118,[[ttl,Math.abs(e)<.15?C.ok:C.sun,15],['erro de foco = '+(e>0?'+':'')+fmt(e,2)+' di','#cfe3f5',13],['esforço do cristalino = '+fmt(F.acc,2)+' di','#cfe3f5',13],[ok>=0?'lê até '+S.AC[ok]:'não lê nem o E grande',C.sun,14]])},
 res(s){const S=S2.snellen,F=S.foco(s),k=S.linha(s,100);return[[k>=0?S.AC[k]:'—','linha que consegue ler'],[(F.e>0?'+':'')+fmt(F.e,2)+' di','erro de foco'],[s.def===2?'nenhuma':((S.E(s)>0?'−':'+')+fmt(Math.abs(S.E(s)),2)+' di'),'óculos ideais (longe)']]},
 nota:'Míope: o olho junta os raios demais e o foco cai antes da retina; a lente divergente (grau negativo) corrige. Hipermetrope: o foco cai depois da retina; para longe o cristalino até compensa com esforço, mas de perto não dá, e a lente convergente (grau positivo) resolve. Teste: míope de −2 di olhando o livro de perto enxerga sem óculos!'};


/* ---------- Refração (Snell) ---------- */
const MEIOS=[['Ar',1],['Água',1.33],['Vidro',1.5],['Diamante',2.42]];
S2.snell = {nome:'Refração: lei de Snell e reflexão total', sub:'Mude os meios e o ângulo; procure o ângulo limite', tema:'refracao', serie:'2ª série', tall:true, live:true,
 ctr:[['m1','Meio de cima',MEIOS.map(m=>m[0]),0],['m2','Meio de baixo',MEIOS.map(m=>m[0]),1],['th','Ângulo de incidência',0,89,1,40,'°']],
 draw(c,W,H,s){const n1=MEIOS[s.m1][1],n2=MEIOS[s.m2][1],y0=H*.5,x0=W*.5,R=Math.min(W,H)*.45,t1=s.th*Math.PI/180,sn=n1*Math.sin(t1)/n2;
  const tint=n=>'rgba(90,170,255,'+(0.05+(n-1)*.18).toFixed(2)+')';c.fillStyle=tint(n1);c.fillRect(0,0,W,y0);c.fillStyle=tint(n2);c.fillRect(0,y0,W,H-y0);line(c,0,y0,W,y0,'#bfe6ff',2.5);
  txt(c,MEIOS[s.m1][0]+' (n = '+fmt(n1,2)+')',12,y0-12,'#cfe3f5',13);txt(c,MEIOS[s.m2][0]+' (n = '+fmt(n2,2)+')',12,y0+24,'#cfe3f5',13);
  line(c,x0,y0-R,x0,y0+R,C.mute,1.5,[5,5]);txt(c,'normal',x0+6,y0-R+12,C.mute,11);
  const xi=x0-R*Math.sin(t1),yi=y0-R*Math.cos(t1);ray(c,xi,yi,x0,y0,'#ffd84a',3.5);
  const tot=sn>1,refl=tot?1:Math.pow((n1-n2)/(n1+n2),2)+.08;
  ray(c,x0,y0,x0+R*Math.sin(t1),y0-R*Math.cos(t1),'rgba(255,216,74,'+(tot?1:Math.min(.6,refl+.15)).toFixed(2)+')',tot?3.5:2);
  if(!tot){const t2=Math.asin(sn);ray(c,x0,y0,x0+R*Math.sin(t2),y0+R*Math.cos(t2),'#ffb020',3.5);
   c.strokeStyle=C.ok;c.lineWidth=2;c.beginPath();c.arc(x0,y0,46,Math.PI/2-t2,Math.PI/2,false);c.stroke();txt(c,'θ₂ = '+fmt(t2*180/Math.PI,1)+'°',x0+14,y0+70,C.ok,14)}
  c.strokeStyle=C.sun;c.lineWidth=2;c.beginPath();c.arc(x0,y0,46,-Math.PI/2-t1,-Math.PI/2,false);c.stroke();txt(c,'θ₁ = '+s.th+'°',x0-110,y0-56,C.sun,14);
  const L=n1>n2?Math.asin(n2/n1)*180/Math.PI:null;
  hud(c,W-230,12,[['n₁·sen θ₁ = n₂·sen θ₂',C.ok,14],[fmt(n1,2)+' × '+fmt(Math.sin(t1),3)+' = '+fmt(n1*Math.sin(t1),3),'#cfe3f5',12],[tot?'REFLEXÃO TOTAL!':'sen θ₂ = '+fmt(sn,3),tot?C.coral:C.sun,14],[L?'ângulo limite L = '+fmt(L,1)+'°':'aqui não há ângulo limite',C.mute,12]])},
 res(s){const n1=MEIOS[s.m1][1],n2=MEIOS[s.m2][1],sn=n1*Math.sin(s.th*Math.PI/180)/n2;return[[sn>1?'—':fmt(Math.asin(sn)*180/Math.PI,1)+'°','ângulo de refração'],[n1>n2?fmt(Math.asin(n2/n1)*180/Math.PI,1)+'°':'—','ângulo limite'],[fmt(3e5/n2,0)+' km/s','velocidade da luz embaixo']]},
 nota:'Do ar para a água o raio se aproxima da normal. Agora inverta: água em cima e ar embaixo, e aumente o ângulo. Acima do ângulo limite a luz não sai mais: reflexão total, como numa fibra óptica.'};

/* ================= ONDULATÓRIA ================= */
function spring(c,x1,y,x2,h,coils){c.beginPath();c.moveTo(x1,y);const n=coils*2,dx=(x2-x1-16)/n;c.lineTo(x1+8,y);for(let i=0;i<n;i++)c.lineTo(x1+8+dx*(i+.5),y+(i%2?h:-h));c.lineTo(x2-8,y);c.lineTo(x2,y);c.strokeStyle='#cfd8e3';c.lineWidth=3;c.stroke()}
function bars(c,x,y,h,L){L.forEach(([v,col,lab],i)=>{const xx=x+i*44;rr(c,xx,y,30,h,4,'rgba(255,255,255,.06)',1.5);c.fillStyle=col;c.fillRect(xx+2,y+h-v*(h-4)-2,26,v*(h-4));txt(c,lab,xx+15,y+h+16,col,12,true,'center')})}

/* ---------- MHS: mola e pêndulo ---------- */
S2.mhs = {nome:'MHS: massa-mola e pêndulo', sub:'O movimento, a sombra do círculo, o gráfico x(t) e a energia', tema:'mhs', serie:'2ª série', tall:true,
 ctr:[['tp','Sistema',['Massa-mola','Pêndulo simples'],0],['m','Massa',0.2,2,0.1,0.5,'kg'],['k','Constante da mola k',10,200,5,50,'N/m'],['L','Comprimento do pêndulo',0.5,3,0.1,1,'m']],
 init(s){s.hist=[]},
 w(s){return s.tp===0?Math.sqrt(s.k/s.m):Math.sqrt(10/s.L)},
 step(s,dt){const x=Math.cos(this.w(s)*s.t);s.hist.push([s.t,x]);while(s.hist.length&&s.t-s.hist[0][0]>6)s.hist.shift()},
 draw(c,W,H,s){const w=this.w(s),T=2*Math.PI/w,ph=w*s.t,x=Math.cos(ph),v=-Math.sin(ph),n=W<560;
  const top=n?20:30,sy=n?H*.3:H*.32;
  if(s.tp===0){const x0=40,cx=W*.5,A=Math.min(W*.22,140),bx=cx+x*A;
   c.fillStyle='#7a5a3a';c.fillRect(x0-14,sy-50,14,100);ink(c,0);line(c,x0,sy+32,W-30,sy+32,'#5a6476',3);
   spring(c,x0,sy,bx-26,12,10);rr(c,bx-26,sy-26,52,52,6,'#ff8a3d',2.8);txt(c,fmt(s.m,1)+' kg',bx,sy+5,INK,13,true,'center');
   line(c,cx,sy+40,cx,sy+56,C.mute,2);txt(c,'x = 0',cx,sy+70,C.mute,12,true,'center');txt(c,'−A',cx-A,sy+70,C.mute,12,true,'center');txt(c,'+A',cx+A,sy+70,C.mute,12,true,'center');
   if(LBK.VIEW().vec){arrow(c,bx,sy-36,bx+v*A*.5,sy-36,C.ok,3,'v');arrow(c,bx,sy+44,bx-x*A*.5,sy+44,C.coral,3,'F')}
}
  else{const px=W*.5,L=Math.min(H*.42,60+s.L*55),th0=.35,th=th0*x,bx=px+L*Math.sin(th),by=top+L*Math.cos(th);
   line(c,px-60,top,px+60,top,'#7a5a3a',6);line(c,px,top,bx,by,'#cfd8e3',2.5);line(c,px,top,px,top+L+20,C.mute,1.5,[4,5]);
   blob(c,[[bx,by,14+s.m*4]],'#ff8a3d',2.4);if(LBK.VIEW().vec)arrow(c,bx,by,bx+v*Math.cos(th)*40,by-v*Math.sin(th)*40,C.ok,3,'v')}
  // gráfico x(t)
  const gx=30,gy=n?H*.56:H*.6,gw=W-60,gh=n?H*.24:H*.22;axes(c,gx,gy,gw,gh,'t','x');line(c,gx,gy+gh/2,gx+gw,gy+gh/2,'rgba(255,255,255,.15)',1);
  c.strokeStyle=C.sun;c.lineWidth=3;c.beginPath();s.hist.forEach((p,i)=>{const X=gx+gw-(s.t-p[0])/6*gw,Y=gy+gh/2-p[1]*gh*.42;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke();
  for(let k=1;k*T<6;k++){const X=gx+gw-((s.t%T)+(k-1)*T)/6*gw;if(X>gx)line(c,X,gy+4,X,gy+gh,'rgba(255,255,255,.12)',1,[2,4])}
  bars(c,W-110,12,70,[[x*x,'#ff6b8a','Ep'],[v*v,C.ok,'Ec']]);
  hud(c,12,n?H-96:12,[[s.tp===0?'T = 2π√(m/k)':'T = 2π√(L/g)',C.ok,14],['T = '+fmt(T,2)+' s · f = '+fmt(1/T,2)+' Hz',C.sun,14],[s.tp===0?'mude m e k':'a massa não muda o período!','#cfe3f5',12]])},
 res(s){const T=2*Math.PI/S2.mhs.w(s);return[[fmt(T,2)+' s','período T'],[fmt(1/T,2)+' Hz','frequência'],[s.tp===0?'m e k':'L e g','depende de']]},
 nota:'Na mola, aumente a massa e o período cresce; endureça a mola (k maior) e ele diminui. No pêndulo, mude a massa: o período não muda! Só o comprimento importa. Veja as barras: a energia passa de potencial (extremos) para cinética (centro) o tempo todo.'};

/* ---------- Onda numa corda ---------- */
S2.onda = {nome:'Onda: transversal e longitudinal', sub:'Mude a frequência e a velocidade e veja o comprimento de onda', tema:'ondas', serie:'2ª série', tall:true, live:true,
 ctr:[['tp','Tipo de onda',['Transversal (corda)','Longitudinal (som, mola)'],0],['f','Frequência',0.2,3,0.1,1,'Hz'],['v','Velocidade no meio',0.5,4,0.1,2,'m/s'],['A','Amplitude',5,40,1,25,'cm']],
 draw(c,W,H,s){const ppm=Math.min(W/4.2,140),lam=s.v/s.f,k=2*Math.PI/lam,w=2*Math.PI*s.f,y0=H*.42,x0=20,N=60,len=(W-40)/ppm;
  txt(c,s.tp===0?'cada ponto sobe e desce; a onda anda →':'cada ponto vai e vem; a onda anda →',W/2,30,C.mute,13,true,'center');
  if(s.tp===0){c.strokeStyle='#cfd8e3';c.lineWidth=2;c.beginPath();for(let i=0;i<=200;i++){const X=i/200*len,yy=y0-s.A/100*ppm*Math.sin(w*s.t-k*X)*(X<s.v*s.t?1:0);i?c.lineTo(x0+X*ppm,yy):c.moveTo(x0+X*ppm,yy)}c.stroke();
   for(let i=0;i<=N;i++){const X=i/N*len,on=X<s.v*s.t,yy=y0-s.A/100*ppm*Math.sin(w*s.t-k*X)*(on?1:0);dot(c,x0+X*ppm,yy,i===Math.round(N*.35)?7:3.5,i===Math.round(N*.35)?C.coral:'#9ad8ff')}
   const xr=x0+Math.round(N*.35)/N*len*ppm;line(c,xr,y0-s.A/100*ppm-10,xr,y0+s.A/100*ppm+10,'rgba(255,107,138,.4)',1.5,[3,4])}
  else{for(let i=0;i<=N*1.5;i++){const X=i/(N*1.5)*len,on=X<s.v*s.t,dx=.25*s.A/100*Math.sin(w*s.t-k*X)*(on?1:0),xx=x0+(X+dx)*ppm;line(c,xx,y0-50,xx,y0+50,i===Math.round(N*.5)?C.coral:'#9ad8ff',i===Math.round(N*.5)?4:2)}}
  // λ
  if(lam*ppm<W-60){const xa=x0+ppm*.3,xb=xa+lam*ppm;line(c,xa,y0+90,xb,y0+90,C.sun,2.5);line(c,xa,y0+82,xa,y0+98,C.sun,2.5);line(c,xb,y0+82,xb,y0+98,C.sun,2.5);txt(c,'λ = '+fmt(lam,2)+' m',(xa+xb)/2,y0+114,C.sun,14,true,'center')}
  else txt(c,'λ = '+fmt(lam,2)+' m (maior que a tela)',x0,y0+114,C.sun,14);
  hud(c,12,H-92,[['v = λ·f',C.ok,15],[fmt(s.v,1)+' = '+fmt(lam,2)+' × '+fmt(s.f,1),C.sun,14],['frequência ↑ → λ ↓','#cfe3f5',12]])},
 res:s=>[[fmt(s.v/s.f,2)+' m','comprimento de onda λ'],[fmt(1/s.f,2)+' s','período T'],[fmt(s.v,1)+' m/s','velocidade (do meio)']],
 nota:'Acompanhe o ponto vermelho: ele só sobe e desce (ou vai e vem), não viaja com a onda. Dobre a frequência sem mudar a velocidade: o comprimento de onda cai pela metade, porque v = λ·f.'};

/* ---------- Interferência de duas fontes ---------- */
S2.interferencia = {nome:'Interferência: duas fontes na água', sub:'Ondas que se reforçam e se anulam (como na experiência de Young)', tema:'fenomenos', serie:'2ª série', tall:true, live:true,
 ctr:[['lam','Comprimento de onda',12,60,2,30,'px'],['d','Distância entre as fontes',20,220,5,110,'px']],
 draw(c,W,H,s){const cell=5,nx=Math.ceil(W/cell),ny=Math.ceil(H/cell),k=2*Math.PI/s.lam,wt=s.t*6,x1=W*.14,y1=H/2-s.d/2,y2=H/2+s.d/2;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*cell,y=j*cell,r1=Math.hypot(x-x1,y-y1),r2=Math.hypot(x-x1,y-y2),h=(Math.sin(k*r1-wt)/Math.sqrt(1+r1/80)+Math.sin(k*r2-wt)/Math.sqrt(1+r2/80))*.5;const b=Math.round(clamp(110+h*120,0,255));c.fillStyle='rgb('+Math.round(b*.25)+','+Math.round(b*.6)+','+b+')';c.fillRect(x,y,cell,cell)}
  [y1,y2].forEach(y=>{dot(c,x1,y,7,C.sun)});
  // intensidade no anteparo (direita)
  const xs=W-24;rr(c,xs-6,10,20,H-20,4,'rgba(255,255,255,.08)',1.5);for(let y=12;y<H-12;y+=2){const r1=Math.hypot(xs-x1,y-y1),r2=Math.hypot(xs-x1,y-y2),I=Math.pow(Math.cos(Math.PI*(r1-r2)/s.lam),2);c.fillStyle='rgba(255,230,120,'+I.toFixed(2)+')';c.fillRect(xs-4,y,16,2)}
  txt(c,'anteparo',xs+4,H-4,C.mute,11,true,'right');
  hud(c,12,12,[['construtiva: Δ = 0, λ, 2λ...',C.sun,13],['destrutiva: Δ = λ/2, 3λ/2...','#9ad8ff',13],['λ menor ou d maior → franjas mais juntas',C.mute,12]])},
 res:s=>[[s.lam+' px','λ'],[s.d+' px','distância entre fontes'],[fmt(s.d/s.lam,1),'d/λ']],
 nota:'As faixas onde a água quase não se mexe são linhas de interferência destrutiva (crista encontra vale). Na tira da direita, as franjas claras e escuras são o que Young viu com a luz. Aumente a distância entre as fontes: as franjas ficam mais juntas.'};

/* ---------- Ondas estacionárias: corda e tubos ---------- */
S2.estacionaria = {nome:'Ondas estacionárias: corda e tubos', sub:'Harmônicos, nós e ventres', tema:'fenomenos', serie:'2ª série', tall:true, live:true,
 ctr:[['modo','Onde',['Corda','Tubo aberto','Tubo fechado'],0],['n','Harmônico',1,6,1,1,''],['L','Comprimento',0.3,1.5,0.05,0.65,'m'],['v','Velocidade da onda',100,500,10,340,'m/s']],
 nh(s){return s.modo===2?2*s.n-1:s.n},
 f(s){const m=this.nh(s);return s.modo===2?m*s.v/(4*s.L):m*s.v/(2*s.L)},
 draw(c,W,H,s){const m=this.nh(s),x0=40,x1=W-40,y0=H*.45,A=Math.min(70,H*.18),ph=Math.cos(s.t*8);
  const lamFrac=s.modo===2?4/m:2/m;// λ em unidades de L
  const shape=u=>s.modo===0?Math.sin(Math.PI*m*u):s.modo===1?Math.cos(Math.PI*m*u):Math.cos(Math.PI*m*u/2);
  if(s.modo>0){rr(c,x0-6,y0-A-26,x1-x0+12,2*A+52,14,'rgba(255,220,150,.12)',3);if(s.modo===2){c.fillStyle='#7a5a3a';c.fillRect(x1,y0-A-26,14,2*A+52)}txt(c,s.modo===1?'aberto nas duas pontas':'fechado à direita',x0,y0-A-36,C.mute,12)}
  else{rr(c,x0-20,y0-30,18,60,3,'#7a5a3a',2);rr(c,x1+2,y0-30,18,60,3,'#7a5a3a',2)}
  // envelope
  [1,-1].forEach(sg=>{c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1.5;c.setLineDash([4,5]);c.beginPath();for(let i=0;i<=200;i++){const u=i/200,X=x0+u*(x1-x0),Y=y0-sg*A*shape(u);i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();c.setLineDash([])});
  c.strokeStyle=s.modo===0?'#cfd8e3':C.sun;c.lineWidth=s.modo===0?3:3.5;c.beginPath();for(let i=0;i<=200;i++){const u=i/200,X=x0+u*(x1-x0),Y=y0-A*shape(u)*ph;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();
  // nós e ventres
  {const per=s.modo===2?2/m:1/m,off=s.modo===0?0:per/2;const mark=(u,lab,col)=>{if(u<-1e-6||u>1+1e-6)return;const X=x0+u*(x1-x0);if(lab==='N')dot(c,X,y0,5,col);txt(c,lab,X,y0+A+22,col,12,true,'center')};for(let j=-1;j<=2*m+1;j++){mark(off+j*per,'N',C.coral);mark(off+j*per+per/2,'V',C.ok)}}
  const f=this.f(s);
  hud(c,12,H-104,[[s.modo===0?'corda: L = n·λ/2':s.modo===1?'tubo aberto: L = n·λ/2':'tubo fechado: L = n·λ/4 (n ímpar)',C.ok,13],[(s.modo===2?'f = n·v/(4L)':'f = n·v/(2L)')+' , n = '+m,'#cfe3f5',13],['f = '+fmt(f,1)+' Hz · λ = '+fmt(lamFrac*s.L,2)+' m',C.sun,15]])},
 res(s){const S=S2.estacionaria;return[[fmt(S.f(s),1)+' Hz','frequência'],[String(S.nh(s)),'harmônico'],[fmt(S.f(s)/S.nh(s),1)+' Hz','fundamental']]},
 nota:'N são nós (não vibram) e V ventres (vibram ao máximo). Na corda, as pontas presas são nós. No tubo aberto, as pontas são ventres; no fechado, a ponta tampada é nó e só aparecem harmônicos ímpares. Encurte o comprimento: a frequência sobe (som mais agudo).'};

/* ---------- Efeito Doppler ---------- */
S2.doppler = {nome:'Efeito Doppler: a sirene que passa', sub:'Ondas apertadas na frente, esticadas atrás', tema:'acustica', serie:'2ª série', tall:true,
 ctr:[['vf','Velocidade da fonte',0,450,10,100,'m/s'],['f0','Frequência da sirene',200,1000,10,500,'Hz']],
 init(s){s.W=[];s.acc=0;s.xs=0},
 step(s,dt){const vpx=60;s.xs+=s.vf/340*vpx*dt;s.acc+=dt;if(s.acc>.35){s.acc=0;s.W.push({x:s.xs,t:s.t})}s.W=s.W.filter(w=>s.t-w.t<9)},
 draw(c,W,H,s){const vpx=60,y=H*.45,ox=30,X=x=>ox+((x%(W-60))+(W-60))%(W-60);const xs=ox+s.xs;if(xs>W-40){s.xs=0;s.W=[]}
  s.W.forEach(w=>{const r=(s.t-w.t)*vpx;c.strokeStyle='rgba(120,200,255,'+Math.max(0,.8-r/500).toFixed(2)+')';c.lineWidth=2;c.beginPath();c.arc(ox+w.x,y,r,0,7);c.stroke()});
  // ambulância
  rr(c,xs-26,y-14,52,28,6,'#ffffff',2.4);c.fillStyle='#e33';c.fillRect(xs-4,y-10,8,20);c.fillRect(xs-10,y-4,20,8);rr(c,xs-6,y-22,12,8,3,'#3fa0ff',1.5);
  const fF=s.vf<340?s.f0*340/(340-s.vf):null,fB=s.f0*340/(340+s.vf);
  person(c,W-50,y+70,70,{dir:-1});person(c,40,y+70,70,{dir:1,shirt:'#3fa0ff'});
  txt(c,fF?fmt(fF,0)+' Hz (agudo)':'estrondo sônico!',W-50,y+96,C.coral,13,true,'center');txt(c,fmt(fB,0)+' Hz (grave)',60,y+96,'#9ad8ff',13,true,'center');
  if(s.vf>=340)txt(c,'fonte mais rápida que o som: cone de Mach',W/2,30,C.sun,14,true,'center');
  hud(c,12,12,[['f′ = f·v/(v ∓ v_f)',C.ok,14],['na frente: '+(fF?fmt(fF,0)+' Hz':'—'),C.coral,13],['atrás: '+fmt(fB,0)+' Hz','#9ad8ff',13]])},
 res(s){const fF=s.vf<340?s.f0*340/(340-s.vf):null;return[[fF?fmt(fF,0)+' Hz':'—','quem está na frente ouve'],[fmt(s.f0*340/(340+s.vf),0)+' Hz','quem está atrás ouve'],[fmt(s.vf/340,2),'número de Mach']]},
 nota:'Na frente da ambulância as ondas ficam apertadas (λ menor, frequência maior, som mais agudo); atrás, esticadas (som mais grave). Passe de 340 m/s: a fonte alcança as próprias ondas e forma um cone, o estrondo sônico dos aviões supersônicos.'};

return S2;
};
