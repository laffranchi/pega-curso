/* Conteúdo do curso.
   Tipos de passo (k): c = cartão, q = escolha (a 1ª opção é a certa), t = verdadeiro/falso,
   g = lacunas (___), o = ordenar, m = pares, s = classificar em dois grupos. w = explicação. */
const CURSO = [
{ id:'u0', nome:'Por que as coisas pegam', cor:'#ff6542', tom:'#d9431f', fg:'#1c1033', arte:'megafone',
  ideia:'O boca a boca vende mais do que parece, e dá para projetá-lo.',
  licoes:[
  { id:'u0a', nome:'O poder do boca a boca', p:[
    {k:'c',t:'Uma conversa vale mais que um anúncio',b:'Berger dá dois motivos. O boca a boca é mais persuasivo, porque um amigo não ganha nada por elogiar. E é mais direcionado, porque só contamos algo a quem pode se interessar.'},
    {k:'q',q:'Por que confiamos mais em um amigo do que em um anúncio?',o:['Ele costuma ser sincero, para o bem ou para o mal','Ele conhece mais o produto','Ele fala com mais gente','Ele repete a mensagem mais vezes que qualquer anúncio'],w:'O anúncio sempre diz que o produto é ótimo. O amigo também conta quando é ruim, e isso dá peso ao elogio.'},
    {k:'g',q:'O boca a boca é mais ___ e mais ___ que a propaganda.',a:['persuasivo','direcionado'],x:['caro','raro'],w:'Persuasivo pela confiança. Direcionado porque escolhemos para quem contar.'},
    {k:'c',t:'A maior parte acontece fora da internet',b:'O livro cita uma pesquisa da Keller Fay: só cerca de 7% do boca a boca acontecia online. O número é da época do livro (2013), mas o alerta segue útil: conversa de verdade também acontece no café, no carro e na loja.'},
    {k:'q',q:'Segundo o livro, quanto do boca a boca acontecia online?',o:['Cerca de 7%','Cerca de 27%','Cerca de 50%','Cerca de 80%'],w:'A maioria das pessoas chuta perto da metade. O online parece maior porque deixa registro.'},
    {k:'t',q:'Ter perfil em todas as redes sociais já garante boca a boca.',a:false,w:'Rede social é canal. Sem um motivo para compartilhar, o canal fica vazio.'}
  ]},
  { id:'u0b', nome:'O liquidificador famoso', p:[
    {k:'c',t:'Will It Blend?',b:'A Blendtec tinha um ótimo liquidificador que ninguém conhecia. Com cerca de 50 dólares, a equipe filmou o fundador, Tom Dickson, triturando bolinhas de gude. Vieram milhões de visualizações, e as vendas no varejo subiram 700%.'},
    {k:'q',q:'O que a história da Blendtec prova?',o:['Até um produto comum pode ser assunto','Vídeo caro dá mais resultado','Só produto de tecnologia consegue viralizar','É preciso um influenciador'],w:'Liquidificador é um produto sem graça. A equipe achou o lado notável dele e o mostrou.'},
    {k:'t',q:'Os vídeos funcionaram para a marca porque o produto era o centro da cena.',a:true,w:'Impossível contar a história sem falar do liquidificador. Você verá isso de novo na unidade Histórias.'},
    {k:'o',q:'Coloque o caso Blendtec em ordem',a:['Produto bom e desconhecido','Teste extremo filmado','Pessoas compartilham o vídeo','Vendas crescem'],w:'O compartilhamento é o meio. A venda é o fim.'},
    {k:'q',q:'Qual é o melhor primeiro passo para um produto “sem graça”?',o:['Procurar o que ele faz de surpreendente','Trocar a identidade visual','Comprar mais anúncios nas redes sociais','Baixar o preço'],w:'Berger chama isso de notabilidade interna. Quase todo produto tem uma.'}
  ]},
  { id:'u0c', nome:'Os seis princípios', p:[
    {k:'c',t:'STEPPS: seis ingredientes',b:'Berger analisou centenas de casos e achou seis fatores em comum. Social currency, Triggers, Emotion, Public, Practical value e Stories. Pense neles como temperos: nem todo prato leva todos, mas alguns fazem falta.'},
    {k:'m',q:'Ligue cada princípio à sua ideia',p:[['Moeda social','Me faz parecer interessante'],['Gatilhos','Está sempre na lembrança'],['Emoção','Me importo, então conto'],['Público','Vejo os outros usando']]},
    {k:'m',q:'Agora os dois últimos, com dois repetidos',p:[['Valor prático','Isto vai te ajudar'],['Histórias','A mensagem vai dentro'],['Gatilhos','Topo da mente, ponta da língua'],['Público','Feito para ser visto']]},
    {k:'q',q:'Para Berger, o que mais importa para uma ideia se espalhar?',o:['A própria mensagem','Achar os poucos influenciadores certos','O horário do post','O tamanho da verba'],w:'Uma piada muito boa é recontada por qualquer pessoa. O mensageiro ajuda, mas a mensagem faz o trabalho pesado.'},
    {k:'t',q:'É preciso usar os seis princípios ao mesmo tempo.',a:false,w:'Quanto mais, melhor, mas cada um já ajuda sozinho.'},
    {k:'g',q:'Conteúdo contagiante não nasce pronto: ele é ___.',a:['projetado'],x:['sorteado','comprado','copiado'],w:'Os princípios aumentam as chances. Nenhum método garante que algo viralize.'}
  ]}],
  missao:{ nome:'Escolha o alvo', q:[
    ['O que exatamente você quer que as pessoas comentem?','Ex.: “o site que mostra se o preço da impressora caiu mesmo”.'],
    ['Quem conta para quem, e em que momento?','Ex.: um maker conta para o amigo que está escolhendo a primeira impressora.'],
    ['Por que hoje quase ninguém comenta?','Ex.: o post explica bem, mas não lembra ninguém em especial.']]}
},
{ id:'u1', nome:'Moeda social', cor:'#6a35ff', tom:'#4a1dcc', fg:'#ffffff', arte:'cabine',
  ideia:'Compartilhamos o que nos faz parecer bem.',
  licoes:[
  { id:'u1a', nome:'O bar secreto', p:[
    {k:'c',t:'Um bar atrás da cabine telefônica',b:'Em Nova York, dentro de uma lanchonete de cachorro-quente, há uma cabine telefônica. Você tira o fone do gancho e uma porta se abre para o bar Please Don’t Tell. Ele não fazia propaganda, e vivia cheio.'},
    {k:'q',q:'Por que quem descobria o bar contava para os outros?',o:['Saber do segredo dava status','Ganhava um drinque grátis por amigo','O bar pedia para divulgar','A comida era barata'],w:'Contar um segredo faz você parecer bem informado. Essa é a moeda social.'},
    {k:'c',t:'A moeda que se gasta conversando',b:'Usamos dinheiro para comprar coisas. Usamos moeda social para comprar boa impressão. O que contamos funciona como a roupa que vestimos: diz quem somos.'},
    {k:'g',q:'As pessoas compartilham o que as faz ___ inteligentes, descoladas e bem ___.',a:['parecer','informadas'],x:['pagar','vestidas'],w:'A pergunta certa: como a pessoa fica na foto ao falar de você?'},
    {k:'t',q:'Falar de si mesmo ativa no cérebro áreas ligadas à recompensa.',a:true,w:'Pesquisa de Tamir e Mitchell, de Harvard, citada no livro. Falar de si dá prazer parecido com o de comida ou dinheiro.'},
    {k:'q',q:'Qual frase dá mais moeda social a quem a repete?',o:['“Esta peça aguenta um carro em cima”','“Peças com ótima qualidade”','“Atendemos com excelência”','“Preço justo e entrega rápida”'],w:'Quem conta a primeira parece ter descoberto algo. As outras servem para qualquer empresa.'}
  ]},
  { id:'u1b', nome:'Ache o notável', p:[
    {k:'c',t:'Notabilidade interna',b:'Notável é o que merece ser comentado: surpreendente, inesperado ou extremo. A Snapple imprimiu curiosidades dentro das tampinhas. Quem lia não resistia e contava para quem estava do lado.'},
    {k:'q',q:'Qual é o caminho mais direto para achar o notável?',o:['Quebrar um padrão que todos esperam','Usar adjetivos mais fortes nos anúncios','Copiar o líder do mercado','Falar com todo mundo'],w:'Pergunte: o que as pessoas dão como certo na sua área? Depois, quebre essa expectativa.'},
    {k:'s',q:'Notável ou comum?',c:['Notável','Comum'],i:[['Sanduíche de 100 dólares na Filadélfia',0],['Atendimento de qualidade',1],['Liquidificador que tritura celular',0],['Produtos para toda a família',1]],w:'O sanduíche existiu: o cheesesteak de luxo do Barclay Prime. Virou assunto até de quem nunca o comeu.'},
    {k:'t',q:'Um produto precisa ser novo ou caro para ser notável.',a:false,w:'A tampinha da Snapple é barata, e bebida em garrafa não é novidade.'},
    {k:'q',q:'Você vende organizadores de gaveta. Qual ideia é mais notável?',o:['Um que cabe 48 pilhas em um palmo','Um em três cores neutras','Um feito com carinho','Um com desconto especial de lançamento'],w:'Um dado concreto e inesperado é fácil de repetir.'}
  ]},
  { id:'u1c', nome:'Jogo e exclusividade', p:[
    {k:'c',t:'Mecânica de jogo',b:'Milhas, níveis e medalhas funcionam por dois motivos. Mostram seu avanço e comparam você com os outros. Quem alcança o nível ouro quer mostrar, e ao se exibir fala da marca.'},
    {k:'q',q:'Para um nível ou uma medalha gerar conversa, o que não pode faltar?',o:['Ser visível para os outros','Valer dinheiro','Ser fácil para todos','Ter muitas regras'],w:'Status escondido não rende conversa. Se todos têm, também não é status.'},
    {k:'c',t:'Faça a pessoa se sentir de dentro',b:'Escassez é ter pouco. Exclusividade é ser para poucos. O site Rue La La vendia só para convidados, com ofertas que acabavam rápido. Os produtos eram parecidos com os do site aberto da mesma empresa, e venderam muito mais.'},
    {k:'s',q:'Escassez ou exclusividade?',c:['Escassez','Exclusividade'],i:[['Só 50 unidades',0],['Só para convidados',1],['Só até domingo',0],['Só para membros',1]],w:'As duas elevam o valor percebido. Use com verdade: escassez falsa destrói confiança.'},
    {k:'t',q:'Pagar pessoas para indicar é sempre a melhor forma de gerar indicação.',a:false,w:'O pagamento pode apagar a vontade espontânea. Quando ele acaba, a indicação também acaba. Moeda social dura mais.'},
    {k:'g',q:'Três formas de criar moeda social: achar o ___, usar mecânica de ___ e fazer a pessoa se sentir de ___.',a:['notável','jogo','dentro'],x:['longe','preço'],w:'Você já tem as três. Agora falta aplicar.'}
  ]},
  { id:'u1d', nome:'Maker bem na foto', p:[
    {k:'c',t:'O que o maker ganha ao enviar?',b:'Quem manda um post nosso para um amigo também fala de si. Pode parecer quem resolve, quem descobriu antes ou quem entende do assunto. Antes de publicar, defina qual dessas imagens o post entrega.'},
    {k:'q',q:'Qual gancho dá mais moeda social a quem envia?',o:['“O erro que quase todo mundo comete com PLA”','“Conheça os principais tipos de filamento do mercado”','“Dicas de impressão 3D para você”','“Novo post no perfil, confira”'],w:'Quem envia o primeiro parece saber algo que os outros não sabem. Só use “quase todo mundo” se você puder sustentar.'},
    {k:'s',q:'O gancho é notável ou comum?',c:['Notável','Comum'],i:[['Peça de PLA vira macarrão dentro do carro',0],['Impressão com muita qualidade',1],['Duas peças de 80 g, uma leva 4 vezes mais tempo',0],['Tudo sobre impressoras 3D',1]],w:'Os notáveis mostram uma cena ou quebram uma expectativa. Os comuns servem para qualquer perfil.'},
    {k:'t',q:'Para ser notável, a peça precisa ser grande ou difícil de imprimir.',a:false,w:'Uma peça simples que resolve um problema inesperado também rende conversa.'},
    {k:'g',q:'Antes de publicar, pergunte: quem ___ este post vai ___ o quê?',a:['enviar','parecer'],x:['imprimir','pagar'],w:'Se a resposta for “nada”, o gancho ainda fala só de nós.'}
  ]}],
  missao:{ nome:'Crie sua moeda social', q:[
    ['Qual fato sobre o seu projeto faria alguém dizer “sério?”','Ex.: uma peça impressa em 3D segura o peso de uma pessoa.'],
    ['Como quem compartilha fica bem na foto?','Ex.: parece o amigo que entende de filamento.'],
    ['O que você pode oferecer só para quem é de dentro?','Ex.: bastidores da Expo3DBr antes de todo mundo.']]}
},
{ id:'u2', nome:'Gatilhos', cor:'#ffa51f', tom:'#d67c00', fg:'#1c1033', arte:'cafe',
  ideia:'O que está no topo da mente vai para a ponta da língua.',
  licoes:[
  { id:'u2a', nome:'Cereal ou Disney?', p:[
    {k:'c',t:'O cereal que venceu a Disney',b:'A Disney é muito mais emocionante que o cereal Cheerios. Mesmo assim, o Cheerios era mais comentado. O motivo: gente toma café da manhã todo dia. A Disney aparece na vida de vez em quando.'},
    {k:'q',q:'Por que o Cheerios ganhava?',o:['A rotina lembra dele todos os dias','Fazia muito mais propaganda na televisão','Era mais divertido','Era mais barato'],w:'Frequência de lembrança vence o brilho ocasional.'},
    {k:'c',t:'O que é um gatilho',b:'É uma pista do ambiente que puxa uma ideia ligada a ela. Feijão puxa arroz. Em 1997, a barra de chocolate Mars vendeu mais quando a NASA pousou em Marte. A empresa não mudou a publicidade.'},
    {k:'m',q:'Ligue a pista ao que ela dispara',p:[['Sexta-feira','Música “Friday”'],['Missão a Marte','Chocolate Mars'],['Café da manhã','Cheerios'],['Pausa com café','Kit Kat']]},
    {k:'t',q:'A música “Friday”, de Rebecca Black, era mais buscada às sextas.',a:true,w:'O próprio dia da semana servia de gatilho, toda semana.'},
    {k:'g',q:'Topo da ___, ponta da ___.',a:['mente','língua'],x:['lista','venda'],w:'Só falamos do que lembramos.'}
  ]},
  { id:'u2b', nome:'Agora ou sempre?', p:[
    {k:'c',t:'Dois tipos de boca a boca',b:'O imediato acontece logo depois da experiência. O contínuo dura semanas e meses. Berger analisou campanhas da BzzAgent: produtos interessantes geravam mais conversa imediata. Os com mais gatilhos geravam mais conversa imediata e contínua.'},
    {k:'s',q:'Que tipo de boca a boca cada item tende a gerar?',c:['Imediato','Contínuo'],i:[['Uma pegadinha surpreendente',0],['Algo ligado ao café diário',1],['Um show de abertura',0],['Algo ligado à segunda-feira',1]],w:'Surpresa acende o fogo. Gatilho põe lenha todo dia.'},
    {k:'q',q:'Você precisa de vendas constantes por um ano. Em que investe primeiro?',o:['Em ligar o produto a uma rotina','Em uma ação chocante que vire notícia','Em um vídeo engraçado','Em um evento único'],w:'Para lançamento de filme, o imediato basta. Para venda recorrente, você precisa do contínuo.'},
    {k:'c',t:'Kit Kat e café',b:'As vendas do Kit Kat caíam nos Estados Unidos. Colleen Chorak ligou o chocolate à pausa do café, em anúncios de rádio. As vendas subiram 8% até o fim do ano e cerca de um terço em doze meses.'},
    {k:'q',q:'Por que café foi um gatilho tão bom?',o:['Muita gente toma várias vezes ao dia','Café passa uma imagem de bebida sofisticada','Café e chocolate custam pouco','Ninguém tinha usado café antes'],w:'O café aparece com frequência. Chocolate quente combinaria melhor no sabor, mas aparece bem menos.'}
  ]},
  { id:'u2c', nome:'Escolha um bom gatilho', p:[
    {k:'c',t:'Três testes para o gatilho',b:'Frequência: a pista aparece bastante? Força: ela já está ligada a mil coisas? Proximidade: ela surge perto da hora de agir? A cor vermelha é frequente, mas fraca, porque lembra coisas demais.'},
    {k:'m',q:'Ligue o teste à pergunta',p:[['Frequência','Aparece muitas vezes?'],['Força','O elo é só meu?'],['Proximidade','Surge na hora de agir?']]},
    {k:'q',q:'Uma campanha faz as pessoas lembrarem do produto só no banho, longe da compra. O que falhou?',o:['Proximidade','Frequência','Emoção','Moeda social'],w:'A lembrança precisa surgir onde a pessoa pode agir.'},
    {k:'q',q:'Num refeitório, qual frase aumentou o consumo de frutas e verduras?',o:['A que citava a bandeja usada ali','A mais elogiada pelos alunos','A que explicava as vitaminas','A que assustava com doenças'],w:'Os alunos acharam a frase da bandeja sem graça. Mesmo assim, o consumo subiu 25%, porque a bandeja estava na mão deles.'},
    {k:'t',q:'Uma resenha negativa pode aumentar as vendas.',a:true,w:'Vale para o que ninguém conhecia. No estudo citado, resenhas ruins elevaram em 45% as vendas de livros de autores novos. Para famosos, prejudicaram.'},
    {k:'q',q:'Você vende peças para bicicleta. Qual gatilho passa nos três testes?',o:['O barulho da corrente ao pedalar','O verão','A cor azul','O Dia Nacional do Ciclista'],w:'O barulho é frequente, específico e surge enquanto a pessoa usa a bicicleta.'}
  ]},
  { id:'u2d', nome:'Pistas da bancada', p:[
    {k:'c',t:'O dia do maker é cheio de pistas',b:'O rolo que acaba, a primeira camada que não gruda, os fios na peça, o suporte que não sai. Cada cena pode lembrar um conteúdo nosso, se a ligação for clara e repetida.'},
    {k:'q',q:'Você quer que lembrem do nosso guia sobre fios na peça. Qual é o melhor gatilho?',o:['Tirar da mesa uma peça cheia de teias','O aniversário da impressora','A cor do filamento que está na máquina','O início do mês'],w:'A cena é específica e surge bem na hora em que a pessoa precisa da solução.'},
    {k:'m',q:'Ligue a pista ao conteúdo',p:[['Peça cheia de fios','Guia de stringing'],['Cliente pede orçamento','Conta do preço'],['Peça que vai ficar no sol','PLA ou PETG?'],['Vontade de trocar de máquina','Comparador do Confia Maker']]},
    {k:'s',q:'Que tipo de conversa cada conteúdo tende a gerar?',c:['Imediata','Contínua'],i:[['Vídeo do dia de abertura da Expo3DBr',0],['Dica ligada à primeira camada',1],['Anúncio de uma novidade',0],['Dica ligada a cada orçamento',1]],w:'Evento e novidade dão pico. Rotina traz a lembrança de volta. O calendário precisa dos dois.'},
    {k:'t',q:'Repetir a mesma ligação em vários posts pode fortalecer o gatilho.',a:true,w:'O elo entre a pista e a ideia se forma com repetição. Mude o exemplo e mantenha a ligação.'}
  ]}],
  missao:{ nome:'Plante um gatilho', q:[
    ['Que pistas o seu público vê todo dia ou toda semana?','Ex.: rolo acabando, primeira camada soltando, cliente pedindo orçamento.'],
    ['Qual delas passa em frequência, força e proximidade?','Ex.: pedido de orçamento. Aparece toda semana, bem na hora de fazer a conta.'],
    ['Escreva uma frase que ligue a pista ao seu projeto.','Ex.: “Pediram orçamento? Faça a conta antes de responder.”']]}
},
{ id:'u3', nome:'Emoção', cor:'#ff4d8d', tom:'#cc2463', fg:'#1c1033', arte:'violao',
  ideia:'Quando nos importamos, compartilhamos.',
  licoes:[
  { id:'u3a', nome:'O jornal sabe', p:[
    {k:'c',t:'Quase 7 mil reportagens',b:'Berger e Katherine Milkman estudaram a lista das mais enviadas por e-mail do New York Times. Queriam saber o que faz alguém mandar um texto para outra pessoa. Uma emoção se destacou: a admiração.'},
    {k:'q',q:'O que é a admiração, no sentido do livro?',o:['O espanto diante de algo grandioso','O carinho por uma marca conhecida','Respeitar um chefe','Sentir-se relaxado'],w:'Em inglês, “awe”. É o que se sente diante do Grand Canyon ou da voz de Susan Boyle.'},
    {k:'t',q:'Reportagens tristes foram mais enviadas do que a média.',a:false,w:'Foram 16% menos enviadas. As que causavam admiração foram 30% mais.'},
    {k:'c',t:'Positivo ou negativo não explica tudo',b:'Raiva e ansiedade são negativas e aumentam o compartilhamento. Tristeza também é negativa e diminui. Falta uma peça: a ativação do corpo.'},
    {k:'q',q:'O que raiva e admiração têm em comum?',o:['As duas agitam o corpo','As duas são sentimentos positivos','As duas são raras','As duas acalmam'],w:'Coração acelerado, corpo pronto para agir. E compartilhar é uma ação.'}
  ]},
  { id:'u3b', nome:'Acenda o fogo', p:[
    {k:'c',t:'Alta e baixa ativação',b:'Emoções de alta ativação põem a pessoa em movimento: admiração, empolgação, humor, raiva e ansiedade. As de baixa ativação freiam: contentamento e tristeza.'},
    {k:'s',q:'Alta ou baixa ativação?',c:['Alta','Baixa'],i:[['Raiva',0],['Tristeza',1],['Humor',0],['Contentamento',1],['Ansiedade',0]],w:'Cliente apenas satisfeito fica quieto. Cliente empolgado conta.'},
    {k:'q',q:'Num experimento, uma parte das pessoas correu parada no lugar antes de ler um artigo neutro. O que aconteceu?',o:['Compartilharam mais','Leram mais devagar','Acharam o artigo pior do que era','Não mudou nada'],w:'75% dos que correram compartilharam, mais que o dobro do outro grupo. A ativação do corpo já bastou.'},
    {k:'t',q:'“Clientes satisfeitos” é uma boa meta para gerar boca a boca.',a:false,w:'Satisfação é contentamento, de baixa ativação. Mire em surpresa, empolgação ou riso.'},
    {k:'q',q:'Dave Carroll teve o violão quebrado numa viagem pela United. Fez uma música, que milhões viram. Que emoção a moveu?',o:['Raiva, com humor','Tristeza','Contentamento','Nostalgia'],w:'Reclamação com raiva se espalha rápido. Vale responder cedo, antes que o incêndio cresça.'}
  ]},
  { id:'u3c', nome:'Do dado ao sentimento', p:[
    {k:'c',t:'Os três porquês',b:'Escreva por que as pessoas fazem algo. Depois pergunte “por que isso importa?” três vezes. Buscar no Google serve para achar informação. Por quê? Para responder perguntas. Por quê? Para realizar sonhos e se conectar.'},
    {k:'o',q:'Suba do recurso até a emoção',a:['Imprimo peças sob medida','Para consertar um brinquedo antigo','Para ele voltar a funcionar','Para o filho brincar com o que foi do pai'],w:'O último degrau tem emoção. É ali que a mensagem deve morar.'},
    {k:'q',q:'O vídeo “Parisian Love”, do Google, mostrava só buscas. Por que emocionava?',o:['As buscas contavam um romance','Tinha atores de cinema famosos','Explicava o algoritmo','Era muito longo'],w:'De “estudar em Paris” até “como montar um berço”. O produto virou parte da vida de alguém.'},
    {k:'g',q:'Em vez de listar ___, mire no ___.',a:['recursos','sentimento'],x:['clientes','desconto'],w:'O dado convence depois. A emoção faz a pessoa se mexer.'},
    {k:'q',q:'Qual abertura de vídeo tem mais ativação?',o:['“Ele jogou fora o que valia mil reais”','“Hoje falaremos de qualidade”','“Somos líderes em soluções”','“Conheça a nossa linha completa de produtos”'],w:'A primeira causa um incômodo imediato. Se for verdade, prende.'}
  ]},
  { id:'u3d', nome:'A peça do avô', p:[
    {k:'c',t:'Ninguém se emociona com altura de camada',b:'A configuração é o meio. A emoção está no que a peça muda: o rádio do avô que volta a tocar, o brinquedo que não vai para o lixo, a primeira venda de quem começou no quarto.'},
    {k:'o',q:'Suba da configuração até a emoção',a:['Ajustei a tolerância do encaixe','Para o botão servir no rádio antigo','Para o rádio voltar a tocar','Para a família ouvir de novo o rádio do avô'],w:'O vídeo pode mostrar a tolerância. O gancho deve morar no último degrau.'},
    {k:'q',q:'Qual abertura de Reels tem mais ativação?',o:['“12 horas de impressão. Olha o que aconteceu.”','“Hoje vou mostrar as configurações que eu usei”','“Mais um projeto finalizado”','“Fala, pessoal, tudo bem?”'],w:'A primeira cria tensão. Só funciona se o vídeo entregar algo à altura.'},
    {k:'s',q:'Alta ou baixa ativação?',c:['Alta','Baixa'],i:[['Rir de uma impressão que virou espaguete',0],['Achar a peça “bonitinha”',1],['Espanto com uma peça gigante',0],['Ficar satisfeito com o acabamento',1]],w:'Falha engraçada e peça impressionante agitam. Satisfação deixa a pessoa quieta.'},
    {k:'t',q:'Mostrar uma falha de impressão sempre afasta o público.',a:false,w:'Falha gera riso, tensão e identificação. Todo maker já passou por uma.'}
  ]}],
  missao:{ nome:'Suba até a emoção', q:[
    ['O que o seu projeto faz? Pergunte “por que isso importa?” três vezes.','Ex.: conserta peças → evita jogar fora → preserva algo querido → mantém viva uma lembrança.'],
    ['Que emoção de alta ativação combina com ele?','Ex.: empolgação de ver um objeto perdido voltar a funcionar.'],
    ['Reescreva sua mensagem principal com essa emoção.','Ex.: “O brinquedo do seu pai pode voltar a andar.”']]}
},
{ id:'u4', nome:'Público', cor:'#1f5eff', tom:'#0b3fc4', fg:'#ffffff', arte:'fones',
  ideia:'O que é visto é imitado.',
  licoes:[
  { id:'u4a', nome:'Ver para imitar', p:[
    {k:'c',t:'O logotipo de cabeça para baixo',b:'Nos primeiros notebooks da Apple, a maçã ficava de pé para o dono, com a tampa fechada. Para quem via de fora, com o notebook aberto, ela ficava invertida. A Apple virou o logotipo, para que os outros o vissem certo.'},
    {k:'q',q:'Qual foi a lógica da mudança?',o:['Quem vê de fora pode imitar','Ficava mais barato','O dono preferia ver assim ao abrir','Evitava falsificação'],w:'O dono já comprou. O próximo cliente está do outro lado da mesa.'},
    {k:'c',t:'Prova social',b:'Na dúvida, copiamos os outros. Restaurante cheio parece bom. Mas só dá para copiar o que se vê. Por isso Berger diz: torne o privado visível.'},
    {k:'g',q:'Para ser imitado, um comportamento precisa ser ___.',a:['visível'],x:['barato','secreto','perfeito'],w:'Muita gente pode usar seu produto sem que ninguém saiba.'},
    {k:'s',q:'Fácil ou difícil de ver?',c:['Fácil de ver','Difícil de ver'],i:[['Tênis colorido',0],['Seguro de vida',1],['Fone branco na rua',0],['Marca do colchão',1]],w:'Os fones brancos do iPod se destacavam entre os pretos. Todos viam quantas pessoas usavam.'},
    {k:'t',q:'Vizinhos influenciam a escolha de carro uns dos outros.',a:true,w:'O estudo citado analisou 1,5 milhão de vendas. O efeito era maior onde os carros eram mais fáceis de ver.'}
  ]},
  { id:'u4b', nome:'O produto que se anuncia', p:[
    {k:'c',t:'Cada uso é um anúncio',b:'Todo e-mail enviado pelo Hotmail levava no fim um convite para criar uma conta grátis. Quem recebia via que um conhecido usava. Em pouco mais de um ano, eram mais de 8,5 milhões de usuários.'},
    {k:'q',q:'Por que o convite do Hotmail era tão forte?',o:['Vinha com a prova de que um amigo usava','Oferecia um prêmio em dinheiro a cada cadastro','Tinha um texto longo','Aparecia só uma vez'],w:'Era anúncio e recomendação silenciosa ao mesmo tempo.'},
    {k:'c',t:'Resíduo comportamental',b:'É o rastro que fica depois do uso. A pulseira amarela Livestrong. A sacola reutilizável da lululemon. O adesivo “Eu votei”. O uso acaba, e o sinal continua à vista.'},
    {k:'s',q:'Deixa resíduo visível?',c:['Deixa','Não deixa'],i:[['Pulseira de apoio a uma causa',0],['Doação anônima',1],['Sacola bonita e resistente',0],['Consulta por telefone',1]],w:'Se o seu não deixa, crie um: um adesivo, um chaveiro, um selo, uma embalagem.'},
    {k:'q',q:'No Movember, homens deixam crescer o bigode pela saúde masculina. O que o bigode faz?',o:['Torna visível o apoio a uma causa','Dá desconto em consultas médicas','Mede a doação','Identifica médicos'],w:'O apoio a uma causa é privado. O bigode põe isso no rosto, e gera pergunta.'}
  ]},
  { id:'u4c', nome:'Quando o tiro sai pela culatra', p:[
    {k:'c',t:'O aviso que aumentou o roubo',b:'Um parque dos Estados Unidos sofria com furto de madeira petrificada. Uma placa dizia que muitos visitantes já tinham levado pedaços. O furto subiu. Ela mostrava que todo mundo fazia.'},
    {k:'q',q:'O que a placa ensinou sem querer?',o:['Que levar madeira era comum','Que a madeira era falsa','Que havia câmeras','Que a multa por levar era alta'],w:'Prova social funciona para o bem e para o mal.'},
    {k:'q',q:'Você quer que clientes avaliem a compra. Qual frase é melhor?',o:['“Veja o que outros clientes contaram”','“Quase ninguém avalia, ajude!”','“Só 2% avaliam”','“Pare de ignorar este e-mail”'],w:'Dizer que ninguém avalia ensina a não avaliar. Mostre, com dados reais, o comportamento que você quer.'},
    {k:'t',q:'Para evitar um comportamento, o melhor é mostrar quanta gente o pratica.',a:false,w:'Mostre o que as pessoas deveriam fazer. Destaque o exemplo bom.'},
    {k:'c',t:'Corrija a percepção',b:'Numa universidade do Arizona, alunos achavam que todos bebiam demais. A campanha mostrou o dado real: a maioria tomava pouco. O consumo pesado caiu quase 30%.'},
    {k:'g',q:'Mostre o comportamento que você ___, em vez do que quer ___.',a:['deseja','evitar'],x:['vende','medir'],w:'O holofote multiplica aquilo que ilumina.'}
  ]},
  { id:'u4d', nome:'A peça que se apresenta', p:[
    {k:'c',t:'A peça sai da impressora e some',b:'Um bom suporte fica atrás da mesa, e ninguém pergunta por ele. Para o uso gerar conversa, a peça precisa ser vista ou deixar um sinal de onde veio.'},
    {k:'s',q:'Fácil ou difícil de ver?',c:['Fácil de ver','Difícil de ver'],i:[['Chaveiro impresso na mochila',0],['Engrenagem dentro da máquina',1],['Credencial da Expo3DBr no peito',0],['Organizador dentro da gaveta',1]],w:'O que fica escondido precisa de ajuda: um vídeo, uma foto do cliente ou um sinal na embalagem.'},
    {k:'q',q:'Como deixar um resíduo visível depois da Expo3DBr?',o:['Dar uma peça que a pessoa use no dia a dia','Mandar um e-mail longo de agradecimento','Guardar as fotos do evento no computador','Trocar o banner do site'],w:'O evento acaba, e a peça continua à vista. Quem pergunta sobre ela ouve falar da feira.'},
    {k:'q',q:'Queremos que seguidores postem o que imprimiram. Qual chamada é melhor?',o:['“Olha o que vocês imprimiram esta semana”','“Quase ninguém manda foto, que pena”','“Só três pessoas participaram até agora”','“Parem de só olhar”'],w:'Ela mostra gente participando. As outras ensinam que o normal é não participar. Peça autorização antes de repostar.'},
    {k:'g',q:'Se o uso é ___, crie um sinal ___.',a:['escondido','visível'],x:['caro','rápido'],w:'Vale para a peça, para o curso e para o evento.'}
  ]}],
  missao:{ nome:'Torne visível', q:[
    ['Hoje, quem está de fora percebe que alguém usa o seu projeto? Como?','Ex.: não. A peça fica dentro da gaveta.'],
    ['Que resíduo visível você pode deixar depois do uso?','Ex.: um chaveiro impresso, com código que leva ao vídeo.'],
    ['Que prova social real você já tem para mostrar?','Ex.: fotos de peças enviadas por seguidores, com autorização.']]}
},
{ id:'u5', nome:'Valor prático', cor:'#b9e82f', tom:'#86b300', fg:'#1c1033', arte:'milho',
  ideia:'Notícia útil viaja porque ajudar faz bem.',
  licoes:[
  { id:'u5a', nome:'O avô do milho', p:[
    {k:'c',t:'Um milho sem fiapos',b:'Ken Craig, com mais de 80 anos, gravou um vídeo simples: como tirar a palha do milho sem deixar fiapos, usando o micro-ondas. Passou de 5 milhões de visualizações. Não tinha efeito, trilha ou roteiro.'},
    {k:'q',q:'Por que as pessoas enviavam o vídeo?',o:['Para ajudar alguém','Para ganhar seguidores','Porque era engraçado','Porque era polêmico'],w:'Passar uma dica útil é um pequeno presente que não custa nada.'},
    {k:'t',q:'Um conteúdo de nicho pode ser mais enviado que um de interesse geral.',a:true,w:'Um texto sobre futebol serve a muitos e não lembra ninguém. Um sobre um esporte raro lembra logo aquele amigo.'},
    {k:'c',t:'Embale o conhecimento',b:'A Vanguard enviava um boletim curto: uma página, um título claro, poucos pontos-chave. Lista curta e tema único são fáceis de passar adiante.'},
    {k:'q',q:'Qual título é mais fácil de passar adiante?',o:['“5 causas de peça torta e como resolver”','“Tudo sobre impressão”','“Reflexões sobre qualidade”','“Novidades de julho”'],w:'Tem número, problema específico e promessa clara. Você já sabe para quem mandar.'},
    {k:'g',q:'Uma boa dica é ___, tem um tema ___ e lembra uma pessoa ___.',a:['curta','único','específica'],x:['longa','famosa'],w:'Teste: você consegue dizer o nome de quem receberia?'}
  ]},
  { id:'u5b', nome:'A psicologia do desconto', p:[
    {k:'c',t:'Duas churrasqueiras',b:'Loja A: de 350 por 250 dólares. Loja B: de 255 por 240. A loja B é mais barata. Mas 75% comprariam na A, e só 22% na B. Outros grupos viram cada oferta, e o preço de partida mudou tudo.'},
    {k:'q',q:'O que explica o resultado?',o:['Julgamos pelo ponto de referência','A churrasqueira A tinha qualidade melhor','As pessoas não sabem somar','A loja A era mais famosa'],w:'É a teoria da perspectiva, de Kahneman e Tversky. Avaliamos ganhos em relação a uma referência.'},
    {k:'c',t:'Sensibilidade decrescente',b:'Economizar 10 num rádio de 35 parece ótimo. Economizar 10 numa TV de 650 parece nada. São os mesmos 10. Quanto mais longe da referência, menos cada real pesa.'},
    {k:'q',q:'Em qual compra um desconto de R$ 10 parece maior?',o:['Num item de R$ 35','Num item de R$ 350','Num item de R$ 650','É igual em todos'],w:'O valor é o mesmo. A percepção muda.'},
    {k:'t',q:'Deixar um produto em promoção o ano todo mantém o efeito.',a:false,w:'A promoção vira a nova referência. Além disso, preço “de” falso é propaganda enganosa.'}
  ]},
  { id:'u5c', nome:'A regra dos 100', p:[
    {k:'c',t:'Porcentagem ou dinheiro?',b:'Abaixo de 100, a porcentagem parece maior: 20% de 25 soa melhor que 5 reais. Acima de 100, o valor em dinheiro parece maior: 200 reais soam melhor que 10% de 2.000.'},
    {k:'s',q:'Como anunciar o desconto?',c:['Em %','Em R$'],i:[['Camiseta de R$ 60',0],['Notebook de R$ 4.000',1],['Chaveiro de R$ 15',0],['Impressora de R$ 2.500',1]],w:'Escolha o número maior. As duas formas são verdadeiras.'},
    {k:'q',q:'Uma peça custa R$ 80, e o desconto é de R$ 20. O que você escreve?',o:['25% de desconto','R$ 20 de desconto','Preço especial','Desconto imperdível'],w:'O preço está abaixo de 100, então use a porcentagem: 20 ÷ 80 = 25%.'},
    {k:'q',q:'Um curso custa R$ 1.200, com 15% de desconto. O que você escreve?',o:['R$ 180 de desconto','15% de desconto','Oferta exclusiva','Menos de R$ 1.200'],w:'Acima de 100, use o valor: 15% de 1.200 = 180.'},
    {k:'t',q:'Restrições, como prazo ou limite por cliente, podem fazer a oferta parecer melhor.',a:true,w:'O limite sinaliza que a oferta é boa. Precisa ser real.'},
    {k:'g',q:'Abaixo de 100, use ___. Acima de 100, use ___.',a:['porcentagem','dinheiro'],x:['urgência','silêncio'],w:'É a regra mais rápida de aplicar do livro inteiro.'}
  ]},
  { id:'u5d', nome:'O caso PLA ou PETG', p:[
    {k:'c',t:'O carrossel que foi mais enviado',b:'Publicamos três carrosséis na mesma leva: PLA ou PETG, velocidade e fios na peça. Curtidas e salvamentos foram parecidos. Os envios, não: PLA ou PETG disparou na frente e alcançou muito mais gente.'},
    {k:'q',q:'Qual é a explicação mais provável?',o:['Ele resolve uma escolha que muita gente enfrenta','Ele tinha mais termos técnicos que os outros dois','Ele era o mais bonito dos três','Ele falava de uma marca famosa'],w:'Peça derretida no carro é uma dor fácil de reconhecer. É uma hipótese forte, mas são só três posts: continue testando.'},
    {k:'q',q:'Qual frase da legenda ajuda mais a gerar envio?',o:['“Manda pra aquele amigo que imprime tudo em PLA”','“Compartilhe este conteúdo com todos os seus contatos”','“Curta e siga para mais dicas”','“O que você achou?”'],w:'Ela põe uma pessoa específica na cabeça do leitor. “Compartilhe” não lembra ninguém.'},
    {k:'s',q:'O formato tende a ser mais enviado ou mais salvo?',c:['Enviado','Salvo'],i:[['PETG ou ABS?',0],['Tabela com sete ajustes de retração',1],['Imprimir ou comprar pronto?',0],['Passo a passo completo de calibração',1]],w:'Escolha simples lembra um amigo. Aula densa vira consulta. Os dois servem, com metas diferentes.'},
    {k:'t',q:'Um post técnico com muitos salvamentos e poucos envios fracassou.',a:false,w:'Ele constrói autoridade e faz a pessoa voltar. Só não cobre dele o alcance de um debate simples.'},
    {k:'o',q:'Monte um carrossel feito para ser enviado',a:['Uma dor que todos reconhecem','Uma escolha entre duas opções','A regra simples para decidir','O pedido para mandar a um amigo específico'],w:'Foi esse o caminho do PLA ou PETG. Compare materiais e usos, e evite briga de marca.'}
  ]}],
  missao:{ nome:'Embale algo útil', q:[
    ['Que problema chato você sabe resolver em um minuto?','Ex.: descobrir quanto custa de verdade uma impressão.'],
    ['Quem é a pessoa específica que receberia essa dica?','Ex.: o amigo que comprou a primeira impressora este mês.'],
    ['Escreva o título e três pontos do conteúdo.','Ex.: “3 custos que você esquece: energia, falhas e desgaste”.']]}
},
{ id:'u6', nome:'Histórias', cor:'#12cdb8', tom:'#07998a', fg:'#1c1033', arte:'cavalo',
  ideia:'A informação viaja escondida na conversa.',
  licoes:[
  { id:'u6a', nome:'O cavalo de Troia', p:[
    {k:'c',t:'O presente com recheio',b:'Os gregos esconderam soldados dentro de um cavalo de madeira. Lembramos dessa história há milhares de anos. Uma boa história faz igual: por fora diverte, por dentro carrega a mensagem.'},
    {k:'m',q:'Ligue o mito ao marketing',p:[['O cavalo','A história'],['Os soldados','A sua mensagem'],['Os portões','A desconfiança do público']]},
    {k:'q',q:'Por que uma história convence mais que um anúncio?',o:['Baixa a guarda e é difícil de contestar','É sempre mais curta','Usa mais dados e provas do que o anúncio','Repete mais a marca'],w:'Ninguém discute com o que aconteceu com um amigo. E, distraídos pela trama, criticamos menos.'},
    {k:'t',q:'As pessoas contam histórias pensando em divulgar a marca.',a:false,w:'Elas contam para conversar. A marca só vai junto se fizer parte da trama.'},
    {k:'o',q:'Monte uma história simples de cliente',a:['Alguém tem um problema','Tenta do jeito comum e falha','Descobre outro jeito','A vida dele muda'],w:'Esse formato cabe em 30 segundos de vídeo.'}
  ]},
  { id:'u6b', nome:'Viral que não vende', p:[
    {k:'c',t:'O homem de tutu',b:'Nas Olimpíadas de Atenas, em 2004, um homem de tutu pulou na piscina com o nome de um cassino no corpo. Todo mundo comentou a cena. Quase ninguém lembrou do cassino, porque não tinha ligação com ela.'},
    {k:'q',q:'Qual foi o erro?',o:['A marca não fazia parte da história','A ação não chamou atenção suficiente','O público era pequeno','Faltou repetir a ação'],w:'Atenção sem ligação com a marca é barulho.'},
    {k:'c',t:'Os bebês de patins',b:'Um vídeo da Evian com bebês de patins passou de 50 milhões de visualizações. No mesmo ano, a marca perdeu participação e as vendas caíram cerca de 25%. Bebês de patins não têm a ver com água.'},
    {k:'t',q:'Milhões de visualizações provam que a campanha deu certo.',a:false,w:'A prova está no objetivo: vendas, cadastros, pedidos. Visualização é só o começo.'},
    {k:'s',q:'A marca está dentro da história?',c:['Dentro','Fora'],i:[['Blendtec tritura um celular',0],['Homem de tutu e cassino',1],['Bebês de patins e água',1],['Panda furioso com quem recusa queijo Panda',0]],w:'O comercial egípcio do queijo Panda é absurdo. Mas não dá para contá-lo sem citar o Panda.'}
  ]},
  { id:'u6c', nome:'Viralidade valiosa', p:[
    {k:'c',t:'O teste do telefone sem fio',b:'Quando uma história passa de pessoa em pessoa, os detalhes somem. No estudo clássico de Allport e Postman, cerca de 70% se perderam nas primeiras cinco ou seis passagens. Só o essencial ficou.'},
    {k:'q',q:'O que isso ensina?',o:['Sua marca precisa ser um detalhe essencial','A história precisa de muito mais detalhes','É melhor evitar conversas','O texto precisa ser decorado'],w:'O que é opcional some. O que é essencial para a trama fica.'},
    {k:'g',q:'Viralidade ___: a história não funciona sem a sua ___.',a:['valiosa','marca'],x:['barata','sorte'],w:'Teste: conte a história sem citar o produto. Se ela continua boa, há um problema.'},
    {k:'q',q:'Você vende peças de reposição. Qual vídeo tem viralidade valiosa?',o:['Uma avó volta a usar o rádio graças a uma peça','Um gato dança na oficina','Um desafio de dança com a equipe','Um sorteio de celular'],w:'Sem a peça, não há final. As outras ideias servem para qualquer empresa.'},
    {k:'o',q:'Ordene do que some primeiro ao que mais resiste',a:['O endereço da loja','O nome do ajudante','O problema do cliente e como a peça o resolveu'],w:'Ponha a marca onde a memória não apaga: na solução.'}
  ]},
  { id:'u6d', nome:'A impressão no enredo', p:[
    {k:'c',t:'Tire a impressora da história',b:'Se o vídeo continua igual sem a impressão 3D, ela virou enfeite. Se o final deixa de existir, você tem um cavalo de Troia. Faça o mesmo teste com o Confia Maker, com a Expo3DBr e com um patrocinador.'},
    {k:'s',q:'A mensagem está dentro da história?',c:['Dentro','Fora'],i:[['A peça impressa faz o rádio tocar',0],['Dança da moda ao lado da impressora',1],['O histórico de preços evita uma compra ruim',0],['Sorteio de celular no perfil',1]],w:'Conte cada uma sem a impressão ou sem o site. As de dentro desmontam.'},
    {k:'q',q:'Qual roteiro divulga melhor o Confia Maker?',o:['Alguém quase compra, confere o preço e muda de ideia','Uma lista com todas as funções do site','Um meme do momento com o logotipo no fim','Um texto dizendo que o site é confiável'],w:'O site é a virada da trama. Não dá para recontar a história sem ele. Use um caso real.'},
    {k:'o',q:'Ordene um Reels de conserto',a:['O objeto parado e o que ele significa','A tentativa de comprar a peça','A peça modelada e impressa','O objeto funcionando na mão do dono'],w:'Problema, tentativa, virada e resultado. A impressão fica onde a história não vive sem ela.'},
    {k:'t',q:'Em um vídeo patrocinado, basta o logotipo aparecer no fim.',a:false,w:'O que é detalhe some quando a história é recontada. Dê ao produto um papel na trama e identifique a publicidade.'}
  ]}],
  missao:{ nome:'Construa seu cavalo', q:[
    ['Que história real mostra o seu projeto resolvendo algo?','Ex.: um seguidor recuperou o rádio do avô.'],
    ['Conte em três frases: problema, virada e resultado.','Ex.: O botão quebrou. Ninguém vendia. Imprimimos um igual, e o rádio tocou.'],
    ['Conte sem citar seu projeto. O que quebra na história?','Ex.: sem a impressão da peça, o rádio não volta a tocar.']]}
},
{ id:'u7', nome:'Mão na massa', cor:'#1c1033', tom:'#000000', fg:'#ffffff', arte:'foguete',
  ideia:'Junte os seis princípios e saia com um plano.',
  licoes:[
  { id:'u7a', nome:'Diagnóstico rápido', p:[
    {k:'c',t:'Leia qualquer campanha',b:'Daqui para a frente, veja cada campanha como um mecânico ouve um motor. Que princípio está funcionando? Qual está faltando?'},
    {k:'q',q:'Fones brancos num mar de fones pretos. Que princípio domina?',o:['Público','Histórias','Valor prático','Emoção'],w:'Todos veem quem usa, e muitos imitam.'},
    {k:'q',q:'“Tem um lugar que quase ninguém conhece…” Que princípio domina?',o:['Moeda social','Gatilhos','Valor prático','Público'],w:'Quem conta ganha status de quem está por dentro.'},
    {k:'m',q:'Ligue o caso ao princípio dominante',p:[['Kit Kat e café','Gatilhos'],['Violão quebrado','Emoção'],['Milho sem fiapos','Valor prático'],['Queijo Panda','Histórias']]},
    {k:'q',q:'Uma campanha teve pico enorme e sumiu em três dias. O que provavelmente faltou?',o:['Gatilhos','Emoção','Moeda social','Orçamento'],w:'Sem pistas na rotina, a lembrança morre, por melhor que tenha sido o pico.'}
  ]},
  { id:'u7b', nome:'Do salão ao setor inteiro', p:[
    {k:'c',t:'Vinte mulheres e uma profissão',b:'Em 1975, a atriz Tippi Hedren visitou refugiadas vietnamitas na Califórnia. Elas admiraram as unhas dela, e Tippi levou sua manicure para ensiná-las. Umas ensinaram às outras. Hoje, profissionais de origem vietnamita são grande parte do setor nos Estados Unidos.'},
    {k:'q',q:'O que esse caso do epílogo mostra?',o:['Pessoas comuns espalham boas ideias','Só pessoas famosas criam tendências','É preciso muito dinheiro','O sucesso vem da sorte'],w:'A atriz deu a faísca. Quem espalhou foi a comunidade.'},
    {k:'s',q:'Mito ou verdade segundo o livro?',c:['Verdade','Mito'],i:[['A mensagem pesa mais que o mensageiro',0],['Viral é pura sorte',1],['Produto comum pode ser notável',0],['Boca a boca é quase todo online',1]],w:'Esses quatro pontos resumem o argumento central do livro.'},
    {k:'t',q:'Aplicar os seis princípios garante que algo viralize.',a:false,w:'Aumenta a chance. Os casos do livro foram escolhidos depois do sucesso, então teste e meça os seus.'},
    {k:'o',q:'Ordene um teste enxuto',a:['Defina o que quer que comentem','Crie duas versões da mensagem','Publique para um grupo pequeno','Meça compartilhamentos e vendas','Amplie a melhor'],w:'Comece pequeno. O custo de errar cai muito.'}
  ]},
  { id:'u7c', nome:'Desafio final', sorteio:12, p:[] }],
  missao:{ nome:'Plano de sete dias', q:[
    ['Quais dois princípios você vai testar primeiro? Por quê?','Ex.: valor prático e público, porque custam pouco.'],
    ['O que você vai publicar ou mudar em sete dias?','Ex.: um carrossel “X ou Y” e um Reels de conserto.'],
    ['Que número vai mostrar se funcionou?','Ex.: envios divididos pelo alcance, comparados com os seus últimos posts.'],
    ['Escreva o post: gancho, regra simples e “manda pra aquele amigo que…”.','Ex.: “PLA ou PETG?” Vai pegar sol? PETG. Manda pra aquele amigo que imprime tudo em PLA.']]}
}];
