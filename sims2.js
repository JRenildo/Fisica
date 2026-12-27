/* Simuladores da 2ª série. As funções de desenho (txt, ink, arrow, hud, line, dot, blob, C, fmt, INK)
   são do livro (index.html) e só são usadas quando o simulador é desenhado. */
window.mkSims2 = function (LBK) {
const S2 = {};
const {txt,ink,arrow,hud,line,dot,blob,fmt,INK,cloud,C} = LBK;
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
 init(s){s.P=[];s.acc=0},
 phi(s){const k=MK[s.mat][1];return k*(s.A*1e-4)*s.dT/(s.L*1e-2)},
 step(s,dt){const ph=this.phi(s),rate=clamp(Math.log10(1+ph*100)*4,0,20);s.acc+=rate*dt;while(s.acc>1){s.acc--;s.P.push({x:0,y:Math.random()})}s.P.forEach(p=>p.x+=dt*(.25+rate*.03));s.P=s.P.filter(p=>p.x<1)},
 draw(c,W,H,s){const m=MK[s.mat],ph=this.phi(s),y=H*.42,bx=W*.18,bw=W*.64*(s.L/100*.7+.3),bh=8+s.A*4,t=s.t;
  // fontes
  rr(c,bx-70,y-70,70,140,12,'#ff6a3d',2.8);txt(c,'quente',bx-35,y-80,C.coral,13,true,'center');txt(c,'T + '+s.dT+'°',bx-35,y+5,INK,14,true,'center');
  rr(c,bx+bw,y-70,70,140,12,'#7cc8ff',2.8);txt(c,'frio',bx+bw+35,y-80,C.blue,13,true,'center');txt(c,'T',bx+bw+35,y+5,INK,14,true,'center');
  const gr=c.createLinearGradient(bx,0,bx+bw,0);gr.addColorStop(0,s.dT>0?'#ff7a45':m[2]);gr.addColorStop(1,m[2]);c.beginPath();c.roundRect(bx,y-bh/2,bw,bh,4);c.fillStyle=gr;c.fill();ink(c,2.6);
  c.fillStyle='#ffd84a';s.P.forEach(p=>{c.beginPath();c.arc(bx+p.x*bw,y-bh/2+4+p.y*(bh-8),3,0,7);c.fill()});
  txt(c,m[0]+' · k = '+String(m[1]).replace('.',',')+' W/(m·°C)',bx+bw/2,y+bh/2+30,C.ink,14,true,'center');
  arrow(c,bx+10,y-bh/2-24,bx+bw-10,y-bh/2-24,C.sun,3);txt(c,'φ',bx+bw/2,y-bh/2-32,C.sun,16,true,'center');
  hud(c,14,H-112,[['φ = k·A·ΔT / L',C.ok,15],['= '+String(m[1]).replace('.',',')+' × '+fmt(s.A*1e-4,4)+' × '+s.dT+' / '+fmt(s.L/100,2),'#cfe3f5',12],['= '+(ph>=1?fmt(ph,1):fmt(ph,4))+' W',C.sun,16]])},
 res(s){const ph=S2.conducao.phi(s);return[[(ph>=1?fmt(ph,1):fmt(ph,4))+' W','fluxo de calor φ'],[fmt(ph*60,1)+' J','calor por minuto'],[MK[s.mat][0],'material']]},
 nota:'Troque o cobre por madeira ou isopor e veja o fluxo despencar: é por isso que cabo de panela é de madeira e caixa térmica é de isopor. Barra mais grossa conduz mais; barra mais comprida, menos.'};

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
  rr(c,cx-bw/2,bot-54,bw,54,12,'#7cc8ff',3);txt(c,'FONTE FRIA  T₂ = '+s.T2+' K',cx,bot-21,INK,15,true,'center');
  // engrenagem
  c.save();c.translate(cx,mid);c.rotate(t*(ger?-1:1)*1.2);c.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283;c.lineTo(Math.cos(a)*44,Math.sin(a)*44);c.lineTo(Math.cos(a+.2)*44,Math.sin(a+.2)*44);c.lineTo(Math.cos(a+.33)*34,Math.sin(a+.33)*34);c.lineTo(Math.cos(a+.6)*34,Math.sin(a+.6)*34)}c.closePath();c.fillStyle='#c8ccd4';c.fill();ink(c,2.6);c.beginPath();c.arc(0,0,10,0,7);c.fillStyle='#6b7385';c.fill();ink(c,2);c.restore();
  const wd=q=>3+q/1000*22;
  const flow=(x1,y1,x2,y2,q,col,lb)=>{c.strokeStyle=col;c.lineWidth=wd(q);c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();const L=Math.hypot(x2-x1,y2-y1);for(let i=0;i<4;i++){const k=((t*.5+i/4)%1);dot(c,x1+(x2-x1)*k,y1+(y2-y1)*k,3,'rgba(255,255,255,.85)')}arrow(c,x1+(x2-x1)*.8,y1+(y2-y1)*.8,x2,y2,col,3);txt(c,lb+' = '+fmt(q,0)+' J',(x1+x2)/2+(Math.abs(x2-x1)>Math.abs(y2-y1)?-30:16),(y1+y2)/2+(Math.abs(x2-x1)>Math.abs(y2-y1)?-18:4),col,14)};
  if(!ger){flow(cx,top+56,cx,mid-46,Q1,'#ff7a45','Q₁');flow(cx,mid+46,cx,bot-56,Q2,'#5ab8ff','Q₂');flow(cx+46,mid,cx+(n?W/2-20:170),mid,Wk,C.ok,'W')}
  else{flow(cx,bot-56,cx,mid+46,Q2,'#5ab8ff','Q₂');flow(cx,mid-46,cx,top+56,Q1,'#ff7a45','Q₁');flow(cx+(n?W/2-20:170),mid,cx+46,mid,Wk,C.ok,'W')}
  hud(c,12,mid-40,lab)},
 res:s=>{const eC=1-s.T2/s.T1;if(s.modo===0){const e=eC*s.r/100;return[[fmt(e*100,1)+'%','rendimento η'],[fmt(eC*100,1)+'%','limite de Carnot'],[fmt(1000*e,0)+' J','trabalho por 1000 J']]}const eCar=s.T2/(s.T1-s.T2),e=eCar*s.r/100;return[[fmt(e,2),'eficiência e'],[fmt(1000/e,0)+' J','trabalho para tirar 1000 J'],[fmt(1000+1000/e,0)+' J','calor jogado fora']]},
 nota:'Como motor, a máquina nunca transforma todo o calor em trabalho: sempre sobra Q₂ para a fonte fria (2ª lei). Aumente T₁ ou diminua T₂ e o limite de Carnot sobe. Como geladeira, ela gasta trabalho para levar calor do frio para o quente.'};
return S2;
};
