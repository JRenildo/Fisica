/* Livro digital — Física com Prof. Renildo
   Camada de livro para cada capítulo (chave = id do tema em conteudo.js):
   abre  = pergunta de abertura do capítulo
   hist  = "Toda fórmula tem uma história": texto + pessoas [nome, anos, ano de referência (para a linha do tempo), contribuição]
   deduc = "De onde vem a fórmula": deduções passo a passo
   n1    = exercícios de Nível 1 (fixação)
   resumo= pontos-chave do capítulo */
window.LIVRO = {
medidas:{
 abre:'Meça sua altura com uma régua escolar e depois com uma fita de costureira. Vai dar exatamente o mesmo número? E qual das duas medidas está “certa”? Toda medida tem uma dose de dúvida — e a Física tem regras para lidar com ela.',
 hist:{t:'',p:[['Revolução Francesa (metro)','1790–1799',1799,'A França criou o metro como a décima milionésima parte da distância do polo Norte ao Equador e fez uma barra de platina como padrão.'],['Conferência Geral de Pesos e Medidas','1960',1960,'Criou oficialmente o Sistema Internacional de Unidades (SI).'],['Redefinição do SI','2019',2019,'O quilograma passou a ser definido por uma constante da natureza (a constante de Planck), e não mais por um cilindro de metal guardado em Paris.']]},
 deduc:[{t:'Por que 0,0965 m e 9,65 cm têm os mesmos algarismos significativos',p:['A medida feita foi 9,65 cm: três algarismos significativos.','Mudar de unidade não muda a precisão da medida: 9,65 cm = 0,0965 m.','Os zeros à esquerda só mostram onde fica a vírgula.','<span class="fx">0,0965 m = 9,65·10⁻² m → 3 significativos</span>']}],
 n1:[
  {e:'Quantos algarismos significativos tem a medida 0,0072 kg?',o:['1','2','4','5'],c:1,r:'Zeros à esquerda não contam: só 7 e 2. São 2 algarismos significativos.'},
  {e:'Em notação científica, 0,00045 m é:',o:['4,5·10⁴ m','4,5·10⁻⁴ m','45·10⁻⁵ m','0,45·10⁻³ m'],c:1,r:'A vírgula anda 4 casas para a direita até 4,5: expoente −4. 4,5·10⁻⁴ m.'},
  {e:'Qual a ordem de grandeza de 800 m?',o:['10²','10³','10⁴','10⁸'],c:1,r:'800 = 8·10². Como 8 ≥ 3,16, a ordem de grandeza é 10³.'}],
 resumo:['SI na Mecânica: metro, quilograma e segundo.','Algarismos significativos: os corretos mais o primeiro duvidoso; zeros à esquerda não contam.','× e ÷: menor número de significativos. + e −: menor número de casas decimais.','Notação científica: N·10ⁿ com 1 ≤ N < 10.','Ordem de grandeza: 10ⁿ se N < 3,16; 10ⁿ⁺¹ se N ≥ 3,16.']
},
conceitos:{
 abre:'Neste exato momento, você está parado ou se movendo? Se respondeu “parado”, saiba que, para alguém olhando da Lua, você gira junto com a Terra a mais de 1500 km/h. As duas respostas estão certas — e este capítulo mostra por quê.',
 hist:{t:'Durante quase dois mil anos, a explicação de Aristóteles para o movimento foi aceita sem contestação. Para ele, cada coisa tinha um “lugar natural”: a pedra cai porque quer voltar à terra; a fumaça sobe porque pertence ao céu. Todo movimento que não fosse natural precisava de alguém empurrando o tempo todo. Foi Galileu, no século XVII, quem virou esse jogo. No livro Diálogo sobre os dois principais sistemas do mundo (1632), ele imaginou um navio navegando em mar calmo: dentro da cabine fechada, borboletas voam, gotas caem e peixes nadam exatamente como se o navio estivesse parado. Nenhum experimento feito lá dentro revela se o navio se move. Nascia a ideia de que movimento e repouso dependem do referencial. Quase três séculos depois, Einstein levou essa ideia ao extremo na Teoria da Relatividade.',
  p:[['Aristóteles','384–322 a.C.',-350,'Dividiu os movimentos em “naturais” e “violentos”. Sua física dominou o pensamento até o Renascimento.'],
     ['Galileu Galilei','1564–1642',1632,'Mostrou, com o exemplo do navio, que não existe experimento capaz de distinguir repouso de movimento uniforme: o princípio da relatividade de Galileu.'],
     ['Albert Einstein','1879–1955',1905,'Na Relatividade Restrita, estendeu o princípio de Galileu a toda a Física, inclusive à luz.']]},
 deduc:[{t:'Deslocamento escalar',p:['A posição de um móvel na trajetória é o espaço S, medido a partir de uma origem (como o km 0 de uma rodovia).','Se ele começa em S₀ e termina em S, a variação da posição é a diferença entre o final e o inicial.','<span class="fx">ΔS = S − S₀</span>','O sinal tem significado: ΔS > 0, o móvel terminou à frente da partida (sentido positivo); ΔS < 0, terminou atrás.']}],
 n1:[
  {e:'Um carro parte do km 20 de uma rodovia e para no km 85. O deslocamento escalar foi de:',o:['20 km','65 km','85 km','105 km'],c:1,r:'ΔS = S − S₀ = 85 − 20 = 65 km.'},
  {e:'Um ciclista sai do km 50, vai até o km 70 e volta ao km 50. A distância percorrida e o deslocamento foram, respectivamente:',o:['0 e 40 km','40 km e 0','20 km e 20 km','40 km e 40 km'],c:1,r:'Distância: 20 de ida + 20 de volta = 40 km. Deslocamento: voltou ao ponto de partida, então ΔS = 0.'},
  {e:'Para estudar a viagem de um ônibus de Natal a João Pessoa (cerca de 180 km), o ônibus pode ser tratado como:',o:['corpo extenso, pois tem 12 m de comprimento.','ponto material, pois seu tamanho é desprezível diante do percurso.','ponto material só se estiver parado.','corpo extenso, pois carrega passageiros.'],c:1,r:'12 m diante de 180 000 m é desprezível: o ônibus é um ponto material nesse problema. Manobrando na rodoviária, seria um corpo extenso.'}],
 resumo:['Movimento e repouso dependem do referencial.','A trajetória também depende do referencial.','Ponto material: dimensões desprezíveis no problema.','ΔS = S − S₀ (só início e fim); a distância percorrida soma todos os trechos.']
},
mu:{
 abre:'Por que a polícia rodoviária consegue saber, só com duas fotos tiradas em pontos diferentes da estrada, se você passou do limite de velocidade?',
 hist:{t:'Galileu foi o primeiro a definir com precisão o movimento uniforme, em Duas Novas Ciências (1638): “aquele em que as distâncias percorridas em tempos iguais quaisquer são iguais”. Mas a ideia de representar um movimento por um desenho é ainda mais antiga. No século XIV, o bispo francês Nicole Oresme desenhava a “intensidade” de uma qualidade com segmentos verticais sobre uma linha horizontal — o embrião do nosso gráfico v × t. Ele percebeu que a área da figura representava a quantidade total. Três séculos depois, René Descartes criou o sistema de coordenadas que hoje usamos em todo gráfico S × t.',
  p:[['Nicole Oresme','c. 1320–1382',1360,'Representou grandezas variáveis com figuras geométricas, antecipando os gráficos e a ideia de “área = deslocamento”.'],
     ['Galileu Galilei','1564–1642',1638,'Definiu rigorosamente o movimento uniforme em Duas Novas Ciências.'],
     ['René Descartes','1596–1650',1637,'Criou a geometria analítica e o plano cartesiano, base de todos os gráficos do movimento.']]},
 deduc:[
  {t:'A função horária do MU',p:['No MU a velocidade é constante, então a velocidade média é igual à velocidade em qualquer instante: v = ΔS/Δt.','Começando a contar o tempo em t₀ = 0: Δt = t − 0 = t, e ΔS = S − S₀.','Substituindo: v = (S − S₀)/t → S − S₀ = v·t.','<span class="fx">S = S₀ + v·t</span>','É a equação de uma reta: S₀ é onde a reta corta o eixo vertical e v é a inclinação.']},
  {t:'Por que 3,6?',p:['1 km = 1000 m e 1 h = 3600 s.','1 km/h = 1000 m / 3600 s = 1/3,6 m/s.','<span class="fx">km/h ÷ 3,6 = m/s</span>']},
  {t:'Velocidade média em dois trechos iguais',p:['Cada metade tem comprimento D/2: t₁ = (D/2)/v₁ e t₂ = (D/2)/v₂.','v<sub>m</sub> = D/(t₁ + t₂) = D / [D/(2v₁) + D/(2v₂)].','Simplificando D:','<span class="fx">v<sub>m</sub> = 2·v₁·v₂ / (v₁ + v₂)</span>','É a média harmônica — sempre menor que a média aritmética, porque o móvel passa mais tempo no trecho lento.']}],
 n1:[
  {e:'Um ônibus percorre 240 km em 4 h. Sua velocidade média é:',o:['40 km/h','60 km/h','80 km/h','960 km/h'],c:1,r:'v<sub>m</sub> = 240 ÷ 4 = 60 km/h.'},
  {e:'72 km/h correspondem a:',o:['7,2 m/s','20 m/s','36 m/s','259 m/s'],c:1,r:'72 ÷ 3,6 = 20 m/s.'},
  {e:'Um móvel obedece à função S = 10 + 5t (SI). Sua posição inicial e sua velocidade são:',o:['5 m e 10 m/s','10 m e 5 m/s','15 m e 0','10 m e 15 m/s'],c:1,r:'Comparando com S = S₀ + v·t: S₀ = 10 m e v = 5 m/s.'}],
 resumo:['v<sub>m</sub> = ΔS/Δt; km/h ÷ 3,6 = m/s.','MU: velocidade constante, S = S₀ + v·t.','Gráfico S × t: reta (inclinação = v). Gráfico v × t: área = ΔS.','Mesmo sentido: v<sub>rel</sub> = diferença; sentidos opostos: soma.','Encontro: iguale S<sub>A</sub> = S<sub>B</sub>.']
},
muv:{
 abre:'Um carro esportivo vai de 0 a 100 km/h em 3 segundos. Um carro popular leva 12. O que exatamente o esportivo tem “a mais”? A resposta tem nome: aceleração.',
 hist:{t:'Antes de Galileu, um grupo de estudiosos do Merton College, em Oxford, já havia descoberto no século XIV uma regra curiosa: um corpo que acelera uniformemente percorre a mesma distância que outro que andasse o tempo todo com a velocidade média entre a inicial e a final. Oresme deu a essa regra uma prova geométrica com a área de um trapézio. Galileu, sem relógios precisos, fez bolas descerem planos inclinados e mediu o tempo com relógios de água. Descobriu que as distâncias percorridas em tempos iguais seguem os números ímpares — 1, 3, 5, 7… — e que a distância total cresce com o quadrado do tempo. A equação que dispensa o tempo leva, nos livros brasileiros, o nome de Evangelista Torricelli, discípulo de Galileu.',
  p:[['Calculadores de Merton','séc. XIV',1335,'Enunciaram a “regra da velocidade média” para o movimento uniformemente acelerado.'],
     ['Nicole Oresme','c. 1320–1382',1360,'Provou geometricamente a regra de Merton usando a área sob o gráfico.'],
     ['Galileu Galilei','1564–1642',1604,'Com planos inclinados, descobriu que a distância cresce com t² (regra dos números ímpares).'],
     ['Evangelista Torricelli','1608–1647',1644,'Discípulo de Galileu; dá nome, nos livros brasileiros, à equação v² = v₀² + 2aΔS.']]},
 deduc:[
  {t:'Função da velocidade',p:['Aceleração constante: a = Δv/Δt = (v − v₀)/(t − 0).','Isolando v:','<span class="fx">v = v₀ + a·t</span>']},
  {t:'Função horária das posições (pela área)',p:['No gráfico v × t, a área sob a reta é o deslocamento.','Entre 0 e t, a figura é um trapézio de bases v₀ e v e altura t: ΔS = (v₀ + v)·t/2.','Trocando v por v₀ + a·t: ΔS = (2v₀ + a·t)·t/2 = v₀·t + a·t²/2.','<span class="fx">S = S₀ + v₀·t + a·t²/2</span>']},
  {t:'Equação de Torricelli',p:['Da função da velocidade: t = (v − v₀)/a.','Substitua em ΔS = (v₀ + v)·t/2: ΔS = (v₀ + v)(v − v₀)/(2a) = (v² − v₀²)/(2a).','<span class="fx">v² = v₀² + 2·a·ΔS</span>','Use quando o problema não fala do tempo.']}],
 n1:[
  {e:'Um carro vai de 0 a 30 m/s em 10 s. Sua aceleração média é:',o:['0,3 m/s²','3 m/s²','30 m/s²','300 m/s²'],c:1,r:'a = Δv/Δt = 30/10 = 3 m/s².'},
  {e:'Na função v = 4 + 2t (SI), a velocidade em t = 5 s é:',o:['10 m/s','14 m/s','20 m/s','6 m/s'],c:1,r:'v = 4 + 2·5 = 14 m/s.'},
  {e:'Um corpo parte do repouso com a = 2 m/s². Que distância percorre em 4 s?',o:['8 m','16 m','32 m','4 m'],c:1,r:'ΔS = a·t²/2 = 2·16/2 = 16 m.'}],
 resumo:['a = Δv/Δt (m/s²).','v = v₀ + a·t;  S = S₀ + v₀·t + a·t²/2;  v² = v₀² + 2aΔS.','Acelerado: v e a com mesmo sinal. Retardado: sinais opostos.','S × t: parábola. v × t: reta (inclinação = a, área = ΔS).']
},
queda:{
 abre:'Se você soltar ao mesmo tempo um martelo e uma pena, qual chega primeiro ao chão? Um astronauta fez esse teste na Lua — e a resposta surpreende.',
 hist:{t:'Aristóteles achava que, no ar ou na água, os corpos mais pesados caem mais rápido — e que o vácuo não poderia existir. Em 1586, o engenheiro Simon Stevin soltou duas bolas de chumbo, uma dez vezes mais pesada, de uns 9 m de altura: chegaram praticamente juntas. Galileu encontrou a regra matemática da queda estudando rampas e publicou em Duas Novas Ciências (1638). A famosa cena da Torre de Pisa só aparece numa biografia escrita por seu discípulo Viviani, publicada em 1717, e provavelmente não aconteceu como é contada. A prova mais limpa veio em 1971: na Lua, sem ar, David Scott soltou um martelo e uma pena, que tocaram o solo juntos.',
  p:[['Aristóteles','384–322 a.C.',-350,'Explicava a queda pelo “lugar natural” das coisas; achava que, num meio, o mais pesado cai mais rápido.'],
     ['Simon Stevin','1548–1620',1586,'Soltou bolas de chumbo de pesos diferentes e mostrou que caem praticamente juntas.'],
     ['Galileu Galilei','1564–1642',1638,'Com rampas e matemática, mostrou que a distância de queda cresce com o quadrado do tempo.'],
     ['Vincenzo Viviani','1622–1703',1717,'Discípulo e biógrafo de Galileu; foi quem contou a história da Torre de Pisa.'],
     ['David Scott','1932–',1971,'Na Apollo 15, soltou um martelo e uma pena na Lua: chegaram juntos ao solo.']],
  fontes:[['BASSALO, J. M. F. As leis do pêndulo, as da queda livre e a composição de velocidades de Galileu. Seara da Ciência (UFC).','https://seara.ufc.br/wp-content/uploads/2019/03/folclore108.pdf'],
     ['MEDEIROS, A. A. Análise da historiografia de Galileu e o movimento da queda dos corpos nos livros didáticos de física do ensino médio. Dissertação (Mestrado) – UEL, 2013.','https://pos.uel.br/pecem/wp-content/uploads/2021/08/MEDEIROS-Ana-Aline-de.pdf'],
     ['BRITO, A. A. S. O plano inclinado: um problema desde Galileu. Caderno Catarinense de Ensino de Física, v. 2, n. 2, p. 57-63, 1985 (UFPB).','https://dialnet.unirioja.es/descarga/articulo/5165937.pdf'],
     ['Para aprofundar: KOYRÉ, A. Estudos Galilaicos; COHEN, I. B. O Nascimento de uma Nova Física.','']]},
 deduc:[
  {t:'Queda livre a partir do MUV',p:['A queda livre é um MUV com v₀ = 0 e a = g, orientando a trajetória para baixo.','De S = S₀ + v₀t + at²/2, com ΔS = h:','<span class="fx">h = g·t²/2</span>','De v = v₀ + at:','<span class="fx">v = g·t</span>','De Torricelli:','<span class="fx">v² = 2·g·h</span>']},
  {t:'Altura máxima no lançamento para cima',p:['Na subida, a = −g. No ponto mais alto, v = 0.','Torricelli: 0 = v₀² − 2·g·H.','<span class="fx">H = v₀² / (2g)</span>','E o tempo de subida, de 0 = v₀ − g·t:','<span class="fx">t<sub>s</sub> = v₀ / g</span>']}],
 n1:[
  {e:'Um objeto cai em queda livre durante 3 s (g = 10 m/s²). Sua velocidade final é:',o:['3 m/s','10 m/s','30 m/s','45 m/s'],c:2,r:'v = g·t = 10·3 = 30 m/s.'},
  {e:'Uma bola é lançada para cima a 20 m/s (g = 10 m/s²). A altura máxima é:',o:['10 m','20 m','40 m','200 m'],c:1,r:'H = v₀²/2g = 400/20 = 20 m.'},
  {e:'De que altura um corpo, solto do repouso, cai em 2 s? (g = 10 m/s²)',o:['10 m','20 m','40 m','5 m'],c:1,r:'h = g·t²/2 = 10·4/2 = 20 m.'}],
 resumo:['Sem ar, todos os corpos caem com a mesma aceleração g ≈ 10 m/s².','Queda livre: h = gt²/2, v = gt, v² = 2gh.','Lançamento para cima: t<sub>s</sub> = v₀/g, H = v₀²/2g.','No topo: v = 0, mas a aceleração continua g.']
},
lancamentos:{
 abre:'Um jogador chuta a bola várias vezes com a mesma força, mudando só a inclinação. Qual ângulo leva a bola mais longe? Os artilheiros do século XVI já disputavam essa resposta.',
 hist:{t:'Os canhões mudaram a guerra no Renascimento — e criaram um problema de matemática: onde a bala vai cair? Em 1537, o matemático italiano Niccolò Tartaglia publicou a Nova Scientia, o primeiro livro de balística, e afirmou que o maior alcance ocorria com o canhão inclinado a 45°. Mas ele ainda imaginava a trajetória como uma reta seguida de um arco e de uma queda vertical. Foi Galileu, em 1638, quem resolveu o problema separando o movimento em duas partes independentes — uma horizontal, uniforme, e outra vertical, acelerada — e provou que a trajetória é uma parábola.',
  p:[['Niccolò Tartaglia','c. 1500–1557',1537,'Escreveu o primeiro livro de balística e indicou 45° como ângulo de maior alcance.'],
     ['Galileu Galilei','1564–1642',1638,'Provou que a trajetória de um projétil é uma parábola, compondo um MU horizontal com um MUV vertical.']]},
 deduc:[
  {t:'Tempo de queda no lançamento horizontal',p:['Na vertical, o corpo começa com vᵧ = 0 e cai com aceleração g: é uma queda livre.','h = g·t²/2 → t² = 2h/g.','<span class="fx">t = √(2h/g)</span>','Por isso o tempo de queda não depende da velocidade horizontal.']},
  {t:'Alcance do lançamento oblíquo',p:['Componentes: v₀ₓ = v₀·cos θ e v₀ᵧ = v₀·sen θ.','Tempo total de voo (subida + descida): T = 2·v₀·sen θ / g.','Na horizontal é MU: A = v₀ₓ·T = v₀·cos θ · 2·v₀·sen θ / g.','Como 2·sen θ·cos θ = sen(2θ):','<span class="fx">A = v₀²·sen(2θ) / g</span>','O seno vale no máximo 1, quando 2θ = 90°: o maior alcance é em θ = 45°.']}],
 n1:[
  {e:'No lançamento horizontal, sem resistência do ar, o movimento horizontal é:',o:['uniformemente acelerado.','uniforme.','em queda livre.','circular.'],c:1,r:'Na horizontal não há força (só o peso, que é vertical): a velocidade horizontal é constante, um MU.'},
  {e:'Uma bola cai de uma mesa de 1,25 m (g = 10 m/s²). O tempo de queda é:',o:['0,25 s','0,5 s','1,25 s','2,5 s'],c:1,r:'t = √(2·1,25/10) = √0,25 = 0,5 s.'},
  {e:'No ponto mais alto de um lançamento oblíquo, a velocidade do projétil é:',o:['zero.','apenas a componente horizontal.','apenas a componente vertical.','máxima.'],c:1,r:'No topo vᵧ = 0, mas vₓ continua a mesma: sobra só a componente horizontal.'}],
 resumo:['Movimentos independentes: horizontal = MU, vertical = MUV.','Horizontal: t = √(2h/g), D = v₀·t.','Oblíquo: v₀ₓ = v₀cos θ, v₀ᵧ = v₀sen θ, A = v₀²sen(2θ)/g.','Maior alcance em 45°; ângulos complementares dão o mesmo alcance.']
},
vetores:{
 abre:'Um barco atravessa um rio apontando para a outra margem, mas chega bem mais abaixo. Para onde ele “realmente” foi? Para responder, precisamos de setas — os vetores.',
 hist:{t:'Simon Stevin, por volta de 1586, já usava a regra do paralelogramo para combinar forças. Mas a palavra “vetor” só apareceu no século XIX, com o irlandês William Rowan Hamilton, que inventou os quatérnions. Era uma matemática poderosa, porém difícil. Nos anos 1880, o americano Josiah Willard Gibbs e o inglês Oliver Heaviside, trabalhando de forma independente, simplificaram tudo e criaram a análise vetorial que usamos hoje.',
  p:[['Simon Stevin','1548–1620',1586,'Usou o paralelogramo para compor forças.'],
     ['William R. Hamilton','1805–1865',1843,'Criou os quatérnions e introduziu o termo “vetor”.'],
     ['J. Willard Gibbs','1839–1903',1881,'Organizou a análise vetorial moderna (junto com Heaviside).'],
     ['Oliver Heaviside','1850–1925',1885,'Simplificou as equações do eletromagnetismo usando vetores.']]},
 deduc:[
  {t:'Resultante de dois vetores (lei dos cossenos)',p:['Monte o paralelogramo com os vetores a e b e o ângulo θ entre eles.','O triângulo formado por a, b e R tem ângulo (180° − θ) oposto a R.','Lei dos cossenos: R² = a² + b² − 2ab·cos(180° − θ).','Como cos(180° − θ) = −cos θ:','<span class="fx">R² = a² + b² + 2ab·cos θ</span>','θ = 0°: R = a + b. θ = 180°: R = |a − b|. θ = 90°: Pitágoras.']}],
 n1:[
  {e:'Dois vetores perpendiculares têm módulos 6 e 8. A resultante vale:',o:['2','10','14','48'],c:1,r:'R² = 36 + 64 = 100 → R = 10.'},
  {e:'Duas forças de 5 N e 3 N, na mesma direção e em sentidos opostos, têm resultante:',o:['8 N','2 N','15 N','0'],c:1,r:'Sentidos opostos: R = 5 − 3 = 2 N, no sentido da maior.'},
  {e:'A componente horizontal de um vetor de 20 m/s a 60° com a horizontal (cos 60° = 0,5) é:',o:['10 m/s','17 m/s','20 m/s','40 m/s'],c:0,r:'Vₓ = 20·cos 60° = 10 m/s.'}],
 resumo:['Vetor: módulo, direção e sentido.','R² = a² + b² + 2ab·cos θ; |a − b| ≤ R ≤ a + b.','Perpendiculares: Pitágoras.','Decomposição: Vₓ = V cos θ, Vᵧ = V sen θ.']
},
circular:{
 abre:'Na bicicleta, por que a marcha “pesada” faz você andar mais rápido com a mesma pedalada? A resposta está nas engrenagens e numa grandeza chamada frequência.',
 hist:{t:'Para os gregos, o círculo era a forma perfeita, e por isso Ptolomeu explicava o céu com círculos sobre círculos. A física do movimento circular, porém, só nasceu no século XVII. O holandês Christiaan Huygens, inventor do relógio de pêndulo, calculou a “força centrífuga” e chegou à relação a = v²/R — resultado publicado em parte no Horologium Oscillatorium (1673). Newton chegou à mesma fórmula de forma independente e a usou para entender a órbita da Lua. Já o radiano, a unidade “natural” dos ângulos, só recebeu esse nome em 1873.',
  p:[['Cláudio Ptolomeu','c. 100–170',150,'Descreveu o movimento dos astros com combinações de círculos.'],
     ['Christiaan Huygens','1629–1695',1673,'Calculou a aceleração no movimento circular: a = v²/R.'],
     ['Isaac Newton','1643–1727',1687,'Mostrou que a força que mantém a Lua em órbita aponta para o centro da Terra.']]},
 deduc:[
  {t:'Relação v = ω·R',p:['Numa volta completa, o ponto percorre o perímetro 2πR no tempo T: v = 2πR/T.','A velocidade angular de uma volta é ω = 2π/T.','Comparando:','<span class="fx">v = ω·R</span>']},
  {t:'Transmissão por correia',p:['A correia não escorrega: as bordas das polias têm a mesma velocidade linear, v<sub>A</sub> = v<sub>B</sub>.','v = 2π·f·R, então 2π·f<sub>A</sub>·R<sub>A</sub> = 2π·f<sub>B</sub>·R<sub>B</sub>.','<span class="fx">f<sub>A</sub>·R<sub>A</sub> = f<sub>B</sub>·R<sub>B</sub></span>','Raio e frequência são inversamente proporcionais: a polia menor gira mais rápido.']}],
 n1:[
  {e:'Uma roda dá 120 voltas por minuto. Sua frequência é:',o:['0,5 Hz','2 Hz','120 Hz','7200 Hz'],c:1,r:'f = 120/60 = 2 Hz.'},
  {e:'Se o período de um movimento é 0,25 s, a frequência é:',o:['0,25 Hz','2,5 Hz','4 Hz','25 Hz'],c:2,r:'f = 1/T = 1/0,25 = 4 Hz.'},
  {e:'Um ponto gira com ω = 4 rad/s num círculo de raio 0,5 m. Sua velocidade linear é:',o:['0,125 m/s','2 m/s','8 m/s','4,5 m/s'],c:1,r:'v = ω·R = 4·0,5 = 2 m/s.'}],
 resumo:['f = 1/T; 60 rpm = 1 Hz.','ω = 2π/T = 2πf; v = ω·R.','a<sub>cp</sub> = v²/R = ω²R, sempre para o centro.','Correia/contato: mesma v (f·R constante). Mesmo eixo: mesma ω.']
},
newton:{
 abre:'Por que você é jogado para a frente quando o ônibus freia de repente, se ninguém empurrou você? Isaac Newton responderia com a primeira de suas três leis.',
 hist:{t:'Galileu percebeu que uma bola rolando num plano perfeitamente liso continuaria rolando para sempre. René Descartes, em 1644, deixou a ideia mais clara: sem interferências, um corpo segue em linha reta com velocidade constante. Em 1687, Isaac Newton reuniu tudo nos Philosophiæ Naturalis Principia Mathematica, talvez o livro mais importante da história da ciência: três leis que explicam desde uma maçã caindo até o movimento dos planetas. A unidade de força só recebeu o nome “newton” oficialmente em 1948.',
  p:[['Galileu Galilei','1564–1642',1638,'Formulou a ideia de inércia com experimentos de planos inclinados.'],
     ['René Descartes','1596–1650',1644,'Enunciou que, sem interferência, um corpo segue em linha reta com velocidade constante.'],
     ['Isaac Newton','1643–1727',1687,'Publicou as três leis do movimento nos Principia.']]},
 deduc:[
  {t:'O que significa 1 newton',p:['Pela 2ª lei, F = m·a.','Uma força de 1 N é a que dá a uma massa de 1 kg a aceleração de 1 m/s².','<span class="fx">1 N = 1 kg·m/s²</span>','O peso de uma maçã pequena (cerca de 100 g) é aproximadamente 1 N.']},
  {t:'Peso a partir da 2ª lei',p:['Em queda livre, a única força é o peso e a aceleração é g.','Aplicando F<sub>R</sub> = m·a com F<sub>R</sub> = P e a = g:','<span class="fx">P = m·g</span>']}],
 n1:[
  {e:'Uma força resultante de 30 N age sobre um corpo de 6 kg. A aceleração é:',o:['0,2 m/s²','5 m/s²','24 m/s²','180 m/s²'],c:1,r:'a = F/m = 30/6 = 5 m/s².'},
  {e:'O peso de um corpo de 8 kg na Terra (g = 10 m/s²) é:',o:['0,8 N','8 N','18 N','80 N'],c:3,r:'P = m·g = 8·10 = 80 N.'},
  {e:'A tendência de um corpo manter seu estado de repouso ou de movimento retilíneo uniforme é chamada de:',o:['peso','inércia','impulso','energia'],c:1,r:'É a inércia, tema da 1ª lei de Newton.'}],
 resumo:['1ª lei: F<sub>R</sub> = 0 → repouso ou MRU (inércia).','2ª lei: F<sub>R</sub> = m·a.','Peso: P = m·g. Massa não muda; peso depende do local.','3ª lei: ação e reação em corpos diferentes — não se anulam.']
},
aplicacoes:{
 abre:'Numa balança dentro de um elevador, seu “peso” muda quando ele arranca. Você engordou? Não — e as leis de Newton explicam exatamente quanto a balança vai marcar.',
 hist:{t:'O plano inclinado é uma das máquinas simples mais antigas. Simon Stevin, em 1586, explicou seu equilíbrio com um argumento genial: um colar de esferas apoiado sobre dois planos inclinados não fica girando sozinho para sempre — se ficasse, seria um moto-perpétuo. Daí ele deduziu como o peso se divide ao longo da rampa. Dois séculos depois, em 1784, o inglês George Atwood construiu uma máquina com duas massas penduradas numa polia para “desacelerar” a queda e medir a aceleração com precisão — a máquina de Atwood, até hoje usada em laboratórios.',
  p:[['Simon Stevin','1548–1620',1586,'Explicou o equilíbrio no plano inclinado com o “colar de esferas”.'],
     ['George Atwood','1745–1807',1784,'Criou a máquina de Atwood para medir acelerações com precisão.']]},
 deduc:[
  {t:'Aceleração no plano inclinado sem atrito',p:['Decomponha o peso: Pₓ = m·g·sen θ (ao longo da rampa) e Pᵧ = m·g·cos θ (equilibrado pela normal).','Ao longo da rampa, a única força é Pₓ: m·a = m·g·sen θ.','A massa se cancela:','<span class="fx">a = g·sen θ</span>']},
  {t:'Máquina de Atwood',p:['Corpo 1 (maior massa) desce; corpo 2 sobe. Para cada um: P₁ − T = m₁·a  e  T − P₂ = m₂·a.','Somando as equações, a tração some: P₁ − P₂ = (m₁ + m₂)·a.','<span class="fx">a = (m₁ − m₂)·g / (m₁ + m₂)</span>']},
  {t:'Peso aparente no elevador',p:['A balança mede a normal N. Com aceleração para cima: N − P = m·a.','<span class="fx">N = m·(g + a)</span>','Com aceleração para baixo, N = m·(g − a).']}],
 n1:[
  {e:'Dois blocos de 2 kg e 3 kg, encostados, são empurrados por 10 N num piso sem atrito. A aceleração do conjunto é:',o:['2 m/s²','5 m/s²','3,3 m/s²','50 m/s²'],c:0,r:'a = F/(m₁ + m₂) = 10/5 = 2 m/s².'},
  {e:'Uma pessoa de 50 kg está num elevador parado. A balança marca (g = 10 m/s²):',o:['0 N','50 N','500 N','5000 N'],c:2,r:'Parado: N = P = m·g = 500 N.'},
  {e:'No plano inclinado, a componente do peso que puxa o bloco rampa abaixo é:',o:['P·cos θ','P·sen θ','P','N'],c:1,r:'Pₓ = P·sen θ, paralela à rampa.'}],
 resumo:['Isole cada corpo e aplique F<sub>R</sub> = m·a.','Atalho: a = (forças a favor − contra)/(soma das massas).','Elevador: N = m(g ± a).','Plano inclinado: Pₓ = P sen θ, Pᵧ = P cos θ; sem atrito a = g sen θ.']
},
atrito:{
 abre:'Sem atrito, você não conseguiria dar um único passo. Ele atrapalha — mas também é ele que segura o carro na curva. Como uma força pode ser vilã e heroína ao mesmo tempo?',
 hist:{t:'Leonardo da Vinci estudou o atrito por volta de 1500, arrastando blocos em seus cadernos, e notou que a força de atrito não depende da área de contato — mas suas anotações ficaram esquecidas por séculos. Em 1699, o francês Guillaume Amontons redescobriu as leis: o atrito é proporcional à força que aperta as superfícies (a normal) e não depende da área. Em 1781, Charles-Augustin de Coulomb, o mesmo da lei das cargas elétricas, mostrou a diferença entre o atrito estático e o cinético. Por isso essas regras são chamadas de leis de Amontons–Coulomb.',
  p:[['Leonardo da Vinci','1452–1519',1500,'Fez os primeiros estudos sistemáticos do atrito.'],
     ['Guillaume Amontons','1663–1705',1699,'Mostrou que o atrito é proporcional à normal e independe da área.'],
     ['Charles-Augustin de Coulomb','1736–1806',1781,'Distinguiu atrito estático e cinético.'],
     ['Christiaan Huygens','1629–1695',1673,'Calculou a força necessária para manter um corpo em trajetória circular.']]},
 deduc:[
  {t:'Desaceleração causada pelo atrito',p:['Num piso horizontal, N = m·g e F<sub>at</sub> = μ·m·g.','Se o atrito é a única força horizontal: m·a = μ·m·g.','<span class="fx">a = μ·g</span>','Não depende da massa do corpo.']},
  {t:'Velocidade máxima na curva plana',p:['O atrito faz o papel de força centrípeta: F<sub>at</sub> = m·v²/R.','No limite, F<sub>at</sub> = μ·m·g: μ·m·g = m·v²/R.','<span class="fx">v<sub>máx</sub> = √(μ·g·R)</span>']}],
 n1:[
  {e:'Um bloco de 10 kg desliza num piso com μ = 0,2 (g = 10 m/s²). A força de atrito é:',o:['2 N','20 N','50 N','200 N'],c:1,r:'F<sub>at</sub> = μ·N = 0,2·100 = 20 N.'},
  {e:'A força de atrito cinético depende:',o:['da área de contato.','da velocidade do corpo.','da normal e do tipo das superfícies.','apenas da massa.'],c:2,r:'F<sub>at</sub> = μ·N: depende da normal e do coeficiente μ, que depende das superfícies.'},
  {e:'Um carro de 1000 kg faz uma curva de raio 50 m a 10 m/s. A força centrípeta é:',o:['200 N','2000 N','500 N','20 000 N'],c:1,r:'F<sub>cp</sub> = m·v²/R = 1000·100/50 = 2000 N.'}],
 resumo:['F<sub>at</sub> = μ·N; estático até μₑN, cinético μ<sub>c</sub>N.','Atrito se opõe ao escorregamento (e ajuda a andar).','Resistência do ar cresce com v; velocidade terminal quando iguala o peso.','F<sub>cp</sub> = m·v²/R aponta para o centro.']
},
energia:{
 abre:'Uma montanha-russa não tem motor durante a maior parte do percurso. De onde vem toda aquela velocidade? A resposta é uma das ideias mais poderosas da Física: a energia se transforma, mas não some.',
 hist:{t:'No fim do século XVII, uma briga dividiu a ciência: Descartes dizia que o que se conserva é m·v; o alemão Gottfried Leibniz defendia a “força viva”, m·v². A francesa Émilie du Châtelet tomou partido de Leibniz com base em experimentos em que bolas caíam sobre argila: dobrando a velocidade, a marca ficava quatro vezes mais funda. Em 1807, Thomas Young usou a palavra “energia” no sentido moderno, e em 1829 Gaspard-Gustave Coriolis definiu o trabalho e colocou o ½ em ½·m·v². Nos anos 1840, James Prescott Joule mostrou que trabalho mecânico se transforma em calor numa proporção fixa: nascia o princípio da conservação da energia. Já a potência ganhou o nome de James Watt, o engenheiro das máquinas a vapor.',
  p:[['Gottfried Leibniz','1646–1716',1686,'Propôs a “força viva” m·v², antecessora da energia cinética.'],
     ['Émilie du Châtelet','1706–1749',1740,'Defendeu a força viva com base em experimentos e traduziu os Principia de Newton para o francês.'],
     ['James Watt','1736–1819',1782,'Aperfeiçoou a máquina a vapor e definiu o cavalo-vapor; a unidade de potência leva seu nome.'],
     ['Gaspard-Gustave Coriolis','1792–1843',1829,'Definiu trabalho e a energia cinética ½·m·v².'],
     ['James P. Joule','1818–1889',1845,'Mediu o equivalente mecânico do calor: base da conservação da energia.']]},
 deduc:[
  {t:'Teorema da energia cinética',p:['Força resultante constante F ao longo de d: τ = F·d = m·a·d.','Torricelli: v² = v₀² + 2·a·d → a·d = (v² − v₀²)/2.','Substituindo: τ = m·(v² − v₀²)/2 = m·v²/2 − m·v₀²/2.','<span class="fx">τ<sub>R</sub> = ΔE<sub>c</sub></span>','Daí vem o ½ da energia cinética.']},
  {t:'Velocidade de queda pela energia',p:['Sem atrito: E<sub>mec</sub> no alto = E<sub>mec</sub> embaixo.','m·g·h + 0 = 0 + m·v²/2.','A massa se cancela:','<span class="fx">v = √(2·g·h)</span>','O mesmo resultado da queda livre — mas vale para qualquer rampa sem atrito!']}],
 n1:[
  {e:'A energia cinética de um corpo de 2 kg a 3 m/s é:',o:['3 J','6 J','9 J','18 J'],c:2,r:'E<sub>c</sub> = m·v²/2 = 2·9/2 = 9 J.'},
  {e:'A energia potencial de um corpo de 5 kg a 4 m de altura (g = 10 m/s²) é:',o:['20 J','50 J','200 J','2000 J'],c:2,r:'E<sub>p</sub> = m·g·h = 5·10·4 = 200 J.'},
  {e:'Uma força de 50 N desloca um corpo 4 m na mesma direção e sentido. O trabalho é:',o:['12,5 J','54 J','200 J','0'],c:2,r:'τ = F·d = 50·4 = 200 J.'}],
 resumo:['τ = F·d·cos θ; τ<sub>P</sub> = ±mgh.','E<sub>c</sub> = mv²/2; τ<sub>R</sub> = ΔE<sub>c</sub>.','E<sub>p</sub> = mgh; E<sub>el</sub> = kx²/2.','Sem atrito: E<sub>mec</sub> se conserva. Com atrito, parte vira calor.','P = τ/Δt (W); η = P<sub>útil</sub>/P<sub>total</sub>.']
},
impulso:{
 abre:'Por que um goleiro recua as mãos ao segurar uma bola chutada com força? E por que uma espingarda dá um “coice” no ombro de quem atira?',
 hist:{t:'Descartes foi o primeiro a falar em “quantidade de movimento”, em 1644, mas cometeu um erro: tratou-a sem sentido, como um número sempre positivo. Em 1668, a Royal Society de Londres lançou um desafio sobre colisões, e três cientistas responderam: John Wallis, Christopher Wren (o arquiteto da Catedral de São Paulo, em Londres) e Christiaan Huygens. As respostas mostraram que o que se conserva é m·v levando em conta o sentido — uma grandeza vetorial. Newton incorporou essa ideia à sua segunda lei: a força é a rapidez com que a quantidade de movimento muda.',
  p:[['René Descartes','1596–1650',1644,'Introduziu a ideia de quantidade de movimento.'],
     ['John Wallis','1616–1703',1668,'Estudou as colisões inelásticas.'],
     ['Christopher Wren','1632–1723',1668,'Estudou colisões elásticas; também foi um grande arquiteto.'],
     ['Christiaan Huygens','1629–1695',1669,'Mostrou a conservação nas colisões elásticas, considerando o sentido.']]},
 deduc:[
  {t:'Teorema do impulso',p:['2ª lei: F = m·a, e a = Δv/Δt.','F = m·Δv/Δt → F·Δt = m·Δv = Δ(m·v).','<span class="fx">I = F·Δt = ΔQ</span>','Para a mesma ΔQ, aumentar Δt diminui F: é o princípio do airbag.']},
  {t:'Conservação em sistema isolado',p:['Na colisão, A empurra B com F e B empurra A com −F (3ª lei), durante o mesmo Δt.','Então ΔQ<sub>B</sub> = F·Δt e ΔQ<sub>A</sub> = −F·Δt.','Somando: ΔQ<sub>A</sub> + ΔQ<sub>B</sub> = 0.','<span class="fx">Q<sub>antes</sub> = Q<sub>depois</sub></span>']}],
 n1:[
  {e:'A quantidade de movimento de um carro de 800 kg a 20 m/s é:',o:['40 kg·m/s','820 kg·m/s','16 000 kg·m/s','160 000 kg·m/s'],c:2,r:'Q = m·v = 800·20 = 16 000 kg·m/s.'},
  {e:'Uma força de 200 N age durante 0,05 s. O impulso é:',o:['10 N·s','4000 N·s','200 N·s','0,25 N·s'],c:0,r:'I = F·Δt = 200·0,05 = 10 N·s.'},
  {e:'Na colisão em que os corpos seguem grudados, conserva-se:',o:['apenas a energia cinética.','apenas a quantidade de movimento.','ambas.','nenhuma das duas.'],c:1,r:'Em toda colisão (sistema isolado) Q se conserva. Na perfeitamente inelástica, parte da energia cinética se perde.'}],
 resumo:['Q = m·v (vetorial); I = F·Δt = ΔQ.','Sistema isolado: Q<sub>antes</sub> = Q<sub>depois</sub>.','Elástica: conserva E<sub>c</sub> (e = 1). Inelástica: grudam (e = 0).','Mais tempo de contato → menos força.']
},
gravitacao:{
 abre:'A mesma força que faz uma manga cair do pé mantém a Lua girando em volta da Terra. Foi preciso um gênio para perceber isso — e uma longa corrida de revezamento de quase 2000 anos.',
 hist:{t:'Ptolomeu colocou a Terra no centro do Universo, e assim ficou por 1400 anos. Em 1543, Nicolau Copérnico propôs que os planetas giram em torno do Sol. O dinamarquês Tycho Brahe passou décadas medindo a posição dos planetas com precisão inédita, a olho nu. Seu assistente, Johannes Kepler, usou esses dados para descobrir que as órbitas são elipses e enunciou suas leis em 1609 e 1619. Em 1687, Newton explicou por que as leis de Kepler funcionam: a gravitação universal. Faltava um número: a constante G. Ela foi obtida a partir da experiência da balança de torção de Henry Cavendish, em 1798, que ficou conhecida como “pesar a Terra”.',
  p:[['Cláudio Ptolomeu','c. 100–170',150,'Modelo geocêntrico, com a Terra no centro.'],
     ['Nicolau Copérnico','1473–1543',1543,'Modelo heliocêntrico, com o Sol no centro.'],
     ['Tycho Brahe','1546–1601',1580,'Fez as medições astronômicas mais precisas antes do telescópio.'],
     ['Johannes Kepler','1571–1630',1609,'Descobriu as três leis do movimento planetário (1609 e 1619).'],
     ['Isaac Newton','1643–1727',1687,'Lei da gravitação universal.'],
     ['Henry Cavendish','1731–1810',1798,'Com a balança de torção, mediu a atração entre massas e permitiu calcular G.']]},
 deduc:[
  {t:'Gravidade na superfície de um planeta',p:['O peso de um corpo é a força gravitacional do planeta: m·g = G·M·m/R².','A massa m se cancela:','<span class="fx">g = G·M / R²</span>']},
  {t:'Velocidade de um satélite em órbita circular',p:['A gravidade é a força centrípeta: G·M·m/r² = m·v²/r.','Cancelando m e um r:','<span class="fx">v = √(G·M / r)</span>','Não depende da massa do satélite.']},
  {t:'3ª lei de Kepler a partir de Newton',p:['Numa órbita circular, v = 2πr/T. Substituindo em v² = GM/r: 4π²r²/T² = GM/r.','<span class="fx">T²/r³ = 4π² / (G·M)</span>','O lado direito só depende da massa do Sol: é a mesma constante para todos os planetas.']}],
 n1:[
  {e:'Se a distância entre dois corpos dobra, a força gravitacional entre eles:',o:['dobra.','cai à metade.','cai a um quarto.','quadruplica.'],c:2,r:'F ∝ 1/d²: com 2d, a força fica F/4.'},
  {e:'Segundo a 1ª lei de Kepler, as órbitas dos planetas são:',o:['circunferências com o Sol no centro.','elipses com o Sol num dos focos.','retas.','parábolas.'],c:1,r:'Elipses, com o Sol ocupando um dos focos.'},
  {e:'A aceleração da gravidade na superfície de um planeta depende:',o:['da massa do corpo que cai.','da massa e do raio do planeta.','apenas do raio.','da velocidade do corpo.'],c:1,r:'g = G·M/R²: depende da massa M e do raio R do planeta.'}],
 resumo:['Kepler: elipses; áreas iguais em tempos iguais; T²/R³ constante.','F = G·M·m/d² (dobra d → F/4).','g = G·M/R².','Satélite: v = √(GM/r), não depende da sua massa.']
},
estatica:{
 abre:'“Dê-me um ponto de apoio e moverei o mundo.” A frase é atribuída a Arquimedes. Exagero? Com uma alavanca longa o bastante, a Física diz que não.',
 hist:{t:'Arquimedes de Siracusa, no século III a.C., demonstrou a lei da alavanca: duas massas se equilibram quando estão a distâncias do apoio inversamente proporcionais aos seus pesos. Diz a tradição que ele moveu um navio inteiro sozinho usando alavancas e roldanas. Quase dois mil anos depois, Simon Stevin estudou o equilíbrio de forças inclinadas, e o francês Pierre Varignon, em 1687, formalizou o conceito de momento de uma força e o teorema que leva seu nome.',
  p:[['Arquimedes','c. 287–212 a.C.',-250,'Demonstrou a lei da alavanca e estudou o centro de gravidade.'],
     ['Simon Stevin','1548–1620',1586,'Estudou o equilíbrio de forças e o paralelogramo.'],
     ['Pierre Varignon','1654–1722',1687,'Formalizou o momento de uma força (teorema de Varignon).']]},
 deduc:[
  {t:'Lei da alavanca',p:['Para não girar, a soma dos momentos em torno do apoio deve ser zero.','Momento horário = momento anti-horário: P₁·d₁ = P₂·d₂.','<span class="fx">P₁·d₁ = P₂·d₂</span>','Força e braço são inversamente proporcionais: braço 10 vezes maior, força 10 vezes menor.']}],
 n1:[
  {e:'Uma força de 40 N é aplicada a 0,5 m do eixo, perpendicular à barra. O momento é:',o:['20 N·m','40 N·m','80 N·m','0,0125 N·m'],c:0,r:'M = F·d = 40·0,5 = 20 N·m.'},
  {e:'Para um corpo extenso ficar em equilíbrio, é preciso que:',o:['a força resultante seja nula.','o momento resultante seja nulo.','a força resultante e o momento resultante sejam nulos.','o corpo esteja parado no chão.'],c:2,r:'São as duas condições: não transladar (ΣF = 0) e não girar (ΣM = 0).'},
  {e:'Na gangorra, uma criança de 20 kg senta a 3 m do apoio. Onde deve sentar uma de 30 kg para equilibrar?',o:['1 m','2 m','3 m','4,5 m'],c:1,r:'20·3 = 30·d → d = 2 m.'}],
 resumo:['Ponto material: ΣF = 0.','Momento: M = F·d (d = braço, perpendicular).','Corpo extenso: ΣF = 0 e ΣM = 0.','Não tomba se a vertical do centro de massa cai dentro da base.']
},
hidrostatica:{
 abre:'Um navio de aço com milhares de toneladas flutua, mas um prego afunda. E por que os ouvidos doem no fundo da piscina? Tudo isso é Hidrostática.',
 hist:{t:'Conta a lenda que Arquimedes, ao entrar na banheira, percebeu como descobrir se a coroa do rei Hierão era de ouro puro — e saiu gritando “Eureka!” (“Encontrei!”). Lenda ou não, ele enunciou o princípio do empuxo. Em 1586, Simon Stevin mostrou o “paradoxo hidrostático”: a pressão no fundo depende só da altura do líquido, não da forma do recipiente. Em 1643, Torricelli, aluno de Galileu, inventou o barômetro de mercúrio e mediu a pressão do ar. Blaise Pascal pediu ao cunhado que levasse o barômetro ao alto do monte Puy de Dôme (1648) e mostrou que a pressão diminui com a altitude. Em 1654, Otto von Guericke mostrou que nem várias parelhas de cavalos conseguiam separar dois hemisférios de metal dos quais ele tinha retirado o ar: os hemisférios de Magdeburgo.',
  p:[['Arquimedes','c. 287–212 a.C.',-250,'Princípio do empuxo.'],
     ['Simon Stevin','1548–1620',1586,'Paradoxo hidrostático: a pressão depende só da altura do líquido.'],
     ['Evangelista Torricelli','1608–1647',1643,'Inventou o barômetro e mediu a pressão atmosférica (76 cmHg).'],
     ['Blaise Pascal','1623–1662',1648,'Mostrou que a pressão do ar diminui com a altitude; princípio da transmissão da pressão.'],
     ['Otto von Guericke','1602–1686',1654,'Hemisférios de Magdeburgo: demonstração da força da pressão atmosférica.']]},
 deduc:[
  {t:'Teorema de Stevin',p:['Imagine uma coluna de líquido de altura h e base A. Seu peso é P = m·g = d·V·g = d·A·h·g.','Esse peso, dividido pela área, é a pressão extra no fundo: Δp = P/A = d·g·h.','Somando a pressão que já existe na superfície:','<span class="fx">p = p<sub>atm</sub> + d·g·h</span>']},
  {t:'Princípio de Arquimedes',p:['A pressão embaixo de um corpo é maior que em cima (Stevin). Essa diferença gera uma força para cima.','Num cubo de base A: E = (p<sub>baixo</sub> − p<sub>cima</sub>)·A = d·g·h·A = d·g·V.','<span class="fx">E = d<sub>líquido</sub>·V<sub>submerso</sub>·g</span>','É exatamente o peso do líquido que ocuparia aquele volume.']},
  {t:'Fração submersa de um corpo que flutua',p:['Flutuando em equilíbrio: E = P.','d<sub>l</sub>·V<sub>sub</sub>·g = d<sub>c</sub>·V·g.','<span class="fx">V<sub>sub</sub>/V = d<sub>c</sub>/d<sub>l</sub></span>']}],
 n1:[
  {e:'Uma força de 100 N age sobre uma área de 0,5 m². A pressão é:',o:['50 Pa','200 Pa','100,5 Pa','0,005 Pa'],c:1,r:'p = F/A = 100/0,5 = 200 Pa.'},
  {e:'A densidade de um objeto de 600 g e volume 200 cm³ é:',o:['0,33 g/cm³','3 g/cm³','120 g/cm³','800 g/cm³'],c:1,r:'d = m/V = 600/200 = 3 g/cm³.'},
  {e:'Um corpo com densidade menor que a da água, colocado na água:',o:['afunda.','flutua.','fica no meio.','dissolve.'],c:1,r:'Se d<sub>corpo</sub> < d<sub>líquido</sub>, o empuxo máximo supera o peso e o corpo flutua.'}],
 resumo:['d = m/V; p = F/A (Pa).','Stevin: p = p<sub>atm</sub> + dgh; a cada 10 m de água, +1 atm.','Pascal: F₁/A₁ = F₂/A₂.','Arquimedes: E = d<sub>l</sub>·V<sub>sub</sub>·g; flutua se d<sub>c</sub> < d<sub>l</sub>.']
}
};
