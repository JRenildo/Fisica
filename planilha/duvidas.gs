/* Planilha de dúvidas do livro “Física com Prof. Renildo”
   Recebe só: pergunta (sem nome), capítulo, tipo e data. Aplica o mesmo filtro do site:
   nada fora de Física, nada impróprio, nada com dados pessoais é guardado.
   COMO PUBLICAR: script.google.com → Novo projeto → cole este código → Implantar → Nova implantação →
   Tipo: App da Web · Executar como: Eu · Quem pode acessar: Qualquer pessoa → Implantar → copie a URL. */
const norm=x=>' '+String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9/²³ ]+/g,' ').replace(/\s+/g,' ')+' ';
// Vocabulário de Física e do livro: a pergunta precisa ter pelo menos um destes trechos
const TEMA=['fisica','formula','equacao','exercicio','questao','lista','capitulo','simulador','resolucao','calcul','conta','unidade','grafico',
  'velocidade','aceleracao','desloc','distancia','posicao','tempo','movimento','repouso','referencial','trajetoria','mu ','muv','mruv','mru','km/h','m/s','torricelli','horaria',
  'queda','gravidade','lancamento','alcance','altura','angulo','seno','cosseno','vetor','resultante','componente','pitagoras',
  'circular','periodo','frequencia','rpm','hz','angular','centripeta','polia','engrenagem','correia',
  'forca','newton','inercia','massa','peso','normal','tracao','acao','reacao','elevador','plano inclinado','rampa','atrito','coeficiente','abs',
  'energia','cinetica','potencial','trabalho','potencia','joule','watt','kwh','conserva','impulso','quantidade de movimento','colisao','elastica',
  'gravitac','kepler','orbita','planeta','satelite','lua','sol','mare',
  'momento','torque','alavanca','equilibrio','gangorra','densidade','pressao','empuxo','arquimedes','pascal','stevin','hidraul','flutua','afunda',
  'freio','freia','frear','pneu','carro','moto','onibus','bicicleta','bike','bola','chute','foguete','aviao','barco','rio ','correnteza','corda','caixa','bloco','mola','balanca','calor','esquent','temperatura','luz','som','onda','eletric','corrente','ima ','magnet','agua','oleo','ar ','vacuo','cair','cai ','subir','sobe','descer','empurr','puxa','girar','gira','roda','curva','rapido','devagar','pesado','leve','flutu','afund','mergulh','nadar','pular','salto','medida','algarismo','significativ','notacao','cientifica','ordem de grandeza','potencia de 10','converter','metro','segundo','quilo','grama','litro'];
// Conteúdo que NUNCA é guardado (sexual, ódio, crime, drogas, violência, palavrões, ofensas)
const PROIBIDO=['sexo','sexual','transar','transa ','nude','nudes','pelad','porno','putaria','punheta','gostosa','gostosao','tesao','pau no','penis','vagina','buceta','xota','pinto ','safad','erotic',
  'porra','caralho','merda','puta','foda','fdp','vtnc','vsf','cuzao','arrombad','otario','idiota','imbecil','burro','lixo de','babaca','corno',
  'droga','maconha','cocaina','crack','lsd','baseado','trafic','arma de fogo','revolver','pistola','fuzil','matar','assassin','assalto','roubar','furtar','sequestr','estupr','bomba caseira','explosivo','hackear','senha',
  'nazis','hitler','racis','viado','bicha','sapatao','traveco','preto safado','odeio','odio'];
// Sinais de sofrimento: não guarda e mostra uma mensagem de cuidado
const CUIDADO=['suicid','me matar','quero morrer','me cortar','automutil','nao aguento mais viver','tirar minha vida'];
const temAlgum=(t,L)=>L.some(w=>t.includes(w));
function avaliar(txt){
 const raw=String(txt||'');const t=norm(raw);
 if(temAlgum(t,CUIDADO))return{ok:false,motivo:'cuidado'};
 if(raw.length<6||raw.length>200)return{ok:false,motivo:'tamanho'};
 if(/https?:|www\.|@|\d{8,}|\d{2,3}[ .-]?\d{4,5}[ .-]?\d{4}/.test(raw))return{ok:false,motivo:'dados'};
 if(PROIBIDO.some(w=>t.includes(' '+w)))return{ok:false,motivo:'improprio'};
 if(!temAlgum(t,TEMA))return{ok:false,motivo:'fora'};
 return{ok:true};
}

const PLANILHA_ID='1uDCs0UjctVC4xQDJvipO9LveeVClppkO7XFxUz91zzs';
function doPost(e){
  try{
    const d=JSON.parse(e.postData.contents||'{}');
    const q=String(d.q||'').slice(0,200), cap=String(d.cap||'').replace(/[^a-z0-9-]/g,'').slice(0,30), tipo=d.tipo==='nao_ajudou'?'não ajudou':'sem resposta';
    if(!avaliar(q).ok) return ContentService.createTextOutput('ignorado');
    const lock=LockService.getScriptLock();lock.waitLock(5000);
    const sh=SpreadsheetApp.openById(PLANILHA_ID).getSheetByName('Dúvidas')||SpreadsheetApp.openById(PLANILHA_ID).insertSheet('Dúvidas');
    if(sh.getLastRow()===0)sh.appendRow(['Data','Capítulo','Pergunta do aluno','Tipo','Status (para o professor)']);
    if(sh.getLastRow()>5000){lock.releaseLock();return ContentService.createTextOutput('cheio')}
    sh.appendRow([new Date(),cap,q,tipo,'nova']);lock.releaseLock();
    return ContentService.createTextOutput('ok');
  }catch(err){return ContentService.createTextOutput('erro')}
}
function doGet(){return ContentService.createTextOutput('Planilha de dúvidas funcionando ✔')}
