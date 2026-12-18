/* Questões contextualizadas do Prof. Renildo
   n1 = Nível 1 (fixação) · n2 = Nível 2 (aplicação, situações do dia a dia).
   Substituem as questões “Estilo ENEM/vestibular”. As questões reais de provas continuam no Nível 3.
   Formato: e = enunciado, o = alternativas (opcional), c = índice da correta, r = resolução. g = 10 m/s². */
window.QUESTOES={
medidas:{
 n1:[
  {e:'Ana mede o comprimento do celular com uma régua milimetrada da escola, em Rio Tinto. A borda fica entre 14,6 cm e 14,7 cm, um pouco mais perto de 14,6. Qual é a leitura correta?',o:['14 cm','14,6 cm','14,63 cm','14,630 cm'],c:2,r:'A menor divisão é 1 mm = 0,1 cm, então lemos com certeza até 14,6 cm e estimamos mais um algarismo (o duvidoso): 14,63 cm.'},
  {e:'Pela BR-101, a distância de João Pessoa a Natal é de cerca de 180 000 m. Em notação científica, isso é:',o:['18 · 10⁴ m','1,8 · 10⁵ m','1,8 · 10⁶ m','0,18 · 10⁶ m'],c:1,r:'O número da frente fica entre 1 e 10: 1,8. A vírgula andou 5 casas → 1,8 · 10⁵ m.'},
  {e:'Na balança da farmácia, Pedro lê 62,40 kg. Quantos algarismos significativos tem essa medida?',o:['2','3','4','5'],c:2,r:'6, 2, 4 e o 0 final (que foi medido) são significativos: 4 algarismos.'}],
 n2:[
  {e:'Seu Zé vende cachorro-quente na Praça João Pessoa. Cada sanduíche usa um pão de 15 cm e ele vende 240 por noite.<br>a) Quantos metros de pão ele usa por noite?<br>b) Em 30 noites, quantos centímetros de pão? Escreva em notação científica.',r:'a) 240 × 15 = 3 600 cm = 36 m. b) 3 600 × 30 = 108 000 cm = 1,08 · 10⁵ cm.'},
  {e:'A luz do Sol que ilumina o Farol do Cabo Branco leva cerca de 500 s para chegar à Terra, viajando a 3 · 10⁸ m/s. A distância Terra–Sol é de aproximadamente:',o:['1,5 · 10¹⁰ m','1,5 · 10¹¹ m','1,5 · 10¹² m','6 · 10⁵ m'],c:1,r:'d = v · t = 3 · 10⁸ × 5 · 10² = 15 · 10¹⁰ = 1,5 · 10¹¹ m.'},
  {e:'O coração de um estudante de 15 anos bate cerca de 70 vezes por minuto. A ordem de grandeza do número de batidas desde que ele nasceu é:',o:['10⁶','10⁷','10⁸','10⁹','10¹⁰'],c:3,r:'70 × 60 × 24 × 365 × 15 ≈ 5,5 · 10⁸. Como 5,5 é maior que 3,16, a ordem de grandeza sobe: 10⁹.'},
  {e:'Na escola em Mamanguape, a professora mede a carteira com uma trena milimetrada e anota 0,6475 m.<br>a) Quantos algarismos significativos tem a medida?<br>b) Qual é o algarismo duvidoso?<br>c) Escreva a medida em centímetros.',r:'a) 4 (6, 4, 7 e 5; o zero da frente não conta). b) O 5, o último. c) 64,75 cm.'}]},
conceitos:{
 n1:[
  {e:'Maria está sentada no ônibus escolar que vai de Rio Tinto a Mamanguape. Em relação ao motorista, Maria está:',o:['em movimento','em repouso','em movimento só quando o ônibus acelera','sem referencial definido'],c:1,r:'A distância entre Maria e o motorista não muda: em relação a ele, Maria está em repouso (mas em movimento em relação à estrada).'},
  {e:'Pedro sai de casa, anda 300 m até a padaria e volta pelo mesmo caminho. A distância percorrida e o deslocamento são:',o:['300 m e 300 m','600 m e 600 m','600 m e 0','0 e 600 m'],c:2,r:'Ele andou 300 + 300 = 600 m, mas terminou onde começou: deslocamento ΔS = 0.'},
  {e:'Na BR-101, um carro passa pelo km 40 e, mais tarde, pelo km 95. O deslocamento foi de:',o:['40 km','55 km','95 km','135 km'],c:1,r:'ΔS = S − S₀ = 95 − 40 = 55 km.'}],
 n2:[
  {e:'Um mototáxi sai da Praça João Pessoa (km 0 de uma avenida), leva uma passageira até o km 8 e volta até o km 3 para pegar outro cliente.<br>a) Qual a distância percorrida?<br>b) Qual o deslocamento?<br>c) Qual a posição final?',r:'a) 8 km na ida + 5 km na volta = 13 km. b) ΔS = 3 − 0 = +3 km. c) km 3.'},
  {e:'No trem de João Pessoa, um aluno solta uma bolinha enquanto o trem anda em linha reta com velocidade constante. Para uma pessoa parada na plataforma, a trajetória da bolinha é:',o:['uma reta vertical','uma parábola','uma reta inclinada','uma circunferência'],c:1,r:'Para quem está no trem, a bolinha cai em linha reta. Para quem está fora, ela também anda para a frente junto com o trem: a trajetória é uma parábola.'},
  {e:'Joana diz: “O Sol nasce e se põe todo dia, então ele gira em volta da Terra.” O erro dela é:',o:['o Sol não se move de forma alguma','esquecer que o movimento que vemos depende do referencial: é a Terra que gira em torno do próprio eixo','achar que a Terra é redonda','confundir dia com noite'],c:1,r:'Visto da Terra, o Sol parece se mover; mas é a rotação da Terra que produz o nascer e o pôr do sol. Movimento depende do referencial.'},
  {e:'Numa corrida na Ponte Newton Navarro, em Natal, João corre do início ao fim da ponte (1,8 km) e volta 0,6 km para buscar a garrafa que caiu.<br>a) Qual a distância percorrida?<br>b) Qual o deslocamento?',r:'a) 1,8 + 0,6 = 2,4 km. b) Ele terminou a 1,8 − 0,6 = 1,2 km do início: ΔS = +1,2 km.'}]},
mu:{
 n1:[
  {e:'O ônibus de Rio Tinto a João Pessoa percorre 60 km em 1,5 h. A velocidade média é:',o:['40 km/h','45 km/h','60 km/h','90 km/h'],c:0,r:'vm = ΔS ÷ Δt = 60 ÷ 1,5 = 40 km/h.'},
  {e:'Um ciclista na orla do Cabo Branco anda a 5 m/s. Em 2 minutos ele percorre:',o:['10 m','120 m','300 m','600 m'],c:3,r:'2 min = 120 s. d = v · t = 5 × 120 = 600 m.'},
  {e:'Um radar da Av. Epitácio Pessoa registra 72 km/h. Em m/s, isso é:',o:['7,2 m/s','20 m/s','36 m/s','259 m/s'],c:1,r:'km/h para m/s: divide por 3,6. 72 ÷ 3,6 = 20 m/s.'}],
 n2:[
  {e:'Ana e Beto combinam de se encontrar na estrada entre Rio Tinto e Mamanguape, que ficam a 12 km uma da outra. Ana sai de Rio Tinto (km 0) de bicicleta a 15 km/h e, no mesmo instante, Beto sai de Mamanguape (km 12) a 9 km/h, indo em direção a ela.<br>a) Escreva a função horária de cada um.<br>b) Depois de quanto tempo eles se encontram?<br>c) Em que km?',r:'a) S_A = 15t e S_B = 12 − 9t (S em km, t em h). b) 15t = 12 − 9t → 24t = 12 → t = 0,5 h = 30 min. c) S = 15 × 0,5 = 7,5 km.'},
  {e:'Numa lombada eletrônica, os sensores ficam a 2 m um do outro. Um carro leva 0,15 s para passar de um sensor ao outro. O limite é 40 km/h. Esse carro:',o:['andava a 30 km/h e não foi multado','andava a 40 km/h, no limite','andava a 48 km/h e foi multado','andava a 13 km/h e não foi multado'],c:2,r:'v = 2 ÷ 0,15 ≈ 13,3 m/s. Em km/h: 13,3 × 3,6 = 48 km/h, acima do limite: multa.'},
  {e:'Na BR-230, um carro de 4 m a 25 m/s ultrapassa um caminhão de 16 m que anda a 20 m/s. Quanto tempo dura a ultrapassagem?',o:['0,8 s','1 s','4 s','20 s'],c:2,r:'Velocidade relativa: 25 − 20 = 5 m/s. O carro precisa percorrer, em relação ao caminhão, 16 + 4 = 20 m. t = 20 ÷ 5 = 4 s.'},
  {e:'Uma família viaja de João Pessoa a Natal (180 km). Faz a primeira metade a 90 km/h e a segunda metade, com trânsito, a 60 km/h.<br>a) Quanto tempo leva cada metade?<br>b) Qual a velocidade média da viagem toda? (Cuidado: não é a média de 90 e 60!)',r:'a) 1ª metade: 90 ÷ 90 = 1 h. 2ª metade: 90 ÷ 60 = 1,5 h. b) vm = 180 ÷ 2,5 = 72 km/h.'}]},
muv:{
 n1:[
  {e:'Quando o sinal abre, um carro parte do repouso e chega a 20 m/s em 5 s. A aceleração é:',o:['2 m/s²','4 m/s²','5 m/s²','100 m/s²'],c:1,r:'a = Δv ÷ Δt = 20 ÷ 5 = 4 m/s².'},
  {e:'Um mototaxista a 10 m/s acelera a 2 m/s² durante 3 s. A velocidade final é:',o:['6 m/s','12 m/s','16 m/s','30 m/s'],c:2,r:'v = v₀ + a·t = 10 + 2 × 3 = 16 m/s.'},
  {e:'O ônibus escolar a 20 m/s freia e para em 4 s. A aceleração foi de:',o:['+5 m/s²','−5 m/s²','−80 m/s²','+80 m/s²'],c:1,r:'a = (0 − 20) ÷ 4 = −5 m/s². O sinal negativo indica que a velocidade está diminuindo.'}],
 n2:[
  {e:'Na Av. Epitácio Pessoa, um motorista a 72 km/h vê o sinal fechar a 50 m de distância. Ele leva 0,5 s para reagir e o freio desacelera o carro a 5 m/s².<br>a) Quantos metros o carro anda durante o tempo de reação?<br>b) Qual a distância de frenagem?<br>c) Ele consegue parar antes da faixa?',r:'72 km/h = 20 m/s. a) d = 20 × 0,5 = 10 m. b) v² = v₀² − 2aΔS → 0 = 400 − 10ΔS → ΔS = 40 m. c) Total = 10 + 40 = 50 m: para exatamente na faixa, sem nenhuma folga. Se estivesse distraído com o celular, não pararia!'},
  {e:'No aeroporto Castro Pinto, um avião precisa atingir 80 m/s para decolar e acelera a 4 m/s² a partir do repouso. O comprimento mínimo da pista é:',o:['20 m','320 m','800 m','1 600 m'],c:2,r:'Torricelli: v² = 2aΔS → 6 400 = 8ΔS → ΔS = 800 m.'},
  {e:'O gráfico v × t de um carro é uma reta que vai de 0 a 30 m/s em 10 s. O deslocamento nesses 10 s é:',o:['30 m','150 m','300 m','3 m'],c:1,r:'O deslocamento é a área sob o gráfico v × t: triângulo de base 10 e altura 30 → 10 × 30 ÷ 2 = 150 m.'},
  {e:'Nos Jogos Escolares da Paraíba, um atleta corre 100 m. Ele parte do repouso com aceleração de 2,5 m/s² durante 4 s e depois mantém a velocidade constante até a chegada.<br>a) Qual a velocidade após 4 s?<br>b) Quantos metros ele corre nesses 4 s?<br>c) Qual o tempo total da prova?',r:'a) v = 2,5 × 4 = 10 m/s. b) ΔS = a·t²/2 = 2,5 × 16 ÷ 2 = 20 m. c) Faltam 80 m a 10 m/s → 8 s. Total: 4 + 8 = 12 s.'}]},
queda:{
 n1:[
  {e:'Em Baía da Traição, um coco se solta do coqueiro a 5 m de altura. Desprezando o ar, ele leva quanto tempo para chegar ao chão?',o:['0,5 s','1 s','2 s','5 s'],c:1,r:'h = g·t²/2 → 5 = 5t² → t² = 1 → t = 1 s.'},
  {e:'Uma chave cai do 3º andar e leva 2 s para chegar ao chão. Com que velocidade ela chega?',o:['5 m/s','10 m/s','20 m/s','40 m/s'],c:2,r:'v = g · t = 10 × 2 = 20 m/s.'},
  {e:'Num lugar sem ar (vácuo), uma pena e um martelo são soltos juntos da mesma altura. Eles chegam ao chão:',o:['o martelo primeiro','a pena primeiro','juntos','depende da altura'],c:2,r:'Sem ar, todos os corpos caem com a mesma aceleração g, independente da massa: chegam juntos. Foi o que o astronauta David Scott mostrou na Lua em 1971.'}],
 n2:[
  {e:'No mirante do Farol do Cabo Branco, um turista deixa o celular cair de 20 m de altura (despreze o ar).<br>a) Quanto tempo dura a queda?<br>b) Com que velocidade o celular chega ao chão?<br>c) Converta essa velocidade para km/h.',r:'a) 20 = 5t² → t² = 4 → t = 2 s. b) v = 10 × 2 = 20 m/s. c) 20 × 3,6 = 72 km/h, a velocidade de um carro na cidade!'},
  {e:'Num jogo de vôlei de praia em Tambaú, a bola é lançada verticalmente para cima a 15 m/s. A altura máxima que ela atinge acima do ponto de lançamento é:',o:['7,5 m','11,25 m','15 m','22,5 m'],c:1,r:'No topo, v = 0. Torricelli: 0 = 15² − 2 × 10 × h → h = 225 ÷ 20 = 11,25 m.'},
  {e:'Pedro joga uma pedra para cima a 20 m/s e a pega de volta na mesma altura. Quanto tempo a pedra fica no ar?',o:['1 s','2 s','4 s','20 s'],c:2,r:'Subida: t = 20 ÷ 10 = 2 s. A descida leva o mesmo tempo. Total: 4 s.'},
  {e:'No sítio do avô, no interior, Zé solta uma pedra num poço e ouve o barulho dela batendo na água 2 s depois.<br>a) Desprezando o tempo que o som leva para subir, qual a profundidade do poço?<br>b) Se levássemos em conta o tempo do som, a profundidade real seria maior ou menor?',r:'a) h = 5 × 2² = 20 m. b) Menor: parte dos 2 s foi gasta pelo som subindo, então a pedra caiu por menos de 2 s.'}]},
lancamentos:{
 n1:[
  {e:'Uma bolinha de gude rola para fora de uma mesa de 0,8 m de altura. Quanto tempo ela leva para chegar ao chão?',o:['0,16 s','0,4 s','0,8 s','4 s'],c:1,r:'Na vertical é uma queda livre: 0,8 = 5t² → t² = 0,16 → t = 0,4 s.'},
  {e:'Num chute oblíquo, no ponto mais alto da trajetória, a velocidade vertical da bola é:',o:['máxima','igual à horizontal','zero','igual à inicial'],c:2,r:'No topo a bola para de subir: vᵧ = 0. Só sobra a velocidade horizontal vₓ.'},
  {e:'Sem resistência do ar, qual ângulo de lançamento dá o maior alcance?',o:['30°','45°','60°','90°'],c:1,r:'O alcance depende de sen(2θ), que é máximo quando 2θ = 90°, ou seja, θ = 45°.'}],
 n2:[
  {e:'No campinho do bairro, em Rio Tinto, Joãozinho chuta a bola a 20 m/s, fazendo 30° com o chão (sen 30° = 0,5 e cos 30° ≈ 0,87).<br>a) Quais são vₓ e vᵧ no início?<br>b) Quanto tempo a bola leva para subir?<br>c) Qual a altura máxima?<br>d) Qual o alcance?',r:'a) vₓ = 20 × 0,87 = 17,4 m/s e vᵧ = 20 × 0,5 = 10 m/s. b) t = 10 ÷ 10 = 1 s. c) H = 10² ÷ 20 = 5 m. d) Tempo total 2 s → A = 17,4 × 2 = 34,8 m.'},
  {e:'Um avião dos bombeiros voa na horizontal a 50 m/s, a 80 m de altura, e solta água sobre um incêndio na mata. Quantos metros antes do fogo ele deve soltar a água?',o:['50 m','80 m','200 m','400 m'],c:2,r:'Queda: 80 = 5t² → t = 4 s. Nesse tempo, a água anda para a frente 50 × 4 = 200 m.'},
  {e:'Lucas rega o jardim com a mangueira inclinada a 30° e o jato chega a 4 m. Com a mesma velocidade da água, qual outro ângulo também faz o jato chegar a 4 m?',o:['15°','45°','60°','90°'],c:2,r:'Ângulos complementares (que somam 90°) dão o mesmo alcance: 30° e 60°.'},
  {e:'Uma bola de gude rola sobre o muro de 1,25 m de altura a 2 m/s e cai do outro lado.<br>a) Quanto tempo ela leva para cair?<br>b) A que distância do muro ela toca o chão?',r:'a) 1,25 = 5t² → t² = 0,25 → t = 0,5 s. b) Na horizontal: x = 2 × 0,5 = 1 m do muro.'}]},
vetores:{
 n1:[
  {e:'Duas pessoas puxam uma caixa com forças de 3 N e 4 N, perpendiculares entre si. A força resultante é:',o:['1 N','5 N','7 N','12 N'],c:1,r:'Forças perpendiculares: Pitágoras. R² = 3² + 4² = 25 → R = 5 N.'},
  {e:'Dois amigos empurram um carro enguiçado para o mesmo lado, com 600 N e 800 N. A resultante é:',o:['200 N','1 000 N','1 400 N','480 000 N'],c:2,r:'Mesma direção e sentido: somam. 600 + 800 = 1 400 N.'},
  {e:'Num cabo de guerra, um time puxa com 1 000 N e o outro com 400 N. A resultante é:',o:['600 N para o time mais forte','1 400 N','0','400 N'],c:0,r:'Sentidos opostos: subtraem. 1 000 − 400 = 600 N, no sentido do time mais forte.'}],
 n2:[
  {e:'Um barqueiro atravessa o Rio Mamanguape remando a 4 m/s, sempre perpendicular à margem. A correnteza tem 3 m/s.<br>a) Qual a velocidade resultante do barco?<br>b) Se o rio tem 40 m de largura, quanto tempo dura a travessia?<br>c) Quantos metros rio abaixo o barco chega?',r:'a) Pitágoras: √(4² + 3²) = 5 m/s. b) Só a velocidade perpendicular atravessa: 40 ÷ 4 = 10 s. c) A correnteza arrasta 3 × 10 = 30 m rio abaixo.'},
  {e:'Um mototáxi anda 6 km para o leste e depois 8 km para o norte. O módulo do deslocamento é:',o:['2 km','10 km','14 km','48 km'],c:1,r:'Os trechos são perpendiculares: Pitágoras. √(6² + 8²) = √100 = 10 km.'},
  {e:'Dois cachorros puxam uma corda amarrada num graveto, cada um com 5 N, formando 120° entre as forças (cos 120° = −0,5). A resultante é:',o:['0','5 N','8,7 N','10 N'],c:1,r:'R² = 5² + 5² + 2·5·5·(−0,5) = 25 + 25 − 25 = 25 → R = 5 N.'},
  {e:'Na feira de Mamanguape, Dona Socorro anda 30 m para o norte, 40 m para o leste e 30 m para o sul.<br>a) Qual a distância que ela percorreu?<br>b) Qual o deslocamento (módulo e direção)?',r:'a) 30 + 40 + 30 = 100 m. b) Os 30 m norte e os 30 m sul se cancelam: sobram 40 m para o leste.'}]},
circular:{
 n1:[
  {e:'A roda-gigante de um parque em Natal dá uma volta completa em 40 s. Seu período e sua frequência são:',o:['T = 40 s e f = 0,025 Hz','T = 0,025 s e f = 40 Hz','T = 40 s e f = 40 Hz','T = 1 s e f = 40 Hz'],c:0,r:'Período = tempo de uma volta: 40 s. Frequência = 1 ÷ T = 1 ÷ 40 = 0,025 Hz.'},
  {e:'O ventilador da sala gira a 300 rpm. Em hertz, isso é:',o:['0,2 Hz','5 Hz','50 Hz','18 000 Hz'],c:1,r:'300 voltas por minuto ÷ 60 s = 5 voltas por segundo = 5 Hz.'},
  {e:'Na bicicleta, a coroa (dos pedais) e a catraca (da roda) estão ligadas pela corrente. Elas têm sempre a mesma:',o:['frequência','velocidade angular','velocidade linear na borda','quantidade de dentes'],c:2,r:'A corrente não escorrega: todo ponto dela tem a mesma velocidade. Por isso as bordas da coroa e da catraca têm a mesma velocidade linear.'}],
 n2:[
  {e:'Na bicicleta de Pedro, a coroa tem raio de 10 cm e a catraca, 5 cm. Ele pedala dando 1 volta por segundo. A roda (raio 30 cm) gira junto com a catraca. Use π = 3.<br>a) Qual a frequência da catraca?<br>b) Qual a velocidade da bicicleta?',r:'a) f_coroa · R_coroa = f_catraca · R_catraca → 1 × 10 = f × 5 → f = 2 Hz. b) A roda também gira a 2 Hz: v = 2πRf = 2 × 3 × 0,3 × 2 = 3,6 m/s (quase 13 km/h).'},
  {e:'Um carro faz uma curva de 50 m de raio a 10 m/s, na saída de Rio Tinto. A aceleração centrípeta é:',o:['0,2 m/s²','2 m/s²','5 m/s²','500 m/s²'],c:1,r:'a = v² ÷ R = 100 ÷ 50 = 2 m/s².'},
  {e:'O ponteiro dos segundos do relógio da Praça tem período de:',o:['1 s','12 s','60 s','3 600 s'],c:2,r:'Ele dá uma volta completa a cada minuto: T = 60 s.'},
  {e:'O liquidificador da lanchonete gira a 3 000 rpm e a lâmina tem 5 cm de raio. Use π = 3.<br>a) Qual a frequência em Hz?<br>b) Qual a velocidade angular?<br>c) Qual a velocidade da ponta da lâmina?',r:'a) 3 000 ÷ 60 = 50 Hz. b) ω = 2πf = 2 × 3 × 50 = 300 rad/s. c) v = ω·R = 300 × 0,05 = 15 m/s (54 km/h!).'}]},
newton:{
 n1:[
  {e:'Seu Zé empurra o carrinho de cachorro-quente, de 40 kg, e a força resultante sobre ele é de 80 N. A aceleração do carrinho é:',o:['0,5 m/s²','2 m/s²','40 m/s²','3 200 m/s²'],c:1,r:'2ª lei: a = F ÷ m = 80 ÷ 40 = 2 m/s².'},
  {e:'Quando o ônibus freia de repente, os passageiros em pé são “jogados” para a frente. Isso acontece por causa:',o:['da inércia: o corpo tende a continuar em movimento','de uma força que empurra os passageiros','da gravidade','da 3ª lei de Newton'],c:0,r:'Ninguém empurra os passageiros: o ônibus para e o corpo tende a manter o movimento que tinha. É a inércia (1ª lei) — e é por isso que o cinto de segurança salva vidas.'},
  {e:'Ao remar a canoa no Rio Paraíba, o remo empurra a água para trás e a canoa vai para a frente. Isso é explicado pela:',o:['1ª lei de Newton','2ª lei de Newton','3ª lei de Newton','lei da gravitação'],c:2,r:'Ação e reação: o remo empurra a água para trás e a água empurra o remo (e a canoa) para a frente.'}],
 n2:[
  {e:'Um carro puxa um carrinho de cachorro-quente para levá-lo à Praça de Rio Tinto, a Praça João Pessoa. O carro tem massa M₁ = 1 000 kg e puxa um carrinho de M₂ = 500 kg. A força do motor é de 1 500 N. Determine:<br>a) a aceleração do conjunto;<br>b) a força aplicada ao engate.',r:'a) O conjunto tem 1 000 + 500 = 1 500 kg. a = F ÷ m = 1 500 ÷ 1 500 = 1 m/s². b) O engate é quem puxa o carrinho: T = M₂ · a = 500 × 1 = 500 N.'},
  {e:'O peso de um estudante de 60 kg na Terra (g = 10 m/s²) e na Lua (g = 1,6 m/s²) é:',o:['60 N e 60 N','600 N e 96 N','600 N e 600 N','6 N e 37,5 N'],c:1,r:'P = m·g. Terra: 60 × 10 = 600 N. Lua: 60 × 1,6 = 96 N. A massa (60 kg) é a mesma nos dois lugares.'},
  {e:'Um caminhão de entregas recebe a mesma força do motor vazio e cheio. Cheio, sua massa é o dobro. A aceleração do caminhão cheio fica:',o:['o dobro','igual','a metade','um quarto'],c:2,r:'a = F ÷ m. Com a mesma força e o dobro da massa, a aceleração cai pela metade.'},
  {e:'Na mudança, Pedro empurra duas caixas encostadas sobre um piso liso: a de livros (3 kg) na frente da mão dele e a de roupas (2 kg) logo depois. Ele aplica 20 N.<br>a) Qual a aceleração das caixas?<br>b) Com que força a caixa de livros empurra a de roupas?',r:'a) a = 20 ÷ (3 + 2) = 4 m/s². b) A caixa de roupas só é empurrada pela de livros: F = 2 × 4 = 8 N.'}]},
aplicacoes:{
 n1:[
  {e:'Uma pessoa de 70 kg está parada dentro de um elevador também parado. A força normal do piso sobre ela é:',o:['70 N','700 N','7 000 N','0'],c:1,r:'Em equilíbrio, N = P = m·g = 70 × 10 = 700 N.'},
  {e:'Um bloco desliza sem atrito por uma rampa inclinada 30° (sen 30° = 0,5). Sua aceleração é:',o:['5 m/s²','8,7 m/s²','10 m/s²','30 m/s²'],c:0,r:'Sem atrito, a = g·sen θ = 10 × 0,5 = 5 m/s².'},
  {e:'Uma polia fixa, como a do poço, serve para:',o:['diminuir a força pela metade','mudar a direção da força, facilitando puxar para baixo','aumentar o peso do balde','eliminar o atrito'],c:1,r:'A polia fixa não diminui a força; ela muda a direção — é mais confortável puxar para baixo do que levantar.'}],
 n2:[
  {e:'No elevador do Manaíra Shopping, Ana (50 kg) está em cima de uma balança. Qual o valor que a balança marca (em N) quando o elevador:<br>a) sobe acelerando a 2 m/s²?<br>b) sobe com velocidade constante?<br>c) desce acelerando a 2 m/s²?',r:'a) N − P = m·a → N = 500 + 50 × 2 = 600 N (ela “pesa” mais). b) N = P = 500 N. c) P − N = m·a → N = 500 − 100 = 400 N (ela “pesa” menos).'},
  {e:'A rampa de acessibilidade da escola tem 30° de inclinação (sen 30° = 0,5). Um cadeirante e a cadeira somam 100 kg. A componente do peso que puxa a cadeira rampa abaixo é:',o:['100 N','500 N','866 N','1 000 N'],c:1,r:'Px = P·sen θ = 1 000 × 0,5 = 500 N. Por isso as rampas da norma são bem menos inclinadas!'},
  {e:'Numa máquina de Atwood, dois baldes de 6 kg e 4 kg estão pendurados numa polia ideal. A aceleração do sistema é:',o:['1 m/s²','2 m/s²','5 m/s²','10 m/s²'],c:1,r:'a = (6 − 4) × 10 ÷ (6 + 4) = 20 ÷ 10 = 2 m/s².'},
  {e:'Numa obra em Mamanguape, um pedreiro ergue um balde de massa 20 kg com uma polia fixa, puxando a corda.<br>a) Que força ele faz para subir o balde com velocidade constante?<br>b) E para subir com aceleração de 1 m/s²?',r:'a) Velocidade constante: T = P = 20 × 10 = 200 N. b) T − P = m·a → T = 200 + 20 × 1 = 220 N.'}]},
atrito:{
 n1:[
  {e:'Uma caixa de 10 kg desliza no chão da escola. O coeficiente de atrito cinético é 0,3. A força de atrito é:',o:['3 N','10 N','30 N','300 N'],c:2,r:'Fat = μ·N = 0,3 × 100 = 30 N.'},
  {e:'Um pneu careca numa pista molhada faz o coeficiente de atrito:',o:['aumentar','diminuir','não mudar','ficar negativo'],c:1,r:'Menos atrito significa freada mais longa e risco de derrapar — por isso pneu careca é infração grave.'},
  {e:'Um paraquedista desce com velocidade constante. A força resultante sobre ele é:',o:['igual ao peso','maior que o peso','zero','igual à resistência do ar mais o peso'],c:2,r:'Velocidade constante → aceleração zero → resultante zero. A resistência do ar equilibra o peso.'}],
 n2:[
  {e:'Seu Zé empurra o carrinho de cachorro-quente (50 kg) com uma força de 150 N. O coeficiente de atrito cinético com o calçamento é 0,2.<br>a) Qual a força de atrito?<br>b) Qual a força resultante?<br>c) Qual a aceleração?',r:'a) Fat = 0,2 × 500 = 100 N. b) FR = 150 − 100 = 50 N. c) a = 50 ÷ 50 = 1 m/s².'},
  {e:'Um carro faz uma curva plana de 40 m de raio. O coeficiente de atrito entre pneu e asfalto é 0,5. A velocidade máxima para não derrapar é aproximadamente:',o:['10 m/s','14 m/s','20 m/s','200 m/s'],c:1,r:'O atrito faz o papel de força centrípeta: μ·m·g = m·v²/R → v = √(μ·g·R) = √(0,5 × 10 × 40) = √200 ≈ 14 m/s (≈ 51 km/h).'},
  {e:'Um carro a 20 m/s trava as rodas numa pista com coeficiente de atrito 0,5. A distância que ele percorre até parar é:',o:['20 m','40 m','80 m','400 m'],c:1,r:'Desaceleração: a = μ·g = 5 m/s². Torricelli: 0 = 400 − 2 × 5 × d → d = 40 m.'},
  {e:'Ana tenta empurrar uma caixa de 20 kg. Os coeficientes de atrito são μe = 0,5 (estático) e μc = 0,4 (cinético).<br>a) Se ela empurra com 80 N, a caixa se move? Quanto vale o atrito?<br>b) Se empurra com 120 N, qual a aceleração?',r:'a) Atrito estático máximo: 0,5 × 200 = 100 N. Como 80 N < 100 N, a caixa não se move e o atrito vale 80 N. b) 120 N > 100 N: ela se move. Atrito cinético = 0,4 × 200 = 80 N. a = (120 − 80) ÷ 20 = 2 m/s².'}]},
energia:{
 n1:[
  {e:'Um ciclista e sua bicicleta somam 80 kg e andam a 5 m/s na orla. A energia cinética é:',o:['200 J','400 J','1 000 J','2 000 J'],c:2,r:'Ec = m·v²/2 = 80 × 25 ÷ 2 = 1 000 J.'},
  {e:'Uma caixa de 2 kg está numa estante a 1,5 m do chão. Sua energia potencial gravitacional é:',o:['3 J','15 J','30 J','300 J'],c:2,r:'Ep = m·g·h = 2 × 10 × 1,5 = 30 J.'},
  {e:'O motor de um portão eletrônico realiza 600 J de trabalho em 2 s. Sua potência é:',o:['300 W','600 W','1 200 W','0,003 W'],c:0,r:'P = τ ÷ Δt = 600 ÷ 2 = 300 W.'}],
 n2:[
  {e:'Num parque aquático, uma criança de 30 kg desce um escorregador de 5 m de altura, partindo do repouso.<br>a) Qual a energia potencial no topo?<br>b) Sem atrito, com que velocidade ela chega embaixo?<br>c) Na prática, ela chegou a 8 m/s. Quanta energia virou calor?',r:'a) Ep = 30 × 10 × 5 = 1 500 J. b) Toda Ep vira Ec: 1 500 = 30·v²/2 → v² = 100 → v = 10 m/s. c) Ec real = 30 × 64 ÷ 2 = 960 J. Perdeu 1 500 − 960 = 540 J.'},
  {e:'Na casa de Dona Socorro, o chuveiro elétrico de 5 000 W fica ligado 30 minutos por dia. Em 30 dias, o consumo é de:',o:['2,5 kWh','75 kWh','150 kWh','4 500 kWh'],c:1,r:'E = P·t = 5 kW × 0,5 h × 30 = 75 kWh. É isso que aparece na conta de luz!'},
  {e:'Se a velocidade de uma moto dobra, sua energia cinética fica:',o:['igual','2 vezes maior','4 vezes maior','8 vezes maior'],c:2,r:'Ec depende de v². Dobrar v → 2² = 4 vezes mais energia. Por isso batidas em alta velocidade são muito mais graves.'},
  {e:'Numa obra, um pedreiro sobe 50 tijolos de 2 kg cada até a laje, a 3 m de altura, em 1 minuto.<br>a) Qual o trabalho realizado contra o peso?<br>b) Qual a potência média?',r:'a) Massa total = 100 kg. τ = m·g·h = 100 × 10 × 3 = 3 000 J. b) P = 3 000 ÷ 60 = 50 W.'}]},
impulso:{
 n1:[
  {e:'Uma bola de futebol de 0,4 kg é chutada a 10 m/s. Sua quantidade de movimento é:',o:['0,04 kg·m/s','4 kg·m/s','25 kg·m/s','40 kg·m/s'],c:1,r:'Q = m·v = 0,4 × 10 = 4 kg·m/s.'},
  {e:'O air bag aumenta o tempo do impacto da cabeça do motorista. Com isso, a força média sobre a cabeça:',o:['aumenta','diminui','não muda','vira zero'],c:1,r:'O impulso (variação de Q) é o mesmo. Como I = F·Δt, se Δt aumenta, F diminui. Por isso o air bag salva vidas.'},
  {e:'Uma força de 50 N age sobre um carrinho durante 0,2 s. O impulso é:',o:['10 N·s','50 N·s','250 N·s','0,004 N·s'],c:0,r:'I = F·Δt = 50 × 0,2 = 10 N·s.'}],
 n2:[
  {e:'Numa mesa de sinuca, uma bola de 0,2 kg a 3 m/s bate de frente numa bola igual que estava parada. A colisão é elástica.<br>a) Qual a quantidade de movimento antes da batida?<br>b) Quais as velocidades depois?',r:'a) Q = 0,2 × 3 = 0,6 kg·m/s. b) Massas iguais em colisão elástica trocam de velocidade: a primeira para e a segunda sai a 3 m/s.'},
  {e:'Na pista de patinação, Ana (50 kg) e Beto (70 kg), parados, se empurram. Ana sai a 1,4 m/s. A velocidade de Beto é:',o:['1 m/s no mesmo sentido de Ana','1 m/s no sentido oposto','1,4 m/s no sentido oposto','2 m/s no sentido oposto'],c:1,r:'Q antes = 0. Depois: 50 × 1,4 = 70 × v → v = 1 m/s, no sentido oposto.'},
  {e:'Um carro de 1 000 kg a 20 m/s bate num muro e para em 0,1 s. A força média sobre o carro é:',o:['2 000 N','20 000 N','200 000 N','2 000 000 N'],c:2,r:'F = ΔQ ÷ Δt = (1 000 × 20) ÷ 0,1 = 200 000 N — o peso de 20 toneladas!'},
  {e:'Num cruzamento, uma caminhonete de 1 500 kg a 10 m/s bate na traseira de um carro de 1 000 kg parado, e os dois saem grudados.<br>a) Com que velocidade eles saem juntos?<br>b) Qual a energia cinética antes e depois? Para onde foi a diferença?',r:'a) Q = 1 500 × 10 = 15 000 → v = 15 000 ÷ 2 500 = 6 m/s. b) Antes: 1 500 × 100 ÷ 2 = 75 000 J. Depois: 2 500 × 36 ÷ 2 = 45 000 J. Os 30 000 J viraram deformação da lataria, calor e som.'}]},
gravitacao:{
 n1:[
  {e:'Se a distância entre dois corpos dobra, a força gravitacional entre eles fica:',o:['2 vezes maior','2 vezes menor','4 vezes menor','igual'],c:2,r:'F depende de 1/d². Dobrar d → força dividida por 2² = 4.'},
  {e:'Segundo Kepler, um planeta anda mais rápido quando está:',o:['mais longe do Sol','mais perto do Sol','sempre na mesma velocidade','só no inverno'],c:1,r:'2ª lei de Kepler: perto do Sol (periélio) o planeta é mais rápido, para varrer a mesma área no mesmo tempo.'},
  {e:'Os astronautas flutuam na Estação Espacial porque:',o:['lá não existe gravidade','estão em queda livre contínua junto com a estação','o ar os segura','a Lua os puxa para cima'],c:1,r:'A gravidade lá ainda é quase 90% da da superfície. Eles flutuam porque caem junto com a estação, que está em órbita.'}],
 n2:[
  {e:'Pedro tem 60 kg e pesa 600 N na Terra. Imagine um planeta com o dobro da massa da Terra e o dobro do raio.<br>a) Qual a gravidade nesse planeta?<br>b) Quanto Pedro pesaria lá?',r:'a) g = G·M/R². Massa × 2 e raio × 2 → g × 2 ÷ 4 = g ÷ 2 = 5 m/s². b) P = 60 × 5 = 300 N.'},
  {e:'Um planeta gira em volta do Sol numa órbita de raio 4 vezes maior que a da Terra. Pela 3ª lei de Kepler, seu ano dura:',o:['2 anos','4 anos','8 anos','16 anos'],c:2,r:'T² é proporcional a R³: T² = 4³ = 64 → T = 8 anos terrestres.'},
  {e:'Por que a Lua não cai na Terra?',o:['Porque não há gravidade no espaço','Ela cai o tempo todo, mas sua velocidade lateral faz com que “erre” a Terra e fique em órbita','Porque o Sol a puxa para longe','Porque ela é mais leve que o ar'],c:1,r:'A Terra puxa a Lua o tempo todo, curvando sua trajetória. Como a Lua anda muito rápido de lado, ela cai em volta da Terra, sem nunca bater: isso é uma órbita.'},
  {e:'Na praia de Baía da Traição, os pescadores observam duas marés altas por dia. As marés são causadas principalmente:',o:['pelo vento','pela atração gravitacional da Lua (e, em menor parte, do Sol) sobre a água','pela rotação dos peixes','pelas chuvas'],c:1,r:'A Lua puxa mais a água do lado mais próximo e menos a do lado oposto, formando dois “inchaços” de água. Com a rotação da Terra, cada praia passa por eles duas vezes por dia.'}]},
estatica:{
 n1:[
  {e:'Uma força de 20 N é aplicada a 0,5 m do eixo de uma porta. O momento (torque) é:',o:['10 N·m','20 N·m','40 N·m','0,025 N·m'],c:0,r:'M = F·d = 20 × 0,5 = 10 N·m.'},
  {e:'A maçaneta fica longe da dobradiça porque assim:',o:['a porta fica mais bonita','com um braço maior, precisamos de menos força para girar a porta','a porta fica mais leve','não há torque'],c:1,r:'Torque = força × distância. Quanto maior a distância, menor a força necessária.'},
  {e:'Na gangorra da praça, uma criança de 30 kg senta a 2 m do apoio. Para equilibrar, uma de 40 kg deve sentar do outro lado a:',o:['1 m','1,5 m','2 m','2,7 m'],c:1,r:'30 × 2 = 40 × d → d = 60 ÷ 40 = 1,5 m.'}],
 n2:[
  {e:'Seu Zé leva 60 kg de material num carrinho de mão. A carga fica a 0,4 m da roda e ele segura nos cabos a 1,2 m da roda.<br>a) Que força ele precisa fazer para levantar os cabos?<br>b) Que tipo de alavanca é o carrinho de mão?',r:'a) Momentos em relação à roda: F × 1,2 = 600 × 0,4 → F = 200 N (só um terço do peso!). b) Inter-resistente: a resistência (carga) fica entre o apoio (roda) e a força (mãos).'},
  {e:'Uma chave de roda de 40 cm é usada com força de 100 N na ponta, perpendicular. O torque no parafuso é:',o:['4 N·m','40 N·m','400 N·m','4 000 N·m'],c:1,r:'M = 100 × 0,4 = 40 N·m. Com uma chave mais comprida, a mesma força dá mais torque.'},
  {e:'Uma tábua de 4 m está apoiada no meio. Um pintor de 80 kg fica a 1 m do apoio. Para equilibrar, uma lata de tinta de 40 kg deve ficar do outro lado a:',o:['0,5 m','1 m','2 m (na ponta da tábua)','4 m'],c:2,r:'80 × 1 = 40 × d → d = 2 m, exatamente na ponta da tábua.'},
  {e:'Uma ponte de madeira de 6 m sobre um riacho está apoiada nas duas pontas (A e B). Uma carroça de 600 kg para a 2 m do apoio A. Despreze o peso da ponte.<br>a) Qual a força no apoio B?<br>b) Qual a força no apoio A?',r:'a) Momentos em relação a A: N_B × 6 = 6 000 × 2 → N_B = 2 000 N. b) N_A + N_B = 6 000 → N_A = 4 000 N. O apoio mais perto da carga segura mais.'}]},
hidrostatica:{
 n1:[
  {e:'Um objeto tem 200 g e ocupa 100 cm³. Sua densidade é:',o:['0,5 g/cm³','2 g/cm³','100 g/cm³','20 000 g/cm³'],c:1,r:'d = m ÷ V = 200 ÷ 100 = 2 g/cm³. Como é maior que a da água (1 g/cm³), ele afunda.'},
  {e:'Num mergulho, a cada 10 m de profundidade na água, a pressão aumenta cerca de:',o:['0,1 atm','1 atm','10 atm','100 atm'],c:1,r:'p = d·g·h = 1 000 × 10 × 10 = 100 000 Pa ≈ 1 atm a cada 10 m.'},
  {e:'Um navio de ferro flutua porque:',o:['o ferro é mais leve que a água','ele desloca um volume de água cujo peso é igual ao seu, já que é oco e tem densidade média menor que a da água','o motor o empurra para cima','o sal da água o segura'],c:1,r:'O casco é oco e cheio de ar: a densidade média do navio é menor que a da água. Ele afunda até que o empuxo iguale seu peso.'}],
 n2:[
  {e:'Nas piscinas naturais de Picãozinho, em João Pessoa, um turista mergulha até 5 m de profundidade. Use d(água) = 1 000 kg/m³ e p(atm) = 1 · 10⁵ Pa.<br>a) Qual a pressão causada só pela água?<br>b) Qual a pressão total sobre o mergulhador?',r:'a) p = d·g·h = 1 000 × 10 × 5 = 5 · 10⁴ Pa. b) p = 1 · 10⁵ + 0,5 · 10⁵ = 1,5 · 10⁵ Pa (1,5 atm). É isso que se sente no ouvido!'},
  {e:'No elevador hidráulico do posto, o êmbolo pequeno tem 10 cm² e o grande, 1 000 cm². Para erguer um carro de 10 000 N, é preciso aplicar no êmbolo pequeno:',o:['10 N','100 N','1 000 N','10 000 N'],c:1,r:'Pascal: F₁/A₁ = F₂/A₂ → F₁ = 10 000 × 10 ÷ 1 000 = 100 N.'},
  {e:'Um bloco de madeira de densidade 0,6 g/cm³ flutua na água do Rio Mamanguape. A fração do bloco que fica submersa é:',o:['40%','50%','60%','100%'],c:2,r:'Corpo flutuando: fração submersa = d(corpo) ÷ d(líquido) = 0,6 ÷ 1 = 60%.'},
  {e:'Um pescador de Baía da Traição usa uma boia de 0,05 m³ para sustentar a rede. Use d(água) = 1 000 kg/m³.<br>a) Qual o empuxo quando a boia está totalmente submersa?<br>b) Se a boia pesa 100 N, qual o maior peso de rede que ela consegue sustentar sem afundar?',r:'a) E = d·V·g = 1 000 × 0,05 × 10 = 500 N. b) 500 − 100 = 400 N de rede.'}]}
};
