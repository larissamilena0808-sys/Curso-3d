/* Trilha Técnica (Helen e Guilherme) */
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);

const AULA_1_1 = `
<h3>1. A ideia em uma frase</h3>
<div class="term"><span class="n">Impressão 3D FDM</span>
<span class="a">🍰 <b>Analogia:</b> pense numa confeiteira decorando um bolo com o saco de confeitar. Ela aperta o saco, a cobertura sai por um bico fino e ela "desenha" uma linha. Termina uma volta, sobe um pouquinho e desenha a próxima por cima. A impressora faz exatamente isso, só que com plástico derretido e um robô no lugar da mão.</span>
<span class="d"><b>Definição técnica:</b> FDM (<i>Fused Deposition Modeling</i>, "modelagem por deposição de material fundido") é o processo em que um fio de termoplástico é aquecido até amolecer, empurrado através de um bico calibrado e depositado em trilhas, camada sobre camada, seguindo coordenadas geradas por um software.</span></div>
<p>A Bambu Lab A1 é uma impressora FDM. Existem outras tecnologias (resina/SLA, pó/SLS), mas tudo neste curso é FDM, que é a mais barata, a mais usada e a que melhor serve a peças funcionais e organizadores.</p>

<h3>2. O caminho do arquivo até a peça pronta</h3>
<div class="flow"><span>1. Modelo 3D (CAD)</span><i>→</i><span>2. Arquivo STL / 3MF</span><i>→</i><span>3. Fatiador (Bambu Studio)</span><i>→</i><span>4. G-code</span><i>→</i><span>5. Impressora</span><i>→</i><span>6. Peça crua</span><i>→</i><span>7. Pós-processamento</span></div>

<div class="term"><span class="n">CAD</span>
<span class="a">✏️ <b>Analogia:</b> a planta de uma casa feita pelo arquiteto.</span>
<span class="d"><b>Técnico:</b> <i>Computer-Aided Design</i>, o software em que você desenha a peça com medidas exatas (Módulo 3).</span></div>

<div class="term"><span class="n">STL / 3MF</span>
<span class="a">📦 <b>Analogia:</b> o STL é como cobrir um objeto inteiro com triângulos de papel, só a "casca" da forma. O 3MF é a mesma casca vindo numa caixa com etiqueta: cor, material e configurações junto.</span>
<span class="d"><b>Técnico:</b> STL descreve a superfície como uma malha de triângulos, sem unidade nem material. O 3MF é um formato mais moderno que guarda malha + metadados. Com a Bambu, prefira <b>3MF</b>.</span></div>

<div class="term"><span class="n">Fatiador (slicer)</span>
<span class="a">🍞 <b>Analogia:</b> a máquina da padaria que corta o pão de forma em fatias. Ela pega o objeto inteiro e corta em centenas de fatias finíssimas.</span>
<span class="d"><b>Técnico:</b> programa que divide o modelo em camadas horizontais e calcula a trajetória do bico em cada uma: paredes, preenchimento, suportes, velocidades e temperaturas. Para a A1 usaremos o <b>Bambu Studio</b> (gratuito).</span></div>

<div class="term"><span class="n">G-code</span>
<span class="a">🧭 <b>Analogia:</b> o GPS dando instruções curva a curva: "siga 20 m, vire à esquerda, pare". A impressora não entende "gancho" ou "caixa", só entende essas ordens.</span>
<span class="d"><b>Técnico:</b> linguagem de comandos de máquina (ex.: <code>G1 X10 Y20 E0.5</code> = mova até X10 Y20 empurrando 0,5 mm de filamento). Você quase nunca vai editar isso à mão; o fatiador gera.</span></div>

<h3>3. Anatomia da impressora (com foco na A1)</h3>
<div class="tableWrap"><table>
<tr><th>Parte</th><th>Analogia do dia a dia</th><th>O que faz (técnico)</th><th>O que importa na A1</th></tr>
<tr><td><b>Filamento</b></td><td>Linha de costura num carretel</td><td>Fio de termoplástico, geralmente com 1,75 mm de diâmetro</td><td>Usa 1,75 mm. Carretéis de 1 kg são o padrão</td></tr>
<tr><td><b>Extrusora</b></td><td>Dois dedos empurrando um espaguete cru por um canudo</td><td>Engrenagens tracionadas por motor que empurram o filamento com força e precisão</td><td>Fica no próprio cabeçote (<i>direct drive</i>). Isso ajuda a imprimir TPU flexível</td></tr>
<tr><td><b>Hotend</b></td><td>A panela no fogão</td><td>Conjunto que derrete o plástico de forma controlada</td><td>Troca rápida, sem ferramentas complicadas. Bico de fábrica de 0,4 mm</td></tr>
<tr><td>↳ Dissipador + ventoinha</td><td>O cabo da panela, que precisa ficar frio</td><td>Mantém a parte de cima fria para o filamento não amolecer antes da hora</td><td>Se a ventoinha falhar → entupimento</td></tr>
<tr><td>↳ <i>Heatbreak</i></td><td>Um "pescoço" que separa o quente do frio</td><td>Barreira térmica entre a zona fria e a zona quente</td><td>Calor subindo por ele = <i>heat creep</i> (entupimento)</td></tr>
<tr><td>↳ Bloco aquecedor + termistor</td><td>Boca do fogão + termômetro culinário</td><td>Resistência que aquece e sensor que mede a temperatura</td><td>A temperatura vem do perfil do filamento no fatiador</td></tr>
<tr><td>↳ Bico (<i>nozzle</i>)</td><td>O bico do saco de confeitar</td><td>Orifício calibrado que define a largura da trilha</td><td>0,4 mm é o ponto de equilíbrio entre detalhe e velocidade</td></tr>
<tr><td><b>Ventoinha da peça</b></td><td>Soprar a sopa para esfriar</td><td>Resfria o plástico logo depois de sair do bico para ele firmar rápido</td><td>Essencial para PLA, pontes e partes em balanço</td></tr>
<tr><td><b>Mesa aquecida + placa PEI</b></td><td>Frigideira antiaderente ao contrário: gruda quente, solta fria</td><td>Superfície aquecida onde a primeira camada é depositada</td><td>Placa magnética e flexível: espere esfriar e entorte de leve para soltar a peça</td></tr>
<tr><td><b>Eixos X, Y, Z</b></td><td>Endereço completo: rua (X), número (Y), andar (Z)</td><td>Movimentos em três direções feitos por motores de passo</td><td>A <b>mesa se move para frente e para trás (Y)</b>. Peças altas e finas balançam: orientação importa</td></tr>
<tr><td><b>Placa-mãe / firmware</b></td><td>O cérebro que lê a receita</td><td>Interpreta o G-code e comanda motores, aquecedores e sensores</td><td>Atualizações chegam pelo app/Bambu Studio</td></tr>
<tr><td><b>Sensores</b></td><td>Os "sentidos" da máquina</td><td>Detectam fim de filamento, medem a mesa para nivelar etc.</td><td>Nivelamento e calibrações são automáticos, mas não dispensam mesa limpa</td></tr>
</table></div>

<h3>4. Vocabulário básico (você vai ouvir isso o curso inteiro)</h3>
<div class="term"><span class="n">Extrusão</span>
<span class="a">🪥 <b>Analogia:</b> apertar o tubo de pasta de dente. A pasta sai com o formato do furo.</span>
<span class="d"><b>Técnico:</b> forçar um material a passar por um orifício para dar forma a ele. Na impressora, é o ato de empurrar o plástico derretido pelo bico. "Subextrusão" = saiu plástico de menos; "sobre-extrusão" = saiu demais.</span></div>
<div class="term"><span class="n">Camada (<i>layer</i>) e altura de camada</span>
<span class="a">📚 <b>Analogia:</b> uma pilha de folhas de papel. Cada folha é uma camada; a espessura da folha é a altura de camada.</span>
<span class="d"><b>Técnico:</b> cada fatia horizontal depositada. Altura típica com bico 0,4 mm: 0,12 a 0,28 mm. Menor = mais detalhe e mais tempo; maior = mais rápido e linhas mais visíveis.</span></div>
<div class="term"><span class="n">Primeira camada</span>
<span class="a">🏠 <b>Analogia:</b> a fundação da casa. Se ela estiver torta, todo o resto herda o problema.</span>
<span class="d"><b>Técnico:</b> a camada depositada direto na mesa. Precisa ser levemente "esmagada" contra a placa para grudar. A maioria das falhas de iniciante começa aqui (Aula 1.4).</span></div>
<div class="term"><span class="n">Retração</span>
<span class="a">🧴 <b>Analogia:</b> quando você termina de passar cola e puxa o bico do tubo para trás para não ficar pingando.</span>
<span class="d"><b>Técnico:</b> a extrusora puxa o filamento alguns milímetros para trás antes de o bico viajar sem imprimir, para evitar fiapos (<i>stringing</i>, os "fios de teia de aranha").</span></div>
<div class="term"><span class="n"><i>Overhang</i> (balanço)</span>
<span class="a">🏛️ <b>Analogia:</b> o beiral do telhado, a parte que fica "para fora" sem parede embaixo.</span>
<span class="d"><b>Técnico:</b> região da peça impressa sobre o vazio. Cada camada só pode avançar um pouco além da anterior. A regra prática é <b>até ~45° em relação à vertical sem suporte</b>.</span></div>
<div class="term"><span class="n">Ponte (<i>bridge</i>)</span>
<span class="a">🌉 <b>Analogia:</b> esticar um fio de chiclete entre dois dedos.</span>
<span class="d"><b>Técnico:</b> trilha horizontal impressa no ar entre dois apoios. Funciona em vãos curtos (até uns 20–30 mm em PLA, com boa ventilação).</span></div>
<div class="term"><span class="n"><i>Warping</i> (empenamento)</span>
<span class="a">🍪 <b>Analogia:</b> biscoito que esfria e entorta nas pontas.</span>
<span class="d"><b>Técnico:</b> o plástico encolhe ao esfriar, e as bordas da peça descolam da mesa e curvam. Muito comum em ABS/ASA e em peças grandes e chatas.</span></div>

<h3>5. DFM desde o dia 1: a peça não é igual em todas as direções</h3>
<div class="term"><span class="n">Anisotropia</span>
<span class="a">🪵 <b>Analogia:</b> uma tábua de madeira racha fácil "a favor do veio" e é muito forte no sentido contrário. Uma peça impressa é como um bloco de folhas coladas: difícil de rasgar a folha, fácil de separar uma folha da outra.</span>
<span class="d"><b>Técnico:</b> propriedade de um material que tem resistência diferente conforme a direção. Em FDM, a <b>união entre camadas (eixo Z)</b> é o ponto mais fraco: em geral bem mais fraca que a resistência ao longo das trilhas.</span></div>
<div class="box dfm"><b class="h">📐 Regra DFM nº 1 (DFM = projetar pensando em como a peça vai ser fabricada)</b>
Antes de imprimir, pergunte: <i>"Em qual direção essa peça vai ser forçada?"</i> As camadas devem ficar <b>paralelas à força</b>, nunca empilhadas na direção em que a peça vai ser dobrada.<br><br>
<b>Exemplo:</b> um gancho de parede impresso <b>em pé</b> (camadas horizontais) quebra na curva, porque o peso separa as camadas. O mesmo gancho impresso <b>deitado de lado</b> tem trilhas contínuas contornando a curva e aguenta várias vezes mais.</div>

<h3>6. Prévia dos materiais (aprofundamos na Aula 1.2)</h3>
<div class="tableWrap"><table>
<tr><th>Material</th><th>Bico (°C)</th><th>Mesa (°C)</th><th>Na A1?</th><th>Para que serve</th></tr>
<tr><td><b>PLA</b></td><td>190–230</td><td>55–65</td><td>✅ Ideal</td><td>Organização, protótipos, peças para lixar e pintar. <b>Amolece por volta de 55–60 °C</b> (carro no sol, perto de fogão)</td></tr>
<tr><td><b>PETG</b></td><td>230–260</td><td>70–80</td><td>✅ Sim</td><td>Peças funcionais, mais tenaz e mais resistente a calor que PLA. Faz mais fiapos e absorve umidade</td></tr>
<tr><td><b>TPU</b> (flexível)</td><td>210–240</td><td>30–50</td><td>✅ Sim, devagar e com carretel externo (não pelo AMS lite)</td><td>Pés antiderrapantes, capas, amortecedores, vedações</td></tr>
<tr><td><b>ABS / ASA</b></td><td>240–270</td><td>90–110</td><td>⚠️ Não recomendado</td><td>Peças que aguentam calor e sol (ASA). Exigem <b>impressora fechada</b>: na A1 aberta, empenam e liberam gases</td></tr>
</table></div>
<p style="font-size:13px;color:var(--muted)">Faixas gerais de referência. Vale sempre a faixa impressa na etiqueta do carretel; os perfis prontos do Bambu Studio já trazem valores testados.</p>

<h3>7. Antes de comprar: A1, A1 mini ou impressora fechada?</h3>
<div class="tableWrap"><table>
<tr><th>Critério</th><th>A1</th><th>A1 mini</th><th>Impressora fechada</th></tr>
<tr><td>Volume de impressão</td><td>256 × 256 × 256 mm</td><td>180 × 180 × 180 mm</td><td>Varia (≈ 256 mm³ ou mais)</td></tr>
<tr><td>PLA / PETG / TPU</td><td>✅</td><td>✅</td><td>✅</td></tr>
<tr><td>ABS / ASA</td><td>⚠️</td><td>⚠️</td><td>✅</td></tr>
<tr><td>Para o seu objetivo</td><td><b>Melhor custo-benefício.</b> Peças maiores numa peça só = menos cortes e colagens</td><td>Mais barata, mas você vai dividir peças com mais frequência</td><td>Só se resistência a calor e sol (ASA) for requisito do produto</td></tr>
</table></div>
<div class="box gold"><b class="h">⭐ Dica de ouro: AMS lite</b>O AMS lite (sistema de troca automática de 4 filamentos) é opcional. Serve para peças multicoloridas e para trocar de material sem mexer na máquina. <b>Para peças que você vai lixar e pintar, ele não agrega nada.</b> Se o orçamento apertar, compre a A1 sem AMS e invista em um desumidificador/secador de filamento e em bons carretéis.</div>

<h3>8. Dicas de ouro</h3>
<div class="box gold"><b class="h">⭐ Não encoste os dedos na placa de impressão</b>A gordura da pele cria manchas onde a peça não gruda. Lave a placa com água morna e detergente neutro (seque bem) quando a adesão piorar. Álcool isopropílico serve para manutenção rápida, mas não remove gordura tão bem quanto detergente.</div>
<div class="box gold"><b class="h">⭐ Filamento é como biscoito: umidade estraga</b>PETG e TPU absorvem umidade do ar. Filamento úmido faz estalos no bico, bolhas, fiapos e peças frágeis. Guarde em saco com sílica gel e seque antes de usar quando necessário.</div>
<div class="box gold"><b class="h">⭐ Use o perfil oficial do filamento primeiro</b>Antes de mexer em qualquer parâmetro, imprima com o perfil do fabricante no Bambu Studio. Só mude uma coisa de cada vez, senão você não sabe o que resolveu (ou piorou) o problema.</div>

<h3>9. Erros comuns de iniciante</h3>
<div class="box warn"><b class="h">⛔ Imprimir peça funcional em PLA para lugar quente</b>Suporte para carro, peça perto de motor, varal no sol: o PLA deforma. Para esses casos use PETG (calor moderado) ou ASA em impressora fechada.</div>
<div class="box warn"><b class="h">⛔ Baixar e vender modelos de terceiros</b>No MakerWorld, Printables e Thingiverse, muitos modelos têm licença <b>CC BY-NC</b> (NC = <i>não comercial</i>): você pode imprimir para uso próprio, mas <b>não pode vender</b>. Para a loja, só modelos próprios ou com licença que permita venda.</div>
<div class="box warn"><b class="h">⛔ Deixar a impressora sozinha nas primeiras impressões</b>Acompanhe pelo menos a primeira camada inteira. Se ela sair ruim, cancele: o resto da peça não vai se salvar.</div>
<div class="box warn"><b class="h">⛔ Instalar em superfície bamba</b>Como a mesa da A1 vai e volta em alta velocidade, móvel instável gera vibração e marcas na peça (ondulações chamadas <i>ringing</i> ou <i>ghosting</i>). Use bancada firme, de preferência com base pesada.</div>

<h3>10. Tarefa desta aula (antes da Aula 1.2)</h3>
<ol>
<li>Assista a pelo menos <b>2 vídeos</b> da aba "Vídeos e Referências" e tente identificar cada parte da tabela do item 3.</li>
<li>Instale o <b>Bambu Studio</b> no computador e o app <b>Bambu Handy</b> no celular (ainda sem impressora, só para conhecer).</li>
<li>Crie conta no <b>MakerWorld</b>, abra 3 modelos de organizadores e veja qual licença cada um tem.</li>
<li>Responda na aba "Minhas anotações": <i>qual é a primeira peça útil que eu quero imprimir, e em que direção ela vai receber força?</i></li>
</ol>`;

const DESAFIO_M1 = `
<h3>🏁 Desafio do Módulo 1: "Primeira camada perfeita + primeira peça útil"</h3>
<p><b>Pré-requisito:</b> impressora montada e Aulas 1.1 a 1.5 concluídas.</p>
<ol>
<li><b>Teste de primeira camada:</b> imprima um quadrado fino (1 camada, ~100 × 100 mm) em PLA, usando o perfil oficial do filamento.</li>
<li><b>Avalie com a lupa do celular:</b> as linhas devem estar unidas, levemente achatadas, sem vãos e sem superfície "raspada" ou transparente.</li>
<li><b>Imprima uma peça útil do MakerWorld</b> (ex.: organizador de cabos, gancho, porta-objetos) <b>que tenha licença compatível com o uso</b>.</li>
<li><b>Registre</b> nas anotações: material, temperatura de bico e mesa, tempo de impressão, gramas usadas e o que deu errado.</li>
</ol>
<div class="box dfm"><b class="h">📐 Critério DFM</b>Explique por escrito por que escolheu aquela orientação da peça na mesa, pensando na direção das camadas e na força que ela vai receber.</div>`;

const TECNICA = [
 { id:'m1', title:'Desvendando a Impressora 3D e Materiais',
   desc:'Como a máquina funciona, materiais, preparação da A1 e a primeira camada perfeita.',
   lessons:[
    { id:'1.1', title:'Como uma impressora 3D funciona: anatomia da Bambu Lab A1',
      topics:['Processo FDM do arquivo à peça','Hotend, extrusora, mesa, eixos e sensores','Vocabulário essencial','Anisotropia e direção de camadas (DFM)','Decisão de compra: A1 × A1 mini × fechada'],
      content:AULA_1_1,
      embeds:[
        {id:'kpFrl1gHCBo',lang:'PT',title:'Estrutura do hotend na impressão 3D',why:'Cada parte do hotend explicada para iniciantes'},
        {id:'MVTJYmVINkA',lang:'PT',title:'Bambu Lab A1: primeiras impressões e review',why:'Unboxing, montagem, configuração inicial e primeira impressão'},
        {id:'o70zkXP-oW8',lang:'PT',title:'Depois de 1500 horas: a A1 ainda vale a pena em 2026?',why:'Uso real de longo prazo: pontos fortes e fracos'},
        {id:'HqFgQt-d0r8',lang:'PT',title:'Bambu Lab A1: 10 segredos que ninguém conta',why:'Detalhes práticos antes de comprar e usar'},
        {id:'fApISiLGWcs',lang:'EN',title:'3D Printer Hotend Fundamentals',why:'Zona fria, heatbreak e bico com mais profundidade'},
        {id:'pGc2QnFX4vE',lang:'EN',title:'Bambu Lab A1 Setup: How to Assemble & Start Printing',why:'Montagem passo a passo da A1 sem AMS'}
      ],
      videos:[
        {lang:'PT',q:'como funciona impressora 3D FDM explicação',why:'Visão geral do processo e das partes'},
        {lang:'PT',q:'Bambu Lab A1 review português',why:'Ver a máquina real e os pontos fortes e fracos'},
        {lang:'PT',q:'Bambu Lab A1 unboxing montagem primeira impressão',why:'Saber o que vem na caixa e quanto tempo leva para montar'},
        {lang:'PT',q:'hotend impressora 3D como funciona heatbreak',why:'Entender zona fria e zona quente'},
        {lang:'EN',q:'Bambu Lab A1 setup guide first print',why:'Passo a passo de configuração (conteúdo em inglês costuma ser mais completo)'},
        {lang:'EN',q:'how FDM 3D printers work hotend explained',why:'Animações claras do hotend'},
        {lang:'EN',q:'CNC Kitchen layer adhesion print orientation strength',why:'Testes de resistência que comprovam a anisotropia'},
        {lang:'EN',q:'Bambu Lab A1 vs A1 mini which to buy',why:'Comparação para a decisão de compra'}
      ],
      refs:[
        {label:'Bambu Lab Wiki (manuais e manutenção oficiais)',url:'https://wiki.bambulab.com'},
        {label:'Bambu Studio (download do fatiador)',url:'https://bambulab.com/en/download/studio'},
        {label:'MakerWorld (repositório da Bambu)',url:'https://makerworld.com'},
        {label:'Printables (repositório da Prusa)',url:'https://www.printables.com'},
        {label:'Thingiverse',url:'https://www.thingiverse.com'},
        {label:'Licenças Creative Commons explicadas',url:'https://creativecommons.org/licenses/?lang=pt-br'}
      ]},
    { id:'1.2', title:'Materiais na prática: PLA, PETG, ABS/ASA e TPU', topics:['Propriedades e quando usar cada um','Resistência a calor, UV e impacto','Umidade e secagem','Como ler a etiqueta do carretel','Escolha de material para peça funcional × peça para pintar']},
    { id:'1.3', title:'Comprando e preparando a A1: montagem, local e acessórios', topics:['A1 com ou sem AMS lite','Lista de compras inicial (ferramentas e consumíveis)','Local de instalação, ventilação e vibração','Montagem e calibração inicial automática','Conectando ao Bambu Studio e ao Bambu Handy']},
    { id:'1.4', title:'Nivelamento, calibração e a primeira camada perfeita', topics:['O que é Z-offset e por que importa','Calibração de fluxo e de vibração','Leitura visual da primeira camada','Limpeza e cuidados com a placa PEI','Diagnóstico: alto demais × baixo demais']},
    { id:'1.5', title:'Segurança, manutenção básica e armazenamento', topics:['Riscos: calor, partículas e gases','Rotina de manutenção da A1','Troca de bico e desentupimento','Armazenamento de filamento','Registro de impressões (diário de bordo)']}
   ],
   challenge:DESAFIO_M1,
   quiz:[
    {q:'Qual é a função do <i>heatbreak</i> no hotend?',opts:[
      {t:'Aquecer o filamento até a temperatura de impressão',ok:false,why:'Quem aquece é o bloco aquecedor (com a resistência). O heatbreak faz o oposto: impede que o calor suba.'},
      {t:'Separar a zona fria da zona quente, impedindo que o filamento amoleça antes da hora',ok:true,why:'Correto. Ele é uma barreira térmica. Se o calor "vaza" para cima (heat creep), o filamento amolece no lugar errado e entope.'},
      {t:'Resfriar a peça logo depois que o plástico sai do bico',ok:false,why:'Isso é função da ventoinha de resfriamento da peça, que fica fora do hotend.'},
      {t:'Medir a temperatura do bico',ok:false,why:'Quem mede é o termistor, um sensor no bloco aquecedor.'}]},
    {q:'Um gancho de parede impresso em pé (camadas horizontais) quebrou na curva com pouco peso. Qual a causa mais provável?',opts:[
      {t:'Preenchimento (infill) baixo demais',ok:false,why:'Ajuda pouco. A falha principal é a direção das camadas, não a quantidade de material interno.'},
      {t:'A força separou as camadas, que são o ponto mais fraco da peça (anisotropia)',ok:true,why:'Correto. A união entre camadas é bem mais fraca que as trilhas. Imprimindo o gancho deitado de lado, as trilhas contornam a curva e a resistência aumenta muito.'},
      {t:'O PLA não serve para ganchos',ok:false,why:'PLA serve para ganchos de uso interno e cargas moderadas, desde que a orientação esteja correta.'},
      {t:'A mesa estava fria',ok:false,why:'Mesa fria afeta a adesão da primeira camada, não a resistência na curva do gancho.'}]},
    {q:'Por que ABS e ASA não são recomendados na Bambu Lab A1?',opts:[
      {t:'A A1 não atinge a temperatura de bico necessária',ok:false,why:'A temperatura de bico não é o problema principal.'},
      {t:'A estrutura é aberta: correntes de ar causam empenamento e trincas entre camadas, e os gases se espalham no ambiente',ok:true,why:'Correto. ABS/ASA precisam de ambiente aquecido e estável (impressora fechada). Na A1 aberta o resultado é instável e a emissão de gases exige cuidado.'},
      {t:'ABS danifica a placa PEI',ok:false,why:'Não é o motivo. ABS pode ser impresso sobre PEI em impressoras adequadas.'},
      {t:'O fatiador da Bambu não tem perfil de ABS',ok:false,why:'O Bambu Studio tem perfis de ABS e ASA. A limitação é física, da máquina aberta.'}]},
    {q:'Você imprimiu em PLA um suporte de celular para o painel do carro. O que tende a acontecer num dia de sol?',opts:[
      {t:'Nada, PLA aguenta até 100 °C',ok:false,why:'Falso. O PLA começa a amolecer por volta de 55–60 °C, e o interior de um carro ao sol passa disso com facilidade.'},
      {t:'Ele amolece e deforma',ok:true,why:'Correto. Para carro, use PETG (calor moderado) ou ASA impresso em máquina fechada.'},
      {t:'Ele fica quebradiço instantaneamente',ok:false,why:'O efeito do calor no PLA é amolecer e deformar, não ficar quebradiço na hora.'},
      {t:'Ele derrete e escorre',ok:false,why:'Ele perde forma bem antes de derreter de verdade (o PLA funde acima de ~150 °C).'}]},
    {q:'Na primeira camada as linhas saíram redondinhas, separadas, e soltaram da mesa. Diagnóstico?',opts:[
      {t:'Bico longe demais da mesa (primeira camada alta demais)',ok:true,why:'Correto. O plástico cai em vez de ser levemente esmagado contra a placa, então fica cilíndrico e não gruda. Também pode ser placa suja.'},
      {t:'Bico perto demais da mesa',ok:false,why:'Bico perto demais deixa a camada fina, transparente ou com marcas de raspagem, e pode até travar o fluxo.'},
      {t:'Temperatura do bico alta demais',ok:false,why:'Isso causaria fiapos e brilho excessivo, não linhas separadas.'},
      {t:'Velocidade baixa demais',ok:false,why:'Velocidade baixa geralmente melhora a primeira camada.'}]},
    {q:'O filamento de PETG começou a fazer estalos no bico, bolhas e muitos fiapos. O que fazer primeiro?',opts:[
      {t:'Aumentar a temperatura do bico',ok:false,why:'Piora os fiapos e não remove a causa.'},
      {t:'Secar o filamento',ok:true,why:'Correto. Estalos e bolhas são vapor de água fervendo no bico: sinal clássico de filamento úmido. PETG e TPU são os mais sensíveis.'},
      {t:'Trocar a placa da mesa',ok:false,why:'A placa não tem relação com estalos no bico.'},
      {t:'Diminuir o preenchimento',ok:false,why:'Não tem relação com o sintoma.'}]},
    {q:'Por que evitar tocar a placa de impressão com os dedos?',opts:[
      {t:'Pode dar choque elétrico',ok:false,why:'A placa não é energizada.'},
      {t:'A gordura da pele reduz a adesão naquele ponto',ok:true,why:'Correto. Lave com água morna e detergente neutro quando a adesão cair; álcool isopropílico serve para manutenção rápida.'},
      {t:'Risca a superfície PEI',ok:false,why:'O dedo não risca. Espátulas metálicas e objetos pontudos sim.'},
      {t:'Descalibra o nivelamento',ok:false,why:'Encostar não altera a calibração.'}]},
    {q:'Qual ângulo de <i>overhang</i> (balanço) costuma ser impresso sem suporte?',opts:[
      {t:'Até ~45° em relação à vertical',ok:true,why:'Correto. Cada camada avança um pouco sobre a anterior, como uma escada. Acima disso, a camada fica sem apoio e cai.'},
      {t:'Até 90° (horizontal), se a ventoinha estiver no máximo',ok:false,why:'90° é uma superfície no ar. Só funciona como ponte, apoiada nas duas pontas e em vão curto.'},
      {t:'Qualquer ângulo, se a altura de camada for pequena',ok:false,why:'Camada menor ajuda um pouco, mas não elimina o limite físico.'},
      {t:'Até 10°',ok:false,why:'Conservador demais. Você colocaria suporte sem necessidade e pioraria o acabamento.'}]},
    {q:'Um modelo no MakerWorld tem licença CC BY-NC. Você pode vender impressões dele na sua loja?',opts:[
      {t:'Sim, desde que dê crédito ao autor',ok:false,why:'O "BY" exige crédito, mas o "NC" proíbe uso comercial. As duas condições valem juntas.'},
      {t:'Não, NC significa não comercial',ok:true,why:'Correto. Para vender, use modelos próprios, modelos com licença que permita uso comercial, ou obtenha autorização (alguns autores vendem licença comercial).'},
      {t:'Sim, se você modificar o modelo',ok:false,why:'Modificar não remove a restrição. Derivados continuam presos à licença original.'},
      {t:'Sim, se vender por menos de R$ 50',ok:false,why:'Não existe limite de valor. Qualquer venda é uso comercial.'}]},
    {q:'O que é G-code?',opts:[
      {t:'O formato do modelo 3D com a malha de triângulos',ok:false,why:'Isso é o STL (ou o 3MF, que inclui metadados).'},
      {t:'A lista de comandos de movimento, temperatura e extrusão que a impressora executa',ok:true,why:'Correto. É a "rota do GPS" gerada pelo fatiador.'},
      {t:'O código de cor do filamento',ok:false,why:'Não tem relação.'},
      {t:'O firmware da impressora',ok:false,why:'O firmware é o programa interno que lê e executa o G-code.'}]},
    {q:'Qual característica da A1 facilita imprimir TPU (flexível)?',opts:[
      {t:'A mesa se mover no eixo Y',ok:false,why:'Isso não tem relação com o TPU. Inclusive exige cuidado com peças altas.'},
      {t:'Extrusora direct drive, bem perto do hotend',ok:true,why:'Correto. O filamento flexível percorre um caminho curto e não "enruga" como aconteceria num tubo longo. Mesmo assim, imprima devagar e com carretel externo.'},
      {t:'O AMS lite',ok:false,why:'O AMS lite não é indicado para TPU. Use o suporte externo de carretel.'},
      {t:'O bico de 0,4 mm',ok:false,why:'O diâmetro do bico não é o que viabiliza o TPU.'}]},
    {q:'Você quer pintar a peça depois. Qual material é a escolha mais simples para começar na A1?',opts:[
      {t:'PLA',ok:true,why:'Correto. É fácil de imprimir, rígido, lixa bem e aceita primer e tinta. A limitação é o calor (~55–60 °C).'},
      {t:'TPU',ok:false,why:'É flexível: a tinta trinca e a lixa "embola" o material.'},
      {t:'ABS',ok:false,why:'ABS lixa e pinta bem, mas não é recomendado na A1 aberta.'},
      {t:'PETG',ok:false,why:'Funciona, mas é mais "borrachudo" na lixa e menos rígido que o PLA. Não é a opção mais simples para começar.'}]}
   ]},
 { id:'m2', title:'Dominando o Fatiador (Slicer)',
   desc:'Bambu Studio clique a clique: camadas, paredes, infill, suportes, adesão e diagnóstico de falhas.',
   lessons:[
    { id:'2.1', title:'Bambu Studio: interface e primeiro fatiamento', topics:['Importar, posicionar, girar e escalar','Escolher impressora, placa e filamento','Pré-visualização camada a camada','Enviar para a impressora']},
    { id:'2.2', title:'Altura de camada, paredes e topo/fundo', topics:['Qualidade × tempo','Paredes como fonte de resistência','Camadas sólidas de topo e fundo','Costura (seam) e onde escondê-la']},
    { id:'2.3', title:'Preenchimento (infill): padrões e resistência', topics:['Gyroid, grid, cúbico','Porcentagem certa para cada uso','Quando paredes valem mais que infill','Modificadores de região']},
    { id:'2.4', title:'Orientação e suportes', topics:['Orientar pela resistência e pelo acabamento','Suporte normal × árvore','Interface de suporte e distância Z','Pintar suporte (bloquear e forçar)']},
    { id:'2.5', title:'Adesão, velocidade e resfriamento', topics:['Brim, aba e "orelhas de rato"','Quando reduzir velocidade','Ventoinha por material','Pontes e balanços']},
    { id:'2.6', title:'Diagnóstico visual de falhas', topics:['Fiapos (stringing)','Pé de elefante','Empenamento (warping)','Subextrusão e camadas deslocadas','Tabela sintoma → causa → solução']}
   ],
   challenge:'<h3>🏁 Desafio do Módulo 2</h3><p>Fatiar e imprimir um organizador de gaveta modular em duas versões (rápida × resistente), comparando tempo, gramas e rigidez.</p>'},
 { id:'m3', title:'Modelagem 3D do Zero: pensando em 2D para criar 3D',
   desc:'Escolha do CAD, esboços com restrições, extrusão, revolução, chanfros e filetes.',
   lessons:[
    { id:'3.1', title:'Escolhendo e instalando o CAD + tour pela interface', topics:['Comparação Fusion × Onshape × FreeCAD × Tinkercad','Licenças e uso comercial','Navegação 3D (orbitar, pan, zoom)','Linha do tempo paramétrica']},
    { id:'3.2', title:'Planos de trabalho e esboços (sketches)', topics:['Planos XY, XZ, YZ','Linhas, retângulos, círculos','Cotas (dimensões)','Esboço "totalmente definido"']},
    { id:'3.3', title:'Restrições geométricas', topics:['Horizontal, vertical, coincidente','Tangente, simétrico, igual','Por que restrições evitam retrabalho']},
    { id:'3.4', title:'Extrusão, corte e operações booleanas', topics:['Extrudar para adicionar e para cortar','Unir, subtrair, interseção','Casca (shell) e espessura de parede']},
    { id:'3.5', title:'Revolução, chanfros e filetes com DFM', topics:['Revolução para peças redondas','Chanfro × filete: qual usar embaixo e em cima','Chanfro de 45° na base contra pé de elefante']},
    { id:'3.6', title:'Modelagem paramétrica e exportação', topics:['Parâmetros de usuário','Mudar uma medida e o modelo se ajustar','Exportar STL/3MF corretamente']}
   ],
   challenge:'<h3>🏁 Desafio do Módulo 3</h3><p>Modelar um porta-ferramentas paramétrico (largura e quantidade de furos ajustáveis), fatiar e imprimir.</p>'},
 { id:'m4', title:'Engenharia Prática para Impressão 3D',
   desc:'Tampas que fecham, print-in-place, roscas, encaixes de pressão, insertos e divisão de peças.',
   lessons:[
    { id:'4.1', title:'Folgas e tolerâncias: o teste da sua máquina', topics:['Por que 0,2 mm é o ponto de partida, não uma lei','Imprimir um calibrador de folgas','Furo × pino: compensação']},
    { id:'4.2', title:'Caixas e tampas que fecham', topics:['Tampa de encaixe com lábio','Tampa deslizante','Ímãs embutidos (pausa na impressão)']},
    { id:'4.3', title:'Encaixes de pressão (snap-fit)', topics:['Geometria do gancho elástico','Direção das camadas no snap-fit','PLA × PETG para encaixes']},
    { id:'4.4', title:'Roscas e insertos metálicos', topics:['Rosca impressa × rosca na própria peça com parafuso','Insertos de latão a quente','Furo correto para cada inserto']},
    { id:'4.5', title:'Peças articuladas print-in-place e dobradiças', topics:['Folgas de articulação','Dobradiça impressa montada','Erros comuns que "colam" a articulação']},
    { id:'4.6', title:'Dividindo peças grandes', topics:['Onde cortar (pensando na colagem e na pintura)','Pinos-guia e rabo de andorinha','Corte no Bambu Studio × no CAD']}
   ],
   challenge:'<h3>🏁 Desafio do Módulo 4</h3><p>Caixa com tampa articulada, fecho snap-fit e insertos metálicos para parafusar uma divisória.</p>'},
 { id:'m5', title:'Pós-Processamento e Acabamento Profissional',
   desc:'Da peça crua a uma peça com cara de produto injetado: lixa, massa, primer, colagem, alisamento, pintura e verniz.',
   lessons:[
    { id:'5.1', title:'Planejando o acabamento no CAD e no fatiador', topics:['Orientação para a melhor face visível','Sobremetal para lixa e espessura de tinta','Configurações que reduzem retrabalho']},
    { id:'5.2', title:'Remoção de suportes e preparação da superfície', topics:['Ferramentas: estilete, alicate de corte, rebarbador','Limpeza e desengraxe']},
    { id:'5.3', title:'Lixamento progressivo a seco e úmido', topics:['Sequência de grãos (gramatura)','Quando molhar','Erros: aquecer o PLA lixando']},
    { id:'5.4', title:'Massa rápida e primer filler', topics:['Ciclo massa → lixa → primer → lixa','Massa poliéster × massa acrílica','Camadas finas × grossas']},
    { id:'5.5', title:'Colagem estrutural', topics:['Cianoacrilato + ativador','Epóxi bicomponente','Solda plástica com caneta 3D/ferro','Tabela de cola por material']},
    { id:'5.6', title:'Alisamento químico e térmico: o que funciona de verdade', topics:['Acetona em ABS/ASA (e por que não em PLA)','Resina/verniz de cobertura','Soprador térmico: riscos','Segurança e ventilação (EPI)']},
    { id:'5.7', title:'Pintura e verniz', topics:['Spray automotivo × acrílica × aerógrafo','Demãos, tempo de cura e temperatura','Verniz fosco, acetinado e brilhante']}
   ],
   challenge:'<h3>🏁 Desafio do Módulo 5</h3><p>Levar uma peça impressa em PLA até acabamento "de loja": sem linhas visíveis, pintada e envernizada, com registro fotográfico de cada etapa.</p>'},
 { id:'m6', title:'Projeto Final Integrador',
   desc:'Da medição com paquímetro ao produto acabado, impresso em várias partes, colado e pintado.',
   lessons:[
    { id:'6.1', title:'Briefing e medição com paquímetro', topics:['Requisitos do produto','Uso do paquímetro e erros de leitura','Esboço à mão com cotas']},
    { id:'6.2', title:'Modelagem e divisão em partes', topics:['Planejar cortes e pinos-guia','Folgas de montagem','Previsão de tinta nas folgas']},
    { id:'6.3', title:'Impressão multipartes e controle de qualidade', topics:['Placas de impressão organizadas','Checklist de inspeção']},
    { id:'6.4', title:'Montagem, colagem e acabamento', topics:['Colagem com gabarito','Massa nas emendas','Primer, pintura e verniz']},
    { id:'6.5', title:'Custo da peça e documentação', topics:['Gramas, horas, energia e acabamento','Ficha técnica do produto','Portfólio fotográfico']}
   ],
   challenge:'<h3>🏁 Projeto Final</h3><p>Um produto real escolhido por você, medido, modelado, impresso em múltiplas partes, colado, pintado e com ficha de custo.</p>'}
];

