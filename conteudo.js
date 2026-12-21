/* Conteúdo da plataforma — Física com Prof. Renildo
   Cada tema: aula (seções), exemplos resolvidos, simulador e lista.
   Questões: f = fonte, e = enunciado, o = alternativas (se houver), c = índice da correta, r = resolução.
   Vídeos (YouTube): no tema, video:'link' = vídeo com a resolução da lista inteira.
   Na questão, v:'link' = vídeo só daquela questão, ou vt:segundos = momento da questão dentro do vídeo da lista. */
window.CONTEUDO = [
{
 id:'medidas', n:0, bloco:'Introdução', titulo:'Medidas, algarismos significativos e notação científica',
 resumo:'Unidades do SI, incerteza nas medidas, algarismos significativos, notação científica e ordem de grandeza.',
 sim:{id:'regua'},
 aula:[
  {h:'Por que medir?', t:`<p>Uma das coisas mais marcantes da Física é que ela permite fazer <b>previsões</b>: onde a bola vai cair, quando o ônibus vai chegar, quanto tempo um carro leva para parar. Para isso, precisamos de números — e números vêm de <b>medidas</b>.</p><p>Medir é comparar uma grandeza com um padrão (a unidade). E toda medida tem uma <b>incerteza</b>: depende do instrumento, de quem mede e de quantas vezes se mede. O principal limite é a precisão do instrumento.</p>`},
  {h:'Grandezas e unidades: o Sistema Internacional (SI)', t:`<p>Para que todos no mundo usem os mesmos padrões, existe o <b>Sistema Internacional de Unidades (SI)</b>. Na Mecânica usamos três unidades de base:</p><ul><li><b>comprimento:</b> metro (m)</li><li><b>massa:</b> quilograma (kg)</li><li><b>tempo:</b> segundo (s)</li></ul><p>Todas as outras são <b>derivadas</b> delas: velocidade em m/s, aceleração em m/s², força em newton (N = kg·m/s²), energia em joule (J = N·m).</p><p>Prefixos úteis: <b>k</b> (quilo) = 10³, <b>c</b> (centi) = 10⁻², <b>m</b> (mili) = 10⁻³, <b>μ</b> (micro) = 10⁻⁶.</p>`},
  {h:'Algarismos significativos', t:`<p>Imagine medir uma barra com uma régua que só tem marcas de centímetro. Ela está entre 9 e 10 cm, mais perto de 10. Você <b>estima</b>: 9,6 cm. O 9 é <b>correto</b>; o 6 é <b>duvidoso</b> (foi estimado).</p><p>Com uma régua milimetrada, a barra está entre 9,6 e 9,7 cm, e você estima 9,65 cm: agora 9 e 6 são corretos e o 5 é duvidoso.</p><div class="f">algarismos significativos = corretos + o primeiro duvidoso</div><ul><li><b>Zeros à esquerda não contam</b>: 0,0965 m tem 3 algarismos significativos (9, 6 e 5). Eles só posicionam a vírgula.</li><li><b>Zeros depois do primeiro algarismo significativo contam</b>: 9,05 m tem 3; 2,50 s tem 3.</li><li>A potência de 10 não conta: 9,05·10² cm continua com 3.</li></ul><p class="obs">Escrever 9,65 cm e 9,650 cm não é a mesma coisa: o segundo diz que você mediu até o centésimo de milímetro!</p>`},
  {h:'Operações com algarismos significativos', t:`<ul><li><b>Multiplicação e divisão:</b> o resultado fica com o mesmo número de algarismos significativos do fator que tem <b>menos</b>. Ex.: 2,31 × 1,4 = 3,234 → <b>3,2</b> (dois significativos, como 1,4).</li><li><b>Adição e subtração:</b> o resultado fica com o número de <b>casas decimais</b> da parcela que tem menos. Ex.: 3,32 + 3,1 = 6,42 → <b>6,4</b>.</li></ul><p><b>Arredondamento:</b> se o primeiro algarismo abandonado for menor que 5, mantenha o último; se for 5 ou mais, acrescente uma unidade. Ex.: 3,262 → 3,3; 6,47 → 6,5.</p>`},
  {h:'Notação científica', t:`<p>Escrever um número como</p><div class="f">N · 10ⁿ   com   1 ≤ N < 10</div><p>O N leva todos os algarismos significativos da medida. Exemplos: 360 s (três significativos) = <b>3,60·10² s</b>; 0,0035 m = <b>3,5·10⁻³ m</b>; a distância Terra–Sol, 150.000.000 km = <b>1,5·10⁸ km</b>.</p><p>Regra prática: andou a vírgula para a esquerda, o expoente aumenta; para a direita, diminui.</p>`},
  {h:'Ordem de grandeza', t:`<p>É a potência de 10 mais próxima do valor. Escreva em notação científica N·10ⁿ:</p><ul><li>se N < 3,16 (≈ √10), a ordem de grandeza é <b>10ⁿ</b>;</li><li>se N ≥ 3,16, é <b>10ⁿ⁺¹</b>.</li></ul><p>Ex.: 2,5·10⁸ anos → ordem 10⁸; 5·10⁸ cm → ordem 10⁹. Serve para estimativas rápidas, muito cobradas no ENEM.</p>`}
 ],
 exemplos:[
  {e:'Quantos algarismos significativos há em: a) 0,00420 m; b) 3,0·10⁵ kg; c) 1200,5 s?',r:'<p>a) 0,00420: zeros à esquerda não contam; 4, 2 e o zero final contam → <b>3</b>.</p><p>b) 3,0·10⁵: o 3 e o 0 → <b>2</b> (a potência não conta).</p><p>c) 1200,5: todos contam → <b>5</b>.</p>'},
  {e:'Um aluno mede os lados de uma mesa: 1,25 m e 0,8 m. Qual a área, respeitando os algarismos significativos?',r:'<p>1,25 × 0,8 = 1,0 m² (conta: 1,000). O fator com menos significativos é 0,8 (um só), então a resposta tem 1 algarismo significativo: <b>1 m²</b>.</p>'},
  {e:'Escreva em notação científica e dê a ordem de grandeza da distância de 5.000 km, em metros.',r:'<p>5.000 km = 5.000.000 m = <b>5·10⁶ m</b>. Como 5 ≥ 3,16, a ordem de grandeza é <b>10⁷ m</b>.</p>'}
 ],
 lista:[
  {f:'Estilo ENEM', e:'Um estudante mede o comprimento de um lápis com uma régua milimetrada e anota 14,35 cm. Nessa medida,',o:['todos os algarismos são corretos.','os algarismos 1, 4 e 3 são corretos e o 5 é duvidoso.','apenas o 1 é correto.','o 5 é correto e os outros são duvidosos.','a medida tem 2 algarismos significativos.'],c:1,r:'Com régua milimetrada, lê-se com certeza até o milímetro (14,3 cm) e estima-se o próximo algarismo. São 4 algarismos significativos, o último duvidoso.'},
  {f:'Estilo vestibular', e:'O resultado de 4,0 × 2,25, escrito com o número correto de algarismos significativos, é:',o:['9','9,0','9,00','9,000','10'],c:1,r:'4,0 tem 2 significativos e 2,25 tem 3. O produto fica com 2: 9,0.'},
  {f:'Estilo ENEM', e:'A velocidade da luz é cerca de 300.000 km/s. Em metros por segundo e em notação científica, isso vale:',o:['3·10⁵ m/s','3·10⁸ m/s','3·10⁶ m/s','30·10⁷ m/s','0,3·10⁹ m/s'],c:1,r:'300.000 km/s = 300.000.000 m/s = 3·10⁸ m/s. (30·10⁷ e 0,3·10⁹ valem o mesmo, mas não estão em notação científica, porque N precisa ficar entre 1 e 10.)'}
 ]
},
{
 id:'conceitos', n:1, bloco:'Cinemática', titulo:'Conceitos básicos da Cinemática',
 resumo:'Referencial, movimento e repouso, ponto material, posição, deslocamento e distância percorrida.',
 sim:{id:'ref2'}, sims:[{id:'ref2'},{id:'desloc'}],
 aula:[
  {h:'Aristóteles × Galileu', t:`<p>Para <b>Aristóteles</b>, o estado natural dos corpos era o repouso: para algo se mover, uma força precisaria agir o tempo todo. <b>Galileu</b> mostrou, com seus experimentos com planos inclinados, que um corpo em movimento tende a continuar em movimento se nada o atrapalhar (atrito, ar). Essa ideia, a <b>inércia</b>, foi a base para as leis de Newton.</p>`},
  {h:'O que é Cinemática', t:`<p>É a área da Física que estuda o movimento <b>sem se preocupar com as causas</b> (as forças). Ela descreve onde o corpo está, com que rapidez se move e como essa rapidez muda.</p>`},
  {h:'Referencial', t:`<p>É um ponto (ou corpo) que tomamos como referência para dizer se algo está em <b>movimento</b> ou em <b>repouso</b>.</p><ul><li>Um passageiro sentado no ônibus está em repouso em relação ao ônibus e em movimento em relação à rua.</li><li>Não existe repouso absoluto: <b>todo movimento é relativo</b> ao referencial escolhido.</li><li>A <b>trajetória</b> também depende do referencial: uma bola jogada para cima dentro de um trem sobe e desce em linha reta para quem está no trem, mas faz uma parábola para quem está na plataforma.</li></ul>`},
  {h:'Ponto material e corpo extenso', t:`<p><b>Ponto material:</b> o tamanho do corpo pode ser desprezado no problema (um carro indo de Natal a João Pessoa).<br><b>Corpo extenso:</b> o tamanho importa (o mesmo carro manobrando numa garagem, ou um trem atravessando uma ponte).</p>`},
  {h:'Posição (espaço), deslocamento e distância percorrida', t:`<p><b>Espaço (S)</b> é a posição do móvel na trajetória, medida a partir de uma origem (como o km de uma rodovia).</p><div class="f">ΔS = S − S₀</div><p><b>Deslocamento escalar (ΔS)</b> considera só o ponto de partida e o de chegada. <b>Distância percorrida (d)</b> soma tudo o que o corpo realmente andou, ida e volta.</p><p class="obs">Atenção: se o corpo volta ao ponto de partida, ΔS = 0, mas a distância percorrida não é zero!</p>`}
 ],
 exemplos:[
  {e:'Um carro parte do km 60 de uma rodovia, vai até o km 100 e depois retorna até o km 80. Determine o deslocamento escalar e a distância percorrida.',
   r:`<p><b>Deslocamento:</b> só importam a posição inicial e a final.<br>ΔS = S − S₀ = 80 − 60 = <b>20 km</b>.</p><p><b>Distância percorrida:</b> soma dos trechos.<br>Ida: 100 − 60 = 40 km. Volta: 100 − 80 = 20 km.<br>d = 40 + 20 = <b>60 km</b>.</p>`}
 ],
 lista:[
  {f:'ENEM', e:'Conta-se que um curioso incidente aconteceu durante a Primeira Guerra Mundial. Quando voava a uma altitude de dois mil metros, um piloto francês viu o que acreditava ser uma mosca parada perto de sua face. Apanhando-a rapidamente, ficou surpreso ao verificar que se tratava de um projétil alemão. O piloto consegue apanhar o projétil, pois:',
   o:['ele foi disparado em direção ao avião francês, freado pelo ar e parou justamente na frente do piloto.','o avião se movia no mesmo sentido que o dele, com velocidade visivelmente superior.','ele foi disparado para cima com velocidade constante, no instante em que o avião francês passou.','o avião se movia no sentido oposto ao dele, com velocidade de mesmo valor.','o avião se movia no mesmo sentido que o dele, com velocidade de mesmo valor.'],
   c:4, r:'Para o piloto, o projétil parecia parado. Isso acontece quando os dois se movem no mesmo sentido e com a mesma velocidade: a velocidade relativa entre eles é zero.'},
  {f:'UFCG-PB', e:'Pedro mora no campo e, para comparecer às aulas, percorre de bicicleta 3,0 km até o distrito. Em seguida, toma o ônibus, que percorre 15 km até chegar à área urbana. Depois, ele percorre a pé 1,5 km até a escola. Nesse caso, ao retornar para casa, o módulo de seu deslocamento (ΔS) vale:',
   r:'Ao final da ida e da volta, Pedro está de novo em casa: posição final = posição inicial. Logo, <b>ΔS = 0</b>. (A distância percorrida, porém, é 2 × 19,5 = 39 km.)'},
  {f:'PUC-MG', e:'Um estudante, observando seus colegas assentados em seus lugares e recordando seus conceitos de movimento, julga CORRETAMENTE que:',
   o:['como não há repouso absoluto, nenhum de nós está em repouso em relação a nenhum referencial.','a velocidade de todos os estudantes que eu consigo enxergar agora, assentados em seus lugares, é nula para qualquer observador.','mesmo para o professor, que não para de andar, seria possível achar um referencial em que ele estivesse em repouso.','eu estou em repouso em relação aos meus colegas, mas todos nós estamos em movimento em relação à Terra.'],
   c:2, r:'Sempre existe um referencial em que o corpo está em repouso: basta escolher um que acompanhe o professor (o próprio professor, por exemplo). A alternativa (d) erra porque os alunos sentados estão em repouso em relação à Terra.'},
  {f:'PUC-SP', e:'A afirmação “todo movimento é relativo” significa que:',
   o:['todos os cálculos de velocidade são imprecisos.','não existe movimento com velocidade constante.','a velocidade depende sempre de uma força.','a velocidade depende sempre de uma aceleração.','a descrição de qualquer movimento requer um referencial.'],
   c:4, r:'Movimento e repouso só fazem sentido quando dizemos <b>em relação a quê</b>. Por isso, descrever um movimento exige um referencial.'},
  {f:'IFCE', e:'Sobre as definições de movimento e repouso, é INCORRETO afirmar que:',
   o:['o sistema está em movimento em relação ao Sol.','se um móvel está em movimento em relação a um sistema de referência, então ele estará em movimento em relação a qualquer outro referencial.','se um corpo A está em repouso em relação a outro B, então o corpo B estará também em repouso em relação a A.','é possível um corpo A estar em movimento em relação a dois outros corpos B e C, e B estar em repouso em relação a C.','é possível que um móvel esteja em movimento em relação a um referencial e em repouso em relação a outro.'],
   c:1, r:'A (b) é falsa: um corpo pode estar em movimento para um referencial e em repouso para outro. O passageiro do ônibus é o exemplo clássico.'},
  {f:'UEM-PR – adaptada', e:'Dentro do vagão de uma locomotiva, um garoto joga verticalmente para cima uma bola de tênis, que volta à sua mão. A locomotiva se move com velocidade constante V em relação a uma plataforma. Na plataforma, o observador A está parado e o observador B se move com a mesma velocidade V da locomotiva. Despreze a resistência do ar e analise:<br>I. O garoto e o observador A veem a bola descrever a mesma trajetória.<br>II. O garoto e o observador B veem a bola descrever a mesma trajetória.<br>III. Os observadores A e B veem a bola descrever a mesma trajetória.<br>IV. O observador A vê a bola descrever uma trajetória parabólica.<br>V. O observador B vê a bola descrever uma trajetória parabólica.<br>Estão corretas:',
   o:['apenas II e IV','apenas I e III','apenas II e V','apenas III e IV','todas'],
   c:0, r:'O garoto e B se movem junto com a bola na horizontal: para eles, a bola só sobe e desce (reta vertical). Para A, parado, a bola também anda para a frente junto com o trem: trajetória parabólica. Corretas: II e IV. Teste no simulador deste tema!'},
  {f:'Metrô de SP', e:'A Linha Azul do metrô de São Paulo possui 20,2 km, ligando as estações Tucuruvi e Jabaquara. Suponha que um metrô saia às 9 h da estação Tucuruvi, chegue à estação Jabaquara às 9 h 47 min e retorne à estação Tucuruvi às 10 h 40 min. Qual é a distância total percorrida e qual é o deslocamento escalar?',
   r:'Distância percorrida: ida + volta = 20,2 + 20,2 = <b>40,4 km</b>. Deslocamento: o metrô voltou ao ponto de partida, então <b>ΔS = 0</b>.'}
 ]
},
{
 id:'mu', n:2, bloco:'Cinemática', titulo:'Velocidade média e Movimento Uniforme (MU)',
 resumo:'Velocidade média, conversão km/h ↔ m/s, função horária S = S₀ + v·t, gráficos e velocidade relativa.',
 sim:{id:'mu2'}, sims:[{id:'mu2'},{id:'ultra'},{id:'lombada'}],
 aula:[
  {h:'Velocidade escalar média', t:`<p>Mede quão rápido o móvel muda de posição, em média, num intervalo de tempo.</p><div class="f">v<sub>m</sub> = ΔS / Δt</div><p>Unidade no SI: m/s. Para converter: <b>km/h → m/s: divide por 3,6</b>; <b>m/s → km/h: multiplica por 3,6</b>.</p><p class="obs">Ex.: 36 km/h = 10 m/s; 20 m/s = 72 km/h.</p>`},
  {h:'Velocidade instantânea', t:`<p>É a velocidade num instante específico, aquela que o velocímetro do carro mostra.</p>`},
  {h:'Movimento Uniforme (MU)', t:`<p>No MU a velocidade é <b>constante e diferente de zero</b>: o móvel percorre distâncias iguais em tempos iguais.</p><div class="f">S = S₀ + v·t</div><ul><li><b>Progressivo:</b> v &gt; 0, o espaço aumenta com o tempo.</li><li><b>Retrógrado:</b> v &lt; 0, o espaço diminui com o tempo.</li></ul>`},
  {h:'Gráficos do MU', t:`<ul><li><b>S × t:</b> uma reta. Crescente se progressivo, decrescente se retrógrado. A inclinação da reta é a velocidade.</li><li><b>v × t:</b> uma reta horizontal. A <b>área</b> sob o gráfico é o deslocamento ΔS.</li></ul>`},
  {h:'Velocidade relativa e encontro', t:`<ul><li><b>Mesmo sentido:</b> |v<sub>rel</sub>| = |v<sub>A</sub> − v<sub>B</sub>|</li><li><b>Sentidos opostos:</b> |v<sub>rel</sub>| = |v<sub>A</sub>| + |v<sub>B</sub>|</li></ul><p>Para achar o <b>encontro</b> de dois móveis, escreva a função horária de cada um e iguale: S<sub>A</sub> = S<sub>B</sub>.</p>`}
 ],
 exemplos:[
  {e:'Qual a posição final de um carro, inicialmente na posição S₀ = 2 m, que se move com velocidade constante de 4 m/s durante 10 s?',
   r:'<p>S = S₀ + v·t = 2 + 4·10 = <b>42 m</b>.</p>'},
  {e:'O carro A está na posição 0 com velocidade de 20 m/s. O carro B está na posição 300 m, vindo em sentido contrário a 10 m/s. Quando e onde eles se encontram?',
   r:'<p>S<sub>A</sub> = 0 + 20t  e  S<sub>B</sub> = 300 − 10t.</p><p>No encontro: 20t = 300 − 10t → 30t = 300 → <b>t = 10 s</b>.</p><p>Posição: S<sub>A</sub> = 20·10 = <b>200 m</b>. Confira no simulador!</p>'}
 ],
 lista:[
  {f:'ENEM', e:'Existem várias versões do Caminho de Santiago, trajetos percorridos anualmente por milhares de peregrinos. Considere que uma pessoa percorreu um desses caminhos em 32 dias, andando a distância total de 800 km e caminhando com velocidade média de 3,0 km/h. O tempo que essa pessoa caminhou por dia, em média, foi de',
   o:['7 horas e 20 minutos.','8 horas e 20 minutos.','7 horas e 40 minutos.','8 horas e 40 minutos.','9 horas e 40 minutos.'],
   c:1, r:'Tempo total: Δt = 800 ÷ 3 ≈ 266,7 h. Por dia: 266,7 ÷ 32 ≈ 8,33 h = 8 h + 0,33·60 min = <b>8 h 20 min</b>.'},
  {f:'ESPCEX-2012', e:'Um automóvel percorre a metade de uma distância D com velocidade média de 24 m/s e a outra metade com velocidade média de 8 m/s. Nessa situação, a velocidade média do automóvel, ao percorrer toda a distância D, é de:',
   o:['12 m/s','14 m/s','16 m/s','18 m/s','32 m/s'],
   c:0, r:'Tempos: t₁ = (D/2)/24 = D/48 e t₂ = (D/2)/8 = D/16. Total: D/48 + 3D/48 = 4D/48 = D/12. Logo v<sub>m</sub> = D ÷ (D/12) = <b>12 m/s</b>. (Não é a média simples 16 m/s!)'},
  {f:'PUC-SP', e:'Alberto saiu de casa para o trabalho exatamente às 7 h, com velocidade constante de 54 km/h. Pedro, seu filho, percebe que o pai esqueceu a pasta e, após 1 minuto de hesitação, sai para encontrá-lo, também com velocidade constante. Pedro calcula que demorará exatamente 3 minutos para alcançá-lo. Qual deve ser a velocidade do carro de Pedro?',
   o:['60 km/h','66 km/h','72 km/h','80 km/h','90 km/h'],
   c:2, r:'Quando Pedro alcança o pai, os dois percorreram a mesma distância. O pai andou 4 min e Pedro 3 min: 54·4 = v·3 → v = <b>72 km/h</b>.'},
  {f:'ENEM/PPL', e:'Em shows, o som se propaga no ar a 3,4·10² m/s e o sinal elétrico nos cabos a 2,6·10⁸ m/s. Um técnico pensou em instalar um cabo comprido o suficiente para o sinal elétrico chegar a um alto-falante, a 680 m do palco, ao mesmo tempo que o som vindo do palco. A solução é inviável, pois seria necessário um cabo de comprimento mais próximo de',
   o:['1,1·10³ km','8,9·10⁴ km','1,3·10⁵ km','5,2·10⁵ km','6,0·10¹³ km'],
   c:3, r:'Tempo do som: t = 680 ÷ 340 = 2 s. Em 2 s o sinal percorre L = 2,6·10⁸ · 2 = 5,2·10⁸ m = <b>5,2·10⁵ km</b>.'},
  {f:'FEI-SP', e:'Um corredor fundista participa de uma prova de 5 km. Nos primeiros 3 km ele mantém velocidade constante de 1,5 m/s. No restante da prova, sua velocidade é de 2,0 m/s. Qual será sua velocidade média durante a prova?',
   r:'t₁ = 3000 ÷ 1,5 = 2000 s; t₂ = 2000 ÷ 2 = 1000 s. v<sub>m</sub> = 5000 ÷ 3000 ≈ <b>1,67 m/s</b>.'},
  {f:'Cesgranrio-RJ', e:'Um juiz de futebol corre, em média, 12 km por partida. Considerando os 90 minutos de jogo, a velocidade escalar média do juiz, em km/h, é de:',
   r:'90 min = 1,5 h. v<sub>m</sub> = 12 ÷ 1,5 = <b>8 km/h</b>.'},
  {f:'ENEM', e:'Uma lombada eletrônica tem sensores separados por 2 metros. O tempo mínimo, em segundos, que o motorista deve gastar entre os sensores para não ser multado, sendo o limite de 40 km/h, é de aproximadamente:',
   r:'40 km/h ÷ 3,6 ≈ 11,1 m/s. t = 2 ÷ 11,1 ≈ <b>0,18 s</b>.'}
 ]
},
{
 id:'muv', n:3, bloco:'Cinemática', titulo:'Movimento Uniformemente Variado (MUV)',
 resumo:'Aceleração, funções horárias, equação de Torricelli e os gráficos do MUV.',
 sim:{id:'muv'},
 aula:[
  {h:'Aceleração escalar média', t:`<p>Mede a rapidez com que a velocidade muda.</p><div class="f">a = Δv / Δt</div><p>Unidade: m/s². Ex.: a = 2 m/s² significa que a velocidade aumenta 2 m/s a cada segundo.</p>`},
  {h:'Acelerado × retardado', t:`<ul><li><b>Acelerado:</b> o módulo da velocidade aumenta (v e a com o mesmo sinal).</li><li><b>Retardado:</b> o módulo da velocidade diminui (v e a com sinais opostos).</li></ul>`},
  {h:'Funções horárias do MUV', t:`<div class="f">v = v₀ + a·t</div><div class="f">S = S₀ + v₀·t + a·t²/2</div><p>No MUV a velocidade média é a média das velocidades: v<sub>m</sub> = (v₀ + v)/2.</p>`},
  {h:'Equação de Torricelli', t:`<p>Usada quando o problema <b>não fala do tempo</b>.</p><div class="f">v² = v₀² + 2·a·ΔS</div>`},
  {h:'Gráficos do MUV', t:`<ul><li><b>S × t:</b> parábola. Concavidade para cima se a &gt; 0, para baixo se a &lt; 0. No vértice, v = 0 (inversão de sentido).</li><li><b>v × t:</b> reta. A inclinação é a aceleração e a <b>área é o deslocamento</b>.</li><li><b>a × t:</b> reta horizontal. A área é a variação da velocidade Δv.</li></ul><p class="obs">Não confunda o gráfico com a trajetória!</p>`}
 ],
 exemplos:[
  {e:'Um carro a 20 m/s começa a frear e para em 5 s. Qual a aceleração e qual a distância percorrida na frenagem?',
   r:'<p>a = Δv/Δt = (0 − 20)/5 = <b>−4 m/s²</b> (retardado).</p><p>ΔS = área do gráfico v×t = (20·5)/2 = <b>50 m</b>. Ou por Torricelli: 0 = 400 + 2(−4)ΔS → ΔS = 50 m.</p>'},
  {e:'(PUC/MG) Dois objetos partem da mesma posição. A parte do repouso e chega a 12 m/s em 5 s; B tem 8 m/s e chega a 12 m/s também em 5 s (ambos em MUV). Em que instante eles voltam a se encontrar?',
   r:'<p>a<sub>A</sub> = 12/5 = 2,4 m/s² e a<sub>B</sub> = (12 − 8)/5 = 0,8 m/s².</p><p>S<sub>A</sub> = S<sub>B</sub>: 2,4t²/2 = 8t + 0,8t²/2 → 1,2t² = 8t + 0,4t² → 0,8t² = 8t → <b>t = 10 s</b>.</p>'}
 ],
 lista:[
  {f:'UEMG', e:'Assinale a situação em que o móvel apresenta maior valor (positivo ou negativo) de aceleração:',
   o:['O móvel estava a 50 m/s e manteve essa velocidade durante 2,0 s.','O móvel estava a 20 m/s e, em 10 s, aumentou sua velocidade para 40 m/s.','O móvel estava a 10 m/s e, em 2,0 s, diminuiu sua velocidade para zero.','O móvel estava a 40 m/s e, em 10 s, diminuiu sua velocidade para zero.'],
   c:2, r:'a) 0; b) 20/10 = 2 m/s²; c) −10/2 = −5 m/s²; d) −40/10 = −4 m/s². O maior módulo é o da (c): <b>5 m/s²</b>.'},
  {f:'FTT-2017/2', e:'Um automóvel percorre uma avenida com velocidade constante de 54 km/h durante 20 segundos. Então o motorista vê o semáforo fechar e freia com desaceleração constante de 1,5 m/s² até parar. A velocidade média do automóvel em todo o trajeto foi de',
   o:['11,0 m/s','11,5 m/s','12,0 m/s','12,5 m/s','13,0 m/s'],
   c:3, r:'54 km/h = 15 m/s. Trecho 1: 15·20 = 300 m. Frenagem: t = 15/1,5 = 10 s; ΔS = (15·10)/2 = 75 m. v<sub>m</sub> = 375 ÷ 30 = <b>12,5 m/s</b>.'},
  {f:'FAMECA-2018', e:'Um motorista a 20 m/s vê um obstáculo, freia e para exatamente junto a ele. Se estivesse a 25 m/s, começasse a frear à mesma distância e aplicasse a mesma aceleração, atingiria o obstáculo com velocidade de',
   o:['10 m/s','2,0 m/s','5,0 m/s','15 m/s','12 m/s'],
   c:3, r:'Torricelli na 1ª situação: 0 = 20² + 2aΔS → 2aΔS = −400. Na 2ª: v² = 25² − 400 = 225 → <b>v = 15 m/s</b>.'},
  {f:'ENEM-2017', e:'Dois motoristas aceleram seus carros a 1,00 m/s². Numa emergência, freiam com desaceleração de 5,00 m/s². O motorista atento aciona o freio a 14,0 m/s; o desatento (usando o celular) leva 1,00 s a mais para começar a frear. Que distância o desatento percorre a mais que o atento até a parada total?',
   o:['2,90 m','14,0 m','14,5 m','15,0 m','17,4 m'],
   c:4, r:'No segundo a mais, o desatento ainda acelera: anda 14·1 + 1·1²/2 = 14,5 m e chega a 15 m/s. Frenagens (Torricelli): atento 14²/10 = 19,6 m; desatento 15²/10 = 22,5 m. A mais: 14,5 + (22,5 − 19,6) = <b>17,4 m</b>.'},
  {f:'ITA', e:'Um automóvel a 90 km/h passa por um guarda num local em que o limite é 60 km/h. O guarda parte do repouso com aceleração constante até atingir 108 km/h em 10 s e continua com essa velocidade até alcançar o carro. Pode-se afirmar que:',
   o:['o guarda levou 15 s para alcançar o carro.','o guarda levou 60 s para alcançar o carro.','a velocidade do guarda ao alcançar o carro era de 25 m/s.','o guarda percorreu 750 m desde que saiu em perseguição até alcançar o infrator.','nenhuma das respostas anteriores é correta.'],
   c:3, r:'Carro: 25 m/s. Guarda: a = 30/10 = 3 m/s²; em 10 s anda 150 m. Depois: 150 + 30(t − 10) = 25t → 5t = 150 → t = 30 s. Distância: 25·30 = <b>750 m</b>.'},
  {f:'Uerj', e:'O cérebro humano demora cerca de 0,36 s para responder a um estímulo. a) Que distância um carro a 100 km/h percorre durante esse tempo de reação? b) Qual a aceleração média se o carro parar totalmente em 5 s?',
   r:'a) 100 km/h ≈ 27,8 m/s → d = 27,8 · 0,36 ≈ <b>10 m</b>. b) a = (0 − 27,8)/5 ≈ <b>−5,6 m/s²</b>.'}
 ]
},
{
 id:'queda', n:4, bloco:'Cinemática', titulo:'Queda livre e lançamento vertical',
 resumo:'Movimentos verticais sob a gravidade: um MUV com aceleração g.',
 sim:{id:'queda'}, sims:[{id:'queda'},{id:'corredor'}],
 aula:[
  {h:'Queda livre', t:`<p>Aristóteles pensava que, no ar ou na água, os corpos mais pesados caem mais rápido. <b>Galileu</b> mostrou que, sem a resistência do ar, todos os corpos caem com a mesma aceleração, a <b>aceleração da gravidade</b> (g ≈ 9,8 m/s², usamos g = 10 m/s²).</p><p>A queda livre é um <b>MUV</b> com v₀ = 0 e a = g:</p><div class="f">h = g·t²/2</div><div class="f">v = g·t</div><div class="f">v² = 2·g·h</div>`},
  {h:'Lançamento vertical para cima', t:`<p>Orientando a trajetória para cima, a aceleração é −g:</p><div class="f">v = v₀ − g·t</div><div class="f">h = h₀ + v₀·t − g·t²/2</div><ul><li>Na altura máxima, <b>v = 0</b>.</li><li>Tempo de subida: <b>t<sub>s</sub> = v₀/g</b>.</li><li>Altura máxima: <b>H = v₀²/(2g)</b>.</li><li>Sem ar: tempo de subida = tempo de descida, e o corpo volta ao ponto de partida com a mesma velocidade (em módulo).</li></ul>`}
 ],
 exemplos:[
  {e:'Uma pedra é abandonada do alto de um edifício e leva 2 s para atingir o solo. Determine, com g = 10 m/s², a altura do edifício e a velocidade com que a pedra atinge o solo.',
   r:'<p>h = g·t²/2 = 10·2²/2 = <b>20 m</b>.</p><p>v = g·t = 10·2 = <b>20 m/s</b>.</p>'},
  {e:'Um corpo é lançado verticalmente para cima a 40 m/s. Determine o tempo de subida, a altura máxima e o tempo total até voltar ao chão.',
   r:'<p>t<sub>s</sub> = v₀/g = 40/10 = <b>4 s</b>.</p><p>H = v₀²/2g = 1600/20 = <b>80 m</b>.</p><p>Tempo total: 2·4 = <b>8 s</b>.</p>'}
 ],
 lista:[
  {f:'Lista do professor', e:'Um corpo é arremessado verticalmente para cima, do solo, a 40 m/s (g = 10 m/s²). Qual o espaço e o sentido do movimento no instante t = 5 s?',
   r:'h = 40·5 − 5·25 = 200 − 125 = <b>75 m</b>. v = 40 − 50 = −10 m/s: o corpo está <b>descendo</b> (a subida acabou em t = 4 s).'},
  {f:'Lista do professor', e:'Um balão sobe verticalmente a 20 m/s. Quando sua altura é de 60 m, um saco de areia é abandonado. Desprezando o ar (g = 10 m/s²), determine: a) a altura máxima atingida pelo saco; b) o tempo até a altura máxima; c) o tempo até o solo; d) a velocidade ao atingir o solo.',
   r:'O saco sai com a velocidade do balão, 20 m/s para cima. a) Sobe mais 20²/20 = 20 m → <b>80 m</b>. b) t = 20/10 = <b>2 s</b>. c) De 80 m em queda livre: t = √(2·80/10) = 4 s → total <b>6 s</b>. d) v = 10·4 = <b>40 m/s</b>.'},
  {f:'Estilo ENEM', e:'Uma pena e uma bola de chumbo são soltas ao mesmo tempo, da mesma altura, dentro de um tubo onde foi feito vácuo. Observa-se que:',
   o:['a bola chega primeiro, pois é mais pesada.','a pena chega primeiro, pois sofre menos atrito.','as duas chegam juntas, pois caem com a mesma aceleração.','a pena flutua, pois no vácuo não há gravidade.','a bola chega primeiro, pois tem mais inércia.'],
   c:2, r:'Sem ar, a única força é o peso e todos os corpos caem com a mesma aceleração g, como Galileu previu. No vácuo existe gravidade sim; o que falta é o ar.'},
  {f:'Estilo vestibular', e:'Uma bola foi arremessada para cima num planeta de gravidade desconhecida. Ela atingiu a altura máxima de 10 m após 2 s. Qual a aceleração da gravidade nesse planeta?',
   o:['2,5 m/s²','5 m/s²','10 m/s²','20 m/s²','1,6 m/s²'],
   c:1, r:'A descida é simétrica à subida: em 2 s, partindo do repouso, cai 10 m. 10 = g·2²/2 → <b>g = 5 m/s²</b>.'},
  {f:'Estilo ENEM', e:'Um objeto é lançado verticalmente para cima. Desprezando a resistência do ar, no ponto mais alto da trajetória:',
   o:['a velocidade e a aceleração são nulas.','a velocidade é nula e a aceleração vale g, para baixo.','a velocidade é máxima e a aceleração é nula.','a velocidade é nula e a aceleração vale g, para cima.','a velocidade e a aceleração mudam de sentido.'],
   c:1, r:'No topo, v = 0 por um instante, mas o peso continua agindo: a aceleração é sempre g, vertical para baixo. Se ela fosse zero, o objeto ficaria parado lá em cima!'},
  {f:'Estilo vestibular', e:'De que altura um corpo deve ser abandonado para atingir o solo a 30 m/s? (g = 10 m/s²)',
   r:'v² = 2gh → 900 = 20h → <b>h = 45 m</b>.'}
 ]
},
{
 id:'lancamentos', n:5, bloco:'Cinemática', titulo:'Lançamento horizontal e oblíquo',
 resumo:'Movimentos em duas dimensões: MU na horizontal e MUV na vertical, ao mesmo tempo.',
 sim:{id:'obliquo'},
 aula:[
  {h:'A ideia de Galileu: separar os movimentos', t:`<p>Um movimento curvo pode ser decomposto em dois movimentos independentes, que acontecem <b>ao mesmo tempo</b>:</p><ul><li><b>Horizontal (eixo x):</b> MU, velocidade constante.</li><li><b>Vertical (eixo y):</b> MUV, com aceleração g.</li></ul>`},
  {h:'Lançamento horizontal', t:`<p>O corpo sai com velocidade horizontal v₀ de uma altura h.</p><div class="f">Tempo de queda: t = √(2h/g)</div><div class="f">Alcance: D = v₀·t</div><p>A velocidade final é a soma vetorial: v² = v<sub>x</sub>² + v<sub>y</sub>² (Pitágoras), com v<sub>x</sub> = v₀ e v<sub>y</sub> = g·t.</p><p class="obs">O tempo de queda não depende de v₀: uma bala disparada na horizontal e outra solta da mesma altura chegam juntas ao chão!</p>`},
  {h:'Lançamento oblíquo', t:`<p>Decompomos v₀: <b>v₀ₓ = v₀·cos θ</b> e <b>v₀ᵧ = v₀·sen θ</b>.</p><div class="f">t<sub>subida</sub> = v₀·sen θ / g</div><div class="f">H<sub>máx</sub> = v₀²·sen²θ / (2g)</div><div class="f">A = v₀²·sen(2θ) / g</div><ul><li>No ponto mais alto, v<sub>y</sub> = 0 e a velocidade é só v₀ₓ.</li><li>O <b>maior alcance</b> ocorre com <b>θ = 45°</b>.</li><li>Ângulos complementares (30° e 60°, por exemplo) dão o <b>mesmo alcance</b>.</li></ul>`}
 ],
 exemplos:[
  {e:'Uma chita quer pegar um coelho a 20 m de distância. Ela salta de uma pedra de 20 m de altura com velocidade horizontal de 10 m/s. Ela consegue alcançar o coelho? (g = 10 m/s²)',
   r:'<p>Tempo de queda: t = √(2·20/10) = √4 = 2 s.</p><p>Alcance: D = 10·2 = <b>20 m</b>. Sim, ela cai exatamente sobre o coelho.</p>'},
  {e:'Um projétil é lançado a 20 m/s com ângulo de 45°. Qual o alcance? (g = 10 m/s²)',
   r:'<p>A = v₀²·sen(90°)/g = 400·1/10 = <b>40 m</b>. Confira no simulador e teste 30° e 60°: o alcance é igual!</p>'}
 ],
 lista:[
  {f:'ENEM/PPL-2014', e:'Na Antiguidade, algumas pessoas acreditavam que, no lançamento oblíquo de um objeto, a resultante das forças tinha o mesmo sentido da velocidade em todos os instantes. Desprezando a resistência do ar, qual é a direção e o sentido do vetor força resultante sobre o objeto no ponto mais alto da trajetória?',
   o:['Indefinido, pois ele é nulo, assim como a velocidade vertical nesse ponto.','Vertical para baixo, pois somente o peso está presente durante o movimento.','Horizontal no sentido do movimento, pois devido à inércia o objeto mantém seu movimento.','Inclinado na direção do lançamento, pois a força inicial que atua sobre o objeto é constante.','Inclinado para baixo e no sentido do movimento, pois aponta para o ponto onde o objeto cairá.'],
   c:1, r:'Depois do lançamento, a única força é o peso: vertical, para baixo, em todos os pontos, inclusive no topo.'},
  {f:'Estilo ENEM', e:'Um avião de ajuda humanitária voa horizontalmente a 500 m de altura e solta um pacote. Desprezando o ar (g = 10 m/s²), o tempo de queda do pacote é de:',
   o:['5 s','10 s','50 s','100 s','√50 s'],
   c:1, r:'t = √(2h/g) = √(1000/10) = √100 = <b>10 s</b>. Repare que não precisamos da velocidade do avião.'},
  {f:'Estilo vestibular', e:'Uma bola rola de uma mesa de 0,8 m de altura com velocidade de 3 m/s. A que distância do pé da mesa ela toca o chão? (g = 10 m/s²)',
   o:['0,4 m','0,8 m','1,2 m','2,4 m','3,0 m'],
   c:2, r:'t = √(2·0,8/10) = √0,16 = 0,4 s. D = 3·0,4 = <b>1,2 m</b>.'},
  {f:'Estilo ENEM', e:'Num jogo, um atleta chuta a bola várias vezes com a mesma velocidade, mudando só o ângulo. Desprezando o ar, qual ângulo dá o maior alcance e qual par de ângulos dá alcances iguais?',
   o:['90°; 30° e 45°','45°; 30° e 60°','60°; 20° e 40°','45°; 45° e 90°','30°; 30° e 60°'],
   c:1, r:'O alcance depende de sen(2θ), máximo para 2θ = 90°, ou seja, θ = 45°. Como sen(60°) = sen(120°), os ângulos 30° e 60° dão o mesmo alcance.'},
  {f:'Estilo vestibular', e:'Um canhão dispara um projétil a 100 m/s com ângulo de 30° com a horizontal (sen 30° = 0,5; cos 30° ≈ 0,87; g = 10 m/s²). Determine: a) o tempo de subida; b) a altura máxima; c) a velocidade no ponto mais alto.',
   r:'v₀ᵧ = 100·0,5 = 50 m/s; v₀ₓ = 100·0,87 = 87 m/s. a) t = 50/10 = <b>5 s</b>. b) H = 50²/20 = <b>125 m</b>. c) No topo só resta v₀ₓ = <b>87 m/s</b>.'}
 ]
},
{
 id:'vetores', n:6, bloco:'Cinemática', titulo:'Vetores',
 resumo:'Grandezas escalares e vetoriais, soma de vetores e decomposição.',
 sim:{id:'vetores'},
 aula:[
  {h:'Grandezas escalares e vetoriais', t:`<p><b>Escalares</b> ficam definidas só com número e unidade: tempo, massa, temperatura, energia.</p><p><b>Vetoriais</b> precisam de <b>módulo, direção e sentido</b>: velocidade, aceleração, força, deslocamento.</p>`},
  {h:'Vetor', t:`<p>É representado por uma seta: o tamanho é o módulo, a reta suporte é a direção e a ponta indica o sentido.</p><p class="obs">Direção: horizontal, vertical, inclinada. Sentido: para a direita, para cima…</p>`},
  {h:'Soma de vetores', t:`<ul><li><b>Mesma direção e sentido:</b> R = a + b (resultante máxima).</li><li><b>Mesma direção, sentidos opostos:</b> R = |a − b| (resultante mínima).</li><li><b>Perpendiculares:</b> R² = a² + b² (Pitágoras).</li><li><b>Ângulo θ qualquer:</b> regra do paralelogramo.</li></ul><div class="f">R² = a² + b² + 2ab·cos θ</div><p>Para dois vetores, a resultante sempre fica entre |a − b| e a + b.</p>`},
  {h:'Decomposição', t:`<p>Todo vetor pode ser trocado por duas componentes perpendiculares:</p><div class="f">Vₓ = V·cos θ   e   Vᵧ = V·sen θ</div>`}
 ],
 exemplos:[
  {e:'Uma pessoa anda 3 m para o leste e depois 4 m para o norte. Qual o módulo do deslocamento?',
   r:'<p>Os deslocamentos são perpendiculares: d² = 3² + 4² = 25 → <b>d = 5 m</b>. A distância percorrida foi 7 m.</p>'},
  {e:'Decomponha uma força de 10 N que faz 30° com a horizontal (cos 30° ≈ 0,87; sen 30° = 0,5).',
   r:'<p>Fₓ = 10·0,87 = <b>8,7 N</b> e Fᵧ = 10·0,5 = <b>5 N</b>.</p>'}
 ],
 lista:[
  {f:'Estilo ENEM', e:'Qual das grandezas abaixo é vetorial?',
   o:['Massa','Tempo','Temperatura','Força','Energia'],
   c:3, r:'A força precisa de direção e sentido para ficar definida: empurrar uma caixa para a direita ou para a esquerda dá resultados diferentes.'},
  {f:'Estilo vestibular', e:'Dois vetores têm módulos 6 e 8 unidades. O módulo da resultante NÃO pode ser:',
   o:['2','7','10','14','15'],
   c:4, r:'A resultante fica entre |8 − 6| = 2 e 8 + 6 = 14. O valor 15 é impossível. (10 ocorre quando eles são perpendiculares.)'},
  {f:'Estilo ENEM', e:'Um barco atravessa um rio com velocidade de 4 m/s em relação à água, apontando perpendicularmente à margem. A correnteza tem 3 m/s. A velocidade do barco em relação à margem é:',
   o:['1 m/s','3 m/s','5 m/s','7 m/s','12 m/s'],
   c:2, r:'As velocidades são perpendiculares: v² = 4² + 3² = 25 → <b>v = 5 m/s</b>.'},
  {f:'Estilo vestibular', e:'Duas forças de 10 N formam um ângulo de 60° entre si (cos 60° = 0,5). O módulo da resultante é aproximadamente:',
   o:['10 N','14 N','17 N','20 N','0 N'],
   c:2, r:'R² = 100 + 100 + 2·10·10·0,5 = 300 → R = √300 ≈ <b>17 N</b>.'},
  {f:'Estilo vestibular', e:'Um avião decola com velocidade de 100 m/s inclinada 30° acima da horizontal (sen 30° = 0,5). Com que velocidade ele ganha altura?',
   r:'vᵧ = 100·sen 30° = <b>50 m/s</b>.'}
 ]
},
{
 id:'circular', n:7, bloco:'Cinemática', titulo:'Movimento circular e transmissão',
 resumo:'Período, frequência, velocidade angular, MCU, aceleração centrípeta e polias e engrenagens.',
 sim:{id:'mcu'},
 aula:[
  {h:'Conceitos iniciais', t:`<p><b>Ângulo em radianos:</b> Δθ = ΔS/R. Uma volta = 2π rad = 360°.</p><p><b>Período (T):</b> tempo de uma volta completa.<br><b>Frequência (f):</b> número de voltas por unidade de tempo, em Hz (voltas/s) ou rpm (voltas/min).</p><div class="f">f = 1/T</div><p class="obs">60 rpm = 1 Hz.</p>`},
  {h:'Velocidade angular e MCU', t:`<div class="f">ω = Δθ/Δt = 2π/T = 2π·f</div><p>No <b>MCU</b>, ω e o módulo de v são constantes. Relação entre velocidade linear e angular:</p><div class="f">v = ω·R</div><p>Função horária angular: θ = θ₀ + ω·t.</p>`},
  {h:'Aceleração centrípeta', t:`<p>No MCU o módulo da velocidade não muda, mas a <b>direção muda o tempo todo</b>. Por isso existe uma aceleração apontando para o centro:</p><div class="f">a<sub>cp</sub> = v²/R = ω²·R</div>`},
  {h:'Transmissão de movimento circular', t:`<ul><li><b>Correia ou corrente</b> (e rodas em contato): os pontos da borda têm a <b>mesma velocidade linear</b>.</li></ul><div class="f">f<sub>A</sub>·R<sub>A</sub> = f<sub>B</sub>·R<sub>B</sub></div><p>A roda menor gira mais rápido! Em rodas em contato, o sentido de giro se inverte.</p><ul><li><b>Mesmo eixo</b> (coroa e roda da bicicleta): mesma <b>velocidade angular</b> e mesma frequência; a roda maior tem maior v.</li></ul>`}
 ],
 exemplos:[
  {e:'As rodas de uma bicicleta têm raio de 0,5 m e giram com velocidade angular de 3 rad/s. Que distância a bicicleta percorre em 10 s?',
   r:'<p>v = ω·R = 3·0,5 = 1,5 m/s. d = 1,5·10 = <b>15 m</b>.</p>'},
  {e:'Duas polias ligadas por correia têm raios de 10 cm (A) e 30 cm (B). A gira a 90 rpm. Qual a frequência de B?',
   r:'<p>f<sub>A</sub>R<sub>A</sub> = f<sub>B</sub>R<sub>B</sub> → 90·10 = f<sub>B</sub>·30 → <b>f<sub>B</sub> = 30 rpm</b>. Teste no simulador!</p>'}
 ],
 lista:[
  {f:'Estilo vestibular', e:'Um ventilador gira a 1200 rpm. Sua frequência em hertz e seu período são, respectivamente:',
   o:['20 Hz e 0,05 s','1200 Hz e 0,05 s','20 Hz e 20 s','2 Hz e 0,5 s','120 Hz e 0,008 s'],
   c:0, r:'f = 1200/60 = <b>20 Hz</b>; T = 1/20 = <b>0,05 s</b>.'},
  {f:'Estilo ENEM', e:'Numa bicicleta, a coroa (dos pedais) tem raio de 10 cm e a catraca (presa à roda traseira) tem raio de 4 cm, ligadas pela corrente. Se o ciclista dá 1 pedalada completa por segundo, quantas voltas por segundo dá a roda traseira?',
   o:['0,4','1','2,5','4','10'],
   c:2, r:'Coroa e catraca estão ligadas pela corrente: f<sub>coroa</sub>R<sub>coroa</sub> = f<sub>catraca</sub>R<sub>catraca</sub> → 1·10 = f·4 → f = 2,5 Hz. A roda está no mesmo eixo da catraca: <b>2,5 voltas/s</b>.'},
  {f:'Estilo vestibular', e:'Um ponto na borda de um disco de raio 0,2 m gira com período de 0,5 s. Usando π = 3, qual a velocidade linear do ponto?',
   o:['0,6 m/s','1,2 m/s','2,4 m/s','4,8 m/s','12 m/s'],
   c:2, r:'ω = 2π/T = 6/0,5 = 12 rad/s. v = ω·R = 12·0,2 = <b>2,4 m/s</b>.'},
  {f:'Estilo ENEM', e:'Num disco que gira, um ponto A está na borda e um ponto B está na metade do raio. Comparando os dois:',
   o:['A e B têm a mesma velocidade linear.','A tem o dobro da velocidade angular de B.','A e B têm a mesma velocidade angular, e a velocidade linear de A é o dobro da de B.','B tem velocidade linear maior, por estar mais perto do centro.','A e B têm períodos diferentes.'],
   c:2, r:'Todos os pontos de um disco rígido dão uma volta no mesmo tempo: mesmo T, mesma f, mesma ω. Como v = ω·R, quem tem o dobro do raio tem o dobro da velocidade linear.'},
  {f:'Estilo vestibular', e:'Um carro faz uma curva de raio 50 m a 10 m/s. Qual sua aceleração centrípeta?',
   r:'a<sub>cp</sub> = v²/R = 100/50 = <b>2 m/s²</b>.'}
 ]
},
{
 id:'newton', n:8, bloco:'Dinâmica', titulo:'Leis de Newton',
 resumo:'Forças da natureza, inércia, princípio fundamental (F = m·a), peso e ação e reação.',
 sim:{id:'bloco', cfg:{mu:0}},
 aula:[
  {h:'Dinâmica e as forças da natureza', t:`<p>A <b>Dinâmica</b> estuda as <b>causas</b> dos movimentos: as forças. As forças fundamentais são:</p><ul><li><b>Gravitacional:</b> atração entre massas (o peso).</li><li><b>Eletromagnética:</b> entre cargas elétricas. Quase todas as forças do dia a dia (normal, atrito, tração) são, no fundo, eletromagnéticas.</li><li><b>Nucleares (forte e fraca):</b> atuam dentro do núcleo atômico.</li></ul>`},
  {h:'1ª Lei: Inércia', t:`<p>Todo corpo tende a permanecer em <b>repouso</b> ou em <b>MRU</b> se a força resultante sobre ele for nula. <b>Inércia</b> é a resistência à mudança de velocidade, e a massa mede a inércia.</p><p class="obs">É por isso que o passageiro é jogado para a frente quando o ônibus freia: o corpo tende a continuar com a velocidade que tinha.</p>`},
  {h:'2ª Lei: Princípio fundamental', t:`<div class="f">F<sub>R</sub> = m·a</div><p>Unidade: 1 N = 1 kg·m/s². A aceleração tem <b>sempre</b> a mesma direção e sentido da força resultante.</p>`},
  {h:'Peso', t:`<div class="f">P = m·g</div><p>Massa (kg) é a quantidade de matéria e não muda. Peso (N) é a força da gravidade e depende do local: na Lua, seu peso é cerca de 1/6 do da Terra.</p><p class="obs">1 kgf ≈ 9,8 N.</p>`},
  {h:'3ª Lei: Ação e reação', t:`<p>Se A exerce uma força em B, B exerce em A uma força de mesmo módulo, mesma direção e sentido oposto.</p><p class="obs">Ação e reação atuam em <b>corpos diferentes</b>, por isso <b>não se anulam</b>! O peso e a normal de um livro sobre a mesa NÃO são par ação e reação: os dois agem no livro.</p>`}
 ],
 exemplos:[
  {e:'Uma força horizontal de 20 N empurra um bloco de 5 kg sobre uma superfície sem atrito. Qual a aceleração? Que velocidade ele terá após 3 s, partindo do repouso?',
   r:'<p>a = F/m = 20/5 = <b>4 m/s²</b>.</p><p>v = v₀ + a·t = 0 + 4·3 = <b>12 m/s</b>.</p>'},
  {e:'Qual o peso de uma pessoa de 70 kg na Terra (g = 10 m/s²) e na Lua (g = 1,6 m/s²)?',
   r:'<p>Terra: P = 70·10 = <b>700 N</b>. Lua: P = 70·1,6 = <b>112 N</b>. A massa continua 70 kg.</p>'}
 ],
 lista:[
  {f:'ENEM/PPL-2012', e:'Durante uma faxina, a mãe pediu que o filho a ajudasse a deslocar um móvel. Para escapar da tarefa, o filho disse ter aprendido na escola que não poderia puxar o móvel, pois a Terceira Lei de Newton define que, se puxar o móvel, o móvel o puxará igualmente de volta, e assim não conseguirá exercer uma força que possa colocá-lo em movimento. Qual argumento a mãe utilizará para apontar o erro de interpretação do garoto?',
   o:['A força de ação é aquela exercida pelo garoto.','A força resultante sobre o móvel é sempre nula.','As forças que o chão exerce sobre o garoto se anulam.','A força de ação é um pouco maior que a força de reação.','O par de forças de ação e reação não atua em um mesmo corpo.'],
   c:4, r:'A força do garoto age no móvel; a reação age no garoto. Como estão em corpos diferentes, não se anulam, e o móvel pode sim se mover.'},
  {f:'Estilo ENEM', e:'Num ônibus que freia bruscamente, os passageiros em pé são “jogados” para a frente. Isso é explicado:',
   o:['pela 3ª lei de Newton, pois o ônibus empurra os passageiros.','pela inércia: os passageiros tendem a manter a velocidade que tinham.','por uma força que empurra os passageiros para a frente.','pela gravidade, que aumenta durante a frenagem.','pelo atrito do ar dentro do ônibus.'],
   c:1, r:'Ninguém empurra os passageiros para a frente: o ônibus é que para, e o corpo tende a continuar em movimento (1ª lei, inércia). Por isso o cinto de segurança é tão importante.'},
  {f:'Estilo vestibular', e:'Um corpo de 4 kg sofre a ação de duas forças horizontais de sentidos opostos, de 30 N e 10 N. Sua aceleração é:',
   o:['2,5 m/s²','5 m/s²','7,5 m/s²','10 m/s²','40 m/s²'],
   c:1, r:'F<sub>R</sub> = 30 − 10 = 20 N. a = 20/4 = <b>5 m/s²</b>, no sentido da força maior.'},
  {f:'Estilo ENEM', e:'Um livro está em repouso sobre uma mesa. A reação ao peso do livro é:',
   o:['a força normal que a mesa exerce sobre o livro.','a força que o livro exerce sobre a mesa.','a força com que o livro atrai a Terra.','o peso da mesa.','não existe reação ao peso.'],
   c:2, r:'O peso é a força com que a Terra atrai o livro. A reação é a força com que o <b>livro atrai a Terra</b>. A normal equilibra o peso, mas não é sua reação (as duas agem no mesmo corpo).'},
  {f:'Estilo vestibular', e:'Um astronauta tem massa de 80 kg. Na Lua (g = 1,6 m/s²), sua massa e seu peso valem, respectivamente:',
   o:['80 kg e 800 N','13 kg e 128 N','80 kg e 128 N','128 kg e 80 N','80 kg e 80 N'],
   c:2, r:'A massa não muda: 80 kg. Peso: P = 80·1,6 = <b>128 N</b>.'},
  {f:'Estilo vestibular', e:'Um carro de 1000 kg vai de 0 a 20 m/s em 10 s. Qual a força resultante média sobre ele?',
   r:'a = 20/10 = 2 m/s². F = m·a = 1000·2 = <b>2000 N</b>.'}
 ]
},
{
 id:'aplicacoes', n:9, bloco:'Dinâmica', titulo:'Aplicações das leis de Newton',
 resumo:'Blocos em contato, fios e polias, elevadores (peso aparente) e plano inclinado.',
 sim:{id:'plano'},
 aula:[
  {h:'Como resolver', t:`<ol><li>Desenhe as forças em <b>cada corpo</b> separadamente.</li><li>Escreva F<sub>R</sub> = m·a para cada um.</li><li>Resolva o sistema. Atalho: para o conjunto todo, a = (forças que favorecem − forças que atrapalham) / (soma das massas).</li></ol>`},
  {h:'Fios e polias', t:`<p>Um fio ideal transmite a mesma <b>tração (T)</b> em toda a sua extensão. A polia ideal só muda a direção da força. A polia móvel divide a força pela metade.</p>`},
  {h:'Elevadores: peso aparente', t:`<p>A balança marca a <b>normal (N)</b>, não o peso.</p><ul><li>Repouso ou MRU: N = P.</li><li>Sobe acelerando ou desce freando (a para cima): <b>N = m(g + a)</b>, a balança marca mais.</li><li>Sobe freando ou desce acelerando (a para baixo): <b>N = m(g − a)</b>, marca menos.</li><li>Queda livre: N = 0 (“flutuação”).</li></ul>`},
  {h:'Plano inclinado', t:`<p>Decompomos o peso em duas partes:</p><div class="f">Pₓ = P·sen θ  (puxa rampa abaixo)</div><div class="f">Pᵧ = P·cos θ  (equilibrada pela normal)</div><p>Sem atrito: <b>a = g·sen θ</b>, não depende da massa.</p>`}
 ],
 exemplos:[
  {e:'Dois blocos encostados, A (2 kg) e B (3 kg), estão num piso sem atrito. Uma força de 20 N empurra A, que empurra B. Qual a aceleração e a força que A faz em B?',
   r:'<p>Conjunto: a = 20/(2 + 3) = <b>4 m/s²</b>.</p><p>Em B, a única força horizontal é a de A: F<sub>AB</sub> = m<sub>B</sub>·a = 3·4 = <b>12 N</b>.</p>'},
  {e:'Uma pessoa de 60 kg está sobre uma balança num elevador que sobe acelerando a 2 m/s². Quanto a balança marca? (g = 10 m/s²)',
   r:'<p>N = m(g + a) = 60·12 = <b>720 N</b> (ela “parece” ter 72 kg).</p>'}
 ],
 lista:[
  {f:'Estilo vestibular', e:'Um bloco desliza sem atrito num plano inclinado de 30° (sen 30° = 0,5; g = 10 m/s²). Sua aceleração é:',
   o:['2,5 m/s²','5 m/s²','8,7 m/s²','10 m/s²','depende da massa'],
   c:1, r:'Sem atrito: a = g·sen θ = 10·0,5 = <b>5 m/s²</b>, para qualquer massa.'},
  {f:'Estilo ENEM', e:'Uma pessoa sobre uma balança, dentro de um elevador, percebe que a balança marca MENOS que o seu peso. O elevador pode estar:',
   o:['subindo com velocidade constante.','parado.','subindo e acelerando.','descendo e acelerando.','descendo e freando.'],
   c:3, r:'A balança marca menos quando a aceleração aponta para baixo: N = m(g − a). Isso ocorre ao <b>descer acelerando</b> ou ao subir freando.'},
  {f:'Estilo vestibular', e:'Dois blocos, A (4 kg) e B (6 kg), ligados por um fio, são puxados sobre um piso sem atrito por uma força de 50 N aplicada em B. A tração no fio que puxa A é:',
   o:['10 N','20 N','25 N','30 N','50 N'],
   c:1, r:'a = 50/10 = 5 m/s². O fio é a única força horizontal em A: T = 4·5 = <b>20 N</b>.'},
  {f:'Estilo vestibular', e:'Na máquina de Atwood, dois blocos de 3 kg e 2 kg estão pendurados nas pontas de um fio que passa por uma polia ideal. A aceleração do sistema é (g = 10 m/s²):',
   o:['1 m/s²','2 m/s²','5 m/s²','6 m/s²','10 m/s²'],
   c:1, r:'a = (P₁ − P₂)/(m₁ + m₂) = (30 − 20)/5 = <b>2 m/s²</b>.'},
  {f:'Estilo vestibular', e:'Uma caixa de 10 kg está em repouso num plano inclinado de 30°. Quanto vale a força normal? (cos 30° ≈ 0,87; g = 10 m/s²)',
   r:'N = P·cos θ = 100·0,87 = <b>87 N</b>.'}
 ]
},
{
 id:'atrito', n:10, bloco:'Dinâmica', titulo:'Atrito, resistência do ar e força centrípeta',
 resumo:'Atrito estático e cinético, resistência do ar, velocidade terminal e a força nas curvas.',
 sim:{id:'bloco', cfg:{mu:0.3}},
 aula:[
  {h:'Força de atrito', t:`<p>Surge do contato entre superfícies ásperas e se opõe ao <b>escorregamento</b>.</p><ul><li><b>Atrito estático:</b> o corpo ainda não se move. Ele se ajusta à força aplicada, até um máximo: F<sub>at,máx</sub> = μₑ·N.</li><li><b>Atrito cinético (dinâmico):</b> o corpo já desliza.</li></ul><div class="f">F<sub>at</sub> = μ·N</div><p>Em geral μₑ &gt; μ<sub>c</sub>: é mais difícil tirar um móvel do lugar do que mantê-lo deslizando.</p><p class="obs">Atrito também ajuda a andar! Você empurra o chão para trás e o atrito empurra você para a frente.</p>`},
  {h:'Resistência do ar', t:`<p>Depende da forma, da área e da velocidade do corpo: <b>F<sub>ar</sub> = k·v²</b>. Ao cair, a resistência cresce até igualar o peso. A partir daí, a força resultante é zero e o corpo cai com <b>velocidade terminal</b> constante. É o que o paraquedas faz.</p>`},
  {h:'Força centrípeta', t:`<p>Para um corpo fazer uma curva, a resultante precisa apontar para o centro:</p><div class="f">F<sub>cp</sub> = m·v²/R</div><ul><li>Carro na curva plana: quem faz a F<sub>cp</sub> é o atrito.</li><li>No topo de uma lombada: P − N = m·v²/R (a pessoa se sente mais leve).</li><li>No fundo de uma depressão: N − P = m·v²/R (se sente mais pesada).</li></ul>`}
 ],
 exemplos:[
  {e:'Um bloco de 5 kg desliza sobre uma mesa com coeficiente de atrito cinético 0,2. Uma força horizontal de 20 N o puxa. Qual a força de atrito e a aceleração? (g = 10 m/s²)',
   r:'<p>N = P = 50 N. F<sub>at</sub> = 0,2·50 = <b>10 N</b>.</p><p>a = (20 − 10)/5 = <b>2 m/s²</b>. Mude o μ no simulador e veja o que acontece.</p>'},
  {e:'Um carro de 1000 kg passa no topo de uma lombada de raio 40 m a 10 m/s. Qual a normal da pista sobre ele?',
   r:'<p>P − N = mv²/R → 10000 − N = 1000·100/40 = 2500 → <b>N = 7500 N</b>.</p>'}
 ],
 lista:[
  {f:'Estilo ENEM', e:'Para empurrar um guarda-roupa pesado, é preciso uma força grande para tirá-lo do lugar, mas depois fica mais fácil mantê-lo em movimento. Isso acontece porque:',
   o:['o peso do móvel diminui quando ele se move.','o coeficiente de atrito estático é maior que o cinético.','a força normal aumenta durante o movimento.','a inércia desaparece depois que o móvel começa a andar.','o atrito cinético é sempre nulo.'],
   c:1, r:'Para iniciar o movimento é preciso vencer o atrito estático máximo (μₑN). Depois, atua o atrito cinético (μ<sub>c</sub>N), menor.'},
  {f:'Estilo vestibular', e:'Um bloco de 10 kg está em repouso num piso com μₑ = 0,4 e μ<sub>c</sub> = 0,3. Uma força horizontal de 30 N é aplicada. A força de atrito vale (g = 10 m/s²):',
   o:['0 N','30 N','40 N','10 N','100 N'],
   c:1, r:'O atrito estático máximo é 0,4·100 = 40 N. Como 30 N &lt; 40 N, o bloco não se move e o atrito se ajusta: <b>30 N</b>.'},
  {f:'Estilo ENEM', e:'Um paraquedista, após abrir o paraquedas, passa a cair com velocidade constante. Nessa fase:',
   o:['o peso é maior que a resistência do ar.','a resistência do ar é maior que o peso.','a resistência do ar e o peso se equilibram.','não há forças atuando sobre ele.','a gravidade deixa de agir.'],
   c:2, r:'Velocidade constante significa força resultante nula (1ª lei): a resistência do ar tem o mesmo valor do peso. É a velocidade terminal.'},
  {f:'Estilo vestibular', e:'Um carro faz uma curva plana de raio 100 m. O coeficiente de atrito entre os pneus e a pista é 0,4. Qual a velocidade máxima para não derrapar? (g = 10 m/s²)',
   o:['10 m/s','20 m/s','40 m/s','4 m/s','400 m/s'],
   c:1, r:'O atrito faz a força centrípeta: μmg = mv²/R → v² = μgR = 0,4·10·100 = 400 → <b>v = 20 m/s</b> (72 km/h). A massa se cancela!'},
  {f:'Estilo vestibular', e:'Um bloco de 2 kg é lançado a 6 m/s sobre um piso com μ = 0,3. Que distância ele percorre até parar? (g = 10 m/s²)',
   r:'Desaceleração: a = μg = 3 m/s². Torricelli: 0 = 36 − 2·3·d → <b>d = 6 m</b>.'}
 ]
},
{
 id:'energia', n:11, bloco:'Energia', titulo:'Trabalho, energia e potência',
 resumo:'Trabalho de uma força, energia cinética e potencial, conservação da energia mecânica e potência.',
 sim:{id:'energia'},
 aula:[
  {h:'O que é trabalho', t:`<p>Na Física, uma força realiza trabalho quando provoca um <b>deslocamento</b>. Trabalho é <b>transferência de energia</b>.</p><div class="f">τ = F·d·cos θ</div><p>Unidade: joule (J). Se a força é perpendicular ao deslocamento (cos 90° = 0), o trabalho é nulo: segurar uma mala parado não realiza trabalho.</p><p>Trabalho do peso: <b>τ<sub>P</sub> = ±m·g·h</b> (positivo na descida, negativo na subida).</p>`},
  {h:'Energia cinética', t:`<p>É a energia do movimento.</p><div class="f">E<sub>c</sub> = m·v²/2</div><p><b>Teorema da energia cinética:</b> o trabalho da força resultante é a variação da energia cinética: τ<sub>R</sub> = ΔE<sub>c</sub>.</p>`},
  {h:'Energia potencial', t:`<p>É energia “guardada”, que depende da posição.</p><div class="f">Gravitacional: E<sub>p</sub> = m·g·h</div><div class="f">Elástica: E<sub>el</sub> = k·x²/2</div>`},
  {h:'Conservação da energia mecânica', t:`<div class="f">E<sub>mec</sub> = E<sub>c</sub> + E<sub>p</sub></div><p>Se só atuam forças <b>conservativas</b> (peso, força elástica), a energia mecânica se conserva: o que se perde de potencial vira cinética e vice-versa.</p><p>Com atrito (força <b>dissipativa</b>), parte da energia vira calor e a energia mecânica diminui.</p>`},
  {h:'Potência e rendimento', t:`<div class="f">P = τ/Δt   (watt, W = J/s)</div><p>Rendimento: η = P<sub>útil</sub>/P<sub>total</sub>. 1 cv ≈ 735 W.</p>`}
 ],
 exemplos:[
  {e:'Um corpo é abandonado de 5 m de altura. Desprezando o ar, com que velocidade chega ao solo? (g = 10 m/s²)',
   r:'<p>Conservação: m·g·h = m·v²/2 → v² = 2gh = 100 → <b>v = 10 m/s</b>. A massa não importa!</p>'},
  {e:'Um carro de 1000 kg acelera de 0 a 20 m/s. Qual o trabalho realizado pela força resultante?',
   r:'<p>τ = ΔE<sub>c</sub> = 1000·20²/2 − 0 = <b>200 000 J</b> (200 kJ).</p>'}
 ],
 lista:[
  {f:'Estilo ENEM', e:'Numa montanha-russa sem atrito, um carrinho parte do repouso do ponto mais alto, a 20 m do chão. Sua velocidade no ponto mais baixo (no chão) será de (g = 10 m/s²):',
   o:['10 m/s','14 m/s','20 m/s','200 m/s','400 m/s'],
   c:2, r:'mgh = mv²/2 → v = √(2·10·20) = √400 = <b>20 m/s</b>.'},
  {f:'Estilo ENEM', e:'Uma pessoa segura uma sacola de 5 kg parada, a 1 m do chão, por 2 minutos. O trabalho realizado pela força que ela faz sobre a sacola é:',
   o:['50 J','600 J','6000 J','zero','100 J'],
   c:3, r:'Não há deslocamento, então τ = F·d = 0. A pessoa se cansa porque seus músculos gastam energia internamente, mas não há trabalho sobre a sacola.'},
  {f:'Estilo vestibular', e:'Se a velocidade de um carro dobra, sua energia cinética:',
   o:['dobra.','fica igual.','quadruplica.','cai pela metade.','triplica.'],
   c:2, r:'E<sub>c</sub> = mv²/2: com 2v, fica m(2v)²/2 = 4·mv²/2. <b>Quadruplica</b>. Por isso a distância de frenagem cresce tanto com a velocidade.'},
  {f:'Estilo ENEM', e:'Um elevador ergue 800 kg a 30 m de altura em 20 s, com velocidade constante. A potência útil do motor é (g = 10 m/s²):',
   o:['1,2 kW','12 kW','24 kW','240 kW','4,8 kW'],
   c:1, r:'τ = mgh = 800·10·30 = 240 000 J. P = 240 000/20 = 12 000 W = <b>12 kW</b>.'},
  {f:'Estilo vestibular', e:'Uma mola de constante 200 N/m é comprimida 0,1 m e lança uma bolinha de 0,02 kg. Desprezando perdas, com que velocidade a bolinha sai?',
   o:['1 m/s','5 m/s','10 m/s','20 m/s','100 m/s'],
   c:2, r:'k·x²/2 = m·v²/2 → 200·0,01 = 0,02·v² → v² = 100 → <b>v = 10 m/s</b>.'},
  {f:'Estilo vestibular', e:'Um bloco de 2 kg desce de 5 m de altura por uma rampa com atrito e chega embaixo a 8 m/s. Quanta energia foi dissipada? (g = 10 m/s²)',
   r:'Inicial: mgh = 2·10·5 = 100 J. Final: mv²/2 = 2·64/2 = 64 J. Dissipada: <b>36 J</b> (virou calor).'}
 ]
},
{
 id:'impulso', n:12, bloco:'Energia', titulo:'Impulso, quantidade de movimento e colisões',
 resumo:'Quantidade de movimento, teorema do impulso, sistemas isolados, recuo e tipos de colisão.',
 sim:{id:'colisao'},
 aula:[
  {h:'Quantidade de movimento', t:`<div class="f">Q = m·v</div><p>Grandeza <b>vetorial</b> (mesma direção e sentido da velocidade), em kg·m/s. Um caminhão lento pode ter mais Q que um carro rápido.</p>`},
  {h:'Impulso e teorema do impulso', t:`<div class="f">I = F·Δt</div><div class="f">I = ΔQ</div><p>Aumentar o tempo de contato diminui a força: é o princípio do <b>airbag</b>, do colchão do salto em altura e de dobrar os joelhos ao pular.</p>`},
  {h:'Sistemas isolados', t:`<p>Se a resultante das forças <b>externas</b> é nula, a quantidade de movimento total se conserva:</p><div class="f">Q<sub>antes</sub> = Q<sub>depois</sub></div><p>Exemplo: na <b>arma</b>, antes do tiro Q = 0. Depois, a bala vai para a frente e a arma recua: m<sub>bala</sub>·v<sub>bala</sub> = m<sub>arma</sub>·v<sub>arma</sub>. A velocidade de recuo é bem menor porque a arma tem massa muito maior.</p>`},
  {h:'Colisões', t:`<p>Em toda colisão (sistema isolado), <b>Q se conserva</b>. Já a energia cinética:</p><ul><li><b>Elástica:</b> E<sub>c</sub> se conserva; os corpos se separam (e = 1).</li><li><b>Parcialmente elástica:</b> perde parte da E<sub>c</sub>; os corpos se separam (0 &lt; e &lt; 1).</li><li><b>Perfeitamente inelástica:</b> os corpos seguem <b>grudados</b>; é a maior perda de E<sub>c</sub> (e = 0).</li></ul><p class="obs">Coeficiente de restituição: e = (velocidade de afastamento)/(velocidade de aproximação).</p>`}
 ],
 exemplos:[
  {e:'Uma porção de barro de 2,0 kg é lançada com velocidade horizontal de 4,0 m/s, de uma altura de 0,45 m, sobre um carrinho parado de 6,0 kg. O barro gruda no carrinho. Com que velocidade o conjunto começa a se mover?',
   r:'<p>Na horizontal, Q se conserva (a velocidade vertical do barro é anulada pelo chão e não conta).</p><p>2·4 = (2 + 6)·v → <b>v = 1 m/s</b>.</p>'},
  {e:'Um carrinho de 2 kg a 3 m/s bate num carrinho parado de 1 kg e os dois seguem grudados. Qual a velocidade final? Houve perda de energia?',
   r:'<p>2·3 = 3·v → <b>v = 2 m/s</b>.</p><p>E<sub>c</sub> antes: 2·9/2 = 9 J. Depois: 3·4/2 = 6 J. Perdeu <b>3 J</b> (perfeitamente inelástica). Faça no simulador!</p>'}
 ],
 lista:[
  {f:'ENEM-2014 – adaptada', e:'O pêndulo de Newton é formado por cinco esferas idênticas penduradas lado a lado. Três esferas são deslocadas para a esquerda e liberadas, colidindo elasticamente com as outras duas, que estavam paradas. Após a colisão:',
   o:['só a última esfera da direita sobe.','as duas esferas da direita sobem, mais alto que as três subiram.','as três esferas da direita sobem; as duas primeiras ficam paradas.','todas as cinco esferas se movem juntas para a direita.','as três esferas voltam para a esquerda.'],
   c:2, r:'Para conservar ao mesmo tempo a quantidade de movimento e a energia cinética (colisão elástica, massas iguais), saem do outro lado tantas esferas quantas chegaram, com a mesma velocidade: <b>três esferas</b> sobem pela direita.'},
  {f:'UFU-2013/2', e:'Numa mesa de bilhar, a bola 1 é lançada a 10 m/s e colide de forma perfeitamente elástica com a bola 2, parada e de mesma massa. Como o choque não foi frontal, a bola 2 passa a se mover numa direção que forma 60° com a direção inicial da bola 1. Qual a velocidade da bola 2 após o impacto?',
   r:'Num choque oblíquo e elástico entre massas iguais, com uma parada, as bolas saem em direções perpendiculares: a bola 1 sai a 30°. Conservando Q na direção inicial e na perpendicular: v₂ = 10·cos 60° = <b>5 m/s</b> (e v₁ = 10·cos 30° ≈ 8,7 m/s).'},
  {f:'Estilo ENEM', e:'O airbag reduz os ferimentos numa batida porque:',
   o:['diminui a variação da quantidade de movimento do motorista.','aumenta o tempo de parada, reduzindo a força média sobre o motorista.','anula o impulso sobre o motorista.','aumenta a velocidade final do motorista.','diminui a massa do motorista.'],
   c:1, r:'A variação de Q (de mv até 0) é a mesma com ou sem airbag. Como I = F·Δt = ΔQ, aumentar o Δt diminui a força F.'},
  {f:'Estilo vestibular', e:'Um rifle de 4 kg dispara uma bala de 0,02 kg a 400 m/s. A velocidade de recuo do rifle é:',
   o:['0,5 m/s','1 m/s','2 m/s','4 m/s','8 m/s'],
   c:2, r:'Q antes = 0. Então 0,02·400 = 4·v → 8 = 4v → <b>v = 2 m/s</b>, em sentido oposto ao da bala.'},
  {f:'Estilo vestibular', e:'Uma bola de 0,5 kg chega a uma parede a 10 m/s e volta a 10 m/s. O contato dura 0,01 s. Qual a força média da parede na bola?',
   o:['50 N','100 N','500 N','1000 N','0 N'],
   c:3, r:'ΔQ = 0,5·10 − 0,5·(−10) = 10 kg·m/s (a velocidade inverte!). F = ΔQ/Δt = 10/0,01 = <b>1000 N</b>.'},
  {f:'Estilo vestibular', e:'Um vagão de 3 t, a 4 m/s, engata num vagão parado de 1 t. Qual a velocidade do conjunto?',
   r:'3·4 = (3 + 1)·v → <b>v = 3 m/s</b>.'}
 ]
},
{
 id:'gravitacao', n:13, bloco:'Gravitação', titulo:'Gravitação universal',
 resumo:'Leis de Kepler, lei da gravitação de Newton, gravidade nos planetas, satélites e velocidade de escape.',
 sim:{id:'orbita'},
 aula:[
  {h:'Do geocentrismo às leis de Kepler', t:`<p>Copérnico propôs o modelo heliocêntrico. Tycho Brahe fez observações muito precisas dos planetas e, a partir delas, <b>Kepler</b> descobriu três leis:</p><ul><li><b>1ª (órbitas):</b> os planetas descrevem <b>elipses</b>, com o Sol num dos focos.</li><li><b>2ª (áreas):</b> o segmento Sol–planeta varre <b>áreas iguais em tempos iguais</b>. O planeta é mais rápido no periélio (perto do Sol) e mais lento no afélio.</li><li><b>3ª (períodos):</b> T²/R³ = constante para todos os planetas de um mesmo sistema.</li></ul>`},
  {h:'Lei da Gravitação Universal', t:`<p>Newton percebeu que a força que faz a maçã cair é a mesma que mantém a Lua em órbita:</p><div class="f">F = G·M·m / d²</div><p>G = 6,67·10⁻¹¹ N·m²/kg². Se a distância <b>dobra</b>, a força cai para <b>1/4</b>.</p>`},
  {h:'Aceleração da gravidade', t:`<div class="f">g = G·M / R²</div><p>Não depende da massa do corpo que cai. Diminui à medida que nos afastamos do planeta.</p>`},
  {h:'Satélites e velocidade de escape', t:`<p>Num satélite em órbita circular, a gravidade faz o papel de força centrípeta:</p><div class="f">v = √(G·M / r)</div><p>A velocidade e o período <b>não dependem da massa do satélite</b>, só do raio da órbita. Satélites geoestacionários têm período de 24 h.</p><p><b>Velocidade de escape:</b> v<sub>e</sub> = √(2GM/R), cerca de 11,2 km/s na Terra.</p><p class="obs">Astronautas “flutuam” na estação espacial porque estão em queda livre junto com ela, não porque lá não há gravidade.</p>`}
 ],
 exemplos:[
  {e:'Duas massas se atraem com força F. O que acontece com a força se a distância entre elas triplicar?',
   r:'<p>F é inversamente proporcional a d²: com 3d, F’ = F/3² = <b>F/9</b>.</p>'},
  {e:'Um planeta tem o dobro da massa da Terra e o mesmo raio. Qual a gravidade na superfície dele? (g<sub>Terra</sub> = 10 m/s²)',
   r:'<p>g = GM/R²: com 2M e o mesmo R, g’ = 2·10 = <b>20 m/s²</b>.</p>'}
 ],
 lista:[
  {f:'UFT-2019', e:'A órbita de um asteroide em torno do Sol possui raio médio de 4,0·10¹¹ m. Considerando que o raio médio da órbita da Terra seja 1,0·10¹¹ m, o período de revolução do asteroide, em anos terrestres, será de:',
   o:['1 ano','2 anos','4 anos','8 anos'],
   c:3, r:'3ª lei de Kepler: T²/R³ = constante. O raio é 4 vezes maior → T² = 4³ = 64 → <b>T = 8 anos</b>.'},
  {f:'FMJ – adaptada', e:'Dois satélites, A e B, estão em órbitas circulares de mesmo raio em volta da Terra. A massa de A é maior que a de B. Comparando suas velocidades e seus períodos:',
   o:['v<sub>A</sub> > v<sub>B</sub> e T<sub>A</sub> < T<sub>B</sub>','v<sub>A</sub> < v<sub>B</sub> e T<sub>A</sub> > T<sub>B</sub>','v<sub>A</sub> = v<sub>B</sub> e T<sub>A</sub> = T<sub>B</sub>','v<sub>A</sub> = v<sub>B</sub> e T<sub>A</sub> > T<sub>B</sub>','v<sub>A</sub> > v<sub>B</sub> e T<sub>A</sub> = T<sub>B</sub>'],
   c:2, r:'v = √(GM/r) depende só da massa da Terra (M) e do raio da órbita, não da massa do satélite. Mesmo raio → mesma velocidade e mesmo período.'},
  {f:'Estilo ENEM', e:'Segundo a 2ª lei de Kepler, um planeta em órbita elíptica em torno do Sol:',
   o:['tem velocidade constante.','é mais rápido quando está mais longe do Sol.','é mais rápido quando está mais perto do Sol.','para no afélio.','descreve uma circunferência.'],
   c:2, r:'Áreas iguais em tempos iguais: perto do Sol o “triângulo” varrido é curto, então o planeta precisa andar mais rápido para varrer a mesma área.'},
  {f:'Estilo ENEM', e:'Os astronautas parecem flutuar dentro da Estação Espacial Internacional, a cerca de 400 km de altura. A melhor explicação é que:',
   o:['nessa altura não existe gravidade.','a gravidade da Lua cancela a da Terra.','a estação e os astronautas estão em queda livre juntos, em órbita.','o vácuo anula o peso.','a estação está parada no espaço.'],
   c:2, r:'A 400 km a gravidade ainda é cerca de 90% da da superfície. Tudo ali está “caindo” em volta da Terra junto com a estação, por isso não há apoio e a sensação é de flutuação.'},
  {f:'Estilo vestibular', e:'Se a distância entre a Terra e um satélite fosse reduzida à metade, a força gravitacional entre eles:',
   o:['cairia à metade.','dobraria.','quadruplicaria.','cairia a um quarto.','não mudaria.'],
   c:2, r:'F ∝ 1/d²: com d/2, F’ = F/(1/2)² = <b>4F</b>.'},
  {f:'Estilo vestibular', e:'Na superfície de um planeta, a gravidade vale g. Qual o valor da gravidade a uma altura igual ao raio do planeta?',
   r:'A distância ao centro passa de R para 2R. g’ = g/2² = <b>g/4</b>.'}
 ]
},
{
 id:'estatica', n:14, bloco:'Estática e Hidrostática', titulo:'Estática',
 resumo:'Equilíbrio do ponto material e do corpo extenso, momento de uma força (torque), alavancas e tombamento.',
 sim:{id:'alavanca'},
 aula:[
  {h:'Equilíbrio do ponto material', t:`<p>Um ponto está em equilíbrio quando a <b>força resultante é nula</b> (repouso ou MRU). Na prática: soma das forças para cima = soma para baixo, e soma para a direita = soma para a esquerda.</p>`},
  {h:'Momento de uma força (torque)', t:`<p>É a capacidade de uma força fazer um corpo <b>girar</b> em torno de um ponto (polo).</p><div class="f">M = F·d</div><p>d é o <b>braço de alavanca</b>: a distância perpendicular entre o polo e a linha da força. Unidade: N·m.</p><p class="obs">Por isso a maçaneta fica longe da dobradiça, e a chave de roda com cabo longo facilita: maior braço, menor força.</p><p>Se a linha da força passa pelo polo, o momento é nulo.</p>`},
  {h:'Equilíbrio do corpo extenso', t:`<p>Precisa de <b>duas condições</b>:</p><ol><li>Não transladar: <b>ΣF = 0</b>.</li><li>Não girar: <b>ΣM = 0</b> (momentos horários = momentos anti-horários).</li></ol>`},
  {h:'Centro de massa e tombamento', t:`<p>Um corpo apoiado <b>não tomba</b> enquanto a vertical que passa pelo seu centro de massa cair <b>dentro da base de apoio</b>. Base maior e centro de massa mais baixo dão mais estabilidade (por isso carros de corrida são baixos e largos, e o joão-teimoso sempre volta a ficar em pé).</p>`}
 ],
 exemplos:[
  {e:'Numa gangorra, uma criança de 30 kg senta a 2 m do apoio. A que distância do apoio, do outro lado, deve sentar uma criança de 40 kg para equilibrar?',
   r:'<p>Momentos iguais: 300·2 = 400·d → <b>d = 1,5 m</b>. Quem é mais pesado senta mais perto. Teste no simulador!</p>'},
  {e:'Uma porta é empurrada com 20 N a 0,8 m da dobradiça. Qual o momento? E se a força fosse aplicada a 0,2 m?',
   r:'<p>M = 20·0,8 = <b>16 N·m</b>. A 0,2 m, para o mesmo momento seria preciso F = 16/0,2 = <b>80 N</b>.</p>'}
 ],
 lista:[
  {f:'Estilo ENEM', e:'Para soltar o parafuso da roda de um carro, a melhor estratégia é:',
   o:['usar uma chave de cabo curto e aplicar a força perto do parafuso.','usar uma chave de cabo longo e aplicar a força na ponta, perpendicular ao cabo.','aplicar a força na direção do próprio cabo da chave.','usar uma chave de cabo longo e aplicar a força perto do parafuso.','o tamanho da chave não faz diferença.'],
   c:1, r:'M = F·d: com o maior braço de alavanca (cabo longo, força na ponta e perpendicular), o mesmo momento é obtido com menos força. Força na direção do cabo tem braço nulo.'},
  {f:'Estilo vestibular', e:'Uma barra homogênea de 4 m e peso desprezível está apoiada no meio. Em uma ponta pendura-se um peso de 60 N. Que peso deve ser pendurado a 1 m do apoio, do outro lado, para o equilíbrio?',
   o:['30 N','60 N','90 N','120 N','240 N'],
   c:3, r:'A ponta fica a 2 m do apoio: 60·2 = F·1 → <b>F = 120 N</b>.'},
  {f:'Estilo ENEM', e:'Um caminhão carregado com feno muito alto tomba numa curva com mais facilidade que um caminhão com a mesma carga bem baixa. Isso acontece porque:',
   o:['o feno é mais pesado que outras cargas.','o centro de massa mais alto faz a vertical do peso sair da base de apoio com uma inclinação menor.','a base de apoio do caminhão diminui.','o atrito com a pista aumenta.','a força centrípeta é menor.'],
   c:1, r:'Com o centro de massa alto, basta uma inclinação pequena para a vertical que passa por ele cair fora da base de apoio, e o caminhão tomba.'},
  {f:'Estilo vestibular', e:'Um quadro de 40 N está pendurado por dois fios verticais iguais. Qual a tração em cada fio?',
   o:['10 N','20 N','40 N','80 N','0 N'],
   c:1, r:'Equilíbrio: 2T = 40 → <b>T = 20 N</b>.'},
  {f:'Estilo vestibular', e:'Uma tábua de 3 m e 100 N, homogênea, está apoiada nas duas pontas. Uma pessoa de 600 N fica a 1 m da ponta A. Quanto cada apoio sustenta?',
   r:'Momentos em torno de A: N<sub>B</sub>·3 = 600·1 + 100·1,5 = 750 → N<sub>B</sub> = <b>250 N</b>. Soma: N<sub>A</sub> + N<sub>B</sub> = 700 → N<sub>A</sub> = <b>450 N</b>. O apoio mais perto da pessoa sustenta mais.'}
 ]
},
{
 id:'hidrostatica', n:15, bloco:'Estática e Hidrostática', titulo:'Hidrostática',
 resumo:'Densidade, pressão, teorema de Stevin, pressão atmosférica, princípio de Pascal e empuxo (Arquimedes).',
 sim:{id:'empuxo'},
 aula:[
  {h:'Densidade e pressão', t:`<div class="f">d = m/V</div><p>Água: 1 g/cm³ = 1000 kg/m³.</p><div class="f">p = F/A</div><p>Unidade: pascal (Pa = N/m²). A mesma força numa área menor dá pressão maior: faca afiada corta, sapato de salto fino afunda na areia.</p>`},
  {h:'Pressão num líquido: Stevin', t:`<div class="f">p = p<sub>atm</sub> + d·g·h</div><p>A pressão aumenta com a profundidade e <b>não depende da forma do recipiente</b>, só da altura do líquido. Pontos na mesma altura de um líquido em equilíbrio têm a mesma pressão (<b>vasos comunicantes</b>).</p><p class="obs">Na água, a cada 10 m de profundidade a pressão aumenta cerca de 1 atm.</p>`},
  {h:'Pressão atmosférica', t:`<p>É o peso do ar sobre nós. <b>Torricelli</b> mostrou que ela equilibra uma coluna de 76 cm de mercúrio (ou cerca de 10 m de água) ao nível do mar. Ela diminui com a altitude.</p><p>1 atm ≈ 1·10⁵ Pa ≈ 76 cmHg.</p>`},
  {h:'Princípio de Pascal', t:`<p>Uma variação de pressão num líquido é transmitida igualmente a todos os pontos. Na <b>prensa hidráulica</b>:</p><div class="f">F₁/A₁ = F₂/A₂</div><p>Força pequena num êmbolo pequeno levanta um carro no êmbolo grande. Mas a energia se conserva: o êmbolo pequeno desce muito mais.</p>`},
  {h:'Empuxo: Arquimedes', t:`<p>Todo corpo imerso num fluido recebe uma força vertical para cima igual ao peso do fluido deslocado:</p><div class="f">E = d<sub>líquido</sub>·V<sub>submerso</sub>·g</div><ul><li>d<sub>corpo</sub> &gt; d<sub>líquido</sub>: afunda.</li><li>d<sub>corpo</sub> = d<sub>líquido</sub>: fica em equilíbrio em qualquer ponto.</li><li>d<sub>corpo</sub> &lt; d<sub>líquido</sub>: flutua, com a fração submersa V<sub>sub</sub>/V = d<sub>corpo</sub>/d<sub>líquido</sub>.</li></ul><p><b>Peso aparente</b> = P − E: as coisas parecem mais leves dentro da água.</p>`}
 ],
 exemplos:[
  {e:'Um mergulhador está a 20 m de profundidade no mar. Qual a pressão total sobre ele? (p<sub>atm</sub> = 1 atm)',
   r:'<p>Cada 10 m de água ≈ 1 atm. A 20 m: 2 atm da água + 1 atm do ar = <b>3 atm</b>.</p>'},
  {e:'O gelo tem densidade 0,9 g/cm³ e a água 1,0 g/cm³. Que fração de um iceberg fica submersa?',
   r:'<p>V<sub>sub</sub>/V = 0,9/1,0 = <b>90%</b>. Só 10% fica de fora: é a “ponta do iceberg”. Teste no simulador!</p>'}
 ],
 lista:[
  {f:'Estilo ENEM', e:'Numa prensa hidráulica, o êmbolo menor tem área de 10 cm² e o maior, 500 cm². Que força deve ser aplicada no êmbolo menor para levantar um carro de 10 000 N?',
   o:['20 N','200 N','500 N','2000 N','50 000 N'],
   c:1, r:'F₁/A₁ = F₂/A₂ → F₁ = 10 000·10/500 = <b>200 N</b>.'},
  {f:'Estilo ENEM', e:'Uma caixa-d’água é colocada no alto da casa porque:',
   o:['a pressão da água na torneira aumenta com a altura da coluna de água acima dela.','a água fica mais limpa no alto.','a pressão atmosférica empurra a água para baixo.','a densidade da água aumenta com a altura.','o empuxo ajuda a água a descer.'],
   c:0, r:'Pelo teorema de Stevin, p = p<sub>atm</sub> + dgh: quanto maior a altura h da água acima da torneira, maior a pressão e mais forte o jato.'},
  {f:'Estilo vestibular', e:'Um bloco de madeira de densidade 0,6 g/cm³ flutua na água (1,0 g/cm³). A porcentagem do volume do bloco que fica submersa é:',
   o:['40%','50%','60%','80%','100%'],
   c:2, r:'Fração submersa = d<sub>corpo</sub>/d<sub>líquido</sub> = 0,6/1,0 = <b>60%</b>.'},
  {f:'Estilo vestibular', e:'Um objeto pesa 50 N no ar e 30 N totalmente mergulhado na água. O empuxo e o volume do objeto valem (d<sub>água</sub> = 1000 kg/m³, g = 10 m/s²):',
   o:['20 N e 2 L','30 N e 3 L','20 N e 20 L','80 N e 8 L','50 N e 5 L'],
   c:0, r:'E = P − P<sub>ap</sub> = 50 − 30 = 20 N. V = E/(d·g) = 20/10 000 = 0,002 m³ = <b>2 L</b>.'},
  {f:'Estilo ENEM', e:'Um navio de aço, que é muito mais denso que a água, flutua porque:',
   o:['o aço perde densidade no mar.','seu formato oco faz com que desloque um grande volume de água, gerando empuxo igual ao seu peso.','a água salgada anula o peso do aço.','a pressão atmosférica o sustenta.','os motores o mantêm na superfície.'],
   c:1, r:'O que importa é a densidade média do navio (aço + ar dentro do casco), que é menor que a da água. Ele afunda até deslocar um peso de água igual ao seu próprio peso.'},
  {f:'Estilo vestibular', e:'Qual a diferença de pressão entre a superfície e o fundo de uma piscina de 3 m de profundidade? (d = 1000 kg/m³, g = 10 m/s²)',
   r:'Δp = d·g·h = 1000·10·3 = <b>30 000 Pa</b> (cerca de 0,3 atm).'}
 ]
}
];
