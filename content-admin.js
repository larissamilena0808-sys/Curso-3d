/* Trilha Gestão (Larissa): resumos rápidos das partes práticas + administração do projeto 3D */

const RESUMO_M1 = `
<h3>Em 1 minuto</h3>
<p>A Bambu Lab A1 funciona como uma <b>pistola de cola quente guiada por robô</b>: derrete um fio de plástico e desenha a peça em camadas finíssimas, uma sobre a outra. O caminho é sempre o mesmo:</p>
<div class="flow"><span>Desenho no CAD</span><i>→</i><span>Fatiador (Bambu Studio)</span><i>→</i><span>Impressão</span><i>→</i><span>Acabamento</span><i>→</i><span>Embalagem</span></div>
<p>O fatiador é o programa que "corta a peça em fatias" e diz à máquina por onde andar. É dele que saem os dois números mais importantes para a gestão: <b>gramas de material</b> e <b>tempo de impressão</b>.</p>

<h3>O que da parte técnica afeta a gestão</h3>
<div class="tableWrap"><table>
<tr><th>Fato técnico</th><th>Impacto na gestão</th><th>O que pedir/controlar</th></tr>
<tr><td>A peça é mais fraca entre camadas (como folhas de papel coladas)</td><td>A mesma peça pode ser forte ou frágil conforme a posição em que foi impressa</td><td>Cada produto precisa de uma <b>ficha técnica</b> com a orientação testada. Ninguém imprime "do jeito que der"</td></tr>
<tr><td>PLA amolece por volta de 55–60 °C</td><td>Peça deformada no carro ou no sol vira devolução e avaliação ruim</td><td>Anúncio com aviso de uso ("não deixar no sol ou no carro") ou produto em PETG</td></tr>
<tr><td>A1 é aberta: ABS/ASA não são recomendados</td><td>Linha de produtos limitada a PLA, PETG e TPU por enquanto</td><td>Produto que exige resistência a sol e calor fica fora do catálogo até haver impressora fechada</td></tr>
<tr><td>Filamento absorve umidade</td><td>Filamento úmido = peça fraca, falhas e retrabalho</td><td>Estoque em caixa fechada com sílica e, se possível, secador. Isso entra no investimento</td></tr>
<tr><td>Muitos modelos prontos da internet são "não comerciais" (licença NC)</td><td>Vender um modelo NC pode gerar denúncia e derrubada do anúncio</td><td>Nenhum produto vai ao ar sem registro da <b>origem do modelo</b> e da licença</td></tr>
<tr><td>A mesa da A1 anda para frente e para trás</td><td>Precisa de bancada firme e espaço livre atrás e na frente; vibração piora a qualidade</td><td>Conferir no manual a área livre necessária antes de definir o lugar. Com o gato em casa: proteção sem fechar totalmente, porque gabinete fechado superaquece com PLA</td></tr>
</table></div>

<h3>Vocabulário mínimo para conversar com a equipe</h3>
<ul>
<li><b>Fatiador / Bambu Studio:</b> programa que prepara a impressão e mostra tempo e gramas.</li>
<li><b>Primeira camada:</b> a base da peça. Se sair ruim, a impressão é cancelada (vira custo de falha).</li>
<li><b>Suporte:</b> estrutura descartável que segura partes no ar. Gasta material, tempo e mão de obra para remover.</li>
<li><b>Preenchimento (infill):</b> o "miolo" da peça. Mais preenchimento = mais forte, mais caro e mais lento.</li>
<li><b>Taxa de falha:</b> quantas impressões dão errado a cada 100. É custo, mesmo sem aparecer na nota.</li>
</ul>

<h3>Perguntas para fazer à Helen e ao Guilherme</h3>
<ol>
<li>Quantas gramas e quantas horas essa peça leva, <i>incluindo</i> suportes e descarte?</li>
<li>Quantos minutos de trabalho manual ela pede depois de sair da máquina?</li>
<li>De onde veio o modelo e qual é a licença?</li>
<li>Em que condição ela pode falhar com o cliente (calor, peso, queda)?</li>
</ol>`;

const ADMIN_A11 = `
<h3>1. O custo não é só o plástico</h3>
<div class="term"><span class="n">Custo real de uma peça</span>
<span class="a">🎂 <b>Analogia:</b> o custo de um bolo não é só a farinha. Tem o gás do forno, o desgaste da batedeira, o bolo que queimou e foi para o lixo, as horas da confeiteira e a caixa onde ele vai. Quem só conta a farinha vende no prejuízo sem perceber.</span>
<span class="d"><b>Técnico:</b> custo unitário = material + energia + depreciação + manutenção, corrigidos pela taxa de falha, + mão de obra + embalagem.</span></div>

<div class="tableWrap"><table>
<tr><th>Componente</th><th>Como calcular</th><th>De onde vem o número</th></tr>
<tr><td><b>Material</b></td><td>gramas × (R$ por kg ÷ 1000)</td><td>Bambu Studio, no resumo do fatiamento. Use o total, que já inclui suportes e o material descartado na limpeza do bico</td></tr>
<tr><td><b>Energia</b></td><td>horas × (watts ÷ 1000) × R$ por kWh</td><td>Watts: medir com uma tomada medidora durante uma impressão real. R$/kWh: conta de luz (valor total ÷ kWh consumidos, já com impostos)</td></tr>
<tr><td><b>Depreciação</b></td><td>(preço da impressora ÷ vida útil em horas) × horas</td><td>É "guardar um pouco de cada peça" para pagar a próxima máquina</td></tr>
<tr><td><b>Manutenção</b></td><td>R$ por hora × horas</td><td>Bicos, placa da mesa, lubrificação. Começa estimado e é ajustado pelo histórico</td></tr>
<tr><td><b>Falhas</b></td><td>custo de máquina ÷ (1 − taxa de falha)</td><td>Diário de impressões: impressões perdidas ÷ impressões totais</td></tr>
<tr><td><b>Mão de obra</b></td><td>minutos ÷ 60 × valor da hora</td><td>Tempo cronometrado de tirar da mesa, remover suporte, acabamento e embalar</td></tr>
<tr><td><b>Embalagem</b></td><td>custo por unidade</td><td>Envelope, plástico bolha, cartão, etiqueta</td></tr>
</table></div>

<div class="box dfm"><b class="h">📐 Por que a falha multiplica e não soma</b>Se 1 em cada 10 impressões dá errado (10%), para entregar 9 peças boas você pagou 10. Cada peça boa carrega o custo de 1 ÷ 0,9 = 1,11 impressão. Por isso a fórmula divide por (1 − taxa).</div>

<h3>2. Calculadora</h3>
<p style="color:var(--muted);font-size:13.5px">Os valores abaixo são <b>apenas exemplo</b> para você ver a conta funcionando. Troque tudo pelos números reais assim que tiver a impressora e a primeira peça fatiada.</p>
<div class="calc" id="calcCusto">
<div class="calcGrid">
<label>Peso total da peça (g)<input type="number" data-k="g" value="60" step="1"></label>
<label>Filamento (R$ por kg)<input type="number" data-k="kg" value="110" step="1"></label>
<label>Tempo de impressão (h)<input type="number" data-k="h" value="3" step="0.1"></label>
<label>Consumo médio da impressora (W)<input type="number" data-k="w" value="100" step="1"></label>
<label>Tarifa de energia (R$ por kWh)<input type="number" data-k="kwh" value="0.95" step="0.01"></label>
<label>Preço da impressora (R$)<input type="number" data-k="pr" value="4000" step="50"></label>
<label>Vida útil estimada (horas)<input type="number" data-k="vida" value="5000" step="100"></label>
<label>Manutenção (R$ por hora)<input type="number" data-k="man" value="0.30" step="0.05"></label>
<label>Taxa de falha (%)<input type="number" data-k="falha" value="10" step="1"></label>
<label>Mão de obra (minutos por peça)<input type="number" data-k="min" value="10" step="1"></label>
<label>Valor da hora de trabalho (R$)<input type="number" data-k="vh" value="20" step="1"></label>
<label>Embalagem (R$ por peça)<input type="number" data-k="emb" value="2.50" step="0.1"></label>
</div>
<h4>Prévia do preço</h4>
<p style="color:var(--muted);font-size:13px">Confira as comissões e tarifas atuais em cada marketplace antes de usar: elas mudam com frequência e variam por categoria e tipo de anúncio.</p>
<div class="calcGrid">
<label>Comissão do marketplace (%)<input type="number" data-k="com" value="20" step="0.5"></label>
<label>Tarifa fixa por venda (R$)<input type="number" data-k="fixa" value="4" step="0.5"></label>
<label>Margem desejada (%)<input type="number" data-k="mg" value="20" step="1"></label>
</div>
<div class="calcOut" data-out></div>
</div>

<h3>3. Dicas de ouro</h3>
<div class="box gold"><b class="h">⭐ Tempo real, não tempo estimado</b>O tempo do fatiador é uma previsão. Anote o tempo real nas primeiras impressões de cada produto e corrija a ficha.</div>
<div class="box gold"><b class="h">⭐ Mão de obra de vocês também é custo</b>Mesmo que ninguém receba salário agora, o valor da hora precisa entrar na conta. Senão o preço só "fecha" enquanto vocês trabalharem de graça, e a meta é o 3D virar renda.</div>
<div class="box gold"><b class="h">⭐ Uma peça de 8 horas ocupa a máquina 8 horas</b>Com uma impressora só, o limite do negócio é <b>horas de máquina por mês</b>, não vontade de vender. Produtos curtos e leves giram mais. Vamos usar isso na aula de capacidade e meta de 54 vendas.</div>

<h3>4. Erros comuns</h3>
<div class="box warn"><b class="h">⛔ Contar só o filamento</b>É o erro mais comum de quem começa: o preço parece ótimo até as falhas, a energia e o acabamento comerem a margem.</div>
<div class="box warn"><b class="h">⛔ Taxa de falha zero</b>No começo vocês vão perder impressões. Comece com uma suposição conservadora (algo entre 10% e 20%) e substitua pelo número real do diário de impressões depois de algumas semanas.</div>
<div class="box warn"><b class="h">⛔ Mudar o desenho e não atualizar o custo</b>Mais preenchimento, mais suporte ou outra cor mudam gramas e horas. Toda mudança na ficha técnica atualiza a ficha de custo.</div>

<h3>5. Tarefa desta aula</h3>
<ol>
<li>Na <b>Planilha de custos</b> oficial (Excel no OneDrive), crie uma aba "Custo 3D" com os mesmos campos da calculadora.</li>
<li>Defina com a Helen e o Guilherme o <b>valor da hora de trabalho</b> que vai entrar na conta.</li>
<li>Quando a impressora chegar: pegar a conta de luz para calcular o R$/kWh real e medir o consumo da A1 numa impressão.</li>
</ol>`;

const DESAFIO_A1 = `
<h3>🏁 Desafio do Módulo A1: ficha de custo da primeira peça real</h3>
<ol>
<li>Escolha com a equipe a primeira peça candidata a produto.</li>
<li>Peça para a Helen ou o Guilherme fatiar e informar gramas e tempo.</li>
<li>Monte a ficha: custo completo, preço mínimo na Shopee e no Mercado Livre e preço da concorrência.</li>
<li>Responda por escrito: <i>"Com esse custo, quantas unidades por mês pagam o investimento sem criar despesa nova?"</i></li>
</ol>`;

const ADMIN = [
 { id:'r', label:'R', title:'Resumo rápido das partes práticas',
   desc:'O essencial de cada módulo técnico, traduzido para decisões de gestão.',
   lessons:[
    { id:'r1', title:'Resumo · Módulo 1: a impressora e os materiais', topics:['Como a máquina funciona','O que afeta custo, qualidade e devolução','Vocabulário mínimo'], content:RESUMO_M1,
      embeds:[
        {id:'MVTJYmVINkA',lang:'PT',title:'Bambu Lab A1: primeiras impressões e review',why:'Ver a máquina, a montagem e o que vem na caixa'},
        {id:'o70zkXP-oW8',lang:'PT',title:'Depois de 1500 horas: a A1 ainda vale a pena em 2026?',why:'Custos de manutenção e problemas do dia a dia'}
      ],
      videos:[
        {lang:'PT',q:'como funciona impressora 3D FDM explicação',why:'Visão geral em poucos minutos'},
        {lang:'PT',q:'Bambu Lab A1 review português',why:'Ver a máquina que vocês vão comprar'},
        {lang:'PT',q:'quanto custa imprimir uma peça 3D cálculo custo',why:'Como outros makers calculam custo'}],
      refs:[{label:'Bambu Lab Wiki (manuais oficiais)',url:'https://wiki.bambulab.com'},{label:'Licenças Creative Commons explicadas',url:'https://creativecommons.org/licenses/?lang=pt-br'}]},
    { id:'r2', title:'Resumo · Módulo 2: fatiador', topics:['De onde vêm gramas e horas','Como suporte e preenchimento mudam o custo','Falhas que viram retrabalho']},
    { id:'r3', title:'Resumo · Módulo 3: modelagem CAD', topics:['Por que modelos próprios protegem o negócio','Licença do software de CAD','Arquivos e versões']},
    { id:'r4', title:'Resumo · Módulo 4: engenharia prática', topics:['Encaixes, tampas e peças em várias partes','Impacto na montagem e no tempo']},
    { id:'r5', title:'Resumo · Módulo 5: acabamento', topics:['Quanto tempo e material o acabamento consome','Segurança com químicos e ventilação','Padrão de qualidade "de loja"']},
    { id:'r6', title:'Resumo · Módulo 6: projeto final', topics:['Do pedido ao produto acabado','Ficha técnica e de custo']}
   ]},
 { id:'a1', label:'A1', title:'Custo e preço da peça 3D',
   desc:'Custo real, preço nos marketplaces e a conta da meta de 54 vendas por mês.',
   lessons:[
    { id:'a1.1', title:'Custo real de uma peça impressa (com calculadora)', topics:['Componentes do custo','Taxa de falha','Calculadora'], content:ADMIN_A11,
      embeds:[
        {id:'DYLlYKSSgGc',lang:'PT',title:'Precificação 3D: cálculo real de custos, markup e lucro',why:'Planilha usada no dia a dia por quem vende'},
        {id:'3IABXwN_eOQ',lang:'PT',title:'Como precificar impressão 3D: planilha completa',why:'Outro método para comparar com a nossa calculadora'},
        {id:'54JpG5R-cFk',lang:'PT',title:'Como calcular os custos de produtos de impressão 3D',why:'Custos de uma empresa que vende em escala'}
      ],
      videos:[
        {lang:'PT',q:'como calcular custo impressão 3D para vender',why:'Exemplos de cálculo de makers brasileiros'},
        {lang:'PT',q:'precificação impressão 3D marketplace',why:'Como colocam taxas no preço'},
        {lang:'EN',q:'3D printing business cost per part calculation',why:'Fórmulas e planilhas mais detalhadas'}],
      refs:[{label:'Bambu Studio (mostra gramas e tempo de cada peça)',url:'https://bambulab.com/en/download/studio'}]},
    { id:'a1.2', title:'Preço de venda: comissões, tarifas, frete e margem', topics:['Preço mínimo × preço de mercado','Premium × Clássico no Mercado Livre','DAS, deslocamento e o que fica fora do preço']},
    { id:'a1.3', title:'Capacidade da máquina e a meta de 54 vendas por mês', topics:['Horas de máquina disponíveis (sem imprimir de madrugada)','Mix de produtos curtos e longos','Quando faz sentido a segunda impressora']}
   ], challenge:DESAFIO_A1},
 { id:'a2', label:'A2', title:'Processos e POPs de produção',
   desc:'Fluxo do pedido ao envio, procedimentos padrão, capacidade e registros.',
   lessons:[
    { id:'a2.1', title:'Mapa do processo: pedido → impressão → acabamento → envio', topics:['Fluxo para produto de estoque × sob encomenda','Responsáveis (Larissa, Helen, Guilherme)','Prazo de postagem nos marketplaces']},
    { id:'a2.2', title:'POP de impressão e checklist de qualidade', topics:['Antes, durante e depois da impressão','Critérios de aprovação da peça','Fotos de referência']},
    { id:'a2.3', title:'Fila de produção e agenda da máquina', topics:['Planejar impressões longas para o dia','Encaixar consultoria e produção','Quadro de produção']},
    { id:'a2.4', title:'Diário de impressões e de manutenção', topics:['O que registrar','Como o diário alimenta custo e taxa de falha','Rotina de manutenção do Guilherme']}
   ]},
 { id:'a3', label:'A3', title:'Licenças e riscos',
   desc:'Origem dos modelos, licenças de software, marcas e responsabilidade com o cliente.',
   lessons:[
    { id:'a3.1', title:'Modelos de terceiros e licenças Creative Commons', topics:['BY, NC, SA e ND na prática','Licenças comerciais de criadores','Registro de origem de cada produto']},
    { id:'a3.2', title:'Licença do software de CAD', topics:['Fusion e Onshape gratuitos: uso não comercial','Opções pagas e gratuitas para venda','Quando a decisão precisa ser tomada']},
    { id:'a3.3', title:'Marcas, personagens e produtos que não devem ser vendidos', topics:['Personagens e logotipos','Regras dos marketplaces','Produtos com risco (contato com alimento, uso infantil)']},
    { id:'a3.4', title:'Garantia, devolução e descrição honesta', topics:['Limites do material no anúncio','Política de troca','Como reduzir devoluções']}
   ]},
 { id:'a4', label:'A4', title:'Compras, estoque e indicadores',
   desc:'Filamento e consumíveis, fornecedores, ponto de pedido e os números que dizem se o 3D está dando certo.',
   lessons:[
    { id:'a4.1', title:'Filamento e consumíveis: o que comprar e como guardar', topics:['Cores e materiais base','Armazenamento contra umidade','Peças de reposição']},
    { id:'a4.2', title:'Fornecedores e ponto de pedido', topics:['Comparar fornecedores','Prazo de entrega × estoque mínimo','Nota fiscal das compras']},
    { id:'a4.3', title:'Indicadores do 3D e a revisão de 90 dias', topics:['Vendas, margem, taxa de falha e prazo','Painel semanal','Critério de continuar ou ajustar']}
   ]}
];
