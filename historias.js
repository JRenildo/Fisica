/* Histórias contadas em cenas curtas, para o aluno.
   Cada capítulo: cenas = [ano, título da cena, texto] e moral = o que isso tem a ver com o capítulo. */
window.HISTORIAS = {
medidas:{cenas:[],moral:'Toda conta deste livro começa com uma medida. Saber quantos algarismos usar, e escrever números grandes e pequenos em notação científica, vai acompanhar você em todos os capítulos.'},
conceitos:{cenas:[
 ['350 a.C.','O filósofo que tinha resposta para tudo','Imagine a Grécia antiga. Aristóteles, o maior sábio da época, olha para uma pedra caindo e explica: “ela quer voltar para o chão, que é o lugar dela”. E diz mais: nada se move se ninguém estiver empurrando. Parecia fazer todo o sentido — e todo mundo acreditou nele por quase 2000 anos.'],
 ['1632','Galileu e o navio','Agora pule para a Itália. Galileu propõe um desafio: tranque-se na cabine de um navio, sem janelas, com o mar bem calmo. Jogue uma bola, solte uma gota, observe um peixe no aquário. Tudo acontece igualzinho a quando o navio está parado no porto. Ninguém lá dentro consegue dizer se o navio está andando!'],
 ['Hoje','Você no ônibus','Isso acontece com você: sentado no ônibus, você está parado em relação ao seu colega do lado, mas andando a 60 km/h em relação ao ponto de ônibus. Quem está certo? Os dois! Depende de quem está olhando.']],
 moral:'É por isso que este capítulo começa pelo referencial: antes de dizer que algo se move, precisamos dizer “em relação a quê”.'},
mu:{cenas:[
 ['1360','Um bispo desenhando o movimento','Na França da Idade Média, um bispo chamado Nicole Oresme teve uma ideia esquisita para a época: desenhar a velocidade. Ele fazia risquinhos verticais em cima de uma linha — quanto mais rápido, mais alto o risco. Sem perceber, estava inventando o gráfico que você vai usar neste capítulo.'],
 ['1637','O plano cartesiano','Quase 300 anos depois, René Descartes organizou essa ideia com dois eixos, um horizontal e um vertical. É o mesmo plano cartesiano da aula de Matemática. Com ele, dá para “ver” um movimento: no gráfico, o tempo fica num eixo e a posição no outro.'],
 ['1638','Galileu define o movimento uniforme','Galileu então deu a definição que usamos até hoje: movimento uniforme é aquele em que o corpo anda distâncias iguais em tempos iguais. Como um carro com o piloto automático ligado na estrada.']],
 moral:'Neste capítulo você vai fazer o mesmo que eles: transformar um movimento em conta (S = S₀ + v·t) e em desenho (o gráfico).'},
muv:{cenas:[
 ['1335','Os “calculadores” de Oxford','Na Universidade de Oxford, no século XIV, um grupo de professores apelidados de “calculadores” descobriu uma regra esperta: um corpo que acelera de forma constante anda a mesma distância que andaria se fosse o tempo todo com a velocidade média. Guarde isso: é a ideia por trás de v<sub>m</sub> = (v₀ + v)/2.'],
 ['1604','Galileu sem relógio','Galileu queria estudar a queda, mas ela é rápida demais para os relógios da época. Solução genial: fazer bolas rolarem numa rampa pouco inclinada, que “desacelera” a queda. Para medir o tempo, ele pesava a água que escorria de um balde furado. Dizem até que usava o próprio pulso e músicas para marcar o ritmo.'],
 ['1604','A descoberta','O resultado: se no 1º segundo a bola anda 1 unidade, no 2º anda 3, no 3º anda 5, no 4º anda 7… Somando, a distância total cresce com o quadrado do tempo. Era o nascimento do t² da fórmula S = S₀ + v₀t + at²/2.']],
 moral:'Toda vez que você vir o “t²” neste capítulo, lembre das bolinhas de Galileu descendo a rampa.'},
queda:{cenas:[
 ['séc. IV a.C.','Pesado cai primeiro?','Para Aristóteles, cada coisa tem seu “lugar natural”: terra e água caem para baixo, fogo e ar sobem. Ele pensava que, no ar ou na água, o corpo mais pesado cai mais rápido — e que o vácuo nem poderia existir. Não era bobagem: no dia a dia, a pedra cai mesmo antes da folha.'],
 ['1586','O teste de Stevin','O engenheiro Simon Stevin, de Bruges, resolveu testar: soltou duas bolas de chumbo, uma dez vezes mais pesada que a outra, de uns 30 pés (cerca de 9 m). As duas bateram no chão praticamente juntas!'],
 ['1589–1592','E a Torre de Pisa?','A cena famosa de Galileu soltando bolas do alto da Torre de Pisa foi contada por seu discípulo Vincenzo Viviani, numa biografia publicada só em 1717. Galileu nunca registrou esse teste — nem no seu livro De Motu, escrito nessa época. Historiadores como Alexandre Koyré acham que, se aconteceu, não foi como se conta. E tem mais: com o ar, a bola pesada chega um pouquinho antes, então esse teste sozinho não provaria nada!'],
 ['1604 · 1638','O truque da rampa','Galileu descobriu a regra da queda raciocinando com matemática e com rampas, que deixam o movimento mais lento e fácil de medir. Para cronometrar, usava um “relógio de água”: deixava a água escorrer por um furinho e pesava quanto tinha saído. A conclusão, publicada em Duas Novas Ciências (1638): a velocidade cresce junto com o tempo e a distância cresce com o quadrado do tempo.'],
 ['1971','O martelo e a pena na Lua','A prova mais bonita veio da Lua, onde não há ar. O astronauta David Scott, da Apollo 15, soltou um martelo e uma pena ao mesmo tempo, ao vivo para a TV. Os dois tocaram o chão juntos. Galileu tinha razão!']],
 moral:'Sem o ar atrapalhando, tudo cai com a mesma aceleração, g ≈ 10 m/s². E repare: essa ideia não nasceu de um “gênio sozinho num dia”, mas de séculos de debate, testes e matemática. É assim que a ciência é construída.'},
lancamentos:{cenas:[
 ['1537','O problema dos canhões','No século XVI, os exércitos tinham canhões, mas não sabiam mirar. Um matemático italiano, Tartaglia, foi procurado por um artilheiro: “qual a inclinação que manda a bala mais longe?”. Tartaglia respondeu: 45°. Acertou! Mas desenhava a trajetória errada: uma reta, depois uma curva, depois uma queda.'],
 ['1638','Galileu separa o movimento','Galileu teve a ideia que resolve tudo: pensar em dois movimentos ao mesmo tempo. Para os lados, a bola anda sempre igual, como no MU. Para cima e para baixo, ela sobe e cai como na queda livre. Juntando os dois, a trajetória é uma parábola.'],
 ['Hoje','No futebol e no basquete','Toda bola chutada, todo arremesso de três pontos, todo salto em distância segue essa parábola. Os atletas não fazem contas, mas o corpo deles “aprendeu” a física de Galileu.']],
 moral:'Neste capítulo, o segredo é o mesmo de Galileu: separe o movimento em horizontal (MU) e vertical (MUV).'},
vetores:{cenas:[
 ['1586','Somando forças com um desenho','Stevin, o mesmo da torre, percebeu que duas forças puxando em direções diferentes não se somam como números comuns. Ele desenhou um paralelogramo com as duas forças e viu que a diagonal mostrava o resultado. Era a primeira “soma de vetores”.'],
 ['1843','O nome “vetor”','Na Irlanda, o matemático William Hamilton estava passeando com a esposa quando teve uma ideia matemática tão empolgante que gravou a fórmula com um canivete na pedra de uma ponte. Foi ele quem começou a usar a palavra “vetor”.'],
 ['1880','A versão simplificada','A matemática de Hamilton era difícil demais. Dois cientistas, Gibbs (nos EUA) e Heaviside (na Inglaterra), simplificaram tudo e criaram as setinhas com módulo, direção e sentido que você vai usar. Hoje elas estão em todo GPS e todo videogame.']],
 moral:'Neste capítulo você vai aprender a desenhar e somar essas setinhas — a regra do paralelogramo de Stevin é a mesma.'},
circular:{cenas:[
 ['150','O céu feito de círculos','Para os gregos, o círculo era a forma perfeita. Ptolomeu explicou o movimento dos planetas com círculos girando em cima de outros círculos, como uma roda-gigante dentro de outra.'],
 ['1673','O inventor do relógio de pêndulo','Christiaan Huygens, um holandês que inventou o relógio de pêndulo, quis entender o que acontece quando algo gira. Por que a água não cai de um balde girado bem rápido por cima da cabeça? Ele chegou à fórmula da aceleração para o centro: a = v²/R.'],
 ['Hoje','Na sua bicicleta','Na bicicleta, a corrente liga a coroa grande dos pedais à catraca pequena da roda. Uma pedalada faz a roda dar várias voltas. É transmissão de movimento circular, assunto deste capítulo.']],
 moral:'Período, frequência e a relação f·R das polias explicam desde a bicicleta até o liquidificador da sua casa.'},
newton:{cenas:[
 ['1638','Galileu e a bola que não para','Galileu imaginou uma bola rolando num chão perfeitamente liso, sem atrito nenhum. Ela pararia? Ele concluiu que não: rolaria para sempre. Aristóteles estava errado — para continuar andando, não precisa de empurrão. Precisa de empurrão para MUDAR o movimento.'],
 ['1665','Newton na quarentena','Em 1665, uma peste fechou a Universidade de Cambridge. Isaac Newton, com 22 anos, voltou para a fazenda da família e passou meses pensando sozinho. Nessa “quarentena” ele teve as ideias que mudaram a Física.'],
 ['1687','O livro das três leis','Vinte anos depois, publicou os Principia, com as três leis do movimento. Com elas dá para explicar por que você é jogado para frente quando o ônibus freia, por que um carro mais pesado precisa de mais força para arrancar e como um foguete sobe.']],
 moral:'As três leis de Newton são a base de todo o resto da Mecânica. Este é o capítulo mais importante do livro.'},
aplicacoes:{cenas:[
 ['1586','O colar de bolinhas','Stevin pensou num colar de bolinhas pendurado sobre uma rampa triangular. Se o colar começasse a girar sozinho, giraria para sempre — e isso é impossível! Daí ele concluiu como o peso de um objeto “se divide” numa rampa.'],
 ['1784','A máquina que freia a queda','Medir uma queda era difícil porque tudo acontece rápido demais. O inglês George Atwood pendurou dois pesos quase iguais nas pontas de um fio, passando por uma roldana. A diferença pequena entre eles fazia o sistema acelerar devagarinho, fácil de medir.'],
 ['Hoje','No elevador','Quando o elevador arranca para subir, você sente o corpo mais pesado; quando arranca para descer, mais leve. Uma balança dentro dele mostraria números diferentes. Você não emagreceu: é a 2ª lei de Newton em ação.']],
 moral:'Rampas, polias e elevadores: neste capítulo você aplica as leis de Newton nas situações que mais caem nas provas.'},
atrito:{cenas:[
 ['1500','Os cadernos secretos de Leonardo','Leonardo da Vinci, o pintor da Mona Lisa, também era cientista. Nos seus cadernos, desenhou blocos sendo arrastados e descobriu que o atrito não depende da área de contato. Mas os cadernos ficaram guardados e ninguém soube disso por séculos.'],
 ['1699','A redescoberta','Duzentos anos depois, o francês Amontons fez os mesmos testes e chegou às mesmas conclusões: o atrito depende de quanto as superfícies são apertadas uma contra a outra (a força normal) e do tipo de material.'],
 ['1781','Por que é mais difícil começar?','Coulomb explicou algo que você já sentiu empurrando um móvel: é muito mais difícil tirar do lugar do que manter andando. São dois atritos diferentes: o estático, que segura, e o cinético, que age quando já está deslizando.']],
 moral:'O atrito freia, mas também é ele que deixa você andar e o carro fazer a curva. Neste capítulo, vamos calcular os dois lados.'},
energia:{cenas:[
 ['1686','A grande briga','No século XVII, os cientistas brigavam: o que se conserva num choque? Descartes dizia “massa vezes velocidade”. Leibniz dizia “massa vezes velocidade ao quadrado”. Cada um tinha seus defensores.'],
 ['1740','A bolinha na argila','A francesa Émilie du Châtelet, uma das poucas mulheres cientistas da época, olhou para um experimento: bolas soltas em argila mole. Com o dobro da velocidade, o buraco ficava quatro vezes mais fundo! O “quadrado” de Leibniz estava certo. Era a energia cinética aparecendo.'],
 ['1845','A água que esquenta','O inglês James Joule, dono de uma cervejaria, fez pesos caindo girarem pás dentro da água. A água esquentava um pouquinho. Ele mostrou que movimento vira calor numa proporção sempre igual: a energia não some, se transforma. Por isso a unidade de energia se chama joule.']],
 moral:'Na montanha-russa, energia de altura vira velocidade e velocidade vira altura. Este capítulo ensina a fazer essa conta.'},
impulso:{cenas:[
 ['1644','A ideia de Descartes','Descartes imaginou que o Universo tinha uma “quantidade de movimento” total que nunca muda. Boa ideia, mas com um erro: ele esqueceu que o sentido importa. Uma bola indo para a direita e outra para a esquerda não se somam como números comuns.'],
 ['1668','O desafio de Londres','A Royal Society, em Londres, lançou um desafio: quem explicaria as colisões? Três cientistas responderam, entre eles Christopher Wren, o arquiteto que reconstruiu Londres depois de um grande incêndio, e o holandês Huygens.'],
 ['Hoje','Airbag, goleiro e espingarda','A conclusão deles explica por que o airbag salva vidas (aumenta o tempo da batida e diminui a força), por que o goleiro recua as mãos ao segurar a bola e por que a espingarda “dá um coice” no ombro de quem atira.']],
 moral:'A quantidade de movimento se conserva em toda colisão. Neste capítulo você vai usar isso para prever o que acontece depois de uma batida.'},
gravitacao:{cenas:[
 ['1543','O Sol no centro','Durante 1400 anos todos acreditaram que a Terra era o centro do Universo. O polonês Nicolau Copérnico propôs o contrário: os planetas, inclusive a Terra, giram em torno do Sol. O livro dele saiu no ano em que ele morreu.'],
 ['1609','O medidor e o calculista','O dinamarquês Tycho Brahe passou mais de 20 anos medindo a posição dos planetas a olho nu, com uma precisão incrível. Depois que ele morreu, seu assistente, Kepler, usou essas anotações e descobriu que as órbitas não são círculos: são elipses, como círculos achatados.'],
 ['1687','A maçã e a Lua','Conta-se que Newton viu uma maçã cair e se perguntou: a força que puxa a maçã chega até a Lua? Chega! A mesma gravidade que derruba a fruta mantém a Lua girando em volta da Terra. Era a lei da gravitação universal.']],
 moral:'Neste capítulo você vai entender as leis de Kepler e a fórmula de Newton que vale da manga no quintal até as galáxias.'},
estatica:{cenas:[
 ['250 a.C.','“Dê-me um ponto de apoio”','Arquimedes, na Sicília, estudou as alavancas e teria dito: “Dê-me um ponto de apoio e eu moverei o mundo”. Conta-se que ele puxou sozinho um navio carregado usando alavancas e roldanas, diante do rei.'],
 ['1687','O momento da força','Muito tempo depois, o francês Pierre Varignon organizou essa ideia com o conceito de momento: o efeito de giro de uma força depende de quão longe do apoio ela é aplicada.'],
 ['Hoje','Na gangorra do parque','Na gangorra, a criança mais pesada precisa sentar mais perto do meio para equilibrar. A maçaneta fica longe da dobradiça da porta. A chave de roda tem cabo comprido. Tudo isso é Arquimedes.']],
 moral:'Neste capítulo você vai descobrir as duas condições para algo ficar parado: não andar e não girar.'},
hidrostatica:{cenas:[
 ['250 a.C.','Eureka!','O rei de Siracusa desconfiou que sua coroa não era de ouro puro e pediu a Arquimedes que descobrisse sem estragá-la. Conta a lenda que, ao entrar na banheira cheia, Arquimedes viu a água subir e saiu correndo pela rua gritando “Eureka!” (“Encontrei!”). A água deslocada revelava o volume da coroa.'],
 ['1643','Pesando o ar','O italiano Torricelli encheu um tubo de vidro com mercúrio e o virou de cabeça para baixo numa bacia. O mercúrio desceu e parou a 76 cm de altura. O que o segurava? O peso do ar em cima da bacia! Ele tinha inventado o barômetro.'],
 ['1654','Os cavalos que não conseguiram','Na Alemanha, Otto von Guericke juntou duas metades de uma esfera de metal e tirou o ar de dentro. Depois amarrou cavalos de cada lado, puxando em sentidos opostos. Os cavalos não conseguiram separar as metades: o ar de fora apertava a esfera com uma força enorme.']],
 moral:'Pressão, empuxo e flutuação: neste capítulo você vai entender por que o navio flutua, por que o ouvido dói no fundo da piscina e por que a caixa-d’água fica no alto.'}
};

/* História costurada na teoria: para cada capítulo, {índice da seção da teoria: [ano, texto]} */
window.TECIDA = {
medidas:{
 1:['1799 → 2019','Antes da Revolução Francesa, cada cidade tinha seu “palmo” e seu “pé”, e o comércio era uma confusão. Os franceses decidiram criar uma medida para todos: o metro, definido a partir do tamanho da própria Terra, guardado numa barra de platina. Em 1960 nasceu o Sistema Internacional, e em 2019 até o quilograma deixou de depender de um objeto: passou a ser definido por uma constante da natureza.'],
 2:['Hoje','Quando o professor pede “meça com a régua”, cada aluno pode achar um número um pouco diferente no último algarismo. Isso não é erro de ninguém: é o algarismo duvidoso, e a Física tem um jeito honesto de escrevê-lo.']},
conceitos:{
 2:['1632','Galileu propôs um desafio curioso: tranque-se na cabine de um navio, sem janelas, com o mar bem calmo. Jogue uma bola, solte uma gota, observe um peixe no aquário. Tudo acontece igualzinho a quando o navio está parado no porto — ninguém lá dentro consegue dizer se o navio anda. Com o ônibus é igual: você está parado em relação ao colega do lado e andando em relação ao ponto. Quem tem razão? Os dois. É daí que vem a ideia de referencial.'],
 4:['Hoje','Na estrada, as placas de quilômetro são o jeito mais antigo de dizer “onde” alguém está. Quando um motorista diz “estou no km 80”, ele está usando exatamente o que a Física chama de espaço, ou posição.']},
mu:{
 0:['Hoje','A polícia rodoviária não precisa seguir você para saber se passou do limite. Basta registrar a hora em que você passa por dois pontos da estrada: com a distância entre eles e o tempo gasto, ela calcula a sua velocidade média.'],
 2:['1638','Foi Galileu quem deu, em 1638, a definição que usamos até hoje: movimento uniforme é aquele em que o corpo anda distâncias iguais em tempos iguais. Pense num carro com o piloto automático ligado numa estrada reta.'],
 3:['1360 · 1637','Na Idade Média, o bispo francês Nicole Oresme teve a ideia de desenhar a velocidade: risquinhos verticais sobre uma linha, mais altos quanto mais rápido. Sem saber, estava inventando o gráfico. Três séculos depois, René Descartes organizou tudo com dois eixos — o mesmo plano cartesiano da aula de Matemática.']},
muv:{
 0:['1604','Galileu queria estudar a queda, mas ela é rápida demais para os relógios da época. A solução foi genial: fazer bolas rolarem numa rampa pouco inclinada, que “desacelera” a queda, e medir o tempo pesando a água que escorria de um balde furado. Ele estava medindo a aceleração.'],
 2:['1604','Nas rampas, Galileu notou algo surpreendente: se a bola andava 1 unidade no 1º segundo, andava 3 no 2º, 5 no 3º, 7 no 4º. Somando: 1, 4, 9, 16… os quadrados dos tempos! É dali que vem o t² da função horária.'],
 3:['1644','A equação que dispensa o tempo é chamada, nos livros brasileiros, de equação de Torricelli, em homenagem a Evangelista Torricelli, aluno de Galileu.'],
 4:['1335','Bem antes de Galileu, professores de Oxford e o francês Oresme já sabiam que a distância percorrida por um corpo que acelera é a área de uma figura desenhada com a velocidade. É a mesma “área sob o gráfico” que você vai usar.']},
queda:{
 0:['séc. IV a.C. → 1971','Aristóteles pensava que, no ar ou na água, o mais pesado cai mais rápido. Em 1586, Simon Stevin soltou duas bolas de chumbo, uma dez vezes mais pesada, de uns 9 m de altura: chegaram praticamente juntas. Galileu, com rampas e matemática, achou a regra da queda (publicada em 1638) — já a famosa cena da Torre de Pisa só aparece numa biografia de 1717 e provavelmente não foi como se conta. E em 1971, na Lua, sem ar, o astronauta David Scott soltou um martelo e uma pena: chegaram juntos. O que atrasa a folha aqui na Terra não é o peso: é o ar.'],
 2:['1537','Um artilheiro perguntou a Tartaglia qual inclinação do canhão mandava a bala mais longe. Ele respondeu: 45°. Acertou, mesmo sem saber explicar por quê. A explicação está na fórmula do alcance, logo abaixo.']},
vetores:{
 1:['1843','A palavra “vetor” foi popularizada pelo irlandês William Hamilton. Conta-se que ele teve uma ideia matemática tão empolgante, passeando com a esposa, que gravou a fórmula com um canivete na pedra de uma ponte em Dublin.'],
 2:['1586','Simon Stevin percebeu que duas forças puxando em direções diferentes não se somam como números comuns. Ele desenhou um paralelogramo com as duas forças e viu que a diagonal dava o resultado: a regra que você vai usar agora.']},
circular:{
 0:['150','Para os gregos, o círculo era a forma perfeita. Ptolomeu explicou o movimento dos planetas com círculos girando sobre outros círculos. Hoje usamos o mesmo círculo para estudar rodas, ventiladores e satélites.'],
 2:['1673','Por que a água não cai de um balde girado bem rápido por cima da cabeça? Christiaan Huygens, o inventor do relógio de pêndulo, estudou esse tipo de situação e chegou à fórmula da aceleração que aponta para o centro.'],
 3:['Hoje','Na bicicleta, a corrente liga a coroa grande dos pedais à catraca pequena da roda traseira. Uma pedalada faz a roda dar várias voltas. Esse é o assunto desta seção.']},
newton:{
 1:['1638 · 1644','Galileu imaginou uma bola rolando num chão perfeitamente liso. Ela pararia? Concluiu que não: rolaria para sempre. Aristóteles estava errado — não é preciso empurrar para continuar andando; é preciso empurrar para mudar o movimento. Descartes completou: sem interferência, o corpo segue em linha reta.'],
 2:['1665 · 1687','Em 1665 uma peste fechou a Universidade de Cambridge, e Isaac Newton, com 22 anos, voltou para a fazenda da família. Nessa “quarentena”, teve as ideias que publicaria em 1687 nos Principia, com as três leis do movimento.']},
aplicacoes:{
 1:['1784','Medir uma queda era difícil porque tudo acontece rápido demais. O inglês George Atwood pendurou dois pesos quase iguais nas pontas de um fio que passava por uma roldana. A pequena diferença entre eles fazia o sistema acelerar devagarinho, fácil de medir. É a máquina de Atwood, que aparece em muitas provas.'],
 3:['1586','Stevin imaginou um colar de bolinhas apoiado sobre uma rampa triangular. Se o colar começasse a girar sozinho, giraria para sempre — o que é impossível. Com esse raciocínio, ele descobriu como o peso de um objeto se divide numa rampa.']},
atrito:{
 0:['1500 → 1781','Leonardo da Vinci, o pintor da Mona Lisa, desenhou em seus cadernos blocos sendo arrastados e percebeu que o atrito não depende da área de contato — mas ninguém leu esses cadernos por séculos. Em 1699, Amontons redescobriu as regras, e em 1781 Coulomb explicou por que é mais difícil tirar um móvel do lugar do que mantê-lo deslizando.']},
energia:{
 0:['1829','A palavra “trabalho”, no sentido da Física, foi definida pelo engenheiro francês Coriolis, que estudava máquinas: ele queria medir o “esforço útil” que um motor ou um cavalo realiza.'],
 1:['1686 · 1740','Os cientistas brigavam: o que se conserva num choque, m·v ou m·v²? A francesa Émilie du Châtelet olhou para um experimento com bolas soltas em argila mole: com o dobro da velocidade, o buraco ficava quatro vezes mais fundo. O “quadrado” estava certo. É por isso que a velocidade aparece ao quadrado na energia cinética.'],
 3:['1845','James Joule fez pesos caindo girarem pás dentro da água, que esquentava um pouquinho. Ele mostrou que movimento vira calor numa proporção sempre igual: a energia não some, se transforma. Por isso a unidade de energia se chama joule.'],
 4:['1782','James Watt, o inventor que aperfeiçoou a máquina a vapor, precisava convencer donos de minas a trocar seus cavalos por máquinas. Para isso, comparou a potência da máquina com a de um cavalo: nasceu o cavalo-vapor. A unidade de potência, o watt, leva seu nome.']},
impulso:{
 0:['1644','Descartes imaginou que o Universo tinha uma “quantidade de movimento” total que nunca muda. Boa ideia, com um erro: ele esqueceu que o sentido importa. Uma bola indo para a direita e outra para a esquerda não se somam como números comuns.'],
 3:['1668','A Royal Society, em Londres, lançou um desafio: quem explicaria as colisões? Responderam Wallis, Huygens e Christopher Wren, o arquiteto que reconstruiu Londres depois do grande incêndio. A conclusão deles é a conservação da quantidade de movimento.']},
gravitacao:{
 0:['1543 → 1609','Copérnico tirou a Terra do centro do Universo em 1543. Depois, o dinamarquês Tycho Brahe passou mais de 20 anos medindo a posição dos planetas a olho nu. Seu assistente, Kepler, usou essas anotações e descobriu que as órbitas não são círculos: são elipses.'],
 1:['1687','Conta-se que Newton viu uma maçã cair e se perguntou: a força que puxa a maçã chega até a Lua? Chega! A mesma gravidade que derruba a fruta mantém a Lua em órbita.'],
 3:['1687','Newton imaginou um canhão no alto de uma montanha altíssima. Com pouca velocidade, a bala cai perto; com mais, cai mais longe. Com velocidade suficiente, a bala cairia “em volta” da Terra sem nunca tocar o chão. Era a ideia de satélite, quase 300 anos antes do primeiro lançamento.']},
estatica:{
 1:['250 a.C.','Arquimedes estudou as alavancas e teria dito: “Dê-me um ponto de apoio e moverei o mundo”. Por isso a maçaneta fica longe da dobradiça e a chave de roda tem cabo comprido: é o momento da força.']},
hidrostatica:{
 1:['1586','Simon Stevin mostrou algo que parece mágica: um tubo fino e alto com água faz mais pressão no fundo do que uma bacia larga e baixa. A pressão depende só da altura do líquido, não da quantidade de água.'],
 2:['1643 · 1654','Torricelli encheu um tubo de vidro com mercúrio e o virou numa bacia: o mercúrio desceu e parou a 76 cm de altura, segurado pelo peso do ar. Anos depois, Otto von Guericke tirou o ar de dentro de duas metades de uma esfera de metal, e nem várias parelhas de cavalos conseguiram separá-las.'],
 4:['250 a.C.','O rei de Siracusa desconfiou que sua coroa não era de ouro puro. Conta a lenda que Arquimedes, ao entrar na banheira cheia, viu a água subir, entendeu como medir o volume da coroa e saiu gritando “Eureka!” (“Encontrei!”).']}
};
