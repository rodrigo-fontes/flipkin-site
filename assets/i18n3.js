/* Textos novos: manchete, estante interativa e oferta de fundador. Sobrescreve chaves de i18n2.js quando repetidas. */
(function () {
  var T = window.FK_I18N = window.FK_I18N || {};
  var add = function (k, pt, en, es) { T[k] = { pt: pt, en: en, es: es }; };

  add('h.title', 'O app que te incentiva a ler mais e se divertir enquanto lê.', 'The app that gets you reading more, and having fun while you read.', 'La app que te anima a leer más y a divertirte mientras lees.');
  add('h.cta', 'QUERO MEU CARTUCHO PRATEADO', 'GET MY SILVER CARTRIDGE', 'QUIERO MI CARTUCHO PLATEADO');
  add('h.founder', 'Quem entra agora ganha um cartucho prateado com o próprio nome.', 'Join now and get a silver cartridge with your own name on it.', 'Quien entra ahora recibe un cartucho plateado con su propio nombre.');

  add('nav.shelf', 'ESTANTE', 'SHELF', 'ESTANTE');
  add('nav.inside', 'POR DENTRO', 'INSIDE', 'POR DENTRO');
  add('nav.founder', 'FUNDADOR', 'FOUNDER', 'FUNDADOR');

  /* estante interativa */
  add('e.kicker', 'EXPERIMENTE · ESTANTE', 'TRY IT · SHELF', 'PRUÉBALO · ESTANTE');
  add('e.title', 'Marque o que já leu e veja o mundo acender', 'Mark what you’ve read and watch the world light up', 'Marca lo que ya leíste y mira cómo se enciende el mundo');
  add('e.body', 'Três clássicos em domínio público, de três países. Cada livro lido acende o país no mapa-múndi, soma páginas e libera conquistas, como no app.', 'Three public-domain classics from three countries. Each book you finish lights up its country on the world map, adds pages and unlocks achievements, just like in the app.', 'Tres clásicos de dominio público, de tres países. Cada libro leído enciende su país en el mapamundi, suma páginas y desbloquea logros, como en la app.');
  add('e.mark', 'JÁ LI', 'I’VE READ IT', 'YA LO LEÍ');
  add('e.done', '✓ LIDO', '✓ READ', '✓ LEÍDO');
  add('e.books', 'LIVROS', 'BOOKS', 'LIBROS');
  add('e.pages', 'PÁGINAS', 'PAGES', 'PÁGINAS');
  add('e.countries', 'PAÍSES', 'COUNTRIES', 'PAÍSES');
  add('e.reset', 'Recomeçar', 'Start over', 'Empezar de nuevo');
  add('e.map', 'Mapa-múndi com os países dos livros lidos acesos', 'World map with the countries of the books you read lit up', 'Mapamundi con los países de los libros leídos encendidos');
  add('e.cover', 'Capas reais, em domínio público (Wikimedia Commons): 1ª edição de Dom Casmurro (Garnier); revista Hototogisu de abril de 1906, onde Botchan saiu pela primeira vez; e a edição Hetzel de 1871, de Jules Verne.', 'Real covers, public domain (Wikimedia Commons): Dom Casmurro’s first edition (Garnier); the April 1906 issue of Hototogisu magazine, where Botchan first appeared; and Hetzel’s 1871 edition of Jules Verne.', 'Portadas reales, de dominio público (Wikimedia Commons): 1.ª edición de Dom Casmurro (Garnier); la revista Hototogisu de abril de 1906, donde Botchan salió por primera vez; y la edición Hetzel de 1871, de Jules Verne.');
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
  add('s.body', '“Li metade de Botchan ontem” já basta: o bot entende frases, fotos de trechos e áudios. O app mostra estante, roteiro, mapa, mural e conquistas.', '“Read half of Botchan yesterday” is enough: the bot understands sentences, photos of passages and voice notes. The app shows your shelf, path, map, quote wall and achievements.', '“Ayer leí la mitad de Botchan” basta: el bot entiende frases, fotos de fragmentos y audios. La app muestra estante, ruta, mapa, mural y logros.');

  /* fundador */
  add('fd.kicker', 'SÓ PARA QUEM ENTRA AGORA', 'ONLY FOR EARLY JOINERS', 'SOLO PARA QUIEN ENTRA AHORA');
  add('fd.title', 'Seu cartucho prateado de fundador', 'Your silver founder cartridge', 'Tu cartucho plateado de fundador');
  add('fd.body', 'Quem entra na lista agora começa no app com um cartucho prateado com o seu nome e uma capinha exclusiva, desenhada pelo próprio app com artes no espírito dos jogos dos anos 80 e 90. Monte a sua aqui.', 'Join the list now and you start in the app with a silver cartridge bearing your name, plus an exclusive sleeve drawn by the app itself, with art in the spirit of 80s and 90s games. Build yours here.', 'Quien entra ahora en la lista empieza en la app con un cartucho plateado con su nombre y una funda exclusiva, dibujada por la propia app con arte al estilo de los juegos de los 80 y 90. Arma la tuya aquí.');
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
