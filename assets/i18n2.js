/* Textos da landing (conceito 2). Soma-se a i18n.js, que guarda lista de espera, convites, perguntas e rodapé. */
(function () {
  var T = window.FK_I18N = window.FK_I18N || {};
  var add = function (k, pt, en, es) { T[k] = { pt: pt, en: en, es: es }; };

  add('nav.app', 'O APP', 'THE APP', 'LA APP');
  add('nav.paths', 'ROTEIROS', 'PATHS', 'RUTAS');
  add('nav.screens', 'TELAS', 'SCREENS', 'PANTALLAS');
  add('nav.bot', 'BOT', 'BOT', 'BOT');
  add('nav.play', 'JOGAR', 'PLAY', 'JUGAR');
  add('nav.cta', 'LISTA DE ESPERA', 'WAITLIST', 'LISTA DE ESPERA');

  add('h.kicker', 'APP DE LEITURA · iOS · ANDROID · WEB', 'READING APP · iOS · ANDROID · WEB', 'APP DE LECTURA · iOS · ANDROID · WEB');
  add('h.title', 'Toda a sua leitura num app só.', 'All your reading in one app.', 'Toda tu lectura en una sola app.');
  add('h.sub', 'Estante, roteiros, metas, mapa-múndi, mural de citações e conquistas. Registre pelo app ou por uma mensagem no Telegram e acompanhe tudo com números de verdade. Quer mais? Ligue o bichinho.',
    'Shelf, reading paths, goals, a world map, a quote wall and achievements. Log from the app or with a Telegram message, and follow it all with real numbers. Want more? Turn on the pet.',
    'Estante, rutas, metas, mapamundi, mural de citas y logros. Registra desde la app o con un mensaje en Telegram y sigue todo con números de verdad. ¿Quieres más? Enciende la mascota.');
  add('h.cta', 'ENTRAR NA LISTA', 'JOIN THE WAITLIST', 'UNIRME A LA LISTA');
  add('h.play', 'JOGAR COM O BICHINHO', 'PLAY WITH THE PET', 'JUGAR CON LA MASCOTA');
  add('h.note', 'Ainda fechado: a primeira fase é por convite, para família e amigos.', 'Not open yet: the first phase is invite-only, for family and friends.', 'Todavía cerrado: la primera fase es por invitación, para familia y amigos.');
  add('marquee', 'ESTANTE ✦ ROTEIROS ✦ CARTUCHOS ✦ METAS ✦ PREVISÃO DE TÉRMINO ✦ MAPA-MÚNDI ✦ PASSAPORTE ✦ MURAL DE CITAÇÕES ✦ NOTAS POR VOZ ✦ CONQUISTAS ✦ BICHINHO VIRTUAL ✦',
    'SHELF ✦ PATHS ✦ CARTRIDGES ✦ GOALS ✦ FINISH FORECAST ✦ WORLD MAP ✦ PASSPORT ✦ QUOTE WALL ✦ VOICE NOTES ✦ ACHIEVEMENTS ✦ VIRTUAL PET ✦',
    'ESTANTE ✦ RUTAS ✦ CARTUCHOS ✦ METAS ✦ PREVISIÓN DE TÉRMINO ✦ MAPAMUNDI ✦ PASAPORTE ✦ MURAL DE CITAS ✦ NOTAS DE VOZ ✦ LOGROS ✦ MASCOTA VIRTUAL ✦');

  add('r.kicker', 'O CORAÇÃO DO FLIPKIN', 'THE HEART OF FLIPKIN', 'EL CORAZÓN DE FLIPKIN');
  add('r.title', 'Do roteiro ao cartucho', 'From reading path to cartridge', 'De la ruta al cartucho');
  add('r.body', 'Todo roteiro de leitura que você cria vira um cartucho: um bichinho que nasce com a trilha, cresce com ela e, no fim, vira troféu da sua estante.',
    'Every reading path you create becomes a cartridge: a pet born with the path, growing along with it, and in the end a trophy for your shelf.',
    'Cada ruta de lectura que creas se vuelve un cartucho: una mascota que nace con la ruta, crece con ella y, al final, es un trofeo de tu estante.');
  add('r.s1k', 'PASSO 1', 'STEP 1', 'PASO 1');
  add('r.s1t', 'Monte o roteiro', 'Build your path', 'Arma la ruta');
  add('r.s1d', 'Escolha livros da estante, defina o prazo e divida em seções. O app calcula o ritmo que você precisa.', 'Pick books from your shelf, set a deadline and split it into sections. The app works out the pace you need.', 'Elige libros de la estante, define el plazo y divídela en secciones. La app calcula el ritmo que necesitas.');
  add('r.s2k', 'PASSO 2', 'STEP 2', 'PASO 2');
  add('r.s2t', 'Ganhe um cartucho', 'Get a cartridge', 'Recibe un cartucho');
  add('r.s2d', 'Cada roteiro choca um ovo, de uma espécie sorteada entre 20. Ele cresce a cada página do roteiro.', 'Each path hatches an egg of a species drawn from 20. It grows with every page of the path.', 'Cada ruta hace nacer un huevo de una especie sorteada entre 20. Crece con cada página de la ruta.');
  add('r.s3k', 'PASSO 3', 'STEP 3', 'PASO 3');
  add('r.s3t', 'Termine e guarde', 'Finish and keep it', 'Termina y guárdalo');
  add('r.s3d', 'No fim, o cartucho vira edição especial: nome, datas, citação favorita e seus números. Dá para presentear.', 'At the end the cartridge becomes a special edition: name, dates, favorite quote and your numbers. You can give it as a gift.', 'Al final el cartucho se vuelve edición especial: nombre, fechas, cita favorita y tus números. Se puede regalar.');
  add('c.k1', 'VAZIO', 'EMPTY', 'VACÍO');
  add('c.d1', 'Roteiro montado, rótulo lacrado com a silhueta do pet. Abre no primeiro livro.', 'Path ready, label sealed with the pet’s silhouette. Opens on the first book.', 'Ruta lista, etiqueta sellada con la silueta de la mascota. Se abre en el primer libro.');
  add('c.k2', 'EM ANDAMENTO', 'IN PROGRESS', 'EN CURSO');
  add('c.d2', 'O pet aparece e os selos dos países vão sendo carimbados.', 'The pet appears and country stamps fill in as you read.', 'Aparece la mascota y se van sellando los países.');
  add('c.k3', 'EDIÇÃO ESPECIAL', 'SPECIAL EDITION', 'EDICIÓN ESPECIAL');
  add('c.d3', 'Moldura dourada, data, assinatura, citação favorita e os números finais.', 'Gold frame, date, signature, favorite quote and the final numbers.', 'Marco dorado, fecha, firma, cita favorita y los números finales.');
  add('alt.c1', 'Cartucho vazio, com rótulo lacrado de listras anos 80', 'Empty cartridge with a sealed 80s-striped label', 'Cartucho vacío con etiqueta sellada de rayas ochenteras');
  add('alt.c2', 'Cartucho em andamento, com pôr do sol retrô, a lagarta e selos de países', 'Cartridge in progress, with a retro sunset, the caterpillar and country stamps', 'Cartucho en curso, con atardecer retro, la oruga y sellos de países');
  add('alt.c3', 'Cartucho de edição especial, dourado, com o sapo leitor e a citação favorita', 'Gold special-edition cartridge with the reading toad and the favorite quote', 'Cartucho de edición especial, dorado, con el sapo lector y la cita favorita');
  add('alt.new', 'Tela de novo roteiro: nome, prazo, livros da estante e o botão para criar roteiro e cartucho', 'New path screen: name, deadline, books from the shelf and the button to create path and cartridge', 'Pantalla de nueva ruta: nombre, plazo, libros de la estante y el botón para crear ruta y cartucho');

  add('f.kicker', 'TUDO O QUE O APP VAI FAZER', 'EVERYTHING THE APP WILL DO', 'TODO LO QUE HARÁ LA APP');
  add('f.title', 'Um console de leitura, sem planilha nenhuma', 'A reading console, no spreadsheet at all', 'Una consola de lectura, sin ninguna planilla');
  add('f.body', 'Do primeiro livro da fila à última página do roteiro: o FlipKin guarda, calcula e mostra. Você só lê.', 'From the first book in line to the last page of the path: FlipKin stores, calculates and shows it. You just read.', 'Del primer libro en cola a la última página de la ruta: FlipKin guarda, calcula y muestra. Tú solo lees.');
  var feats = [
    ['Estante', 'Todos os seus livros com capa: lidos, lendo, na fila e abandonados.', 'Shelf', 'All your books with covers: read, reading, up next and dropped.', 'Estante', 'Todos tus libros con portada: leídos, leyendo, en cola y abandonados.'],
    ['Roteiros', 'Trilhas de leitura com seções, ordem e prazo. Cada roteiro ganha um cartucho.', 'Reading paths', 'Paths with sections, order and a deadline. Each path gets a cartridge.', 'Rutas', 'Rutas con secciones, orden y plazo. Cada ruta recibe un cartucho.'],
    ['Previsão de término', 'Pelo seu ritmo real, ele diz quando você acaba cada livro e o roteiro.', 'Finish forecast', 'From your real pace, it tells you when you’ll finish each book and the path.', 'Previsión de término', 'Con tu ritmo real, te dice cuándo terminas cada libro y la ruta.'],
    ['Metas e ritmo', 'Páginas por dia, sequência, recordes e quanto falta para a meta.', 'Goals and pace', 'Pages per day, streaks, records and how far you are from the goal.', 'Metas y ritmo', 'Páginas por día, rachas, récords y cuánto falta para la meta.'],
    ['Mapa-múndi', 'Os países por onde suas histórias passam, pintados no mapa.', 'World map', 'The countries your stories pass through, painted on the map.', 'Mapamundi', 'Los países por donde pasan tus historias, pintados en el mapa.'],
    ['Passaporte', 'Um carimbo para cada país lido, e os séculos que você visitou.', 'Passport', 'A stamp for every country you read, and the centuries you visited.', 'Pasaporte', 'Un sello por cada país leído, y los siglos que visitaste.'],
    ['Mural de citações', 'Fotografe um trecho do Kindle ou do papel e ele vira um cartão.', 'Quote wall', 'Snap a passage from your Kindle or a page and it becomes a card.', 'Mural de citas', 'Fotografía un pasaje del Kindle o del papel y se vuelve una tarjeta.'],
    ['Notas por voz', 'Fale o que pensou; o texto vai limpo para o livro certo.', 'Voice notes', 'Say what you thought; the clean text goes to the right book.', 'Notas de voz', 'Di lo que pensaste; el texto va limpio al libro correcto.'],
    ['Conquistas', 'Quase 50 conquistas de ritmo, constância e volume. Algumas secretas.', 'Achievements', 'Nearly 50 achievements for pace, consistency and volume. Some are secret.', 'Logros', 'Casi 50 logros de ritmo, constancia y volumen. Algunos secretos.'],
    ['Ler junto', 'Compartilhe roteiros, copie o de um amigo e leiam no mesmo ritmo.', 'Read together', 'Share paths, copy a friend’s and read at the same pace.', 'Leer juntos', 'Comparte rutas, copia la de un amigo y lean al mismo ritmo.'],
    ['Importar', 'Traga sua estante do Goodreads e comece de onde parou.', 'Import', 'Bring your Goodreads shelf and pick up where you left off.', 'Importar', 'Trae tu estante de Goodreads y sigue donde lo dejaste.'],
    ['Bichinho virtual', 'Opcional: um pet de pontos que come as páginas que você lê.', 'Virtual pet', 'Optional: a pixel pet that eats the pages you read.', 'Mascota virtual', 'Opcional: una mascota de píxeles que come las páginas que lees.']
  ];
  feats.forEach(function (f, i) { add('f' + i + 't', f[0], f[2], f[4]); add('f' + i + 'd', f[1], f[3], f[5]); });

  add('s.kicker', 'POR DENTRO DO APP', 'INSIDE THE APP', 'DENTRO DE LA APP');
  add('s.title', 'Cada tela, uma parte da sua leitura', 'Every screen, a piece of your reading', 'Cada pantalla, una parte de tu lectura');
  var scr = [
    ['ESTANTE', 'Capas, status e filtros. O que você leu, lê e vai ler.', 'SHELF', 'Covers, status and filters. What you read, are reading and will read.', 'ESTANTE', 'Portadas, estados y filtros. Lo que leíste, lees y vas a leer.'],
    ['ROTEIRO', 'Seções, ordem e previsão de cada livro até o fim da trilha.', 'PATH', 'Sections, order and a forecast for every book to the end.', 'RUTA', 'Secciones, orden y previsión de cada libro hasta el final.'],
    ['MAPA-MÚNDI', 'Países, continentes, séculos e o passaporte carimbado.', 'WORLD MAP', 'Countries, continents, centuries and a stamped passport.', 'MAPAMUNDI', 'Países, continentes, siglos y el pasaporte sellado.'],
    ['MURAL', 'Suas citações favoritas, em cartões, de cada livro.', 'QUOTE WALL', 'Your favorite quotes from each book, on cards.', 'MURAL', 'Tus citas favoritas de cada libro, en tarjetas.'],
    ['CONQUISTAS', 'Ritmo, constância e volume. Cada medalha com a data.', 'ACHIEVEMENTS', 'Pace, consistency and volume. Each medal with its date.', 'LOGROS', 'Ritmo, constancia y volumen. Cada medalla con su fecha.'],
    ['PAINEL', 'Ritmo, sequência, meta e a semana em barras.', 'DASHBOARD', 'Pace, streak, goal and your week in bars.', 'PANEL', 'Ritmo, racha, meta y la semana en barras.']
  ];
  scr.forEach(function (f, i) { add('s' + i + 'k', f[0], f[2], f[4]); add('s' + i + 'd', f[1], f[3], f[5]); });
  add('alt.s0', 'Tela da estante com capas e status', 'Shelf screen with covers and status', 'Pantalla de la estante con portadas y estados');
  add('alt.s1', 'Tela do roteiro com seções e previsões', 'Path screen with sections and forecasts', 'Pantalla de la ruta con secciones y previsiones');
  add('alt.s2', 'Tela do mapa-múndi com países lidos e passaporte', 'World map screen with countries read and the passport', 'Pantalla del mapamundi con países leídos y pasaporte');
  add('alt.s3', 'Mural de citações em cartões', 'Quote wall with cards', 'Mural de citas en tarjetas');
  add('alt.s4', 'Tela de conquistas com medalhas em pixel', 'Achievements screen with pixel medals', 'Pantalla de logros con medallas en píxeles');
  add('alt.s5', 'Painel com progresso, ritmo, sequência e semana', 'Dashboard with progress, pace, streak and week', 'Panel con progreso, ritmo, racha y semana');

  add('b.kicker', 'E TEM UM BOT NO TELEGRAM', 'AND THERE’S A TELEGRAM BOT', 'Y HAY UN BOT EN TELEGRAM');
  add('b.title', 'Fale como fala com um amigo', 'Talk like you’d talk to a friend', 'Habla como le hablas a un amigo');
  add('b.body', '“Li metade de Botchan ontem” já basta. Ele entende frases soltas, a porcentagem do Kindle, fotos de trechos e áudios, e cada resposta traz o que mudou na sua jornada.',
    '“Read half of Botchan yesterday” is enough. It understands loose sentences, Kindle percentages, photos of passages and voice notes, and every reply shows what changed in your journey.',
    '“Leí la mitad de Botchan ayer” basta. Entiende frases sueltas, el porcentaje del Kindle, fotos de pasajes y audios, y cada respuesta trae lo que cambió en tu viaje.');
  add('b.photo', 'FOTO → CITAÇÃO', 'PHOTO → QUOTE', 'FOTO → CITA');
  add('b.voice', 'ÁUDIO → NOTA', 'VOICE → NOTE', 'AUDIO → NOTA');
  add('b0k', 'REGISTRO EM TEXTO', 'LOGGING IN TEXT', 'REGISTRO EN TEXTO');
  add('b0d', 'Uma frase com livro e porcentagem vira página, previsão e prato do dia.', 'A sentence with book and percentage becomes page, forecast and dish of the day.', 'Una frase con libro y porcentaje se vuelve página, previsión y plato del día.');
  add('b1k', 'STATUS E ATALHOS', 'STATUS AND SHORTCUTS', 'ESTADO Y ATAJOS');
  add('b1d', 'O resumo da jornada e um teclado fixo com tudo a um toque.', 'Your journey at a glance and a fixed keyboard with everything one tap away.', 'El resumen del viaje y un teclado fijo con todo a un toque.');
  add('b2k', 'FOTO E VOZ', 'PHOTO AND VOICE', 'FOTO Y VOZ');
  add('b2d', 'Trecho fotografado vira citação; áudio vira nota no livro.', 'A photographed passage becomes a quote; a voice note goes to the book.', 'Un pasaje fotografiado se vuelve cita; un audio se vuelve nota en el libro.');
  add('alt.b0', 'Conversa com o bot: registro de leitura e livro lido antes', 'Bot chat: logging a reading and a book read before', 'Chat con el bot: registro de lectura y libro leído antes');
  add('alt.b1', 'Conversa com o bot: status completo, conquistas e teclado de atalhos', 'Bot chat: full status, achievements and shortcut keyboard', 'Chat con el bot: estado completo, logros y teclado de atajos');
  add('alt.b2', 'Conversa com o bot: foto de trecho vira citação e áudio vira nota', 'Bot chat: a photo becomes a quote and a voice note becomes a note', 'Chat con el bot: una foto se vuelve cita y un audio se vuelve nota');

  add('p.kicker', 'OPCIONAL · EXPERIMENTE AQUI', 'OPTIONAL · TRY IT HERE', 'OPCIONAL · PRUÉBALO AQUÍ');
  add('p.title', 'Um bichinho que mora onde a história se passa', 'A pet that lives where the story happens', 'Una mascota que vive donde ocurre la historia');
  add('p.body', 'Escolha um livro e use os botões do console, como no app. O cenário muda com o país do livro, ele agradece no idioma da obra e cresce com cada página que come. Ligue o som. Não quer bichinho? É só desligar: o app continua sendo o seu tracker.',
    'Pick a book and use the console buttons, just like in the app. The scenery changes with the book’s country, it says thanks in the book’s language and grows with every page it eats. Turn the sound on. Don’t want a pet? Switch it off: the app stays your tracker.',
    'Elige un libro y usa los botones de la consola, como en la app. El escenario cambia con el país del libro, agradece en el idioma de la obra y crece con cada página que come. Activa el sonido. ¿No quieres mascota? Apágala: la app sigue siendo tu tracker.');
  add('p.l1b', 'Refeições', 'Meals', 'Comidas'); add('p.l1', 'ele devora 10 páginas do livro', 'it devours 10 pages of the book', 'devora 10 páginas del libro');
  add('p.l2b', 'Medidor', 'Meter', 'Medidor'); add('p.l2', 'fome, energia, humor e saber, página a página', 'hunger, energy, mood and wisdom, page by page', 'hambre, energía, humor y saber, página a página');
  add('p.l3b', 'Luz', 'Light', 'Luz'); add('p.l3', 'apaga a tela e ele dorme', 'turns off the screen and it sleeps', 'apaga la pantalla y duerme');
  add('p.l4b', 'Mapa', 'Map', 'Mapa'); add('p.l4', 'os países por onde ele já passou', 'the countries it has visited', 'los países por donde ya pasó');
  add('p.l5b', 'MIC', 'MIC', 'MIC'); add('p.l5', 'conversa por voz, só no app', 'voice chat, in the app only', 'conversación por voz, solo en la app');

  add('k.book', 'LIVRO ATUAL · O CENÁRIO MUDA COM O PAÍS', 'CURRENT BOOK · THE SCENERY CHANGES WITH THE COUNTRY', 'LIBRO ACTUAL · EL ESCENARIO CAMBIA CON EL PAÍS');
  add('k.screen', 'TELA LCD · 44×24', 'LCD SCREEN · 44×24', 'PANTALLA LCD · 44×24');
  add('k.pick', '◀ ▶ ESCOLHA UM ÍCONE', '◀ ▶ PICK AN ICON', '◀ ▶ ELIGE UN ÍCONO');
  add('k.cart', 'Cartucho: toque para tirar; toque de novo para encaixar e desvirar o console', 'Cartridge: tap to pull it out; tap again to slot it in and turn the console back', 'Cartucho: toca para sacarlo; toca otra vez para encajarlo y girar la consola');
  add('k.cartdica', 'TOQUE DE NOVO PARA ENCAIXAR', 'TAP AGAIN TO SLOT IT IN', 'TOCA OTRA VEZ PARA ENCAJAR');
  add('k.placa', 'Feito para ler · 1 jogador', 'Made for reading · 1 player', 'Hecho para leer · 1 jugador');
  add('k.tag', 'Bichinho de leitura', 'Reading pet', 'Mascota lectora');
  add('k.ld', 'Direcional', 'D-pad', 'Cruceta');
  add('k.lb', 'Voltar', 'Back', 'Volver');
  add('k.sound', 'SOM', 'SOUND', 'SONIDO');
  add('k.hint', 'O direcional anda pelos ícones de cima e de baixo · A abre · B volta · toque na tela para fazer carinho · OFF·ON desliga o bichinho', 'The D-pad moves across the top and bottom icons · A opens · B goes back · tap the screen to pet it · OFF·ON turns the pet off', 'La cruceta recorre los íconos de arriba y de abajo · A abre · B vuelve · toca la pantalla para acariciar · OFF·ON apaga la mascota');
  add('k.fome', 'FOME', 'HUNGER', 'HAMBRE'); add('k.energia', 'ENERGIA', 'ENERGY', 'ENERGÍA'); add('k.humor', 'HUMOR', 'MOOD', 'HUMOR'); add('k.sab', 'SABEDORIA', 'WISDOM', 'SABIDURÍA');
  add('k.ph0', 'LAGARTA LEITORA', 'READING CATERPILLAR', 'ORUGA LECTORA'); add('k.ph1', 'CASULO', 'COCOON', 'CAPULLO'); add('k.ph2', 'MARIPOSA', 'MOTH', 'POLILLA');
  add('k.pg', 'PÁG.', 'PP.', 'PÁG.');
  add('k.ev1', 'VIROU CASULO!', 'IT’S A COCOON!', '¡ES UN CAPULLO!'); add('k.ev2', 'VIROU MARIPOSA!', 'IT’S A MOTH!', '¡ES UNA POLILLA!');
  add('k.bookmsg', 'LIVRO: ', 'BOOK: ', 'LIBRO: ');
  add('k.mic', 'Microfone: conversa por voz, disponível só no app', 'Microphone: voice chat, available in the app only', 'Micrófono: conversación por voz, solo en la app');
  add('k.power', 'Ligar ou desligar o bichinho', 'Turn the pet on or off', 'Encender o apagar la mascota');
  add('k.a', 'A: confirmar o ícone escolhido', 'A: confirm the chosen icon', 'A: confirmar el ícono elegido');
  add('k.b', 'B: voltar', 'B: back', 'B: volver');
  add('k.reset', 'Reset: volta ao começo', 'Reset: start over', 'Reset: volver al inicio');
  add('k.left', 'Ícone anterior', 'Previous icon', 'Ícono anterior'); add('k.right', 'Próximo ícone', 'Next icon', 'Ícono siguiente');
  add('k.up', 'Direcional para cima', 'D-pad up', 'Cruceta arriba'); add('k.down', 'Direcional para baixo', 'D-pad down', 'Cruceta abajo');
  add('k.lcd', 'Tela do console com o bichinho', 'Console screen with the pet', 'Pantalla de la consola con la mascota');
  add('k.i0', 'COMER', 'EAT', 'COMER'); add('k.i1', 'LUZ', 'LIGHT', 'LUZ'); add('k.i2', 'CARINHO', 'PET', 'CARICIA'); add('k.i3', 'LIVRO', 'BOOK', 'LIBRO');

  add('k.ic0', 'Refeições', 'Meals', 'Comidas'); add('k.ic1', 'Medidor', 'Meter', 'Medidor'); add('k.ic2', 'Luz', 'Light', 'Luz'); add('k.ic3', 'Jogo', 'Game', 'Juego');
  add('k.ic4', 'Prato', 'Plate', 'Plato'); add('k.ic5', 'Guarda-roupa', 'Wardrobe', 'Ropero'); add('k.ic6', 'Mapa', 'Map', 'Mapa'); add('k.ic7', 'Chamado', 'Alert', 'Aviso');
  add('k.secret', 'POLVO SECRETO!', 'SECRET OCTOPUS!', '¡PULPO SECRETO!'); add('k.secretbub', 'Achou!', 'Found me!', '¡Me encontraste!');
  add('ref.pos', 'Você é o nº {n} da fila.', 'You’re #{n} in line.', 'Eres el n.º {n} de la fila.');
  add('d.kicker', 'EXPERIMENTE', 'TRY IT', 'PRUÉBALO');
  add('d.title', 'Choque o seu cartucho', 'Hatch your cartridge', 'Haz nacer tu cartucho');
  add('d.body', 'Dê nome a um roteiro e veja que bichinho nasce, com um rótulo só seu. O mesmo nome sempre desenha o mesmo cartucho.', 'Name a reading path and see which pet hatches, with a label all your own. The same name always draws the same cartridge.', 'Ponle nombre a una ruta y mira qué mascota nace, con una etiqueta solo tuya. El mismo nombre siempre dibuja el mismo cartucho.');
  add('d.label', 'Nome do roteiro', 'Path name', 'Nombre de la ruta');
  add('d.ph', 'Clássicos de verão', 'Summer classics', 'Clásicos de verano');
  add('d.btn', 'CHOCAR', 'HATCH', 'NACER');
  add('d.hatching', 'Chocando…', 'Hatching…', 'Naciendo…');
  add('d.got', 'Nasceu: {pet}! ({sp})', 'It hatched: {pet}! ({sp})', 'Nació: ¡{pet}! ({sp})');
  add('d.alt', 'Cartucho sorteado: {pet} no roteiro {name}', 'Hatched cartridge: {pet} in the path {name}', 'Cartucho sorteado: {pet} en la ruta {name}');
  add('car.prev', 'Anterior', 'Previous', 'Anterior');
  add('car.next', 'Próximo', 'Next', 'Siguiente');
  add('car.go', 'Ir para o item', 'Go to item', 'Ir al elemento');
  add('w.title2', 'Guarde seu lugar', 'Save your spot', 'Guarda tu lugar');
  add('w.note', 'Telas ilustrativas, com livros de domínio público e números de exemplo. O robô Android é reproduzido ou modificado a partir de trabalho criado e compartilhado pelo Google (CC BY 3.0).',
    'Illustrative screens, with public-domain books and sample numbers. The Android robot is reproduced or modified from work created and shared by Google (CC BY 3.0).',
    'Pantallas ilustrativas, con libros de dominio público y números de ejemplo. El robot de Android se reproduce o modifica a partir de un trabajo creado y compartido por Google (CC BY 3.0).');
})();
