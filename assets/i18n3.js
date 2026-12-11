/* Textos novos: manchete, estante interativa e oferta de fundador. Sobrescreve chaves de i18n2.js quando repetidas. */
(function () {
  var T = window.FK_I18N = window.FK_I18N || {};
  var add = function (k, pt, en, es) { T[k] = { pt: pt, en: en, es: es }; };

  add('h.title', 'Leia e estude mais,\nse divertindo.', 'Read and study more,\nhaving fun.', 'Lee y estudia más,\ndivirtiéndote.');
  add('h.cta', 'ENTRAR NA LISTA', 'JOIN THE LIST', 'ENTRAR EN LA LISTA');
  add('h.founder', 'Quem entra agora ganha um cartucho prateado com o próprio nome.', 'Join now and get a silver cartridge with your own name on it.', 'Quien entra ahora recibe un cartucho plateado con su propio nombre.');

  add('nav.shelf', 'ESTANTE', 'SHELF', 'ESTANTE');
  add('nav.inside', 'POR DENTRO', 'INSIDE', 'POR DENTRO');
  add('nav.founder', 'FUNDADOR', 'FOUNDER', 'FUNDADOR');

  /* estante interativa */
  add('e.kicker', 'EXPERIMENTE · ESTANTE', 'TRY IT · SHELF', 'PRUÉBALO · ESTANTE');
  add('e.title', 'Marque o que já leu e veja o mundo acender', 'Mark what you’ve read and watch the world light up', 'Marca lo que ya leíste y mira cómo se enciende el mundo');
  add('e.body', 'Três clássicos de três países. Cada livro lido acende o país no mapa-múndi, soma páginas e libera conquistas, como no app.', 'Three classics from three countries. Each book you finish lights up its country on the world map, adds pages and unlocks achievements, just like in the app.', 'Tres clásicos de tres países. Cada libro leído enciende su país en el mapamundi, suma páginas y desbloquea logros, como en la app.');
  add('e.mark', 'JÁ LI', 'I’VE READ IT', 'YA LO LEÍ');
  add('e.done', '✓ LIDO', '✓ READ', '✓ LEÍDO');
  add('e.books', 'LIVROS', 'BOOKS', 'LIBROS');
  add('e.pages', 'PÁGINAS', 'PAGES', 'PÁGINAS');
  add('e.countries', 'PAÍSES', 'COUNTRIES', 'PAÍSES');
  add('e.reset', 'Recomeçar', 'Start over', 'Empezar de nuevo');
  add('e.map', 'Mapa-múndi com os países dos livros lidos acesos', 'World map with the countries of the books you read lit up', 'Mapamundi con los países de los libros leídos encendidos');
  add('e.cover', 'Capas em domínio público (Wikimedia Commons): 1ª edição de Dom Casmurro (Garnier); revista Hototogisu, abril de 1906, onde Botchan saiu; edição Hetzel de 1871, de Jules Verne.', 'Public-domain covers (Wikimedia Commons): first edition of Dom Casmurro (Garnier); Hototogisu magazine, April 1906, where Botchan first appeared; Hetzel’s 1871 edition of Jules Verne.', 'Portadas en dominio público (Wikimedia Commons): 1.ª edición de Dom Casmurro (Garnier); revista Hototogisu, abril de 1906, donde salió Botchan; edición Hetzel de 1871, de Jules Verne.');
  add('e.ach', 'CONQUISTA', 'ACHIEVEMENT', 'LOGRO');
  add('e.a1t', 'Primeira página virada', 'First page turned', 'Primera página pasada');
  add('e.a1d', 'Um país aceso no seu mapa.', 'One country lit on your map.', 'Un país encendido en tu mapa.');
  add('e.a2t', 'Passaporte carimbado', 'Passport stamped', 'Pasaporte sellado');
  add('e.a2d', 'Dois países, dois continentes.', 'Two countries, two continents.', 'Dos países, dos continentes.');
  add('e.a3t', 'Volta ao mundo em 3 livros', 'Around the world in 3 books', 'La vuelta al mundo en 3 libros');
  add('e.a3d', 'Brasil, Japão e França no mapa. O bichinho do console também viu.', 'Brazil, Japan and France on the map. The pet in the console saw it too.', 'Brasil, Japón y Francia en el mapa. La mascota de la consola también lo vio.');
  add('e.feats', 'E MAIS NO APP', 'AND MORE IN THE APP', 'Y MÁS EN LA APP');
  add('e.alt.br', 'Folha de rosto da 1ª edição de Dom Casmurro, de Machado de Assis, editora Garnier', 'Title page of the first edition of Dom Casmurro by Machado de Assis, Garnier', 'Portadilla de la 1.ª edición de Dom Casmurro, de Machado de Assis, editorial Garnier');
  add('e.alt.jp', 'Capa da revista Hototogisu de abril de 1906, com um cavalo alado, onde Botchan, de Natsume Sōseki, foi publicado', 'Cover of the April 1906 Hototogisu magazine, with a winged horse, where Natsume Sōseki’s Botchan was published', 'Portada de la revista Hototogisu de abril de 1906, con un caballo alado, donde se publicó Botchan, de Natsume Sōseki');
  add('e.alt.fr', 'Frontispício da edição Hetzel de 1871 de Vinte Mil Léguas Submarinas, com uma baleia e mergulhadores', 'Frontispiece of Hetzel’s 1871 edition of Twenty Thousand Leagues Under the Seas, with a whale and divers', 'Frontispicio de la edición Hetzel de 1871 de Veinte mil leguas de viaje submarino, con una ballena y buzos');
  add('e.t.fr', 'Vinte Mil Léguas Submarinas', 'Twenty Thousand Leagues Under the Seas', 'Veinte mil leguas de viaje submarino');
  add('e.c.br', 'Brasil · 256 p.', 'Brazil · 256 p.', 'Brasil · 256 p.');
  add('e.c.jp', 'Japão · 176 p.', 'Japan · 176 p.', 'Japón · 176 p.');
  add('e.c.fr', 'França · 432 p.', 'France · 432 p.', 'Francia · 432 p.');

  /* por dentro (telas + bot) */
  add('s.kicker', 'POR DENTRO DO APP E DO BOT', 'INSIDE THE APP AND THE BOT', 'DENTRO DE LA APP Y DEL BOT');
  add('s.title', 'No app ou numa mensagem no Telegram', 'In the app, or in a Telegram message', 'En la app o en un mensaje de Telegram');
  add('s.body', '“Li metade de Botchan ontem” já basta: o bot entende frases, fotos de trechos e áudios.', '“Read half of Botchan yesterday” is enough: the bot understands sentences, photos of passages and voice notes.', '“Ayer leí la mitad de Botchan” basta: el bot entiende frases, fotos de fragmentos y audios.');

  /* fundador */
  add('fd.kicker', 'SÓ PARA QUEM ENTRA AGORA', 'ONLY FOR EARLY JOINERS', 'SOLO PARA QUIEN ENTRA AHORA');
  add('fd.title', 'Seu cartucho prateado de fundador', 'Your silver founder cartridge', 'Tu cartucho plateado de fundador');
  add('fd.body', 'Quem entra agora começa com um cartucho prateado com o seu nome e uma capinha exclusiva, no estilo dos jogos dos anos 80 e 90. Monte a sua aqui.', 'Join now and start with a silver cartridge with your name and an exclusive sleeve in 80s and 90s game style. Build yours here.', 'Quien entra ahora empieza con un cartucho plateado con su nombre y una funda exclusiva, al estilo de los juegos de los 80 y 90. Arma la tuya aquí.');
  add('fd.name', 'Nome no cartucho', 'Name on the cartridge', 'Nombre en el cartucho');
  add('fd.ph', 'Seu nome ou apelido', 'Your name or nickname', 'Tu nombre o apodo');
  add('fd.private', 'O nome fica só neste aparelho: não é enviado nem guardado por nós.', 'The name stays on this device only: we don’t send or store it.', 'El nombre se queda solo en este dispositivo: no lo enviamos ni lo guardamos.');
  add('fd.style', 'Arte da capinha', 'Sleeve art', 'Arte de la funda');
  add('fd.shuffle', 'Sortear', 'Shuffle', 'Sortear');
  add('fd.g0', 'PLATAFORMA 8-BIT', '8-BIT PLATFORMER', 'PLATAFORMAS 8-BIT');
  add('fd.g1', 'RPG 16-BIT', '16-BIT RPG', 'RPG 16-BIT');
  add('fd.g2', 'CORRIDA ARCADE', 'ARCADE RACER', 'CARRERAS ARCADE');
  add('fd.g3', 'NAVE ESPACIAL', 'SPACE SHOOTER', 'NAVE ESPACIAL');
  add('fd.you', 'VOCÊ', 'YOU', 'TÚ');
  add('fd.sleeveTop', 'EDIÇÃO DE FUNDADOR', 'FOUNDER EDITION', 'EDICIÓN DE FUNDADOR');
  add('fd.limited', 'SÓ NA LISTA', 'WAITLIST ONLY', 'SOLO EN LA LISTA');
  add('fd.founder', 'FUNDADOR · FLIPKIN', 'FOUNDER · FLIPKIN', 'FUNDADOR · FLIPKIN');
  add('fd.tag', 'PRATA', 'SILVER', 'PLATA');
  add('fd.shareLine', 'o app que te incentiva a ler mais', 'the app that gets you reading more', 'la app que te anima a leer más');
  add('fd.shareCta', 'ENTRE NA LISTA E GANHE O SEU', 'JOIN THE LIST AND GET YOURS', 'ÚNETE A LA LISTA Y CONSIGUE EL TUYO');
  add('fd.alt', 'Capinha {style} e cartucho prateado com o nome {name}', '{style} sleeve and silver cartridge with the name {name}', 'Funda {style} y cartucho plateado con el nombre {name}');
  add('fd.share', 'COMPARTILHAR MINHA CAPINHA', 'SHARE MY SLEEVE', 'COMPARTIR MI FUNDA');
  add('fd.down', 'Baixar imagem', 'Download image', 'Descargar imagen');
  add('fd.msg', 'Garanti meu cartucho prateado de fundador no FlipKin, o app que te incentiva a ler mais. Entra pelo meu link:', 'I got my silver founder cartridge on FlipKin, the app that gets you reading more. Join with my link:', 'Conseguí mi cartucho plateado de fundador en FlipKin, la app que te anima a leer más. Entra con mi enlace:');
  add('fd.after', 'Falta um passo: confirme pelo e-mail que acabamos de enviar para garantir o cartucho e receber seu número de fundador. Enquanto isso, já dá para compartilhar a capinha.', 'One step left: confirm through the email we just sent to lock in the cartridge and get your founder number. Meanwhile, you can already share the sleeve.', 'Falta un paso: confirma con el correo que acabamos de enviar para asegurar el cartucho y recibir tu número de fundador. Mientras tanto, ya puedes compartir la funda.');
  add('wait.check', 'Enviamos um e-mail para você confirmar. Abra sua caixa de entrada (e o spam) e clique no link.', 'We sent you an email to confirm. Check your inbox (and spam) and click the link.', 'Te enviamos un correo para confirmar. Revisa tu bandeja de entrada (y el spam) y haz clic en el enlace.');
  /* lista de espera: sucesso, convite e faixa de convidado (#1455) */
  add('ok.t', 'Quase lá!', 'Almost there!', '¡Casi listo!');
  add('ok.b1', 'Confirme pelo e-mail que enviamos.', 'Confirm via the email we sent.', 'Confirma con el correo que te enviamos.');
  add('ok.b2', 'Não chegou? Olhe o spam.', 'Not there? Check spam.', '¿No llegó? Mira el spam.');
  add('ok.again', 'Usar outro e-mail', 'Use another email', 'Usar otro correo');
  add('ref.from', 'Você veio por convite de um amigo', 'You came through a friend’s invite', 'Llegaste por invitación de un amigo');
  add('ref.mail', 'E-mail', 'Email', 'Correo');
  add('ref.igok', 'Link copiado. Cole no Instagram.', 'Link copied. Paste it on Instagram.', 'Enlace copiado. Pégalo en Instagram.');
  /* página de confirmação */
  add('conf.title', 'Confirmando seu lugar…', 'Confirming your spot…', 'Confirmando tu lugar…');
  add('conf.ok', 'Pronto! Seu lugar está confirmado.', 'Done! Your spot is confirmed.', '¡Listo! Tu lugar está confirmado.');
  add('conf.pos', 'Você é o nº {n} da fila.', 'You are #{n} in line.', 'Eres el n.º {n} de la fila.');
  add('conf.ind1', '1 amigo confirmou pelo seu convite.', '1 friend confirmed through your invite.', '1 amigo confirmó con tu invitación.');
  add('conf.indn', '{n} amigos confirmaram pelo seu convite.', '{n} friends confirmed through your invite.', '{n} amigos confirmaron con tu invitación.');
  add('conf.invite', 'Cada amigo que confirmar pelo seu link deixa você mais perto do começo da fila.', 'Every friend who confirms through your link moves you closer to the front.', 'Cada amigo que confirme con tu enlace te acerca al comienzo de la fila.');
  add('conf.bad', 'Este link expirou ou já foi usado.', 'This link has expired or was already used.', 'Este enlace expiró o ya se usó.');
  add('conf.badd', 'Peça outro na página: digite seu e-mail de novo e enviamos um link novo.', 'Ask for a new one on the page: type your email again and we’ll send a fresh link.', 'Pide otro en la página: escribe tu correo de nuevo y te enviamos un enlace nuevo.');
  add('conf.err', 'Não deu para confirmar agora. Tente de novo em alguns minutos.', 'We couldn’t confirm right now. Try again in a few minutes.', 'No pudimos confirmar ahora. Inténtalo de nuevo en unos minutos.');
  add('conf.back', 'Voltar para a página', 'Back to the page', 'Volver a la página');
  add('conf.share', 'COMPARTILHAR MINHA CAPINHA', 'SHARE MY SLEEVE', 'COMPARTIR MI FUNDA');
  add('fd.step1', '1 · Monte', '1 · Build', '1 · Arma');
  add('fd.step2', '2 · Entre na lista', '2 · Join the list', '2 · Únete a la lista');
  add('fd.plats', 'Chega para iOS, Android, web e Telegram.', 'Coming to iOS, Android, web and Telegram.', 'Llega a iOS, Android, web y Telegram.');
  add('w.title2', 'Garanta o seu lugar', 'Save your spot', 'Asegura tu lugar');
})();
(function () { var T = window.FK_I18N; T['k.back'] = { pt: 'BEM-VINDO DE VOLTA', en: 'WELCOME BACK', es: 'BIENVENIDO DE VUELTA' }; })();

/* Roteiros de estudo (05/12): o FlipKin também é para estudar, com livros técnicos. */
(function () {
  var T = window.FK_I18N, add = function (k, pt, en, es) { T[k] = { pt: pt, en: en, es: es }; };
  add('h.kicker', 'APP DE LEITURA E ESTUDO · iOS · ANDROID · WEB', 'READING & STUDY APP · iOS · ANDROID · WEB', 'APP DE LECTURA Y ESTUDIO · iOS · ANDROID · WEB');
  add('h.studyb', 'Também para estudar:', 'Made for studying too:', 'También para estudiar:');
  add('h.study', 'roteiros para faculdade, concurso ou certificação.', 'paths for your degree, exam or certification.', 'rutas para la facultad, la oposición o la certificación.');
  add('k.carttit', 'Clássicos pelo mundo', 'Classics around the world', 'Clásicos por el mundo');
  add('nav.study', 'ESTUDO', 'STUDY', 'ESTUDIO');
  add('st.kicker', 'NÃO É SÓ FICÇÃO', 'NOT JUST FICTION', 'NO SOLO FICCIÓN');
  add('dep.label', 'Depoimento de uma leitora', 'A reader’s words', 'Palabras de una lectora');
  add('dep.q', 'O FlipKin me ajudou a retomar meu hábito de leitura.', 'FlipKin helped me get back into my reading habit.', 'FlipKin me ayudó a retomar mi hábito de lectura.');
  add('dep.who', 'Andressa Rospirski', 'Andressa Rospirski', 'Andressa Rospirski');
  add('st.title', 'Roteiros de estudo, com prazo de prova', 'Study paths, with an exam date', 'Rutas de estudio, con fecha de examen');
  add('st.body', 'Monte um roteiro com os livros da matéria e a data da prova. O FlipKin calcula o ritmo e avisa quando você atrasar.', 'Build a path with the books for a course and the exam date. FlipKin works out your pace and warns you when you fall behind.', 'Arma una ruta con los libros de la materia y la fecha del examen. FlipKin calcula tu ritmo y avisa cuando te atrasas.');
  add('st.c1', 'FACULDADE', 'UNIVERSITY', 'FACULTAD');
  add('st.c2', 'CONCURSO', 'CIVIL SERVICE EXAM', 'OPOSICIONES');
  add('st.c3', 'CERTIFICAÇÃO', 'CERTIFICATION', 'CERTIFICACIÓN');
  add('st.c4', 'PÓS E RESIDÊNCIA', 'GRAD SCHOOL', 'POSGRADO');
  add('st.l1b', 'Uma matéria, vários livros', 'One course, several books', 'Una materia, varios libros');
  add('st.l1', 'Junte o livro-texto, o de exercícios e a apostila no mesmo roteiro.', 'Put the textbook, the workbook and the handouts in the same path.', 'Junta el libro de texto, el de ejercicios y los apuntes en la misma ruta.');
  add('st.l2b', 'Até a data da prova', 'Up to exam day', 'Hasta el día del examen');
  add('st.l2', 'O ritmo se ajusta sozinho: leu menos hoje, a meta dos próximos dias muda.', 'The pace adjusts on its own: read less today and the next days\' goal changes.', 'El ritmo se ajusta solo: si hoy lees menos, cambia la meta de los próximos días.');
  add('st.l3b', 'Unidades da matéria', 'Course units', 'Unidades de la materia');
  add('st.l3', 'Divida o roteiro como o professor divide o semestre.', 'Split the path the way your teacher splits the term.', 'Divide la ruta como el profesor divide el semestre.');
  add('st.l4b', 'Trechos viram revisão', 'Highlights become review', 'Los fragmentos se vuelven repaso');
  add('st.l4', 'Fotografe um trecho ou mande uma nota de voz: tudo fica no mural, pronto para revisar na véspera.', 'Snap a passage or send a voice note: it all goes to the board, ready for the night before.', 'Fotografía un fragmento o manda una nota de voz: todo queda en el mural, listo para la víspera.');
  add('st.card', 'Exemplo de roteiro de estudo: Cálculo I', 'Study path example: Calculus I', 'Ejemplo de ruta de estudio: Cálculo I');
  add('st.ck', 'ROTEIRO DE ESTUDO', 'STUDY PATH', 'RUTA DE ESTUDIO');
  add('st.ct', 'Cálculo I', 'Calculus I', 'Cálculo I');
  add('st.cs', 'Engenharia · 1º semestre', 'Engineering · 1st term', 'Ingeniería · 1.er semestre');
  add('st.m1k', 'PROVA', 'EXAM', 'EXAMEN'); add('st.m1', '30/06', 'Jun 30', '30/06');
  add('st.m2k', 'LIVROS', 'BOOKS', 'LIBROS');
  add('st.m3k', 'POR DIA', 'PER DAY', 'POR DÍA'); add('st.m3', '22 pág.', '22 pp.', '22 pág.');
  add('st.prog', '412 de 1.084 páginas', '412 of 1,084 pages', '412 de 1.084 páginas');
  add('st.ok', 'no ritmo · 3 dias adiantado', 'on pace · 3 days ahead', 'al ritmo · 3 días adelantado');
  add('st.u1', 'I · Limites e continuidade', 'I · Limits and continuity', 'I · Límites y continuidad');
  add('st.u2', 'II · Derivadas', 'II · Derivatives', 'II · Derivadas');
  add('st.u3', 'III · Integrais', 'III · Integrals', 'III · Integrales');
  add('st.b1', 'Stewart · Cálculo, vol. 1 · cap. 1–2', 'Stewart · Calculus · ch. 1–2', 'Stewart · Cálculo, vol. 1 · cap. 1–2');
  add('st.b2', 'Guidorizzi · Um Curso de Cálculo · cap. 7–9', 'Spivak · Calculus · ch. 9–11', 'Guidorizzi · Um Curso de Cálculo · cap. 7–9');
  add('st.b3', 'Lista de exercícios da disciplina', 'Course problem sets', 'Lista de ejercicios de la materia');
  add('st.b4', 'Stewart · Cálculo, vol. 1 · cap. 5', 'Stewart · Calculus · ch. 5', 'Stewart · Cálculo, vol. 1 · cap. 5');
  add('st.d1', 'lido', 'done', 'leído'); add('st.d2', 'lendo', 'reading', 'leyendo'); add('st.d3', 'a partir de 02/06', 'from Jun 2', 'desde el 02/06');
  add('st.revb', '23 trechos', '23 highlights', '23 fragmentos'); add('st.rev', 'marcados para a revisão', 'saved for review', 'guardados para repasar');
  add('faq.q6', 'Serve para livros técnicos e de faculdade?', 'Does it work for textbooks and coursework?', '¿Sirve para libros técnicos y de la facultad?');
  add('faq.a6', 'Sim. Um roteiro pode ser de estudo: os livros de uma matéria, de um concurso ou de uma certificação, com a data da prova como prazo e o ritmo calculado até lá. Os trechos que você marcar ficam no mural para revisar.', 'Yes. A path can be for studying: the books for a course, an exam or a certification, with the exam date as the deadline and the pace worked out up to it. The passages you mark stay on the board for review.', 'Sí. Una ruta puede ser de estudio: los libros de una materia, unas oposiciones o una certificación, con la fecha del examen como plazo y el ritmo calculado hasta entonces. Los fragmentos que marques quedan en el mural para repasar.');
  add('m.play', 'EXPERIMENTE O CONSOLE', 'TRY THE CONSOLE', 'PRUEBA LA CONSOLA');
  add('m.more', 'VER TODAS AS PERGUNTAS', 'SEE ALL QUESTIONS', 'VER TODAS LAS PREGUNTAS');

  /* Termos de uso (termos.html), versão 2026-12-08: mesmo texto de docs/termos/ do repositório flipkin (#310). */
  add('termos.title', 'Termos de uso', 'Terms of use', 'Términos de uso');
  add('termos.updated', 'Versão de 8 de dezembro de 2026.', 'Version of December 8, 2026.', 'Versión del 8 de diciembre de 2026.');
  add('termos.a1.t', "1. Quem pode usar", "1. Who can use it", "1. Quién puede usarlo");
  add('termos.a1.d', "O FlipKin é, por enquanto, para maiores de 18 anos.", "For now, FlipKin is for people aged 18 or over.", "Por ahora, FlipKin es para mayores de 18 años.");
  add('termos.a2.t', "2. O que você envia", "2. What you upload", "2. Lo que subes");
  add('termos.a2.d', "Suas leituras, notas, citações e fotos são suas. Envie só o que você pode enviar: o que você escreveu ou o que a lei permite guardar para uso pessoal. Não envie livros inteiros, apostilas, PDFs nem trechos longos de obras de outras pessoas.", "Your readings, notes, quotes and photos are yours. Upload only what you are allowed to upload: what you wrote, or what the law lets you keep for personal use. Do not upload whole books, course packs, PDFs or long passages from other people’s works.", "Tus lecturas, notas, citas y fotos son tuyas. Sube solo lo que puedes subir: lo que tú escribiste o lo que la ley te permite guardar para uso personal. No subas libros enteros, apuntes, PDF ni pasajes largos de obras de otras personas.");
  add('termos.a3.t', "3. O que fica privado e o que vira público", "3. What stays private and what becomes public", "3. Qué queda privado y qué se hace público");
  add('termos.a3.d', "Suas notas, citações e fotos de trechos ficam só com você. Se você compartilhar um trecho (mural, presente, imagem para redes), ele sai curto e sempre com autor e obra.", "Your notes, quotes and photos of passages stay with you. If you share a passage (wall, gift, social image), it goes out short and always with author and work.", "Tus notas, citas y fotos de pasajes quedan solo contigo. Si compartes un pasaje (muro, regalo, imagen para redes), sale corto y siempre con autor y obra.");
  add('termos.a4.t', "4. Direito autoral", "4. Copyright", "4. Derechos de autor");
  add('termos.a4.d', "O FlipKin respeita direito autoral e propriedade intelectual. Se um conteúdo público violar direitos seus ou de quem você representa, peça a retirada pelo endereço ", "FlipKin respects copyright and intellectual property. If public content infringes your rights, or those of someone you represent, ask for its removal at ", "FlipKin respeta los derechos de autor y la propiedad intelectual. Si un contenido público infringe tus derechos o los de alguien a quien representas, pide su retirada en ");
  add('termos.a4.d2', ". Diga qual conteúdo, onde está e por que é seu. Respondemos em até 5 dias úteis e decidimos em até 15 dias úteis. Enquanto analisamos, o conteúdo público apontado fica oculto.", ". Tell us which content, where it is and why it is yours. We reply within 5 business days and decide within 15 business days. While we review it, the public content you point out is hidden.", ". Indica qué contenido, dónde está y por qué es tuyo. Respondemos en 5 días hábiles y decidimos en 15 días hábiles. Mientras lo revisamos, el contenido público señalado queda oculto.");
  add('termos.a4.capas', "Capas de livros: as capas que aparecem no app e nas mensagens do bot no Telegram vêm do Open Library e do Google Books, pelo endereço deles, com crédito e link. O FlipKin não copia nem guarda as imagens. O Telegram guarda a mensagem enviada, com a capa, como guarda qualquer mensagem. Se o titular dos direitos pedir, a capa deixa de ser mostrada nos próximos envios.", "Book covers: the covers shown in the app and in the Telegram bot messages come from Open Library and Google Books, through their own address, with credit and a link. FlipKin does not copy or store the images. Telegram keeps the message it delivers, cover included, as it keeps any message. If the rights holder asks, the cover stops being shown in later messages.", "Portadas de libros: las portadas que aparecen en la app y en los mensajes del bot de Telegram vienen de Open Library y Google Books, por su propia dirección, con crédito y enlace. FlipKin no copia ni guarda las imágenes. Telegram guarda el mensaje enviado, con la portada, como guarda cualquier mensaje. Si el titular de los derechos lo pide, la portada deja de mostrarse en los envíos siguientes.");
  add('termos.a5.t', "5. O que acontece depois", "5. What happens next", "5. Qué pasa después");
  add('termos.a5.d', "Se houver violação, removemos o conteúdo e avisamos a pessoa que o enviou, explicando o motivo e como contestar. Não contamos a ela seu nome nem seu e-mail, salvo ordem legal. Quem repete violações pode perder o direito de compartilhar publicamente.", "If there is an infringement, we remove the content and tell the person who uploaded it, with the reason and how to appeal. We do not give them your name or email unless the law requires it. Repeat infringers may lose the right to share publicly.", "Si hay infracción, retiramos el contenido y avisamos a quien lo subió, con el motivo y cómo impugnar. No le damos tu nombre ni tu correo, salvo orden legal. Quien reincide puede perder el derecho de compartir en público.");
  add('termos.a6.t', "6. Seus dados", "6. Your data", "6. Tus datos");
  add('termos.a6.d', "Como tratamos seus dados está na Política de Privacidade. Você pode ver, exportar e apagar seus dados quando quiser.", "How we handle your data is in the Privacy Policy. You can view, export and delete your data at any time.", "Cómo tratamos tus datos está en la Política de Privacidad. Puedes ver, exportar y borrar tus datos cuando quieras.");
  add('termos.a7.t', "7. Mudanças", "7. Changes", "7. Cambios");
  add('termos.a7.d', "Se estes termos mudarem, avisamos antes e pedimos novo aceite.", "If these terms change, we tell you first and ask you to accept again.", "Si estos términos cambian, te avisamos antes y pedimos que aceptes de nuevo.");
  add('termos.a8.t', "8. Lei", "8. Law", "8. Ley");
  add('termos.a8.d', "Estes termos seguem as leis do Brasil. Foro: o do domicílio de quem usa o FlipKin.", "These terms follow Brazilian law. Venue: the courts of the place where the user lives.", "Estos términos siguen las leyes de Brasil. Foro: el del domicilio de quien usa FlipKin.");
})();
