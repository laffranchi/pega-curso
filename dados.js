/* Conteúdo do curso.
   Tipos de passo (k): c = cartão, q = escolha (a 1ª opção é a certa), t = verdadeiro/falso,
   g = lacunas (___), o = ordenar, m = pares, s = classificar em dois grupos.
   w = explicação. n = "Na prática", mostrado no cartão.
   Missão: [pergunta, exemplo, modelo para preencher].
   O progresso é salvo pelo id da lição e pela posição do passo: não troque cartão por exercício
   de lugar, não remova passos e acrescente só no fim. */
const CURSO = [
{ id:'u0', nome:'Por que as coisas pegam', cor:'#ff6542', tom:'#d9431f', fg:'#1c1033', arte:'megafone',
  ideia:'Um post cresce quando alguém manda para um amigo.',
  licoes:[
  { id:'u0a', nome:'O poder da indicação', p:[
    {k:'c',t:'Amigo convence mais que anúncio',b:'Quando um amigo indica algo, você acredita, porque ele não ganha nada com isso. E ele só indica para quem precisa. O livro chama isso de boca a boca.',n:'Um maker manda seu post para o amigo que está com aquele problema. Esse envio vale mais que um anúncio.'},
    {k:'q',q:'Quem convence mais uma pessoa a comprar a primeira impressora?',o:['Um amigo que já imprime','Um anúncio da loja','Um banner no site'],w:'O amigo não ganha nada com a venda. Por isso a pessoa confia nele.'},
    {k:'g',q:'O melhor sinal de que o post está se espalhando é a pessoa ___ para um amigo.',a:['enviar'],x:['curtir','salvar'],w:'Curtir fica só com quem curtiu. Enviar leva o post a uma pessoa nova.'},
    {k:'c',t:'A conversa também acontece fora do Instagram',b:'As pessoas falam de impressão 3D no trabalho, em casa e nos eventos. Você não vê essas conversas nos números, mas elas trazem gente.',n:'Faça posts fáceis de contar em voz alta, em uma frase só. Exemplo: “PLA amolece no carro quente”.'},
    {k:'q',q:'Qual post é mais fácil de contar para um amigo no almoço?',o:['“PLA amolece no carro quente”','“Guia completo de materiais”','“Novidades da semana”'],w:'Ele cabe em uma frase e já diz algo útil.'},
    {k:'t',q:'Basta postar todo dia para as pessoas indicarem você.',a:false,w:'Postar ajuda, mas a pessoa só envia se tiver um motivo. O curso ensina seis motivos.'}
  ]},
  { id:'u0b', nome:'Até peça simples vira assunto', p:[
    {k:'c',t:'O liquidificador que triturava tudo',b:'A Blendtec fazia liquidificadores que ninguém conhecia. Então filmou o aparelho triturando bolinhas de gude. Milhões de pessoas viram, e as vendas dispararam.',n:'Não mostre só a peça pronta. Mostre a peça sendo testada.'},
    {k:'q',q:'Você imprimiu um gancho de parede. Qual vídeo chama mais atenção?',o:['Pendurar cada vez mais peso até ele quebrar','Girar o gancho em um fundo branco','Mostrar as três cores disponíveis'],w:'É a ideia do liquidificador: o teste mostra o que o produto aguenta.'},
    {k:'t',q:'Uma peça simples pode render um bom vídeo.',a:true,w:'Liquidificador também é um produto comum. O que chamou atenção foi o teste.'},
    {k:'o',q:'Monte o vídeo de teste na ordem',a:['Mostre a peça','Faça a pergunta: “será que aguenta?”','Faça o teste','Mostre o resultado'],w:'A pergunta no começo segura a pessoa até o fim.'},
    {k:'q',q:'Sua peça parece sem graça. O que fazer primeiro?',o:['Procurar algo surpreendente que ela faz','Baixar o preço','Trocar o logotipo'],w:'Pergunte: o que essa peça faz que as pessoas não esperam?'}
  ]},
  { id:'u0c', nome:'Os seis motivos para enviar', p:[
    {k:'c',t:'Seis motivos para alguém enviar seu post',b:'O livro mostra seis: a pessoa fica bem na foto, algo do dia a dia lembra o assunto, ela sente algo forte, ela vê outros fazendo, é útil, ou é uma boa história.',n:'Você não precisa decorar. Cada unidade ensina um motivo, com exemplos de impressão 3D.'},
    {k:'m',q:'Ligue o nome ao que ele quer dizer',p:[['Moeda social','Fico bem na foto'],['Gatilho','Algo me fez lembrar'],['Emoção','Senti algo forte']]},
    {k:'m',q:'Agora os outros três',p:[['Público','Vi outras pessoas usando'],['Valor prático','É útil para alguém'],['História','Dá vontade de contar']]},
    {k:'q',q:'“3 custos que você esquece ao dar preço.” Por que alguém enviaria?',o:['Porque é útil','Porque é engraçado','Porque é segredo'],w:'É valor prático: ajuda um amigo que vende peças.'},
    {k:'t',q:'Todo post precisa usar os seis motivos.',a:false,w:'Um motivo bem usado já ajuda. Escolha um e capriche.'},
    {k:'g',q:'Antes de postar, pergunte: por que alguém ia ___ isto?',a:['enviar'],x:['imprimir','pagar'],w:'Se você não souber responder, mude o começo do post.'}
  ]}],
  missao:{ nome:'Escolha o alvo', q:[
    ['O que você quer que as pessoas comentem?','Ex.: “tem um site que mostra se o preço da impressora caiu mesmo”.','Quero que digam: “___”.'],
    ['Quem conta para quem, e quando?','Ex.: um maker conta para o amigo que vai comprar a primeira impressora.','___ conta para ___ quando ___.'],
    ['Por que hoje quase ninguém comenta?','Ex.: o post explica bem, mas não faz lembrar de ninguém.','Porque hoje o post ___.']]}
},
{ id:'u1', nome:'Moeda social', cor:'#6a35ff', tom:'#4a1dcc', fg:'#ffffff', arte:'cabine',
  ideia:'A pessoa envia o que a faz ficar bem na foto.',
  licoes:[
  { id:'u1a', nome:'Quem envia fica bem', p:[
    {k:'c',t:'O bar secreto',b:'Em Nova York, um bar fica escondido atrás de uma cabine telefônica. Ele não fazia propaganda e vivia cheio. Quem descobria contava, porque conhecer o segredo fazia a pessoa parecer por dentro.',n:'Dê ao seguidor algo que ele tenha orgulho de contar: um truque, um teste ou um bastidor.'},
    {k:'q',q:'Por que as pessoas contavam sobre o bar?',o:['Para parecer por dentro','Para ganhar desconto','Porque o bar pedia'],w:'Contar um segredo faz a pessoa parecer bem informada.'},
    {k:'c',t:'O que é moeda social',b:'É a boa impressão que a pessoa ganha quando conta algo. Quem envia uma dica boa parece esperto. Quem envia uma propaganda parece chato.',n:'Antes de postar, imagine o seguidor enviando. Ele vai parecer esperto ou vai parecer vendedor?'},
    {k:'g',q:'Moeda social é a boa ___ que a pessoa passa ao contar algo.',a:['impressão'],x:['compra','entrega'],w:'Pense assim: seu post deixa quem envia bem na foto?'},
    {k:'t',q:'Um seguidor prefere enviar uma dica boa a enviar uma propaganda.',a:true,w:'A dica faz o seguidor parecer prestativo. A propaganda só ajuda a marca.'},
    {k:'q',q:'Qual frase um maker teria orgulho de repetir?',o:['“Esta peça aguenta uma pessoa em cima”','“Peças com ótima qualidade”','“Preço justo e entrega rápida”'],w:'A primeira surpreende. As outras, qualquer loja diz. Use só se você tiver feito o teste.'}
  ]},
  { id:'u1b', nome:'Ache o que surpreende', p:[
    {k:'c',t:'Procure o “sério?”',b:'As pessoas contam o que as surpreende. Uma marca de bebidas, a Snapple, colocou curiosidades dentro das tampinhas. Quem lia contava para quem estava do lado.',n:'Procure na sua impressão um fato que faça alguém dizer “sério?”. Pode ser um tempo, um peso ou um uso estranho.'},
    {k:'q',q:'Qual fato faz alguém dizer “sério?”',o:['Duas peças de 80 g, e uma leva 4 vezes mais tempo','A peça foi impressa em PLA','A impressora tem mesa aquecida'],w:'A pessoa espera que o mesmo peso leve o mesmo tempo. A surpresa está aí.'},
    {k:'s',q:'Surpreende ou é comum?',c:['Surpreende','É comum'],i:[['Uma peça que segura uma pessoa',0],['Impressão de qualidade',1],['Um conserto que custou centavos',0],['Trabalhamos com várias cores',1]],w:'O que surpreende tem um fato. O que é comum serve para qualquer loja.'},
    {k:'t',q:'Só peça grande e cara surpreende.',a:false,w:'Uma peça pequena que resolve um problema chato também surpreende.'},
    {k:'q',q:'Você fez um organizador de gaveta. Qual frase é melhor?',o:['“Cabem 48 pilhas em um palmo”','“Feito com muito carinho”','“Disponível em três cores”'],w:'Um número concreto é fácil de imaginar e de repetir. Use sempre a medida real da sua peça.'}
  ]},
  { id:'u1c', nome:'Faça parte do grupo', p:[
    {k:'c',t:'As pessoas mostram o que conquistaram',b:'Medalha, nível e selo funcionam porque a pessoa quer mostrar. E, quando mostra, ela fala de você.',n:'Exemplo: um desafio de impressão em que cada participante ganha um selo para postar.'},
    {k:'q',q:'Você vai criar um selo para um desafio de impressão. O que ele precisa ter?',o:['Dar para postar e mostrar aos outros','Valer dinheiro','Ter muitas regras'],w:'Se ninguém vê o selo, ninguém comenta sobre ele.'},
    {k:'c',t:'Pouco ou para poucos',b:'Há dois jeitos de deixar algo mais desejado. Ter pouco: “só 50 unidades”. Ou ser para poucos: “só para quem é do grupo”.',n:'Mostre um bastidor da Expo3DBr primeiro para o seu grupo. A pessoa se sente de dentro e conta para os amigos.'},
    {k:'s',q:'Tem pouco ou é para poucos?',c:['Tem pouco','É para poucos'],i:[['Só 20 peças',0],['Só para quem é do grupo',1],['Só até domingo',0],['Só para convidados',1]],w:'Os dois funcionam. Mas só use se for verdade, senão a pessoa perde a confiança.'},
    {k:'t',q:'Vale escrever “últimas unidades” mesmo com o estoque cheio.',a:false,w:'É mentira, e o cliente descobre. A confiança vale mais que uma venda.'},
    {k:'g',q:'Quem se sente parte do ___ fala dele para os amigos.',a:['grupo'],x:['preço','estoque'],w:'Bastidor, convite e acesso antes dos outros criam essa sensação.'}
  ]},
  { id:'u1d', nome:'Escreva o gancho', p:[
    {k:'c',t:'O gancho é a primeira frase',b:'É o que a pessoa lê na capa do post. Um gancho bom faz quem envia parecer alguém que entende do assunto.',n:'Troque o tema pelo erro. Em vez de “Tipos de filamento”, escreva “O erro que estraga sua peça de PLA”.'},
    {k:'q',q:'Qual capa de post é melhor?',o:['“O erro que estraga sua peça de PLA”','“Tipos de filamento”','“Novo post no perfil”'],w:'Quem envia essa capa avisa o amigo de um erro. As outras não dão motivo.'},
    {k:'s',q:'Gancho forte ou fraco?',c:['Forte','Fraco'],i:[['A peça que derreteu dentro do carro',0],['Dicas de impressão 3D',1],['O custo que quase me deu prejuízo',0],['Tudo sobre impressoras',1]],w:'O gancho forte mostra uma cena ou um erro. O fraco só diz o tema.'},
    {k:'t',q:'“Tudo sobre impressão 3D” é um gancho forte.',a:false,w:'É amplo demais. Escolha um só problema.'},
    {k:'g',q:'Em vez de dizer só o tema, mostre um ___.',a:['erro'],x:['logotipo','catálogo'],w:'Erro, teste ou cena: os três dão vontade de abrir.'}
  ]}],
  missao:{ nome:'Crie sua moeda social', q:[
    ['Qual fato sobre o seu projeto faria alguém dizer “sério?”','Ex.: uma peça impressa segura o peso de uma pessoa.','Pouca gente sabe que ___.'],
    ['Como fica bem na foto quem envia seu post?','Ex.: parece o amigo que entende de filamento.','Quem envia parece alguém que ___.'],
    ['O que você pode mostrar só para quem é do grupo?','Ex.: bastidores da Expo3DBr antes de todo mundo.','Só para o grupo, vou mostrar ___.']]}
},
{ id:'u2', nome:'Gatilhos', cor:'#ffa51f', tom:'#d67c00', fg:'#1c1033', arte:'cafe',
  ideia:'Ligue seu conteúdo a algo que o maker vê sempre.',
  licoes:[
  { id:'u2a', nome:'O que faz lembrar de você', p:[
    {k:'c',t:'O cereal que ganhou da Disney',b:'Nos Estados Unidos, um cereal simples era mais comentado que a Disney. O motivo: as pessoas tomam café da manhã todo dia. Na Disney, vão de vez em quando.',n:'Fale de coisas que o maker vê toda semana. Assim ele se lembra de você toda semana.'},
    {k:'q',q:'O que faz um maker se lembrar de você mais vezes?',o:['Algo que ele vê toda semana','Algo que ele vê uma vez por ano','Um logotipo mais bonito'],w:'Quanto mais a cena se repete, mais ele se lembra.'},
    {k:'c',t:'O que é um gatilho',b:'É uma coisa que faz você se lembrar de outra. Feijão lembra arroz. Sexta-feira lembra descanso.',n:'Na bancada, peça cheia de fios pode lembrar o seu post sobre fios.'},
    {k:'m',q:'Ligue a cena ao post que ela lembra',p:[['Peça cheia de fios','Como tirar os fios'],['Cliente pediu orçamento','Como calcular o preço'],['Peça vai ficar no sol','PLA ou PETG?']]},
    {k:'t',q:'Gatilho é uma cena que faz a pessoa se lembrar do seu conteúdo.',a:true,w:'Isso mesmo: a pessoa vê a cena e se lembra de você.'},
    {k:'g',q:'As pessoas só falam daquilo de que se ___.',a:['lembram'],x:['cansam','esquecem'],w:'Por isso seu post precisa de uma cena que se repita.'}
  ]},
  { id:'u2b', nome:'Pico ou rotina?', p:[
    {k:'c',t:'Dois tipos de conversa',b:'Uma novidade gera muita conversa hoje e some logo. Uma cena da rotina gera pouca conversa por vez, mas por muito tempo.',n:'Vídeo de lançamento dá pico. Dica de primeira camada volta à lembrança a cada impressão. Use os dois.'},
    {k:'s',q:'O post dá pico ou serve sempre?',c:['Dá pico','Serve sempre'],i:[['Abertura da Expo3DBr',0],['Primeira camada que não gruda',1],['Lançamento de uma impressora',0],['Como dar preço a uma peça',1]],w:'Evento e lançamento passam. Problema de bancada volta sempre.'},
    {k:'q',q:'Você quer ser lembrado o ano inteiro. Qual post ajuda mais?',o:['Uma dica para usar em cada impressão','Uma notícia de hoje','Um meme da semana'],w:'O problema volta, e a pessoa se lembra da sua dica.'},
    {k:'c',t:'O chocolate e o café',b:'O Kit Kat vendia cada vez menos. A marca passou a repetir a mesma ideia: café com Kit Kat. Como muita gente toma café todo dia, as vendas voltaram a subir.',n:'Escolha uma cena e repita. Exemplo: “Pediram orçamento? Abra a calculadora.”'},
    {k:'q',q:'Qual frase segue a ideia do café com Kit Kat?',o:['“Pediram orçamento? Faça a conta antes.”','“Somos a melhor página de 3D”','“Siga para mais dicas”'],w:'Ela junta uma cena que se repete com a sua dica.'}
  ]},
  { id:'u2c', nome:'Escolha a cena certa', p:[
    {k:'c',t:'Três perguntas simples',b:'Para saber se a cena é boa, pergunte: acontece muitas vezes? Lembra só o meu assunto? Acontece na hora em que a pessoa precisa de mim?',n:'“Peça soltou da mesa” passa nas três: acontece bastante, é bem específico e a pessoa quer resolver na hora.'},
    {k:'m',q:'Ligue a pergunta ao exemplo bom',p:[['Acontece muito?','Toda semana na bancada'],['Lembra só o meu assunto?','Fios na peça'],['É na hora certa?','Quando a impressão falha']]},
    {k:'q',q:'Você tem um post sobre como dar preço. Qual cena combina?',o:['Um cliente pergunta “quanto custa?”','A impressora faz aniversário','O filamento é azul'],w:'É nessa hora que a pessoa precisa da conta.'},
    {k:'q',q:'Você tem um post sobre peça que solta da mesa. Qual começo é melhor?',o:['“Sua peça soltou da mesa de novo?”','“Hoje vamos falar de adesão”','“Olá, seguidores”'],w:'O começo mostra a cena. Quem já passou por isso se reconhece.'},
    {k:'t',q:'“Verão” é uma cena melhor do que “peça que derreteu no carro”.',a:false,w:'Verão lembra mil coisas. Peça derretida lembra logo a escolha do filamento.'},
    {k:'q',q:'Qual cena é melhor para um post sobre filamento úmido?',o:['O filamento estala ao sair do bico','A segunda-feira','A cor da impressora'],w:'O estalo é um sinal comum de umidade. A pessoa ouve e se lembra do seu post.'}
  ]},
  { id:'u2d', nome:'Pistas da bancada', p:[
    {k:'c',t:'Comece o post pela cena',b:'O dia do maker tem cenas que se repetem: o rolo que acaba, a peça que solta, o suporte que não sai, o cliente que pede preço.',n:'Use este modelo: “[Cena]? [O que fazer].” Exemplo: “Peça cheia de fios? Comece pela temperatura.”'},
    {k:'q',q:'Qual começo usa uma cena da bancada?',o:['“O suporte não sai da peça?”','“Conheça nossa página”','“Post novo no ar”'],w:'Quem está brigando com o suporte para e lê.'},
    {k:'m',q:'Ligue a cena à resposta',p:[['Pediram orçamento?','Faça a conta antes'],['Peça vai para o sol?','Veja PLA ou PETG'],['Vai trocar de impressora?','Compare no Confia Maker']]},
    {k:'s',q:'É uma cena da bancada?',c:['Sim','Não'],i:[['O rolo acabou no meio da peça',0],['Qualidade e confiança',1],['A primeira camada não grudou',0],['Inovação para você',1]],w:'Cena é algo que dá para ver ou filmar. O resto é frase pronta.'},
    {k:'t',q:'Você pode usar a mesma cena em vários posts.',a:true,w:'Repetir ajuda a pessoa a ligar aquela cena a você. Mude só o exemplo.'}
  ]}],
  missao:{ nome:'Plante um gatilho', q:[
    ['Que cenas o seu público vê toda semana?','Ex.: rolo acabando, primeira camada soltando, cliente pedindo preço.','Toda semana ele vê: ___, ___ e ___.'],
    ['Qual delas acontece bem na hora em que ele precisa de você?','Ex.: cliente pedindo preço, porque ele precisa fazer a conta.','A melhor cena é ___, porque nessa hora ele precisa de ___.'],
    ['Junte a cena com o que a pessoa deve fazer.','Ex.: “Pediram orçamento? Faça a conta antes de responder.”','“___? ___.”']]}
},
{ id:'u3', nome:'Emoção', cor:'#ff4d8d', tom:'#cc2463', fg:'#1c1033', arte:'violao',
  ideia:'Quem sente algo forte manda para alguém.',
  licoes:[
  { id:'u3a', nome:'Sentir faz enviar', p:[
    {k:'c',t:'O que as pessoas mais enviam',b:'O autor estudou milhares de reportagens de um jornal. As que causavam espanto, aquele “uau!”, eram mais enviadas. As tristes eram menos enviadas.',n:'Procure o “uau” da sua impressão: o tamanho, o antes e depois ou um detalhe que ninguém espera.'},
    {k:'q',q:'Qual vídeo causa mais “uau”?',o:['Um capacete enorme saindo da mesa','Uma tabela de temperaturas','Um rolo de filamento na caixa'],w:'O tamanho causa espanto na hora, sem explicação.'},
    {k:'t',q:'Um vídeo que causa espanto tem mais chance de ser enviado.',a:true,w:'Foi o que o estudo do jornal mostrou.'},
    {k:'c',t:'Emoção que agita e emoção que acalma',b:'Espanto, riso, empolgação e raiva agitam: dão vontade de fazer algo. Tristeza e calma param a pessoa.',n:'Quer envio? Mire no riso, no espanto ou na empolgação. “Ficou bonitinho” não basta.'},
    {k:'q',q:'Qual reação faz a pessoa enviar o vídeo?',o:['“Kkkk, isso já aconteceu comigo!”','“Legal.”','“Que calmo.”'],w:'O riso agita, e a pessoa já pensa no amigo que passou por isso.'}
  ]},
  { id:'u3b', nome:'Agite, não acalme', p:[
    {k:'c',t:'Satisfeito fica quieto',b:'Quem está só satisfeito não comenta nada. Quem se empolga, ri ou se assusta conta para alguém.',n:'Impressão que virou espaguete faz rir. Peça que quase caiu dá tensão. Os dois rendem vídeo.'},
    {k:'s',q:'Agita ou acalma?',c:['Agita','Acalma'],i:[['A impressão virou espaguete',0],['A peça ficou bonitinha',1],['Faltou filamento nos últimos 5 minutos',0],['Acabamento dentro do esperado',1]],w:'As cenas que agitam têm problema ou surpresa.'},
    {k:'q',q:'Sua impressão de 12 horas falhou. O que fazer?',o:['Gravar e mostrar o que você aprendeu','Esconder a falha','Postar só peças perfeitas'],w:'Quem imprime já passou por isso. A falha faz a pessoa se reconhecer.'},
    {k:'t',q:'“Meu cliente ficou satisfeito” é o bastante para ele indicar você.',a:false,w:'Surpreenda um pouco. Exemplo: mande junto um chaveiro com o nome dele.'},
    {k:'q',q:'Um cliente reclamou em público, com raiva. O que fazer?',o:['Responder logo e resolver','Esperar ele esquecer','Apagar o comentário'],w:'Raiva também se espalha. O músico Dave Carroll teve o violão quebrado em um voo e fez uma música sobre isso. Milhões viram.'}
  ]},
  { id:'u3c', nome:'Pergunte “e daí?”', p:[
    {k:'c',t:'Da peça até o sentimento',b:'Diga o que você fez e pergunte “e daí?” até chegar a uma pessoa. “Imprimi um botão.” E daí? “O rádio voltou a ligar.” E daí? “O avô ouviu a rádio dele de novo.”',n:'Comece o vídeo pela última frase. A configuração vem depois.'},
    {k:'o',q:'Vá da peça até o sentimento',a:['Imprimi uma rodinha','O carrinho voltou a andar','O filho brincou com o carrinho do pai'],w:'O começo do vídeo deve falar da última frase.'},
    {k:'q',q:'Você imprimiu uma peça que conserta um brinquedo antigo. Como começar?',o:['“Esse carrinho era do meu pai”','“Usei camada de 0,2 mm”','“Mais um projeto pronto”'],w:'A primeira frase fala de uma pessoa. O detalhe técnico pode vir depois.'},
    {k:'g',q:'Primeiro mostre a ___. Depois explique a configuração.',a:['pessoa'],x:['temperatura','tabela'],w:'A pessoa prende a atenção. A configuração ajuda quem quer copiar.'},
    {k:'q',q:'Qual frase responde melhor ao “e daí?” de um suporte de celular?',o:['“Agora minha mãe liga por vídeo sem segurar o celular”','“Ele tem 10 centímetros”','“Foi feito em PETG”'],w:'Mostra o que mudou na vida de alguém.'}
  ]},
  { id:'u3d', nome:'Comece bem o Reels', p:[
    {k:'c',t:'Os primeiros segundos decidem',b:'Se o vídeo começa com “fala, pessoal”, muita gente passa. Comece pela tensão, pelo riso ou pela pessoa.',n:'Três começos para copiar: “12 horas de impressão, e aí…”, “Isso era do meu avô” e “Olha a besteira que eu fiz”.'},
    {k:'o',q:'Monte um Reels de falha na ordem',a:['“Olha a besteira que eu fiz”','A peça que falhou','O motivo da falha','Como evitar'],w:'O riso prende, e a dica no fim dá motivo para enviar.'},
    {k:'q',q:'Qual é o melhor começo de Reels?',o:['“12 horas de impressão, e aí…”','“Fala, pessoal, tudo bem?”','“Hoje vou mostrar minhas configurações”'],w:'A pessoa quer saber o que aconteceu. Só use se o vídeo mostrar mesmo.'},
    {k:'s',q:'O começo prende ou não?',c:['Prende','Não prende'],i:[['“Isso era do meu avô”',0],['“Oi, gente, voltei”',1],['“Quase joguei fora”',0],['“Mais um vídeo no canal”',1]],w:'O que prende faz a pessoa perguntar “o que houve?”.'},
    {k:'t',q:'Mostrar uma falha afasta o público.',a:false,w:'Falha gera riso e aproxima. Todo maker já teve uma.'}
  ]}],
  missao:{ nome:'Suba até a emoção', q:[
    ['O que o seu projeto faz? Pergunte “e daí?” até chegar a uma pessoa.','Ex.: imprimo um botão → o rádio liga → o avô ouve a rádio dele.','Eu ___ → isso faz ___ → e a pessoa ___.'],
    ['Que emoção forte combina: riso, espanto, empolgação ou raiva?','Ex.: empolgação de ver um objeto antigo funcionar.','A emoção é ___, porque a pessoa vê ___.'],
    ['Escreva a primeira frase do vídeo com essa emoção.','Ex.: “Esse carrinho era do meu pai.”','“___”']]}
},
{ id:'u4', nome:'Público', cor:'#1f5eff', tom:'#0b3fc4', fg:'#ffffff', arte:'fones',
  ideia:'As pessoas copiam o que veem os outros fazendo.',
  licoes:[
  { id:'u4a', nome:'Ver para copiar', p:[
    {k:'c',t:'Os fones brancos',b:'Quando o iPod saiu, quase todo fone era preto. O dele era branco. Na rua, todo mundo via quantas pessoas usavam, e mais gente queria um.',n:'Mostre a peça na mão de quem usa, e não só na mesa da impressora.'},
    {k:'q',q:'Qual foto faz mais gente querer a peça?',o:['Um cliente usando a peça','A peça sozinha na mesa','A tela do fatiador'],w:'Ver alguém usando mostra que outras pessoas já escolheram aquilo.'},
    {k:'c',t:'Restaurante cheio parece bom',b:'Na dúvida, a gente copia os outros. O livro chama isso de prova social. Mas só dá para copiar o que se vê.',n:'Mostre pessoas de verdade: fotos de clientes, comentários e público nos eventos. Peça autorização antes.'},
    {k:'g',q:'Na dúvida, as pessoas ___ o que os outros fazem.',a:['copiam'],x:['escondem','apagam'],w:'Por isso, mostre gente usando, participando e gostando.'},
    {k:'s',q:'Mostra gente usando?',c:['Sim','Não'],i:[['Foto enviada por um cliente',0],['Desenho da peça no computador',1],['Público cheio na Expo3DBr',0],['Lista de medidas',1]],w:'Desenho e medidas também ajudam, mas não mostram outras pessoas.'},
    {k:'t',q:'Foto de cliente usando a peça ajuda a vender.',a:true,w:'Quem está em dúvida vê que outra pessoa já comprou e usou.'}
  ]},
  { id:'u4b', nome:'A peça faz propaganda', p:[
    {k:'c',t:'O e-mail que se divulgava',b:'Cada mensagem do Hotmail terminava com um convite para criar uma conta. Quem recebia via que o amigo usava. Assim o serviço cresceu rápido.',n:'Faça cada peça levar seu nome. Pode ser uma marca pequena embaixo ou um cartão com QR code.'},
    {k:'q',q:'Como fazer cada peça vendida trazer gente nova?',o:['Colocar seu @ em um lugar discreto','Vender sem nenhuma identificação','Mandar dez mensagens ao cliente'],w:'Quando alguém perguntar “onde comprou?”, a resposta estará na peça.'},
    {k:'c',t:'Deixe algo que fica',b:'Pulseira, sacola e adesivo continuam aparecendo depois do uso. São lembranças que outras pessoas veem.',n:'Na Expo3DBr, um chaveiro impresso na mochila mostra o evento por meses.'},
    {k:'s',q:'Os outros continuam vendo depois?',c:['Sim','Não'],i:[['Chaveiro na mochila',0],['E-mail de agradecimento',1],['Adesivo no notebook',0],['Conversa por telefone',1]],w:'Escolha brindes que a pessoa use à vista dos outros.'},
    {k:'q',q:'Qual brinde faz mais gente perguntar sobre você?',o:['Um chaveiro curioso com seu @','Um papel com seus preços','Um arquivo por e-mail'],w:'O chaveiro sai de casa com a pessoa e chama atenção.'}
  ]},
  { id:'u4c', nome:'Cuidado com o que você mostra', p:[
    {k:'c',t:'A placa que aumentou o roubo',b:'Um parque pôs uma placa: “muita gente leva madeira daqui”. O roubo aumentou, porque a placa mostrou que levar era normal.',n:'Não escreva “quase ninguém comenta aqui”. A pessoa entende que o normal é não comentar.'},
    {k:'q',q:'Você quer mais fotos de seguidores. O que escrever?',o:['“Olha o que vocês imprimiram esta semana”','“Quase ninguém manda foto”','“Só três pessoas participaram”'],w:'A primeira mostra gente participando. As outras mostram que ninguém participa.'},
    {k:'q',q:'Você quer que o cliente avalie a compra. O que escrever?',o:['“Veja o que outros clientes contaram”','“Ninguém avalia, ajude!”','“Pare de ignorar esta mensagem”'],w:'Mostre o que você quer que a pessoa faça.'},
    {k:'t',q:'Reclamar que ninguém comenta faz mais gente comentar.',a:false,w:'Acontece o contrário: você mostra que o normal é ficar quieto.'},
    {k:'c',t:'Mostre o exemplo bom',b:'Em vez de reclamar, destaque quem já faz o que você quer. As outras pessoas seguem.',n:'Responda bem a um comentário e mostre nos Stories. Mais gente vai comentar.'},
    {k:'g',q:'Mostre quem já ___, em vez de reclamar de quem não faz.',a:['participa'],x:['reclama','esquece'],w:'Um exemplo bom vale mais que dez pedidos.'}
  ]},
  { id:'u4d', nome:'A peça que se apresenta', p:[
    {k:'c',t:'A peça escondida precisa de ajuda',b:'Um organizador fica dentro da gaveta. Um suporte fica atrás da mesa. Ninguém vê, e ninguém pergunta.',n:'Faça um vídeo de antes e depois ou peça uma foto ao cliente. É assim que a peça aparece.'},
    {k:'s',q:'A peça fica à vista ou escondida?',c:['À vista','Escondida'],i:[['Chaveiro na mochila',0],['Engrenagem dentro da máquina',1],['Vaso na sala',0],['Organizador na gaveta',1]],w:'A que fica escondida precisa de foto ou vídeo.'},
    {k:'q',q:'Seu produto fica dentro da gaveta. Como mostrar?',o:['Vídeo da gaveta antes e depois','Foto da gaveta fechada','Só uma lista de medidas'],w:'O antes e depois mostra na hora para que a peça serve.'},
    {k:'q',q:'Como fazer o cliente mandar uma foto da peça?',o:['Mandar um cartão: “Poste e marque a gente”','Esperar ele lembrar sozinho','Reclamar que ninguém manda'],w:'Um pedido simples, na hora em que ele abre o pacote, ajuda bastante.'},
    {k:'g',q:'Se a peça fica escondida, mostre em um ___.',a:['vídeo'],x:['orçamento','cadastro'],w:'Antes e depois é o formato mais fácil para começar.'}
  ]}],
  missao:{ nome:'Torne visível', q:[
    ['Hoje, dá para ver que alguém usa o seu projeto? Como?','Ex.: não. A peça fica dentro da gaveta.','Hoje as pessoas ___ ver, porque ___.'],
    ['O que pode continuar à vista depois do uso?','Ex.: um chaveiro impresso com o nosso @.','Vou deixar ___ com ___.'],
    ['Que prova real você já tem de que as pessoas usam?','Ex.: fotos de peças enviadas por seguidores, com autorização.','Já tenho ___. Vou mostrar em ___.']]}
},
{ id:'u5', nome:'Valor prático', cor:'#b9e82f', tom:'#86b300', fg:'#1c1033', arte:'milho',
  ideia:'Dica útil é enviada porque ajudar faz bem.',
  licoes:[
  { id:'u5a', nome:'Dica que vira envio', p:[
    {k:'c',t:'O vídeo do milho',b:'Um senhor de mais de 80 anos gravou um truque para limpar milho sem deixar fiapos. O vídeo era simples e teve milhões de visualizações. As pessoas enviavam para ajudar alguém.',n:'Você não precisa de vídeo caro. Precisa resolver um problema chato de quem imprime.'},
    {k:'q',q:'Por que as pessoas enviavam o vídeo do milho?',o:['Para ajudar alguém','Para ganhar dinheiro','Porque era bem produzido'],w:'Uma dica útil funciona como um pequeno presente.'},
    {k:'t',q:'Uma dica só para quem tem impressora pode ser muito enviada.',a:true,w:'Quem lê pensa logo naquele amigo que imprime. Conteúdo para todo mundo não lembra ninguém.'},
    {k:'c',t:'Uma dica por post',b:'Uma dica curta, com um só assunto, é fácil de entender e de enviar.',n:'Modelo de título: “[Número] causas de [problema]”. Exemplo: “3 causas de peça torta”.'},
    {k:'q',q:'Qual título é mais fácil de enviar para um amigo?',o:['“3 causas de peça torta”','“Tudo sobre impressão 3D”','“Reflexões sobre qualidade”'],w:'Você já sabe para quem mandar: o amigo que reclamou de peça torta.'},
    {k:'g',q:'Cada post deve resolver um só ___.',a:['problema'],x:['cliente','mês'],w:'Se há três problemas, faça três posts.'}
  ]},
  { id:'u5b', nome:'Como o preço parece bom', p:[
    {k:'c',t:'O preço sempre é comparado',b:'Uma pessoa vê “R$ 80” e pensa: é caro ou barato? Ela precisa de algo para comparar. O livro chama isso de referência.',n:'Ajude na comparação certa. Exemplo: “A máquina nova custa muito mais que a peça que a conserta”.'},
    {k:'q',q:'O cliente achou cara a peça de conserto. Qual resposta ajuda mais?',o:['Comparar com o preço de um aparelho novo','Dizer que o filamento é bom','Dar desconto logo de cara'],w:'Perto do aparelho novo, a peça parece barata. Use preços reais.'},
    {k:'c',t:'R$ 10 nem sempre parecem iguais',b:'R$ 10 a menos em uma peça de R$ 35 parece muito. R$ 10 a menos em uma impressora de R$ 3.000 parece nada.',n:'Em produto barato, um desconto pequeno já aparece. Em produto caro, vale mais oferecer um brinde ou ajuda.'},
    {k:'q',q:'Onde um desconto de R$ 10 chama mais atenção?',o:['Em um chaveiro de R$ 35','Em um curso de R$ 500','Em uma impressora de R$ 3.000'],w:'Quanto menor o preço, maior parece o desconto.'},
    {k:'t',q:'Vale subir o preço antes só para mostrar um desconto maior.',a:false,w:'Isso é propaganda enganosa. O Confia Maker existe justamente para mostrar se o preço caiu mesmo.'}
  ]},
  { id:'u5c', nome:'Desconto em % ou em R$?', p:[
    {k:'c',t:'A regra dos 100',b:'O produto custa menos de R$ 100? Mostre o desconto em %. Custa mais de R$ 100? Mostre em reais. Assim você sempre usa o número que parece maior.',n:'Chaveiro de R$ 20: “25% de desconto”. Impressora de R$ 2.000: “R$ 200 de desconto”.'},
    {k:'s',q:'Mostre o desconto em % ou em R$?',c:['Em %','Em R$'],i:[['Chaveiro de R$ 15',0],['Impressora de R$ 2.500',1],['Vaso de R$ 60',0],['Curso de R$ 400',1]],w:'Menos de 100, use %. Mais de 100, use reais.'},
    {k:'q',q:'Uma peça de R$ 80 está com R$ 20 de desconto. O que escrever?',o:['25% de desconto','R$ 20 de desconto'],w:'A peça custa menos de 100, então use %. O 25 parece maior que o 20.'},
    {k:'q',q:'Uma impressora de R$ 2.000 está com 10% de desconto. O que escrever?',o:['R$ 200 de desconto','10% de desconto'],w:'Ela custa mais de 100, então use reais. O 200 parece maior que o 10.'},
    {k:'t',q:'Dizer “só até domingo” ajuda a vender, se for verdade.',a:true,w:'O prazo faz a pessoa decidir. Se for mentira, você perde a confiança.'},
    {k:'g',q:'Produto de menos de R$ 100: mostre o desconto em ___.',a:['%'],x:['reais','segredo'],w:'E, acima de R$ 100, em reais.'}
  ]},
  { id:'u5d', nome:'O caso PLA ou PETG', p:[
    {k:'c',t:'O nosso post mais enviado da leva',b:'Publicamos três carrosséis: “PLA ou PETG”, velocidade e fios na peça. Os três tiveram curtidas parecidas. Mas “PLA ou PETG” foi muito mais enviado e chegou a muito mais gente.',n:'Quando quiser alcance, faça um post “X ou Y” com uma regra simples.'},
    {k:'q',q:'Por que “PLA ou PETG” pode ter sido mais enviado?',o:['Ajuda em uma escolha comum','Tinha mais termos técnicos','Falava de uma marca famosa'],w:'Muita gente tem essa dúvida. Foram só três posts, então vale continuar testando.'},
    {k:'q',q:'Qual frase coloca um amigo na cabeça do leitor?',o:['“Manda pra aquele amigo que imprime tudo em PLA”','“Compartilhe com todos”','“O que você achou?”'],w:'Com uma pessoa clara na cabeça, fica fácil enviar.'},
    {k:'s',q:'A pessoa tende a enviar ou a salvar?',c:['Enviar','Salvar'],i:[['PETG ou ABS?',0],['Tabela com sete ajustes',1],['Imprimir ou comprar pronto?',0],['Passo a passo de calibração',1]],w:'Escolha simples lembra um amigo. Aula longa a pessoa guarda para depois.'},
    {k:'t',q:'Um post muito salvo e pouco enviado foi um fracasso.',a:false,w:'Ele ajuda quem já segue você. Só não espere dele muito alcance.'},
    {k:'o',q:'Monte um carrossel “X ou Y” na ordem',a:['O problema: “sua peça derreteu?”','A escolha: PLA ou PETG','A regra: vai pegar sol? PETG','O pedido: “manda pra aquele amigo…”'],w:'Copie essa ordem no próximo carrossel. Só mude o assunto.'}
  ]}],
  missao:{ nome:'Embale algo útil', q:[
    ['Que problema chato você sabe resolver em um minuto?','Ex.: descobrir quanto custa de verdade uma impressão.','Eu sei resolver: ___.'],
    ['Quem é a pessoa que receberia essa dica?','Ex.: o amigo que comprou a primeira impressora este mês.','O amigo que ___.'],
    ['Escreva o título e três pontos.','Ex.: “3 custos que você esquece”: energia, falhas e desgaste.','Título: “3 ___”. Pontos: 1) ___ 2) ___ 3) ___']]}
},
{ id:'u6', nome:'Histórias', cor:'#12cdb8', tom:'#07998a', fg:'#1c1033', arte:'cavalo',
  ideia:'Conte uma história que não funciona sem você.',
  licoes:[
  { id:'u6a', nome:'História vende sem parecer venda', p:[
    {k:'c',t:'O cavalo de Troia',b:'Os gregos esconderam soldados em um cavalo de madeira, e o inimigo abriu o portão. A história faz igual: a pessoa quer ouvir, e sua mensagem vai junto.',n:'Em vez de dizer “fazemos peças sob medida”, conte como uma peça salvou a cafeteira de alguém.'},
    {k:'m',q:'No vídeo da cafeteira, o que é cada parte?',p:[['A cafeteira que parou','O problema'],['A peça impressa','A solução'],['O café saindo de novo','O final']]},
    {k:'q',q:'Qual frase é uma história?',o:['“A cafeteira parou, e uma peça de plástico resolveu”','“Fazemos peças sob medida”','“Qualidade e bom preço”'],w:'Nela acontece alguma coisa. As outras são só propaganda.'},
    {k:'t',q:'Toda boa história de conserto começa com um problema.',a:true,w:'Sem problema, ninguém quer saber o final.'},
    {k:'o',q:'Monte a história na ordem',a:['Um objeto quebrou','Não existe a peça para comprar','Você imprimiu a peça','O objeto voltou a funcionar'],w:'Use essa ordem em qualquer vídeo de conserto.'}
  ]},
  { id:'u6b', nome:'Viral que não ajuda', p:[
    {k:'c',t:'O homem de tutu',b:'Um homem de saia de balé pulou na piscina das Olimpíadas com o nome de um site no corpo. Todos comentaram o pulo. Quase ninguém se lembrou do site.',n:'Dança da moda ao lado da impressora pode ter muitas visualizações, mas ninguém se lembra do que você faz.'},
    {k:'q',q:'Qual vídeo faz a pessoa se lembrar de que você imprime em 3D?',o:['Uma peça impressa conserta um brinquedo','Uma dança perto da impressora','Um sorteio de celular'],w:'No primeiro, a impressão 3D faz parte do que acontece.'},
    {k:'c',t:'Visualização não é o objetivo',b:'Uma marca de água fez um vídeo com bebês de patins. Milhões viram, mas as vendas caíram. O vídeo não tinha ligação com a água.',n:'Escolha o objetivo antes: envio, seguidor novo, visita ao Confia Maker ou pedido de orçamento.'},
    {k:'t',q:'Muitas visualizações sempre trazem clientes.',a:false,w:'Só trazem se o vídeo tiver ligação com o que você vende.'},
    {k:'s',q:'A impressão 3D faz parte da história?',c:['Faz parte','Não faz'],i:[['A peça impressa faz o rádio tocar',0],['Meme com seu logotipo no fim',1],['Teste para ver se o gancho aguenta',0],['Sorteio de celular',1]],w:'Tire a impressão 3D da história. Se nada muda, ela não fazia parte.'}
  ]},
  { id:'u6c', nome:'O teste do “sem mim”', p:[
    {k:'c',t:'As pessoas esquecem os detalhes',b:'Quando uma história passa de boca em boca, os detalhes somem. Só fica o principal. Se você for um detalhe, também some.',n:'Conte a história sem citar a impressão 3D. Se ela ainda funciona, mude o roteiro.'},
    {k:'q',q:'O que a pessoa ainda vai lembrar uma semana depois?',o:['A peça impressa salvou a cafeteira','A temperatura do bico','O nome do arquivo'],w:'Fica o principal: o problema e o que resolveu.'},
    {k:'g',q:'Se a história funciona sem você, mude o ___.',a:['roteiro'],x:['filamento','horário'],w:'Coloque a peça na hora em que o problema se resolve.'},
    {k:'q',q:'Qual história só funciona com impressão 3D?',o:['Ninguém vendia o botão, então eu imprimi','Fui à praia no domingo','Meu gato dormiu na bancada'],w:'Sem a impressão, o botão não existe e a história não tem final.'},
    {k:'o',q:'Do que a pessoa esquece primeiro até o que ela mais lembra',a:['A temperatura do bico','O nome do cliente','A peça que resolveu o problema'],w:'Ponha você e a impressão 3D na parte que ela mais lembra: a solução.'}
  ]},
  { id:'u6d', nome:'Seu roteiro de Reels', p:[
    {k:'c',t:'Quatro cenas e pronto',b:'Cena 1: o problema. Cena 2: a tentativa que não deu certo. Cena 3: a peça sendo feita. Cena 4: tudo funcionando.',n:'O mesmo roteiro serve para o Confia Maker: a pessoa quase compra, confere o preço, vê que não caiu e decide melhor.'},
    {k:'s',q:'É o problema ou a solução?',c:['Problema','Solução'],i:[['O botão do rádio quebrou',0],['A peça nova encaixou',1],['Ninguém vende a peça',0],['O rádio voltou a tocar',1]],w:'Comece pelo problema e termine pela solução.'},
    {k:'q',q:'Qual vídeo divulga melhor o Confia Maker?',o:['A pessoa ia comprar, conferiu o preço e mudou de ideia','Uma lista com todas as funções','Um meme com o logotipo no fim'],w:'O site muda o que acontece na história. Use um caso real.'},
    {k:'o',q:'Monte as quatro cenas na ordem',a:['O rádio do avô não liga','Ninguém vende o botão','O botão é modelado e impresso','O avô liga o rádio'],w:'Troque o rádio pelo seu próximo conserto e grave.'},
    {k:'t',q:'Em um vídeo patrocinado, basta mostrar o logotipo no fim.',a:false,w:'Mostre o produto resolvendo algo no vídeo. E avise que é publicidade.'}
  ]}],
  missao:{ nome:'Construa seu cavalo', q:[
    ['Que história real mostra o seu projeto resolvendo algo?','Ex.: um seguidor consertou o rádio do avô.','___ tinha um problema com ___, e eu ajudei com ___.'],
    ['Conte em três frases: problema, solução e final.','Ex.: O botão quebrou. Imprimimos um igual. O rádio tocou.','O problema: ___. A solução: ___. O final: ___.'],
    ['Conte sem citar o seu projeto. O que falta na história?','Ex.: sem a peça impressa, o rádio não volta a tocar.','Sem ___, a história não teria ___.']]}
},
{ id:'u7', nome:'Mão na massa', cor:'#1c1033', tom:'#000000', fg:'#ffffff', arte:'foguete',
  ideia:'Junte tudo e saia com um post pronto.',
  licoes:[
  { id:'u7a', nome:'Qual motivo usar?', p:[
    {k:'c',t:'Escolha pelo objetivo',b:'Você já conhece os seis motivos. Agora é escolher um para cada post.',n:'Tem uma dica? Valor prático. Um teste incrível? Moeda social. Um conserto com significado? História e emoção.'},
    {k:'q',q:'“3 causas de peça torta.” Qual motivo esse post usa?',o:['Valor prático','Emoção','Público'],w:'É útil: ajuda quem está com esse problema.'},
    {k:'q',q:'“Pouca gente sabe disto sobre o PLA.” Qual motivo esse post usa?',o:['Moeda social','Público','Emoção'],w:'Quem envia parece saber algo que os outros não sabem.'},
    {k:'m',q:'Ligue o post ao motivo',p:[['“Pediram orçamento?”','Gatilho'],['Fotos de clientes usando','Público'],['A peça salvou a cafeteira','História'],['Impressão virou espaguete','Emoção']]},
    {k:'q',q:'Seu post foi bem em um dia e depois todos esqueceram. O que faltou?',o:['Ligar a algo da rotina do maker','Usar mais hashtags','Ter um texto maior'],w:'É o gatilho: uma cena que se repete traz a lembrança de volta.'}
  ]},
  { id:'u7b', nome:'Poste, meça e repita', p:[
    {k:'c',t:'Teste um pouco por vez',b:'Nenhuma regra garante que um post vai estourar. O que funciona é testar, olhar os números e repetir o que deu certo.',n:'Olhe quantas pessoas enviaram o post para cada 100 que viram. Compare com os seus últimos posts.'},
    {k:'q',q:'Qual número mostra melhor que o post está se espalhando?',o:['Envios','Curtidas','Hashtags usadas'],w:'Cada envio leva o post a uma pessoa nova.'},
    {k:'s',q:'Verdade ou mito?',c:['Verdade','Mito'],i:[['Peça simples pode virar assunto',0],['Só famoso consegue crescer',1],['Falha de impressão pode render vídeo',0],['Viralizar é só sorte',1]],w:'Dá para aumentar as chances com o que você aprendeu.'},
    {k:'t',q:'Seguir as dicas garante que o post viralize.',a:false,w:'Aumenta a chance, mas não garante. Por isso você testa e mede.'},
    {k:'o',q:'Monte seu teste na ordem',a:['Escolha um motivo','Escreva o gancho','Publique','Veja quantos enviaram','Repita o que deu certo'],w:'Faça isso a cada post e você vai descobrir o que o seu público gosta.'}
  ]},
  { id:'u7c', nome:'Desafio final', sorteio:12, p:[] }],
  missao:{ nome:'Plano de sete dias', q:[
    ['Quais dois motivos você vai testar primeiro? Por quê?','Ex.: valor prático e gatilho, porque já tenho as dicas.','Vou testar ___ e ___, porque ___.'],
    ['O que você vai publicar em sete dias?','Ex.: um carrossel “X ou Y” e um Reels de conserto.','Vou publicar ___ e ___.'],
    ['Que número vai mostrar se funcionou?','Ex.: quantas pessoas enviaram, comparado com os últimos posts.','Vou olhar ___ e comparar com ___.'],
    ['Escreva o post: gancho, regra simples e “manda pra aquele amigo que…”.','Ex.: “PLA ou PETG?” Vai pegar sol? PETG. Manda pra aquele amigo que imprime tudo em PLA.','“___ ou ___?” Se ___, use ___. Manda pra aquele amigo que ___.']]}
}];
