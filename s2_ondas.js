/* 2ª série — Ondulatória (capítulos 14 a 17). Usa window.addCap2 (definido em s2_termo.js). */

/* ============ 14. MHS ============ */
window.addCap2({
 id:'mhs', n:14, bloco:'Ondulatória', titulo:'Movimento harmônico simples (MHS)',
 resumo:'Movimentos periódicos, sistema massa-mola, o MHS como sombra do movimento circular, pêndulo simples, energia e ressonância.',
 sims:[{id:'mhs'}],
 icon:'<path d="M16 3v6"/><path d="M12 9h8l-8 3h8l-8 3h8l-8 3h8"/><rect x="10" y="21" width="12" height="8" rx="2"/>',
 uso:['Entender relógios de pêndulo, balanço, amortecedor de carro e de moto','É a base de toda a Ondulatória: cada ponto de uma onda faz MHS','Ressonância: da taça que quebra à sintonia do rádio'],
 kit:['trig','quad','isolar'],
 phet:[['masses-and-springs','Massas e Molas'],['pendulum-lab','Laboratório do Pêndulo']],
 aula:[
  {h:'Movimentos periódicos', t:'<p>Um movimento que se repete em intervalos de tempo iguais é <b>periódico</b>: o pêndulo do relógio, a Terra em volta do Sol, o coração. O tempo de uma volta completa é o <b>período</b> T; o número de voltas por segundo é a <b>frequência</b> f (em hertz, Hz):</p><div class="f">f = 1/T</div>'},
  {h:'O sistema massa-mola', t:'<p>Um bloco preso a uma mola, sem atrito. Afastado da posição de equilíbrio (x = 0), a mola puxa de volta com uma força proporcional ao deslocamento (<b>lei de Hooke</b>):</p><div class="f">F = −k·x</div><p>O sinal negativo diz que a força aponta sempre para o centro. O bloco passa do ponto, a mola freia, ele volta... Oscila entre −A e +A (A é a <b>amplitude</b>). Nos extremos, para (v = 0) e a força é máxima; no centro, a força é zero e a velocidade é máxima.</p>'},
  {h:'O MHS é a sombra de um movimento circular', t:'<p>Imagine uma bolinha girando com velocidade constante num círculo de raio A, e a sombra dela projetada numa parede. A sombra vai e volta exatamente como o bloco na mola: é um <b>movimento harmônico simples</b>.</p><div class="f">x = A·cos(ω·t + φ₀), com ω = 2π/T = 2πf</div><p>Como a aceleração centrípeta da bolinha vale ω²A e aponta para o centro, a aceleração da sombra é:</p><div class="f">a = −ω²·x</div>'},
  {h:'Períodos da mola e do pêndulo', t:'<p>Juntando Hooke com a 2ª lei de Newton, chega-se ao período do sistema massa-mola (veja a dedução):</p><div class="f">T = 2π·√(m/k)</div><p>Bloco mais pesado: oscila mais devagar. Mola mais dura: mais rápido. A amplitude não muda o período.</p><p>O <b>pêndulo simples</b>, para pequenas oscilações, também faz MHS:</p><div class="f">T = 2π·√(L/g)</div><p class="obs">O período do pêndulo não depende da massa nem (para ângulos pequenos) da amplitude. Por isso ele serviu, por séculos, para marcar o tempo.</p>'},
  {h:'Energia no MHS', t:'<p>Sem atrito, a energia mecânica se conserva. Nos extremos é toda potencial elástica; no centro, toda cinética:</p><div class="f">E = k·A²/2 = m·v<sub>máx</sub>²/2</div><p>Daí, v<sub>máx</sub> = A·√(k/m) = ω·A.</p>'},
  {h:'Oscilações forçadas e ressonância', t:'<p>Todo sistema que oscila tem uma <b>frequência natural</b>. Se alguém o empurra periodicamente com essa mesma frequência, a amplitude cresce muito: é a <b>ressonância</b>. É assim que se empurra um balanço, que um cantor pode quebrar uma taça e que o rádio “escolhe” uma estação.</p>'}
 ],
 exemplos:[
  {e:'Um bloco de 0,5 kg está preso a uma mola de k = 200 N/m. Qual o período e a frequência das oscilações? (use π ≈ 3,14)', r:'<p>T = 2π·√(m/k) = 2π·√(0,5/200) = 2π·√0,0025 = 2π × 0,05 = <b>0,314 s</b>.</p><p>f = 1/T ≈ <b>3,2 Hz</b>: cerca de três idas e voltas por segundo.</p>'},
  {e:'Qual o período de um balanço de corda com 2,5 m de comprimento? (g = 10 m/s²)', r:'<p>T = 2π·√(L/g) = 2π·√(2,5/10) = 2π × 0,5 = <b>3,14 s</b>. Tanto faz se quem balança é uma criança ou um adulto: o período é o mesmo.</p>'},
  {e:'Uma mola de k = 100 N/m oscila com amplitude 0,2 m e um bloco de 0,5 kg. Qual a energia e a velocidade máxima?', r:'<p>E = kA²/2 = 100 × 0,04/2 = <b>2 J</b>.</p><p>No centro, toda essa energia é cinética: 0,5·v²/2 = 2 → v² = 8 → <b>v ≈ 2,8 m/s</b>.</p>'}
 ],
 lista:[
  {f:'ENEM 2017', e:'Um corredor de elite percorreu 100 m em 10 s, com 41 passadas, começando com o pé direito. O período de oscilação do pé direito desse corredor foi mais próximo de:', o:['1/10 s','1/4 s','1/2 s','2 s','4 s'], c:2, r:'Cada passada leva 10/41 ≈ 0,24 s. O pé direito completa um ciclo a cada duas passadas: T ≈ 0,49 s ≈ <b>1/2 s</b>.'},
  {f:'Desafio', e:'Se o comprimento de um pêndulo for multiplicado por 4, seu período:', o:['dobra','quadruplica','cai pela metade','não muda'], c:0, r:'T = 2π√(L/g): com L × 4, a raiz fica × 2. O período dobra.'},
  {f:'Desafio', e:'Um relógio de pêndulo que funciona bem na Terra é levado à Lua (g seis vezes menor). Ele vai:', o:['adiantar','atrasar','funcionar igual','parar de oscilar'], c:1, r:'g menor → T maior: cada oscilação demora mais e o relógio atrasa.'},
  {f:'Desafio', e:'No sistema massa-mola em MHS, no ponto de equilíbrio (x = 0):', o:['a velocidade é zero e a aceleração é máxima.','a velocidade é máxima e a aceleração é zero.','velocidade e aceleração são máximas.','velocidade e aceleração são zero.'], c:1, r:'Em x = 0 a mola não faz força (a = 0) e toda a energia é cinética (v máxima).'},
  {f:'Desafio', e:'Dobrando a massa presa a uma mola, o período fica multiplicado por:', o:['2','√2','1/2','4'], c:1, r:'T = 2π√(m/k): massa × 2 → período × √2 ≈ 1,41.'}
 ],
 L:{
  abre:'O balanço da pracinha vai e volta sempre no mesmo ritmo, alto ou baixo. Por que empurrar “na hora certa” faz ele subir cada vez mais?',
  hist:{t:'Conta seu discípulo Viviani que, por volta de 1583, Galileu observou um lustre balançando na catedral de Pisa e, medindo com a pulsação, notou que as oscilações duravam o mesmo tempo, grandes ou pequenas. Em 1656, o holandês Christiaan Huygens construiu o primeiro relógio de pêndulo preciso, e em 1673 publicou a teoria do pêndulo. Em 1678, Robert Hooke publicou a lei da mola: a força é proporcional à deformação. Em 1851, Léon Foucault pendurou um pêndulo enorme no Panteão de Paris e mostrou, pela mudança lenta do plano de oscilação, que a Terra gira.',
   p:[['Galileu Galilei','1564–1642',1583,'Notou que o pêndulo oscila com período quase constante (isocronismo).'],['Christiaan Huygens','1629–1695',1656,'Construiu o relógio de pêndulo e desenvolveu sua teoria.'],['Robert Hooke','1635–1703',1678,'Publicou a lei da mola: força proporcional à deformação.'],['Léon Foucault','1819–1868',1851,'Mostrou a rotação da Terra com um grande pêndulo.']],
   fontes:[['BASSALO, J. M. F. As leis do pêndulo, as da queda livre e a composição de velocidades de Galileu. Seara da Ciência (UFC).','https://seara.ufc.br/wp-content/uploads/2019/03/folclore108.pdf'],['MARTINS, R. A. O mito de Galileu desconstruído. Revista de História da Biblioteca Nacional, 2010.','']]},
  deduc:[
   {t:'A aceleração do MHS (sem derivada!)', p:['Uma bolinha gira num círculo de raio A com velocidade angular ω constante: é um MCU, que você viu na 1ª série.','Sua aceleração é centrípeta: a<sub>c</sub> = ω²·A, apontando para o centro.','A sombra da bolinha num eixo é a posição x do MHS. A sombra da aceleração é a componente da aceleração nesse eixo.','Pela semelhança de triângulos, essa componente vale a<sub>c</sub>·(x/A) = ω²·A·(x/A) = ω²·x, apontando para o centro (sinal contrário a x).','<span class="fx">a = −ω²·x</span>']},
   {t:'Período da mola: T = 2π√(m/k)', p:['Na mola, a 2ª lei de Newton dá: m·a = −k·x → a = −(k/m)·x.','Compare com o MHS: a = −ω²·x. Então ω² = k/m → ω = √(k/m).','Mas ω = 2π/T (uma volta completa, 2π rad, em um período).','2π/T = √(k/m) → <span class="fx">T = 2π·√(m/k)</span>']},
   {t:'Período do pêndulo: T = 2π√(L/g)', p:['Afastado um pouco, o peso tem uma componente que puxa a bolinha de volta: F = m·g·sen θ.','Para ângulos pequenos, sen θ ≈ x/L (x é o afastamento medido no arco).','Então F ≈ −(m·g/L)·x: é igual a uma mola com “k” = m·g/L.','Trocando na fórmula da mola: T = 2π√(m/(mg/L)) = <span class="fx">T = 2π·√(L/g)</span>. A massa sumiu da conta!']},
   {t:'Velocidade máxima pela energia', p:['No extremo: E = k·A²/2 (só potencial). No centro: E = m·v<sub>máx</sub>²/2 (só cinética).','Igualando: k·A² = m·v<sub>máx</sub>².','<span class="fx">v<sub>máx</sub> = A·√(k/m) = ω·A</span>']}
  ],
  resumo:['Período T e frequência f = 1/T (Hz).','Hooke: F = −kx. No centro, v máxima; nos extremos, v = 0 e força máxima.','MHS = projeção do MCU: x = A cos(ωt + φ₀); a = −ω²x; ω = 2πf.','Mola: T = 2π√(m/k). Pêndulo: T = 2π√(L/g) (não depende da massa).','Energia: E = kA²/2; v<sub>máx</sub> = ωA.','Ressonância: forçar na frequência natural aumenta a amplitude.']
 },
 Q:{
  n1:[
   {e:'Um pêndulo faz 10 oscilações completas em 20 s. Seu período é:', o:['0,5 s','2 s','10 s','20 s'], c:1, r:'T = 20 s/10 = 2 s (e f = 0,5 Hz).'},
   {e:'No MHS de uma mola, a velocidade é máxima:', o:['nos extremos','no ponto de equilíbrio','em todos os pontos','nunca'], c:1, r:'No equilíbrio, toda a energia é cinética.'},
   {e:'O período de um pêndulo simples depende:', o:['da massa','do comprimento e da gravidade','da cor do fio','só da amplitude'], c:1, r:'T = 2π√(L/g): comprimento e gravidade.'}
  ],
  n2:[
   {e:'O amortecedor de uma moto em Parnamirim tem k = 20 000 N/m e sustenta 200 kg. Sem amortecimento, qual seria o período da oscilação? (π ≈ 3,14)', o:['0,063 s','0,63 s','6,3 s','1 s'], c:1, r:'T = 2π√(200/20 000) = 2π√0,01 = 2π × 0,1 ≈ 0,63 s. O amortecedor serve justamente para frear essa oscilação.'},
   {e:'Numa praça de Rio Tinto, um balanço tem correntes de 1,6 m. Quanto tempo leva uma ida e volta? (g = 10 m/s², π ≈ 3,14)', o:['1,26 s','2,51 s','4 s','0,8 s'], c:1, r:'T = 2π√(1,6/10) = 2π√0,16 = 2π × 0,4 ≈ 2,51 s.'},
   {e:'Por que, para fazer o balanço subir cada vez mais, você deve empurrá-lo sempre no mesmo ponto do movimento?', r:'Empurrando sempre no mesmo ponto, você aplica força com a mesma frequência natural do balanço: é ressonância. Cada empurrão soma energia e a amplitude cresce. Empurrando fora do ritmo, às vezes você ajudaria e às vezes frearia.'}
  ]
 },
 H:{cenas:[['c. 1583','O lustre da catedral','Durante uma missa em Pisa, o jovem Galileu teria reparado num lustre que balançava. Usando o próprio pulso como relógio, percebeu que as oscilações grandes e as pequenas levavam o mesmo tempo.'],['1656','O relógio que não errava','Huygens usou o pêndulo para controlar um relógio. Os melhores relógios da época erravam vários minutos por dia; o dele errava poucos segundos.'],['1851','A Terra gira!','Foucault pendurou uma bola de 28 kg num fio de 67 m no Panteão de Paris. Com as horas, o plano da oscilação ia girando devagar: era a Terra girando debaixo do pêndulo.']],
  moral:'Relógios, amortecedores, prédios que resistem a terremotos, o balanço e o rádio: entender oscilações é entender o ritmo de muita coisa ao nosso redor.'},
 TC:{0:['c. 1583','Galileu reparou que um lustre balançando levava o mesmo tempo em oscilações grandes ou pequenas.'],1:['1678','Robert Hooke publicou a lei da mola: a força é proporcional à deformação.'],3:['1656 · 1673','Huygens construiu o relógio de pêndulo e publicou sua teoria.']}
});

/* ============ 15. Ondas ============ */
window.addCap2({
 id:'ondas', n:15, bloco:'Ondulatória', titulo:'Ondas: conceitos e propagação',
 resumo:'O que é uma onda, classificação, elementos (amplitude, comprimento de onda, período, frequência), v = λ·f e o espectro eletromagnético.',
 sims:[{id:'onda'}],
 icon:'<path d="M2 16c3-8 6-8 9 0s6 8 9 0 6-8 9 0"/>',
 uso:['Rádio, Wi-Fi, celular, micro-ondas e raio X são a mesma coisa: ondas eletromagnéticas','Entender tsunamis, terremotos e o som','v = λf é uma das fórmulas mais cobradas do ENEM'],
 kit:['pot','conv','isolar'],
 phet:[['wave-on-a-string','Onda em uma Corda'],['waves-intro','Introdução às Ondas']],
 aula:[
  {h:'O que é uma onda', t:'<p>Uma <b>onda</b> é uma perturbação que se propaga, transportando <b>energia</b> (e quantidade de movimento) <b>sem transportar matéria</b>. Na “ola” do estádio, ninguém sai do lugar, mas a onda dá a volta na arquibancada. A rolha boiando sobe e desce, mas não vai embora com a onda.</p>'},
  {h:'Classificação', t:'<ul><li><b>Natureza</b>: <b>mecânicas</b> precisam de um meio material (som, ondas do mar, onda na corda); <b>eletromagnéticas</b> são campos elétrico e magnético oscilando e andam até no vácuo (luz, rádio, raio X).</li><li><b>Direção de vibração</b>: <b>transversal</b>, vibra perpendicular à propagação (corda, luz); <b>longitudinal</b>, vibra na mesma direção (som, mola “sanfona”).</li><li><b>Dimensões</b>: uni (corda), bi (superfície da água), tridimensional (som, luz).</li></ul>'},
  {h:'Elementos de uma onda', t:'<p><b>Crista</b> e <b>vale</b>; <b>amplitude</b> A (altura da crista em relação ao equilíbrio, ligada à energia); <b>comprimento de onda</b> λ (distância entre duas cristas seguidas); <b>período</b> T (tempo para passar uma onda completa) e <b>frequência</b> f = 1/T.</p><p>Em um período, a onda anda exatamente um comprimento de onda. Como velocidade é distância/tempo:</p><div class="f">v = λ·f</div>'},
  {h:'Quem manda em quê', t:'<ul><li>A <b>velocidade</b> depende do <b>meio</b> (o som anda mais rápido na água que no ar; a luz, mais devagar no vidro que no ar).</li><li>A <b>frequência</b> depende da <b>fonte</b> e não muda quando a onda troca de meio.</li><li>Então, ao mudar de meio, quem se ajusta é o comprimento de onda: λ = v/f.</li></ul><p>Numa corda, a velocidade depende da tração T e da densidade linear μ (massa por metro), pela relação de Taylor:</p><div class="f">v = √(T/μ)</div>'},
  {h:'O espectro eletromagnético', t:'<p>Todas as ondas eletromagnéticas andam no vácuo a c = 3·10⁸ m/s. O que muda é a frequência (e o comprimento de onda). Da menor para a maior frequência: <b>rádio</b>, <b>micro-ondas</b>, <b>infravermelho</b>, <b>luz visível</b> (vermelho ≈ 4·10¹⁴ Hz até violeta ≈ 7,5·10¹⁴ Hz), <b>ultravioleta</b>, <b>raios X</b> e <b>raios gama</b>. Quanto maior a frequência, mais energia cada “pacote” de radiação carrega: por isso UV queima a pele e raio X atravessa o corpo.</p>'}
 ],
 exemplos:[
  {e:'Uma rádio FM de Natal transmite em 100 MHz. Qual o comprimento de onda?', r:'<p>λ = v/f = 3·10⁸/(100·10⁶) = 3·10⁸/10⁸ = <b>3 m</b>.</p>'},
  {e:'Uma onda numa corda tem λ = 0,5 m e frequência 8 Hz. Qual sua velocidade?', r:'<p>v = λ·f = 0,5 × 8 = <b>4 m/s</b>.</p>'},
  {e:'O som de 680 Hz passa do ar (340 m/s) para a água (1 500 m/s). O que acontece com a frequência e com o comprimento de onda?', r:'<p>A frequência continua <b>680 Hz</b> (é da fonte). No ar: λ = 340/680 = 0,5 m. Na água: λ = 1 500/680 ≈ <b>2,2 m</b>: o comprimento de onda aumenta.</p>'}
 ],
 lista:[
  {f:'ENEM 2013', e:'Na “ola” de um estádio, a velocidade da onda é 45 km/h, e cada período contém 16 pessoas, distanciadas 80 cm entre si. A frequência da onda, em hertz, é mais próxima de:', o:['0,3','0,5','1,0','1,9','3,7'], c:2, r:'λ = 16 × 0,8 = 12,8 m. v = 45 km/h = 12,5 m/s. f = v/λ = 12,5/12,8 ≈ <b>1,0 Hz</b>.'},
  {f:'ENEM 2013', e:'O tsunami de 2004 no Oceano Índico tinha comprimento de onda de cerca de 200 km, muito maior que a profundidade do oceano, d ≈ 4 km. Nessas condições, v = √(g·d), com g = 10 m/s². O intervalo de tempo entre duas ondas consecutivas é mais próximo de:', o:['1 min','3,6 min','17 min','60 min','216 min'], c:2, r:'v = √(10 × 4 000) = √40 000 = 200 m/s. T = λ/v = 200 000/200 = 1 000 s ≈ <b>17 min</b>.'},
  {f:'UFSM 2007', e:'Sobre os raios X: I. São ondas mecânicas. II. Em módulo, sua velocidade de propagação é igual à da luz. III. Têm frequências menores que as da luz. Está(ão) correta(s):', o:['apenas I.','apenas II.','apenas III.','apenas I e II.','apenas II e III.'], c:1, r:'Raios X são eletromagnéticos (I errada), andam à velocidade da luz (II certa) e têm frequência maior que a luz visível (III errada).'},
  {f:'UFPE 2002', e:'Sobre ondas eletromagnéticas, indique a correta:', o:['No vácuo, o ultravioleta é mais rápido que as micro-ondas.','No vácuo, os raios X são mais lentos que a luz azul.','As ondas de rádio têm frequências maiores que a luz visível.','Raios X e gama têm frequências menores que a luz visível.','A frequência do infravermelho é menor que a da luz verde.'], c:4, r:'No vácuo todas andam a c. O infravermelho fica antes do vermelho no espectro: frequência menor que qualquer cor visível.'},
  {f:'IFRN (lista)', nv:2, e:'Uma emissora AM transmite em 1 200 kHz. Qual o comprimento de onda da onda de rádio?', o:['2,5 m','25 m','250 m','2 500 m'], c:2, r:'λ = c/f = 3·10⁸/1,2·10⁶ = 250 m.'},
  {f:'IFRN (lista)', nv:2, e:'Uma luz tem frequência de 5·10¹⁴ Hz no vácuo. Qual o seu comprimento de onda?', o:['6·10⁻⁷ m','6·10⁻⁵ m','1,7·10⁶ m','1,5·10²³ m'], c:0, r:'λ = 3·10⁸/5·10¹⁴ = 0,6·10⁻⁶ = 6·10⁻⁷ m (600 nm: luz alaranjada).'}
 ],
 L:{
  abre:'A rolha boiando no mar de Tambaú sobe e desce, mas não vai embora com as ondas. Então o que é que a onda leva de um lugar para outro?',
  hist:{t:'Em 1678, Christiaan Huygens propôs que cada ponto de uma frente de onda funciona como uma nova fonte de ondinhas, e publicou a ideia em 1690. Em 1865, James Clerk Maxwell mostrou que campos elétricos e magnéticos oscilando formam ondas que andam à velocidade da luz: a luz era uma onda eletromagnética. Em 1887-1888, Heinrich Hertz produziu e detectou essas ondas em laboratório, as ondas de rádio. No Brasil, o padre gaúcho Roberto Landell de Moura fez, por volta de 1900, em São Paulo, demonstrações de transmissão de voz sem fio e obteve patentes nos EUA em 1904.',
   p:[['Christiaan Huygens','1629–1695',1678,'Propôs que cada ponto de uma frente de onda gera novas ondas.'],['James C. Maxwell','1831–1879',1865,'Mostrou que a luz é uma onda eletromagnética.'],['Heinrich Hertz','1857–1894',1887,'Produziu e detectou ondas de rádio em laboratório.'],['Roberto Landell de Moura','1861–1928',1900,'Padre brasileiro, pioneiro da transmissão de voz sem fio.']],
   fontes:[['ALMEIDA, H. Padre Landell: o autor das primeiras transmissões de voz e música por ondas de rádio do mundo. Khronos, Revista de História da Ciência (USP), n. 14, 2023.','https://revistas.usp.br/khronos/article/view/206421'],['FORATO, T. C. M. O éter, a luz e a natureza da ciência (textos didáticos). NUPIC – Faculdade de Educação da USP.','https://sites.usp.br/nupic/wp-content/uploads/sites/293/2016/05/TEXTO_07.pdf']]},
  deduc:[
   {t:'De onde vem v = λ·f', p:['Observe um ponto fixo da corda. Uma onda completa passa por ele em um período T.','Nesse tempo, a onda andou exatamente um comprimento de onda λ (de uma crista até a próxima).','Velocidade = distância/tempo: v = λ/T.','Como f = 1/T:','<span class="fx">v = λ·f</span>']}
  ],
  resumo:['Onda transporta energia, não matéria.','Mecânica (precisa de meio) × eletromagnética (anda no vácuo).','Transversal (corda, luz) × longitudinal (som).','v = λ·f. A velocidade depende do meio; a frequência, da fonte.','Corda: v = √(T/μ).','Espectro: rádio, micro-ondas, IV, visível, UV, X, gama; todas a c = 3·10⁸ m/s no vácuo.']
 },
 Q:{
  n1:[
   {e:'Uma onda transporta:', o:['matéria','energia, sem transportar matéria','água','som apenas'], c:1, r:'A onda leva energia; o meio só oscila no lugar.'},
   {e:'O som é uma onda:', o:['eletromagnética e transversal','mecânica e longitudinal','mecânica e transversal','eletromagnética e longitudinal'], c:1, r:'O som precisa de meio (mecânica) e o ar vibra na direção em que ele se propaga (longitudinal).'},
   {e:'Uma onda tem λ = 2 m e f = 5 Hz. Sua velocidade é:', o:['2,5 m/s','7 m/s','10 m/s','0,4 m/s'], c:2, r:'v = λ·f = 2 × 5 = 10 m/s.'}
  ],
  n2:[
   {e:'O forno de micro-ondas da cantina da escola usa 2,45 GHz. Qual o comprimento de onda dessas micro-ondas?', o:['1,2 cm','12 cm','1,2 m','122 m'], c:1, r:'λ = 3·10⁸/2,45·10⁹ ≈ 0,12 m = 12 cm.'},
   {e:'Na Praia do Seixas, em João Pessoa, um surfista conta 6 ondas passando em 1 minuto, e a distância entre duas cristas é de 15 m. Qual a velocidade das ondas?', o:['0,1 m/s','1,5 m/s','2,5 m/s','90 m/s'], c:1, r:'f = 6/60 = 0,1 Hz. v = λ·f = 15 × 0,1 = 1,5 m/s.'},
   {e:'Por que a luz das estrelas chega até nós e o som de uma explosão no Sol não?', r:'A luz é onda eletromagnética e se propaga no vácuo. O som é onda mecânica: precisa de um meio material, e entre o Sol e a Terra há praticamente vácuo.'}
  ]
 },
 H:{cenas:[['1678','Ondinhas que geram ondinhas','Huygens imaginou cada ponto de uma onda como uma pequena fonte, espalhando ondinhas em todas as direções. Juntando todas, aparece a frente de onda seguinte.'],['1865 · 1887','A luz é eletromagnética','Maxwell calculou a velocidade de uma onda de campos elétrico e magnético e encontrou exatamente a velocidade da luz. Vinte anos depois, Hertz produziu essas ondas com faíscas num laboratório.'],['c. 1900','Um padre e o rádio','Em São Paulo, o padre Roberto Landell de Moura demonstrou aparelhos que transmitiam a voz sem fios. Mal compreendido, chegou a ser chamado de feiticeiro, mas conseguiu patentes nos Estados Unidos em 1904.']],
  moral:'Rádio, TV, celular, Wi-Fi, raio X, luz e som: grande parte da tecnologia que usamos todos os dias é feita de ondas.'},
 TC:{2:['1678','Huygens propôs que cada ponto de uma frente de onda funciona como uma nova fonte de ondas.'],4:['1865 · 1887','Maxwell mostrou que a luz é uma onda eletromagnética; Hertz produziu ondas de rádio em laboratório.']}
});

/* ============ 16. Fenômenos ondulatórios ============ */
window.addCap2({
 id:'fenomenos', n:16, bloco:'Ondulatória', titulo:'Fenômenos ondulatórios e interferência',
 resumo:'Reflexão, refração, difração, polarização, interferência, o experimento de Young, ondas estacionárias e ressonância.',
 sims:[{id:'interferencia'},{id:'estacionaria'}],
 icon:'<circle cx="10" cy="16" r="3"/><circle cx="22" cy="16" r="3"/><path d="M10 8a8 8 0 010 16M22 8a8 8 0 000 16"/>',
 uso:['Entender o fone com cancelamento de ruído e os óculos polarizados','Ouvir alguém atrás do muro (difração) e sintonizar o rádio (ressonância)','Questões conceituais de fenômenos são clássicas no ENEM'],
 kit:['regra','isolar'],
 phet:[['wave-interference','Interferência de Onda'],['wave-on-a-string','Onda em uma Corda']],
 aula:[
  {h:'Reflexão e refração de ondas', t:'<p>Ao bater num obstáculo, a onda volta: <b>reflexão</b>. Numa corda com a ponta <b>fixa</b>, o pulso volta <b>invertido</b>; com a ponta <b>livre</b>, volta do mesmo lado.</p><p>Ao mudar de meio, a onda sofre <b>refração</b>: a <b>frequência não muda</b>, mas a velocidade e o comprimento de onda mudam. Na corda: passando de uma corda grossa para uma fina, o pulso fica mais rápido.</p>'},
  {h:'Difração', t:'<p><b>Difração</b> é a capacidade da onda de contornar obstáculos e se espalhar ao passar por uma abertura. Ela é forte quando o tamanho do obstáculo ou da fenda é parecido com o comprimento de onda. O som (λ de centímetros a metros) contorna muros e portas: você ouve quem está no corredor sem vê-lo. A luz (λ de milésimos de milímetro) quase não contorna.</p>'},
  {h:'Polarização', t:'<p>Uma onda transversal pode vibrar em várias direções perpendiculares à propagação. Um <b>polarizador</b> deixa passar só uma direção de vibração. Óculos de sol polarizados cortam o brilho refletido na água e no asfalto, e os óculos de cinema 3D usam polarizações diferentes para cada olho.</p><p class="obs">Só ondas transversais se polarizam. O som, longitudinal, não.</p>'},
  {h:'Interferência', t:'<p>Quando duas ondas se encontram, elas se somam (<b>superposição</b>) e depois seguem cada uma seu caminho. Crista com crista: <b>interferência construtiva</b> (amplitude maior). Crista com vale: <b>destrutiva</b> (se anulam). Para duas fontes em fase, num ponto em que a diferença de caminho é Δ:</p><div class="f">construtiva: Δ = 0, λ, 2λ, ... · destrutiva: Δ = λ/2, 3λ/2, ...</div><p>O fone com cancelamento de ruído produz um som “ao contrário” do ruído para anulá-lo.</p>'},
  {h:'O experimento de Young', t:'<p>Em 1801, Thomas Young fez a luz passar por duas fendas muito próximas. No anteparo, em vez de duas faixas claras, apareceram várias franjas claras e escuras: interferência! Era a prova de que a luz é onda. Com fendas separadas por d, anteparo a uma distância L e a franja clara de ordem n a uma altura y:</p><div class="f">d·y = n·λ·L</div><p>Medindo d, y e L, Young calculou o comprimento de onda da luz.</p>'},
  {h:'Ondas estacionárias e ressonância', t:'<p>Numa corda presa nas duas pontas, a onda vai e volta e se sobrepõe a si mesma. Para certas frequências, formam-se <b>ondas estacionárias</b>: pontos que não se movem (<b>nós</b>) e pontos que vibram ao máximo (<b>ventres</b>). As pontas são nós, então cabem números inteiros de meios comprimentos de onda:</p><div class="f">L = n·λ/2 → f<sub>n</sub> = n·v/(2L)</div><p>n = 1 é o <b>modo fundamental</b> (1º harmônico); n = 2, 3... os outros harmônicos. Forçar a corda numa dessas frequências produz <b>ressonância</b>.</p>'}
 ],
 exemplos:[
  {e:'Duas fontes em fase emitem ondas de λ = 2 cm. Um ponto P está a 10 cm de uma e a 13 cm da outra. A interferência em P é construtiva ou destrutiva?', r:'<p>Δ = 13 − 10 = 3 cm = 1,5 λ (três meios comprimentos de onda, número ímpar de λ/2): <b>destrutiva</b>.</p>'},
  {e:'Num experimento de Young, as fendas estão a 0,2 mm uma da outra e o anteparo a 1 m. A primeira franja clara (n = 1) fica a 3 mm do centro. Qual o comprimento de onda?', r:'<p>d·y = λ·L → λ = d·y/L = (0,2·10⁻³ × 3·10⁻³)/1 = <b>6·10⁻⁷ m = 600 nm</b> (luz alaranjada).</p>'},
  {e:'Uma corda de violão de 0,65 m vibra no modo fundamental com 330 Hz. Qual a velocidade da onda na corda?', r:'<p>No fundamental, L = λ/2 → λ = 1,3 m. v = λ·f = 1,3 × 330 ≈ <b>429 m/s</b>.</p>'}
 ],
 lista:[
  {f:'ENEM', e:'Ondas de rádio emitidas no litoral do Brasil conseguem chegar à região amazônica, apesar da curvatura da Terra, com ajuda da ionosfera. Isso é possível por meio da:', o:['reflexão.','refração.','difração.','polarização.','interferência.'], c:0, r:'A ionosfera funciona como um espelho para certas ondas de rádio, que voltam para a Terra: reflexão.'},
  {f:'ENEM', e:'Ao sintonizar uma estação de rádio AM, o ouvinte seleciona uma dentre as inúmeras ondas que chegam à antena, por ressonância do circuito receptor com a onda. Esse fenômeno depende de qual característica da onda?', o:['Amplitude.','Polarização.','Frequência.','Intensidade.','Velocidade.'], c:2, r:'Ressonância acontece quando a frequência da onda coincide com a frequência natural do circuito.'},
  {f:'ENEM', e:'Ao sintonizarmos uma estação ou canal, só as ondas que oscilam com determinada frequência resultam em máxima absorção de energia no receptor. O fenômeno é a:', o:['difração.','refração.','polarização.','interferência.','ressonância.'], c:4, r:'Máxima absorção de energia numa frequência específica: ressonância.'},
  {f:'ENEM', e:'No forno de micro-ondas, a frequência do campo elétrico é igual à frequência natural de rotação das moléculas de água, que absorvem energia e aquecem a comida. A propriedade das ondas envolvida é a:', o:['reflexão.','refração.','ressonância.','superposição.','difração.'], c:2, r:'Mesma frequência da oscilação natural das moléculas: ressonância.'},
  {f:'Desafio', e:'Você ouve uma conversa atrás de um muro, mas não vê as pessoas. Isso acontece porque o som sofre muito mais que a luz o fenômeno de:', o:['refração','difração','polarização','dispersão'], c:1, r:'O comprimento de onda do som é parecido com o tamanho do muro e das portas: ele contorna (difração). O da luz é minúsculo.'},
  {f:'Desafio', e:'Uma corda presa nas duas pontas, com 1,2 m, vibra formando 3 ventres. O comprimento de onda é:', o:['0,4 m','0,8 m','1,2 m','3,6 m'], c:1, r:'3 ventres = 3 meios comprimentos de onda: 1,2 = 3λ/2 → λ = 0,8 m.'}
 ],
 L:{
  abre:'Como um fone de ouvido consegue “apagar” o barulho do ônibus? E por que dá para ouvir quem está atrás da parede, mas não ver?',
  hist:{t:'Em 1665, foi publicado o livro do padre italiano Francesco Grimaldi, que observou que a luz “se dobra” levemente nas bordas de objetos; ele chamou isso de difração. Em 1801, Thomas Young fez a luz passar por dois orifícios e viu franjas claras e escuras, prova de que a luz é onda, e mediu seu comprimento de onda. Em 1808, Étienne-Louis Malus descobriu que a luz refletida num vidro fica polarizada. Em 1818, Augustin Fresnel explicou matematicamente a difração e a interferência, consolidando a teoria ondulatória da luz.',
   p:[['Francesco Grimaldi','1618–1663',1665,'Descreveu a difração da luz (obra publicada após sua morte).'],['Thomas Young','1773–1829',1801,'Mostrou a interferência da luz com duas fendas.'],['Étienne-Louis Malus','1775–1812',1808,'Descobriu a polarização da luz por reflexão.'],['Augustin Fresnel','1788–1827',1818,'Explicou a difração e a interferência com a teoria ondulatória.']],
   fontes:[['BRAUN, L. F. M.; BRAUN, T. A montagem de Young no estudo da interferência, difração e coerência de fontes luminosas. Caderno Catarinense de Ensino de Física, v. 11, n. 3, p. 184-195, 1994.','https://periodicos.ufsc.br/index.php/fisica/article/download/7146/6601/21508'],['FORATO, T. C. M. A luz e o éter luminífero no início do século XIX (texto didático). NUPIC – FE/USP.','https://sites.usp.br/nupic/wp-content/uploads/sites/293/2016/05/TEXTO_07.pdf']]},
  deduc:[
   {t:'A fórmula de Young: d·y = λ·L', p:['Duas fendas separadas por d iluminam um anteparo a uma distância L, muito maior que d.','Para um ponto P a uma altura y, os caminhos das duas fendas até P diferem de Δ. Num triângulo pequeno perto das fendas, Δ = d·sen θ.','Como o ângulo é pequeno, sen θ ≈ tg θ = y/L. Então Δ ≈ d·y/L.','Franja clara (construtiva): Δ = n·λ → d·y/L = n·λ.','<span class="fx">d·y = n·λ·L</span>']},
   {t:'Frequências de uma corda: f<sub>n</sub> = n·v/(2L)', p:['As pontas presas são nós. Entre dois nós seguidos cabe meio comprimento de onda.','Então L precisa ser um número inteiro de meios λ: L = n·λ/2 → λ = 2L/n.','Com v = λ·f: f = v/λ = v·n/(2L).','<span class="fx">f<sub>n</sub> = n·v/(2L)</span>: as frequências são múltiplas da fundamental (f₂ = 2f₁, f₃ = 3f₁...).']}
  ],
  resumo:['Reflexão: extremidade fixa inverte o pulso; livre, não.','Refração: f não muda; v e λ mudam.','Difração: forte quando a fenda/obstáculo tem tamanho parecido com λ.','Polarização: só ondas transversais.','Interferência: Δ = nλ construtiva; Δ = (2n+1)λ/2 destrutiva.','Young: d·y = n·λ·L. Corda: f<sub>n</sub> = n·v/(2L).']
 },
 Q:{
  n1:[
   {e:'Qual fenômeno só acontece com ondas transversais?', o:['reflexão','refração','polarização','difração'], c:2, r:'Polarizar é escolher uma direção de vibração perpendicular à propagação: só faz sentido em ondas transversais.'},
   {e:'Quando uma onda passa de um meio para outro, NÃO muda:', o:['a velocidade','o comprimento de onda','a frequência','a direção (se oblíqua)'], c:2, r:'A frequência é imposta pela fonte.'},
   {e:'Crista encontrando vale, com amplitudes iguais, produz interferência:', o:['construtiva','destrutiva','nula','polarizada'], c:1, r:'Uma sobe, a outra desce: se anulam (destrutiva).'}
  ],
  n2:[
   {e:'No show do Maior São João do Mundo, um técnico percebe que, num certo lugar da plateia, o som de duas caixas iguais fica fraco. A diferença de caminho até ali é de 0,85 m e o som tem 200 Hz (v = 340 m/s). Explique.', r:'λ = 340/200 = 1,7 m. A diferença de caminho, 0,85 m, é exatamente λ/2: as ondas chegam em oposição (crista com vale) e a interferência é destrutiva.'},
   {e:'A corda Mi de um violão tem 0,65 m e vibra no fundamental a 330 Hz. Qual a frequência do 2º harmônico?', o:['165 Hz','330 Hz','660 Hz','990 Hz'], c:2, r:'f<sub>n</sub> = n·f₁: f₂ = 2 × 330 = 660 Hz.'},
   {e:'Por que pescadores do litoral potiguar usam óculos de sol polarizados para ver os peixes?', r:'A luz refletida na superfície da água fica em boa parte polarizada (vibra numa direção). O óculos polarizado bloqueia essa direção, corta o brilho e deixa passar a luz que vem de dentro da água.'}
  ]
 },
 H:{cenas:[['1665','A luz que se dobra','O padre Grimaldi, em Bolonha, deixou um feixe de Sol passar por um furinho e iluminar uma vareta. A sombra era um pouco maior do que deveria e tinha franjas coloridas nas bordas: a luz se desviava ao passar pelas bordas.'],['1801','Duas fendas, muitas franjas','Thomas Young, médico inglês, fez a luz do Sol passar por dois orifícios bem próximos. No anteparo, faixas claras e escuras se alternavam: as ondas de luz se reforçavam em alguns lugares e se anulavam em outros.'],['1808','O brilho que some','Malus olhava, através de um cristal, o reflexo do Sol nas janelas de um palácio em Paris. Girando o cristal, o reflexo sumia e voltava: a luz refletida estava polarizada.']],
  moral:'Interferência e difração são a “assinatura” das ondas. Elas explicam desde o fone com cancelamento de ruído até as cores das bolhas de sabão e do CD.'},
 TC:{2:['1808','Malus descobriu que a luz refletida num vidro fica polarizada.'],4:['1801','Thomas Young fez a luz passar por duas fendas e viu franjas claras e escuras.']}
});

/* ============ 17. Acústica ============ */
window.addCap2({
 id:'acustica', n:17, bloco:'Ondulatória', titulo:'Acústica: o som',
 resumo:'Natureza e velocidade do som, qualidades fisiológicas (altura, intensidade, timbre), nível sonoro, cordas e tubos sonoros, eco e efeito Doppler.',
 sims:[{id:'estacionaria',cfg:{modo:1}},{id:'doppler'}],
 icon:'<path d="M5 12h5l7-6v20l-7-6H5z"/><path d="M21 11c2 2 2 8 0 10M24 8c4 4 4 12 0 16"/>',
 uso:['Entender instrumentos musicais, caixas de som e o volume em decibéis','Ultrassom médico, sonar e ecolocalização dos morcegos','Doppler: sirene de ambulância, radar de velocidade e expansão do Universo'],
 kit:['frac','pot','isolar'],
 phet:[['wave-interference','Interferência de Onda (som)'],['fourier-making-waves','Fourier: Fazendo Ondas']],
 aula:[
  {h:'O que é o som', t:'<p>Som é uma onda <b>mecânica</b> e <b>longitudinal</b>: compressões e rarefações do ar (ou de outro meio). Não se propaga no vácuo. No ar, a cerca de 20 °C, anda a <b>340 m/s</b>; na água, cerca de 1 500 m/s; no aço, mais de 5 000 m/s.</p><p>O ouvido humano percebe de <b>20 Hz a 20 000 Hz</b>. Abaixo disso, <b>infrassom</b> (elefantes, terremotos); acima, <b>ultrassom</b> (morcegos, golfinhos, exames médicos).</p>'},
  {h:'Qualidades do som', t:'<ul><li><b>Altura</b> (frequência): som <b>agudo</b> = frequência alta (“fino”); <b>grave</b> = frequência baixa (“grosso”). Não confunda com volume!</li><li><b>Intensidade</b> (amplitude, energia): som forte ou fraco. Medimos o nível sonoro em <b>decibéis</b> (dB): cada +10 dB significa 10 vezes mais intensidade. Acima de 85 dB por muito tempo prejudica a audição.</li><li><b>Timbre</b> (forma da onda, mistura de harmônicos): é o que diferencia a mesma nota tocada num violão e numa sanfona.</li></ul>'},
  {h:'Cordas vibrantes', t:'<p>Uma corda presa nas pontas vibra em ondas estacionárias (veja o capítulo anterior):</p><div class="f">f<sub>n</sub> = n·v/(2L), com v = √(T/μ)</div><p>Apertar a tarraxa (mais tração) ou encurtar a corda com o dedo no braço do violão deixa o som mais agudo. Cordas grossas (μ maior) são mais graves.</p>'},
  {h:'Tubos sonoros', t:'<p>Em flautas, apitos e no órgão, quem vibra é a coluna de ar. Na ponta <b>aberta</b> há um ventre; na ponta <b>fechada</b>, um nó.</p><div class="f">Tubo aberto: f<sub>n</sub> = n·v/(2L) (n = 1, 2, 3...)</div><div class="f">Tubo fechado: f<sub>n</sub> = n·v/(4L) (só n ímpar)</div><p class="obs">O tubo fechado só tem harmônicos ímpares e, para o mesmo comprimento, soa uma oitava abaixo do aberto.</p>'},
  {h:'Eco e sonar', t:'<p>O som que volta ao bater num obstáculo é o <b>eco</b>. Ele vai e volta, então a distância até o obstáculo é a metade do caminho total:</p><div class="f">d = v·t/2</div><p>Sonares de navios, ultrassom médico e morcegos usam essa ideia. Para o ouvido separar o eco do som original, o obstáculo precisa estar a pelo menos uns 17 m.</p>'},
  {h:'Efeito Doppler', t:'<p>Quando a fonte e o observador se <b>aproximam</b>, as ondas chegam mais “apertadas” e o som fica mais <b>agudo</b>; quando se <b>afastam</b>, mais <b>grave</b>. É a sirene da ambulância que muda de tom ao passar.</p><div class="f">f′ = f·(v ± v<sub>o</sub>)/(v ∓ v<sub>f</sub>)</div><p>Use o sinal de cima quando o movimento é de aproximação e o de baixo quando é de afastamento. O mesmo efeito vale para a luz: radares de trânsito, e as galáxias que se afastam têm luz “avermelhada”.</p>'}
 ],
 exemplos:[
  {e:'Na Pedra da Boca, em Araruna (PB), um turista grita e ouve o eco 2 s depois. A que distância está o paredão?', r:'<p>d = v·t/2 = 340 × 2/2 = <b>340 m</b>.</p>'},
  {e:'Um tubo aberto de 0,85 m, com v = 340 m/s. Qual sua frequência fundamental? E se for fechado numa das pontas?', r:'<p>Aberto: f₁ = v/(2L) = 340/1,7 = <b>200 Hz</b>.</p><p>Fechado: f₁ = v/(4L) = 340/3,4 = <b>100 Hz</b>, uma oitava abaixo.</p>'},
  {e:'Uma ambulância com sirene de 600 Hz se aproxima a 20 m/s de uma pessoa parada (v<sub>som</sub> = 340 m/s). Que frequência a pessoa ouve?', r:'<p>Fonte se aproximando: f′ = f·v/(v − v<sub>f</sub>) = 600 × 340/320 = <b>637,5 Hz</b> (mais agudo). Depois que passa e se afasta: 600 × 340/360 ≈ 567 Hz (mais grave).</p>'}
 ],
 lista:[
  {f:'Desafio', e:'Quando dizemos que uma pessoa tem voz “fina”, estamos nos referindo a uma voz de:', o:['grande intensidade','alta frequência','grande amplitude','baixa frequência'], c:1, r:'Voz fina = aguda = alta frequência. Volume alto seria intensidade.'},
  {f:'Desafio', e:'Um violão e um teclado tocam a mesma nota com o mesmo volume, e você distingue os instrumentos. A qualidade do som envolvida é o:', o:['timbre','altura','intensidade','período'], c:0, r:'Mesma frequência e mesma intensidade: a diferença está na forma da onda (harmônicos), o timbre.'},
  {f:'Desafio', e:'Um navio emite um pulso de sonar e recebe o eco do fundo 0,8 s depois. Com v = 1 500 m/s na água, a profundidade é:', o:['600 m','1 200 m','1 875 m','300 m'], c:0, r:'d = v·t/2 = 1 500 × 0,8/2 = 600 m.'},
  {f:'Desafio', e:'Um tubo sonoro fechado numa ponta tem fundamental de 150 Hz. O próximo harmônico que ele produz é:', o:['300 Hz','450 Hz','600 Hz','225 Hz'], c:1, r:'Tubo fechado só tem harmônicos ímpares: 150, 450, 750 Hz...'},
  {f:'Desafio', e:'Um carro de som parado toca uma nota. Você passa por ele de moto. Ao se aproximar e depois ao se afastar, você ouve o som:', o:['mais grave e depois mais agudo','mais agudo e depois mais grave','sempre igual','mais forte e depois mais agudo'], c:1, r:'Efeito Doppler: aproximação → frequência maior (agudo); afastamento → menor (grave).'},
  {f:'Desafio', e:'O nível sonoro passou de 60 dB para 80 dB. A intensidade sonora ficou:', o:['20 vezes maior','2 vezes maior','100 vezes maior','1 000 vezes maior'], c:2, r:'Cada +10 dB multiplica a intensidade por 10: +20 dB → 10 × 10 = 100 vezes.'}
 ],
 L:{
  abre:'A sirene da ambulância fica mais aguda quando ela vem e mais grave quando vai. A sirene muda de nota? E por que o mesmo “Lá” soa diferente no violão e na sanfona?',
  hist:{t:'Conta a tradição que, por volta de 530 a.C., os pitagóricos estudaram uma corda esticada (o monocórdio) e perceberam que cordas com comprimentos em proporções simples (1/2, 2/3, 3/4) soam em harmonia. Em 1636, Marin Mersenne publicou as leis das cordas vibrantes. Em 1842, Christian Doppler propôs que o movimento da fonte muda a frequência percebida; em 1845, Christoph Buys Ballot testou a ideia com trompetistas num vagão aberto puxado por uma locomotiva, perto de Utrecht: o tom subia na aproximação e caía no afastamento. No fim do século XIX, Wallace Sabine fundou a acústica de salas, calculando o eco ideal de teatros.',
   p:[['Pitágoras (tradição)','c. 570–495 a.C.',-530,'Associou proporções simples de cordas a sons harmoniosos.'],['Marin Mersenne','1588–1648',1636,'Publicou as leis das cordas vibrantes.'],['Christian Doppler','1803–1853',1842,'Previu a mudança de frequência causada pelo movimento.'],['Christoph Buys Ballot','1817–1890',1845,'Comprovou o efeito Doppler com trompetistas num trem.'],['Wallace Sabine','1868–1919',1898,'Criou a acústica arquitetônica (tempo de reverberação).']],
   fontes:[['BASSALO, J. M. F. O efeito Doppler-Fizeau. Seara da Ciência (UFC).','https://seara.ufc.br/wp-content/uploads/2019/03/folclore107.pdf'],['Efeito Doppler com tablet e smartphone. Revista Brasileira de Ensino de Física (SciELO).','https://www.scielo.br/j/rbef/a/KMNFb4j6KP7JysLgcZM7dfq/?lang=pt']]},
  deduc:[
   {t:'Eco: por que dividir por 2', p:['O som sai de você, vai até o paredão e volta: percorre 2d no tempo t.','Velocidade constante: 2d = v·t.','<span class="fx">d = v·t/2</span>']},
   {t:'Tubo fechado: f<sub>n</sub> = n·v/(4L)', p:['Na ponta fechada o ar não se mexe (nó); na aberta, mexe ao máximo (ventre).','Do nó até o ventre seguinte cabe 1/4 de comprimento de onda. Então L = λ/4, 3λ/4, 5λ/4... (sempre ímpar).','L = n·λ/4 com n ímpar → λ = 4L/n.','Com f = v/λ: <span class="fx">f<sub>n</sub> = n·v/(4L)</span>, n = 1, 3, 5...']},
   {t:'Doppler com fonte se aproximando', p:['A fonte emite uma crista a cada período T = 1/f. Nesse tempo, a crista anda v·T, mas a fonte anda v<sub>f</sub>·T atrás dela.','As cristas à frente ficam mais juntas: λ′ = (v − v<sub>f</sub>)·T.','O observador parado recebe f′ = v/λ′ = v/[(v − v<sub>f</sub>)·T].','<span class="fx">f′ = f·v/(v − v<sub>f</sub>)</span>: maior que f, som mais agudo.']}
  ],
  resumo:['Som: onda mecânica longitudinal; 340 m/s no ar; 20 Hz a 20 kHz.','Altura = frequência (agudo/grave); intensidade = amplitude (dB, +10 dB = ×10); timbre = forma da onda.','Corda e tubo aberto: f<sub>n</sub> = n·v/(2L). Tubo fechado: f<sub>n</sub> = n·v/(4L), n ímpar.','Eco: d = v·t/2.','Doppler: aproximação → mais agudo; afastamento → mais grave.']
 },
 Q:{
  n1:[
   {e:'O som não se propaga:', o:['no ar','na água','no vácuo','no aço'], c:2, r:'O som é onda mecânica: precisa de um meio material.'},
   {e:'Som agudo é som de:', o:['alta intensidade','alta frequência','baixa frequência','grande amplitude'], c:1, r:'Agudo = frequência alta.'},
   {e:'Um morcego emite ultrassom, que tem frequência:', o:['abaixo de 20 Hz','entre 20 Hz e 20 kHz','acima de 20 kHz','igual à da luz'], c:2, r:'Ultrassom: acima do limite da audição humana, 20 000 Hz.'}
  ],
  n2:[
   {e:'Num jogo no estádio Arena das Dunas, em Natal, um torcedor vê o goleiro chutar a bola e ouve o som do chute 0,3 s depois. A que distância ele está do goleiro?', o:['34 m','102 m','204 m','1 133 m'], c:1, r:'A luz chega praticamente na hora. O som leva 0,3 s: d = 340 × 0,3 = 102 m.'},
   {e:'Um pífano de banda cabaçal (tubo aberto) tem 34 cm. Qual sua frequência fundamental? (v = 340 m/s)', o:['250 Hz','500 Hz','1 000 Hz','100 Hz'], c:1, r:'f₁ = v/(2L) = 340/0,68 = 500 Hz.'},
   {e:'Uma moto passa com a buzina ligada (500 Hz) a 30 m/s, afastando-se de você. Que frequência você ouve? (v = 340 m/s)', o:['459 Hz','500 Hz','548 Hz','545 Hz'], c:0, r:'Afastamento da fonte: f′ = 500 × 340/(340 + 30) = 500 × 340/370 ≈ 459 Hz (mais grave).'}
  ]
 },
 H:{cenas:[['c. 530 a.C.','A matemática da música','Conta a tradição que Pitágoras e seus discípulos esticaram uma corda sobre uma caixa e mudaram o ponto onde ela vibrava. Metade da corda dava a mesma nota, mais aguda (a oitava); dois terços, outra nota bonita. A música obedecia a números.'],['1845','Trompetistas no trem','Para testar a ideia de Doppler, Buys Ballot colocou músicos tocando uma nota fixa num vagão aberto. Outros músicos, de ouvido treinado, ficaram na beira da linha: na aproximação ouviram a nota mais aguda; no afastamento, mais grave.'],['1898','O teatro que ecoava demais','Na Universidade Harvard, um auditório era famoso por não se entender nada do que se falava. O jovem professor Wallace Sabine mediu quanto tempo o som demorava para sumir e descobriu como projetar salas com boa acústica.']],
  moral:'Música, fala, audição, ultrassom, sonar e a sirene que muda de tom: a acústica está em toda parte, inclusive no forró, no pífano e na zabumba.'},
 TC:{1:['c. 530 a.C.','A tradição atribui a Pitágoras a descoberta de que cordas com comprimentos em proporções simples soam em harmonia.'],2:['1636','Marin Mersenne publicou as leis das cordas vibrantes.'],5:['1842 · 1845','Doppler previu a mudança de frequência; Buys Ballot a comprovou com trompetistas num trem.']}
});
