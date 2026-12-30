/* VATRA — fediversul: distribuire pe serverul ales și postările cu eticheta aplicației. Apache-2.0 — Alexio. */
'use strict';
(() => {
  const KEYS = ['share', 'server', 'title', 'text', 'show', 'none', 'try', 'live', 'start', 'all', 'cta', 'tag', 'cancel'];
  const RAW = {
    ro: 'Distribuie în fediversum|Serverul tău (ex. mastodon.social)|În fediversum|Rețeaua socială liberă: mii de servere, fără un singur stăpân. Postează cu eticheta de mai jos și apari aici.|Arată postările|Încă nu sunt postări cu această etichetă.|Încearcă:|Aplicația, pe viu|Pornește harta|Tot ce îți trebuie. Nimic în plus.|Deschide harta și spune și altora.|Vezi eticheta|Renunță',
    en: 'Share on the fediverse|Your server (e.g. mastodon.social)|On the fediverse|The free social network: thousands of servers, no single owner. Post with the hashtag below and show up here.|Show posts|No posts with this hashtag yet.|Try:|The app, live|Start the map|Everything you need. Nothing more.|Open the map and tell others.|Open the hashtag|Cancel',
    fr: 'Partager sur le fédivers|Votre serveur (ex. mastodon.social)|Sur le fédivers|Le réseau social libre : des milliers de serveurs, sans maître unique. Publiez avec le mot-dièse ci-dessous et apparaissez ici.|Afficher les messages|Pas encore de messages avec ce mot-dièse.|Essayez :|L’application en direct|Lancer la carte|Tout ce qu’il faut. Rien de plus.|Ouvrez la carte et parlez-en.|Voir le mot-dièse|Annuler',
    it: 'Condividi nel fediverso|Il tuo server (es. mastodon.social)|Nel fediverso|La rete sociale libera: migliaia di server, nessun padrone unico. Pubblica con l’hashtag qui sotto e comparirai qui.|Mostra i post|Ancora nessun post con questo hashtag.|Prova:|L’app dal vivo|Avvia la mappa|Tutto quello che serve. Niente di più.|Apri la mappa e dillo ad altri.|Apri l’hashtag|Annulla',
    es: 'Compartir en el fediverso|Tu servidor (p. ej. mastodon.social)|En el fediverso|La red social libre: miles de servidores, sin un único dueño. Publica con la etiqueta de abajo y aparecerás aquí.|Ver publicaciones|Aún no hay publicaciones con esta etiqueta.|Prueba:|La aplicación en vivo|Iniciar el mapa|Todo lo que necesitas. Nada más.|Abre el mapa y cuéntalo.|Ver la etiqueta|Cancelar',
    pt: 'Partilhar no fediverso|O seu servidor (ex.: mastodon.social)|No fediverso|A rede social livre: milhares de servidores, sem um único dono. Publique com a etiqueta abaixo e apareça aqui.|Ver publicações|Ainda não há publicações com esta etiqueta.|Experimente:|A aplicação ao vivo|Iniciar o mapa|Tudo o que precisa. Nada mais.|Abra o mapa e conte a outros.|Ver a etiqueta|Cancelar',
    de: 'Im Fediverse teilen|Dein Server (z. B. mastodon.social)|Im Fediverse|Das freie soziale Netz: tausende Server, kein einzelner Besitzer. Poste mit dem Hashtag unten und erscheine hier.|Beiträge anzeigen|Noch keine Beiträge mit diesem Hashtag.|Ausprobieren:|Die App live|Karte starten|Alles, was du brauchst. Nicht mehr.|Karte öffnen und weitersagen.|Hashtag ansehen|Abbrechen',
    hu: 'Megosztás a fediverzumban|A szervered (pl. mastodon.social)|A fediverzumban|A szabad közösségi háló: több ezer szerver, egyetlen gazda nélkül. Posztolj az alábbi címkével, és itt megjelensz.|Bejegyzések mutatása|Még nincs bejegyzés ezzel a címkével.|Próbáld ki:|Az alkalmazás élőben|Térkép indítása|Minden, ami kell. Semmi fölösleges.|Nyisd meg a térképet, és add tovább.|Címke megnyitása|Mégse',
    uk: 'Поділитися у федіверсі|Ваш сервер (напр. mastodon.social)|У федіверсі|Вільна соцмережа: тисячі серверів без єдиного власника. Напишіть допис із хештегом нижче — і з’явитеся тут.|Показати дописи|Дописів із цим хештегом ще немає.|Спробуйте:|Застосунок наживо|Запустити карту|Усе потрібне. Нічого зайвого.|Відкрийте карту й розкажіть іншим.|Відкрити хештег|Скасувати',
    ru: 'Поделиться в федивёрсе|Ваш сервер (напр. mastodon.social)|В федивёрсе|Свободная соцсеть: тысячи серверов без единого хозяина. Напишите пост с хештегом ниже — и появитесь здесь.|Показать посты|Постов с этим хештегом пока нет.|Попробуйте:|Приложение вживую|Запустить карту|Всё нужное. Ничего лишнего.|Откройте карту и расскажите другим.|Открыть хештег|Отмена',
    bg: 'Сподели във федивселената|Твоят сървър (напр. mastodon.social)|Във федивселената|Свободната социална мрежа: хиляди сървъри без един собственик. Публикувай с хаштага по-долу и се появи тук.|Покажи публикациите|Все още няма публикации с този хаштаг.|Опитай:|Приложението на живо|Стартирай картата|Всичко нужно. Нищо излишно.|Отвори картата и кажи на други.|Отвори хаштага|Отказ',
    sr: 'Подели у федиверзуму|Твој сервер (нпр. mastodon.social)|У федиверзуму|Слободна друштвена мрежа: хиљаде сервера без једног власника. Објави са хештегом испод и појави се овде.|Прикажи објаве|Још нема објава са овим хештегом.|Пробај:|Апликација уживо|Покрени мапу|Све што треба. Ништа више.|Отвори мапу и реци другима.|Отвори хештег|Откажи',
    mk: 'Сподели на федиверзумот|Твојот сервер (пр. mastodon.social)|На федиверзумот|Слободната социјална мрежа: илјадници сервери без еден сопственик. Објави со хаштагот подолу и појави се тука.|Прикажи објави|Сè уште нема објави со овој хаштаг.|Пробај:|Апликацијата во живо|Стартувај ја картата|Сè што ти треба. Ништо повеќе.|Отвори ја картата и кажи им на другите.|Отвори го хаштагот|Откажи',
    pl: 'Udostępnij w fediwersum|Twój serwer (np. mastodon.social)|W fediwersum|Wolna sieć społecznościowa: tysiące serwerów, bez jednego właściciela. Napisz post z hasztagiem poniżej i pojaw się tutaj.|Pokaż posty|Nie ma jeszcze postów z tym hasztagiem.|Wypróbuj:|Aplikacja na żywo|Uruchom mapę|Wszystko, czego trzeba. Nic więcej.|Otwórz mapę i powiedz innym.|Otwórz hasztag|Anuluj',
    cs: 'Sdílet do fediverza|Váš server (např. mastodon.social)|Ve fediverzu|Svobodná sociální síť: tisíce serverů bez jediného vlastníka. Napište příspěvek s hashtagem níže a objevíte se tady.|Zobrazit příspěvky|S tímto hashtagem zatím nic není.|Zkuste:|Aplikace naživo|Spustit mapu|Vše potřebné. Nic navíc.|Otevřete mapu a řekněte to dál.|Otevřít hashtag|Zrušit',
    sk: 'Zdieľať do fediverza|Váš server (napr. mastodon.social)|Vo fediverze|Slobodná sociálna sieť: tisíce serverov bez jediného vlastníka. Napíšte príspevok s hashtagom nižšie a objavíte sa tu.|Zobraziť príspevky|S týmto hashtagom zatiaľ nič nie je.|Skúste:|Aplikácia naživo|Spustiť mapu|Všetko potrebné. Nič navyše.|Otvorte mapu a povedzte to ďalej.|Otvoriť hashtag|Zrušiť',
    hr: 'Podijeli u fediverzumu|Tvoj poslužitelj (npr. mastodon.social)|U fediverzumu|Slobodna društvena mreža: tisuće poslužitelja bez jednog vlasnika. Objavi s hashtagom ispod i pojavi se ovdje.|Prikaži objave|Još nema objava s ovim hashtagom.|Isprobaj:|Aplikacija uživo|Pokreni kartu|Sve što treba. Ništa više.|Otvori kartu i reci drugima.|Otvori hashtag|Odustani',
    sq: 'Shpërnda në fediversë|Serveri yt (p.sh. mastodon.social)|Në fediversë|Rrjeti i lirë social: mijëra serverë, pa një pronar të vetëm. Posto me etiketën më poshtë dhe shfaqu këtu.|Shfaq postimet|Ende nuk ka postime me këtë etiketë.|Provo:|Aplikacioni drejtpërdrejt|Nis hartën|Gjithçka që duhet. Asgjë më shumë.|Hap hartën dhe tregoju të tjerëve.|Hap etiketën|Anulo',
    el: 'Κοινοποίηση στο fediverse|Ο διακομιστής σας (π.χ. mastodon.social)|Στο fediverse|Το ελεύθερο κοινωνικό δίκτυο: χιλιάδες διακομιστές, χωρίς έναν ιδιοκτήτη. Δημοσιεύστε με την ετικέτα παρακάτω και εμφανιστείτε εδώ.|Εμφάνιση αναρτήσεων|Δεν υπάρχουν ακόμη αναρτήσεις με αυτή την ετικέτα.|Δοκιμάστε:|Η εφαρμογή ζωντανά|Εκκίνηση χάρτη|Όλα όσα χρειάζεστε. Τίποτα παραπάνω.|Ανοίξτε τον χάρτη και πείτε το και σε άλλους.|Άνοιγμα ετικέτας|Άκυρο',
    hy: 'Կիսվել ֆեդիվերսում|Ձեր սերվերը (օր.՝ mastodon.social)|Ֆեդիվերսում|Ազատ սոցիալական ցանց՝ հազարավոր սերվերներ, առանց մեկ տիրոջ։ Հրապարակեք ստորև նշված պիտակով և հայտնվեք այստեղ։|Ցույց տալ գրառումները|Այս պիտակով գրառումներ դեռ չկան։|Փորձեք՝|Հավելվածը կենդանի|Բացել քարտեզը|Այն ամենը, ինչ պետք է։ Ոչ ավելին։|Բացեք քարտեզը և պատմեք ուրիշներին։|Բացել պիտակը|Չեղարկել',
    tr: 'Fediverse’te paylaş|Sunucunuz (ör. mastodon.social)|Fediverse’te|Özgür sosyal ağ: binlerce sunucu, tek bir sahibi yok. Aşağıdaki etiketle paylaşın, burada görünün.|Gönderileri göster|Bu etiketle henüz gönderi yok.|Deneyin:|Uygulama canlı|Haritayı başlat|Gereken her şey. Fazlası değil.|Haritayı açın ve başkalarına söyleyin.|Etiketi aç|Vazgeç',
    crh: 'Fediversede paylaşmaq|Serveriñiz (meselâ mastodon.social)|Fediversede|Serbest içtimaiy ağ: biñlerce server, tek saibi yoq. Aşağıdaki etiketnen yazıñız, mında körüniñiz.|Yazılarnı köstermek|Bu etiketnen endi yazı yoq.|Sıñap baqıñız:|Programma canlı|Haritanı başlatmaq|Kerek olğan er şey. Artığı yoq.|Haritanı açıñız ve başqalarğa aytıñız.|Etiketni açmaq|Lâğu etmek',
    rmy: 'Dikhav po fediverso|Tiro serveri (sar mastodon.social)|Ando fediverso|Slobodno socialno netto: mije serverya, bi jekhe rayesko. Bichhal vorba le etiketasa tele thaj avesa kathe.|Sikav le vorbe|Akana naj vorbe kale etiketasa.|Prubisar:|I aplikacia trajardi|Putar i harta|Sa so trobul. Khanchi maj but.|Putar i harta thaj phen avrenge.|Putar i etiketa|Mekh',
    rue: 'Здїляти у федіверсї|Ваш сервер (напр. mastodon.social)|У федіверсї|Слободна соціална сїть: тісячі серверів без єдного властника. Напиште з гештеґом долов і укажете ся ту.|Вказати приспевкы|Іщі не суть приспевкы з тым гештеґом.|Спробуйте:|Апка наживо|Пустити мапу|Вшытко потрібне. Ніч навеце.|Отворте мапу і повічте далшым.|Отворити гештеґ|Зрушыти',
    yi: 'טיילן אין פֿעדיווערס|אײַער סערווער (למשל mastodon.social)|אין פֿעדיווערס|די פֿרײַע געזעלשאַפֿטלעכע נעץ: טויזנטער סערווערס, אָן אַן איינציקן בעל־הבית. שרײַבט מיטן האַשטאַג אונטן און באַווײַזט זיך דאָ.|ווײַזן פּאָסטן|נאָך נישטאָ קיין פּאָסטן מיט דעם האַשטאַג.|פּרוּווט:|די אַפּליקאַציע לעבעדיק|עפֿענען די מאַפּע|אַלץ וואָס מען דאַרף. מער נישט.|עפֿנט די מאַפּע און זאָגט אַנדערע.|עפֿענען דעם האַשטאַג|אָפּזאָגן',
    eo: 'Kunhavigi en la fediverso|Via servilo (ekz. mastodon.social)|En la fediverso|La libera socia reto: miloj da serviloj, sen unu posedanto. Afiŝu kun la kradvorto sube kaj aperu ĉi tie.|Montri afiŝojn|Ankoraŭ neniu afiŝo kun ĉi tiu kradvorto.|Provu:|La aplikaĵo vive|Lanĉi la mapon|Ĉio bezonata. Nenio plia.|Malfermu la mapon kaj diru al aliaj.|Malfermi la kradvorton|Nuligi',
    la: 'In fediverso communicare|Servitrum tuum (e.g. mastodon.social)|In fediverso|Rete sociale liberum: milia servitrorum, nullo uno domino. Scribe cum titulo infra posito et hic apparebis.|Nuntios monstrare|Nondum sunt nuntii cum hoc titulo.|Experire:|Applicatio viva|Tabulam aperire|Omnia necessaria. Nihil amplius.|Aperi tabulam et aliis narra.|Titulum aperire|Desistere',
    ja: 'フェディバースで共有|あなたのサーバー（例: mastodon.social）|フェディバースで|自由なソーシャルネットワーク。何千ものサーバーがあり、唯一の所有者はいません。下のハッシュタグを付けて投稿すると、ここに表示されます。|投稿を表示|このハッシュタグの投稿はまだありません。|試す:|アプリを実際に|地図を開始|必要なものをすべて。余分なものはなし。|地図を開いて、みんなに伝えよう。|ハッシュタグを開く|キャンセル',
    ko: '페디버스에 공유|내 서버(예: mastodon.social)|페디버스에서|자유 소셜 네트워크: 수천 개의 서버, 단 하나의 주인은 없습니다. 아래 해시태그로 글을 올리면 여기에 나타납니다.|게시물 보기|이 해시태그의 게시물이 아직 없습니다.|사용해 보기:|실제 앱 화면|지도 시작|필요한 것만 모두.|지도를 열고 다른 사람에게도 알려 주세요.|해시태그 열기|취소',
    zh: '分享到联邦宇宙|你的服务器（如 mastodon.social）|在联邦宇宙|自由的社交网络：成千上万的服务器，没有唯一的主人。带上下面的话题标签发帖，就会出现在这里。|显示帖子|还没有带此标签的帖子。|试一试：|实时体验应用|启动地图|所需尽有，绝无多余。|打开地图，也告诉别人。|打开话题标签|取消'
  };
  const STR = Object.fromEntries(Object.entries(RAW).map(([l, s]) => [l, Object.fromEntries(s.split('|').map((v, i) => [KEYS[i], v]))]));
  const t = (lang, k) => (STR[lang] ?? STR.en)[k];
  const hashtag = name => name.normalize('NFD').replace(/\p{M}/gu, '').split(/\s+/).map(w => w[0] + w.slice(1).toLowerCase()).join('');
  const el = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
  const MORE_KEYS = ['platform', 'posts', 'videos', 'talks', 'copied', 'from'];
  const MORE = {
    ro: 'Platforma|Postări|Videoclipuri|Discuții|Text copiat. Lipește-l în postarea nouă.|Din fedivers', en: 'Platform|Posts|Videos|Discussions|Text copied. Paste it into a new post.|From the fediverse',
    fr: 'Plateforme|Messages|Vidéos|Discussions|Texte copié. Collez-le dans un nouveau message.|Depuis le fédivers', it: 'Piattaforma|Post|Video|Discussioni|Testo copiato. Incollalo in un nuovo post.|Dal fediverso',
    es: 'Plataforma|Publicaciones|Vídeos|Debates|Texto copiado. Pégalo en una publicación nueva.|Desde el fediverso', pt: 'Plataforma|Publicações|Vídeos|Discussões|Texto copiado. Cole-o numa nova publicação.|Do fediverso',
    de: 'Plattform|Beiträge|Videos|Diskussionen|Text kopiert. Füge ihn in einen neuen Beitrag ein.|Aus dem Fediverse', hu: 'Platform|Bejegyzések|Videók|Beszélgetések|Szöveg másolva. Illeszd be egy új bejegyzésbe.|A fediverzumból',
    uk: 'Платформа|Дописи|Відео|Обговорення|Текст скопійовано. Вставте його в новий допис.|З федіверсу', ru: 'Платформа|Посты|Видео|Обсуждения|Текст скопирован. Вставьте его в новый пост.|Из федивёрса',
    bg: 'Платформа|Публикации|Видеа|Дискусии|Текстът е копиран. Постави го в нова публикация.|От федивселената', sr: 'Платформа|Објаве|Видео|Разговори|Текст је копиран. Налепи га у нову објаву.|Из федиверзума',
    mk: 'Платформа|Објави|Видеа|Дискусии|Текстот е копиран. Залепи го во нова објава.|Од федиверзумот', pl: 'Platforma|Posty|Filmy|Dyskusje|Tekst skopiowany. Wklej go w nowym poście.|Z fediwersum',
    cs: 'Platforma|Příspěvky|Videa|Diskuse|Text zkopírován. Vložte ho do nového příspěvku.|Z fediverza', sk: 'Platforma|Príspevky|Videá|Diskusie|Text skopírovaný. Vložte ho do nového príspevku.|Z fediverza',
    hr: 'Platforma|Objave|Videozapisi|Rasprave|Tekst je kopiran. Zalijepi ga u novu objavu.|Iz fediverzuma', sq: 'Platforma|Postime|Video|Diskutime|Teksti u kopjua. Ngjite në një postim të ri.|Nga fediversi',
    el: 'Πλατφόρμα|Αναρτήσεις|Βίντεο|Συζητήσεις|Το κείμενο αντιγράφηκε. Επικολλήστε το σε νέα ανάρτηση.|Από το fediverse', hy: 'Հարթակ|Գրառումներ|Տեսանյութեր|Քննարկումներ|Տեքստը պատճենվեց։ Տեղադրեք նոր գրառման մեջ։|Ֆեդիվերսից',
    tr: 'Platform|Gönderiler|Videolar|Tartışmalar|Metin kopyalandı. Yeni bir gönderiye yapıştırın.|Fediverse’ten', crh: 'Platforma|Yazılar|Videolar|Muzakereler|Metin kopiyalandı. Yañı yazığa yapıştırıñız.|Fediversedan',
    rmy: 'Platforma|Vorbe|Videoa|Diskusie|Teksto kopirime. Čhu les ande nevi vorba.|Andar o fediverso', rue: 'Платформа|Приспевкы|Відеа|Дебаты|Текст скопірованый. Вложте го до нового приспевку.|З федіверсу',
    yi: 'פּלאַטפֿאָרמע|פּאָסטן|ווידעאָס|שמועסן|דער טעקסט איז קאָפּירט. קלעפּט אים אַרײַן אין אַ נײַעם פּאָסט.|פֿון פֿעדיווערס', eo: 'Platformo|Afiŝoj|Videoj|Diskutoj|Teksto kopiita. Algluu ĝin en novan afiŝon.|El la fediverso',
    la: 'Suggestum|Nuntii|Pelliculae|Disputationes|Textus descriptus est. In novum nuntium insere.|Ex fediverso', ja: 'プラットフォーム|投稿|動画|ディスカッション|テキストをコピーしました。新しい投稿に貼り付けてください。|フェディバースから',
    ko: '플랫폼|게시물|동영상|토론|텍스트를 복사했습니다. 새 게시물에 붙여 넣으세요.|페디버스에서', zh: '平台|帖子|视频|讨论|文本已复制，请粘贴到新帖子中。|来自联邦宇宙'
  };
  for (const [l, s] of Object.entries(MORE)) s.split('|').forEach((v, i) => { STR[l][MORE_KEYS[i]] = v; });
  for (const [l, [a, b, n]] of Object.entries({"da":[["Del i fediverset","Din server (fx mastodon.social)","I fediverset","Det frie sociale netværk: tusindvis af servere, ingen enkelt ejer. Skriv med hashtagget herunder, og bliv vist her.","Vis opslag","Ingen opslag med dette hashtag endnu.","Prøv:","Appen live","Start kortet","Alt, hvad du behøver. Intet mere.","Åbn kortet, og fortæl det videre.","Åbn hashtagget","Annuller"],["Platform","Opslag","Videoer","Diskussioner","Teksten er kopieret. Sæt den ind i et nyt opslag.","Fra fediverset"],"Intet at vise lige nu."],"nl":[["Delen op de fediverse","Jouw server (bijv. mastodon.social)","Op de fediverse","Het vrije sociale netwerk: duizenden servers, geen enkele baas. Post met de hashtag hieronder en verschijn hier.","Berichten tonen","Nog geen berichten met deze hashtag.","Probeer:","De app, live","Kaart starten","Alles wat je nodig hebt. Niets meer.","Open de kaart en vertel het door.","Hashtag openen","Annuleren"],["Platform","Berichten","Video’s","Discussies","Tekst gekopieerd. Plak hem in een nieuw bericht.","Uit de fediverse"],"Nu niets te tonen."],"et":[["Jaga fediversumis","Sinu server (nt mastodon.social)","Fediversumis","Vaba suhtlusvõrk: tuhanded serverid, ükski pole peremees. Postita alloleva teemaviitega ja ilmud siia.","Näita postitusi","Selle teemaviitega postitusi veel pole.","Proovi:","Rakendus otse","Käivita kaart","Kõik vajalik. Ei midagi üleliigset.","Ava kaart ja räägi teistele.","Ava teemaviide","Loobu"],["Platvorm","Postitused","Videod","Arutelud","Tekst kopeeritud. Kleebi see uude postitusse.","Fediversumist"],"Praegu pole midagi näidata."],"fi":[["Jaa fediversumissa","Palvelimesi (esim. mastodon.social)","Fediversumissa","Vapaa sosiaalinen verkko: tuhansia palvelimia, ei yhtä omistajaa. Julkaise alla olevalla aihetunnisteella, niin näyt täällä.","Näytä julkaisut","Tällä aihetunnisteella ei ole vielä julkaisuja.","Kokeile:","Sovellus livenä","Avaa kartta","Kaikki tarpeellinen. Ei mitään ylimääräistä.","Avaa kartta ja kerro muille.","Avaa aihetunniste","Peruuta"],["Alusta","Julkaisut","Videot","Keskustelut","Teksti kopioitu. Liitä se uuteen julkaisuun.","Fediversumista"],"Ei näytettävää juuri nyt."],"ga":[["Roinn ar an bhfeidí-chruinne","Do fhreastalaí (m.sh. mastodon.social)","Ar an bhfeidí-chruinne","An líonra sóisialta saor: na mílte freastalaí, gan úinéir aonair. Postáil leis an haischlib thíos agus beidh tú le feiceáil anseo.","Taispeáin postálacha","Níl postálacha leis an haischlib seo fós.","Triail:","An aip, beo","Tosaigh an léarscáil","Gach rud atá uait. Faic eile.","Oscail an léarscáil agus inis do dhaoine eile.","Oscail an haischlib","Cealaigh"],["Ardán","Postálacha","Físeáin","Comhráite","Téacs cóipeáilte. Greamaigh i bpostáil nua é.","Ón bhfeidí-chruinne"],"Níl aon rud le taispeáint faoi láthair."],"lv":[["Dalīties fediversā","Tavs serveris (piem., mastodon.social)","Fediversā","Brīvais sociālais tīkls: tūkstošiem serveru, neviena vienīgā īpašnieka. Publicē ar zemāk redzamo tēmturi un parādies šeit.","Rādīt ierakstus","Ar šo tēmturi ierakstu vēl nav.","Pamēģini:","Lietotne tiešraidē","Sākt karti","Viss vajadzīgais. Nekā lieka.","Atver karti un pastāsti citiem.","Atvērt tēmturi","Atcelt"],["Platforma","Ieraksti","Video","Diskusijas","Teksts nokopēts. Ielīmē to jaunā ierakstā.","No fediversa"],"Pašlaik nav ko rādīt."],"lt":[["Dalytis fediverse","Jūsų serveris (pvz., mastodon.social)","Fediverse","Laisvas socialinis tinklas: tūkstančiai serverių, nė vieno šeimininko. Skelbkite su žemiau esančia grotažyme ir pasirodysite čia.","Rodyti įrašus","Įrašų su šia grotažyme dar nėra.","Pabandykite:","Programėlė gyvai","Paleisti žemėlapį","Viskas, ko reikia. Nieko daugiau.","Atverkite žemėlapį ir papasakokite kitiems.","Atverti grotažymę","Atšaukti"],["Platforma","Įrašai","Vaizdo įrašai","Diskusijos","Tekstas nukopijuotas. Įklijuokite į naują įrašą.","Iš fediverso"],"Šiuo metu nėra ką rodyti."],"mt":[["Aqsam fil-fediverse","Is-server tiegħek (eż. mastodon.social)","Fil-fediverse","In-netwerk soċjali ħieles: eluf ta’ servers, bla sid wieħed. Ippubblika bil-hashtag t’hawn taħt u tidher hawn.","Uri l-postijiet","Għad m’hemmx postijiet b’dan il-hashtag.","Ipprova:","L-app, diretta","Ibda l-mappa","Kulma teħtieġ. Xejn aktar.","Iftaħ il-mappa u għid lill-oħrajn.","Iftaħ il-hashtag","Ikkanċella"],["Pjattaforma","Posts","Vidjows","Diskussjonijiet","Test ikkupjat. Waħħlu f’post ġdid.","Mill-fediverse"],"Xejn x’turi bħalissa."],"sl":[["Deli v fediverzumu","Vaš strežnik (npr. mastodon.social)","V fediverzumu","Svobodno družbeno omrežje: na tisoče strežnikov, brez enega lastnika. Objavite s spodnjim ključnikom in se pokažite tukaj.","Pokaži objave","Objav s tem ključnikom še ni.","Poskusite:","Aplikacija v živo","Zaženi zemljevid","Vse, kar potrebujete. Nič več.","Odprite zemljevid in povejte drugim.","Odpri ključnik","Prekliči"],["Platforma","Objave","Videi","Razprave","Besedilo kopirano. Prilepite ga v novo objavo.","Iz fediverzuma"],"Trenutno ni ničesar za prikaz."],"sv":[["Dela i fediversum","Din server (t.ex. mastodon.social)","I fediversum","Det fria sociala nätverket: tusentals servrar, ingen enskild ägare. Skriv med hashtaggen nedan så syns du här.","Visa inlägg","Inga inlägg med den här hashtaggen än.","Prova:","Appen, live","Starta kartan","Allt du behöver. Inget mer.","Öppna kartan och berätta för andra.","Öppna hashtaggen","Avbryt"],["Plattform","Inlägg","Videor","Diskussioner","Texten kopierad. Klistra in den i ett nytt inlägg.","Från fediversum"],"Inget att visa just nu."],"ar":[["شارك في الفيديفرس","خادمك (مثلاً mastodon.social)","في الفيديفرس","الشبكة الاجتماعية الحرة: آلاف الخوادم بلا مالك واحد. انشر بالوسم أدناه لتظهر هنا.","اعرض المنشورات","لا منشورات بهذا الوسم بعد.","جرّب:","التطبيق مباشرةً","ابدأ الخريطة","كل ما تحتاج إليه. لا أكثر.","افتح الخريطة وأخبر غيرك.","افتح الوسم","إلغاء"],["المنصة","منشورات","مقاطع فيديو","نقاشات","نُسخ النص. الصقه في منشور جديد.","من الفيديفرس"],"لا شيء لعرضه الآن."]})) STR[l] = Object.fromEntries([...a.map((v, i) => [KEYS[i], v]), ...b.map((v, i) => [MORE_KEYS[i], v]), ['nothing', n]]);
  for (const [l, [a, b, n]] of Object.entries({"id":[["Bagikan di fediverse","Server Anda (mis. mastodon.social)","Di fediverse","Jejaring sosial bebas: ribuan server, tanpa pemilik tunggal. Unggah dengan tagar di bawah dan muncul di sini.","Tampilkan kiriman","Belum ada kiriman dengan tagar ini.","Coba:","Aplikasinya, langsung","Mulai peta","Semua yang Anda perlukan. Tidak lebih.","Buka peta dan beri tahu yang lain.","Buka tagar","Batal"],["Platform","Kiriman","Video","Diskusi","Teks disalin. Tempel di kiriman baru.","Dari fediverse"],"Belum ada yang bisa ditampilkan."],"hi":[["फ़ेडिवर्स पर साझा करें","आपका सर्वर (जैसे mastodon.social)","फ़ेडिवर्स पर","मुक्त सामाजिक नेटवर्क: हज़ारों सर्वर, कोई एक मालिक नहीं। नीचे के हैशटैग के साथ पोस्ट करें और यहाँ दिखें।","पोस्ट दिखाएँ","इस हैशटैग की अभी कोई पोस्ट नहीं।","आज़माएँ:","ऐप, लाइव","नक्शा शुरू करें","जो चाहिए वह सब। बस उतना ही।","नक्शा खोलें और दूसरों को बताएँ।","हैशटैग खोलें","रद्द करें"],["मंच","पोस्ट","वीडियो","चर्चाएँ","पाठ कॉपी हो गया। नई पोस्ट में चिपकाएँ।","फ़ेडिवर्स से"],"अभी दिखाने को कुछ नहीं।"]})) STR[l] = Object.fromEntries([...a.map((v, i) => [KEYS[i], v]), ...b.map((v, i) => [MORE_KEYS[i], v]), ['nothing', n]]);
  for (const [l, [a, b, n]] of Object.entries({"fa":[["هم‌رسانی در فدیورس","سرور شما (مثلاً mastodon.social)","در فدیورس","شبکهٔ اجتماعی آزاد: هزاران سرور، بدون مالک واحد. با هشتگ زیر بنویسید تا اینجا دیده شوید.","نمایش فرسته‌ها","هنوز فرسته‌ای با این هشتگ نیست.","امتحان کنید:","برنامه، زنده","نقشه را آغاز کنید","هرچه لازم دارید. نه بیشتر.","نقشه را باز کنید و به دیگران بگویید.","باز کردن هشتگ","لغو"],["سکو","فرسته‌ها","ویدیوها","گفت‌وگوها","متن رونوشت شد. در فرستهٔ تازه بچسبانید.","از فدیورس"],"اکنون چیزی برای نمایش نیست."],"ur":[["فیڈیورس پر شیئر کریں","آپ کا سرور (مثلاً mastodon.social)","فیڈیورس پر","آزاد سماجی نیٹ ورک: ہزاروں سرور، کوئی واحد مالک نہیں۔ نیچے دیے ہیش ٹیگ کے ساتھ پوسٹ کریں اور یہاں نظر آئیں۔","پوسٹیں دکھائیں","اس ہیش ٹیگ کی ابھی کوئی پوسٹ نہیں۔","آزمائیں:","ایپ، براہِ راست","نقشہ شروع کریں","جو چاہیے وہ سب۔ بس اتنا ہی۔","نقشہ کھولیں اور دوسروں کو بتائیں۔","ہیش ٹیگ کھولیں","منسوخ کریں"],["پلیٹ فارم","پوسٹیں","ویڈیوز","مباحثے","متن کاپی ہو گیا۔ نئی پوسٹ میں چسپاں کریں۔","فیڈیورس سے"],"ابھی دکھانے کو کچھ نہیں۔"]})) STR[l] = Object.fromEntries([...a.map((v, i) => [KEYS[i], v]), ...b.map((v, i) => [MORE_KEYS[i], v]), ['nothing', n]]);
  for (const [l, [a, b, n]] of Object.entries({"he":[["שיתוף בפדיברס","השרת שלכם (למשל mastodon.social)","בפדיברס","הרשת החברתית החופשית: אלפי שרתים, בלי בעלים יחיד. פרסמו עם התגית שלמטה ותופיעו כאן.","הצגת פוסטים","אין עדיין פוסטים עם התגית הזו.","נסו:","היישום, בשידור חי","להפעלת המפה","כל מה שצריך. לא יותר.","פתחו את המפה וספרו לאחרים.","פתיחת התגית","ביטול"],["פלטפורמה","פוסטים","סרטונים","דיונים","הטקסט הועתק. הדביקו אותו בפוסט חדש.","מהפדיברס"],"אין כרגע מה להציג."],"sw":[["Shiriki kwenye fediverse","Seva yako (mf. mastodon.social)","Kwenye fediverse","Mtandao huru wa kijamii: maelfu ya seva, hakuna mmiliki mmoja. Chapisha kwa alama ya reli hapa chini uonekane hapa.","Onyesha machapisho","Bado hakuna machapisho yenye alama hii.","Jaribu:","Programu, moja kwa moja","Anzisha ramani","Kila unachohitaji. Si zaidi.","Fungua ramani na uwaambie wengine.","Fungua alama ya reli","Ghairi"],["Jukwaa","Machapisho","Video","Mijadala","Maandishi yamenakiliwa. Yabandike katika chapisho jipya.","Kutoka fediverse"],"Hakuna cha kuonyesha kwa sasa."]})) STR[l] = Object.fromEntries([...a.map((v, i) => [KEYS[i], v]), ...b.map((v, i) => [MORE_KEYS[i], v]), ['nothing', n]]);
  for (const s of 'ro:Nimic de arătat acum.|en:Nothing to show right now.|fr:Rien à afficher pour le moment.|it:Niente da mostrare per ora.|es:Nada que mostrar por ahora.|pt:Nada para mostrar de momento.|de:Derzeit nichts anzuzeigen.|hu:Most nincs mit mutatni.|uk:Зараз нічого показати.|ru:Сейчас нечего показать.|bg:В момента няма какво да се покаже.|sr:Тренутно нема шта да се прикаже.|mk:Моментално нема што да се прикаже.|pl:Na razie nie ma czego pokazać.|cs:Zatím není co zobrazit.|sk:Zatiaľ nie je čo zobraziť.|hr:Trenutačno nema ničega za prikaz.|sq:Asgjë për të shfaqur tani.|el:Τίποτα προς εμφάνιση τώρα.|hy:Այս պահին ցուցադրելու բան չկա։|tr:Şu an gösterilecek bir şey yok.|crh:Şimdi köstermege bir şey yoq.|rmy:Akana naj khanči te sikavas.|rue:Теперь нич на указаня.|yi:איצט איז נישטאָ וואָס צו ווייַזן.|eo:Nenio por montri nun.|la:Nunc nihil est quod ostendatur.|ja:今は表示できるものがありません。|ko:지금은 표시할 내용이 없습니다.|zh:暂时没有可显示的内容。'.split('|')) STR[s.slice(0, s.indexOf(':'))].nothing = s.slice(s.indexOf(':') + 1);
  // cum primește fiecare platformă un text de distribuit (e = codificare URL, u = legătura, h = titlul)
  const e = encodeURIComponent;
  const PLATFORMS = {
    'Mastodon': (x) => `share?text=${e(x.text)}`,
    'Pleroma / Akkoma': x => `share?message=${e(x.text)}`,
    'Misskey / Sharkey': x => `share?text=${e(x.text)}`,
    'Friendica': x => `compose?title=${e(x.title)}&body=${e(x.text)}`,
    'Hubzilla': x => `rpost?title=${e(x.title)}&body=${e(x.text)}`,
    'Diaspora': x => `bookmarklet?url=${e(x.url)}&title=${e(x.title)}&notes=${e(x.text)}`,
    'Lemmy': x => `create_post?url=${e(x.url)}&title=${e(x.title)}`,
    'Mbin': x => `new/link?url=${e(x.url)}`,
    'Pixelfed': null // nu are adresă de distribuire: copiem textul și deschidem serverul
  };
  function shareUrl(platform, host, text) {
    const make = PLATFORMS[platform];
    return `https://${host}/` + (make ? make({ text, title: text.split('\n')[0], url: text.match(/https:\/\/\S+/)?.[0] ?? '' }) : '');
  }
  // ce căutăm în fedivers pentru fiecare aplicație: [etichetă Mastodon, expresie pentru videoclipuri și discuții]
  const TOPICS = {
    vatra: ['openstreetmap', 'openstreetmap'], banca: ['parkbench', 'park bench'], bancomatul: ['cashless', 'cash machine'], bustul: ['streetart', 'street art'], catelul: ['dogsofmastodon', 'dog park'],
    cetatea: ['castle', 'castle'], cismeaua: ['drinkingwater', 'drinking water'], defibrilatorul: ['cpr', 'defibrillator'], farmacia: ['pharmacy', 'pharmacy'], ghiseul: ['egovernment', 'public services'],
    ierisiazi: ['oldphotos', 'old photos'], leaganul: ['playground', 'playground'], peronul: ['trains', 'railway station'], piata: ['farmersmarket', 'farmers market'], plamanul: ['trees', 'urban trees'],
    pompa: ['fuelprices', 'gas station'], popasul: ['camping', 'camping'], posta: ['postbox', 'post office'], primarul: ['urbanism', 'city council'], priza: ['electricvehicles', 'ev charging'],
    raftul: ['libraries', 'public library'], rampa: ['accessibility', 'wheelchair'], saua: ['cycling', 'bike parking'], scutul: ['emergencypreparedness', 'emergency preparedness'], semnul: ['accessibility', 'accessibility'],
    spitalul: ['publichealth', 'hospital'], statia: ['publictransport', 'public transport'], tomberonul: ['recycling', 'recycling'], trecerea: ['walkability', 'pedestrian'], troita: ['woodenchurch', 'wooden church'],
    wifi: ['freewifi', 'public wifi'], zidul: ['heritage', 'heritage'], liber: ['parking', 'parking'], tronul: ['publictoilets', 'public toilet']
  };
  const date = (d, lang) => new Date(d).toLocaleDateString(lang);
  const plain = html => new DOMParser().parseFromString(String(html).replace(/<\/p>|<br\s*\/?>/g, ' '), 'text/html').body.textContent.trim();
  const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); };
  const item = (url, head, body, foot) => {
    const a = el('a'); a.className = 'post'; a.href = url; a.target = '_blank'; a.rel = 'noopener nofollow';
    a.append(el('b', head), el('span', body.slice(0, 240)), el('small', foot));
    return a;
  };
  const has = (title, q) => q.split(' ').every(w => title.toLowerCase().includes(w));
  // titlurile și textele cu vulgarități nu se afișează
  const rude = text => /\b(shit|fuck|bitch|cunt|asshole|porn|sex|pula|pizd|muie|fute)/i.test(text);
  // numai la apăsare; doar text, fără conținut marcat sensibil, fără roboți
  const SOURCES = {
    async posts(tag, topic, lang) {
      const get = h => json(`https://mastodon.social/api/v1/timelines/tag/${e(h)}?limit=20`).catch(() => []);
      const [own, more] = await Promise.all([get(tag), get(topic[0])]);
      return [...new Map([...own, ...more].map(p => [p.url, p])).values()].filter(p => !p.sensitive && !p.spoiler_text && p.visibility === 'public' && !p.account.bot && !rude(plain(p.content))).slice(0, 6)
        .map(p => item(p.url, '@' + p.account.acct, plain(p.content), date(p.created_at, lang)));
    },
    async videos(tag, topic, lang) {
      const r = await json(`https://sepiasearch.org/api/v1/search/videos?search=${e(topic[1])}&nsfw=false&count=50`);
      return r.data.filter(v => !v.nsfw && !rude(v.name) && has(`${v.name} ${(v.tags ?? []).join(' ')}`, topic[1])).slice(0, 6).map(v => item(v.url, '▶ ' + v.name, v.channel.displayName + ' · ' + v.account.host, date(v.publishedAt, lang)));
    },
    async talks(tag, topic, lang) {
      const r = await json(`https://lemmy.world/api/v3/search?q=${e(topic[1])}&type_=Posts&sort=TopYear&limit=30`);
      return r.posts.filter(p => !p.post.nsfw && !p.community.nsfw && !p.post.removed && !p.post.deleted && !rude(p.post.name) && has(p.post.name, topic[1])).slice(0, 6)
        .map(p => item(p.post.ap_id, p.post.name, p.community.title, `💬 ${p.counts.comments} · ${date(p.post.published, lang)}`));
    }
  };
  function style() {
    if (document.getElementById('fedi-css')) return;
    const s = el('style', '.fedi-tabs{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:14px 0}.fedi-tabs button{padding:8px 14px;border-radius:99px;border:1px solid #9d8fdc;background:#fff;color:#3b2596;font:700 .9em system-ui;cursor:pointer}.fedi-tabs button[aria-pressed=true]{background:#563acc;color:#fff}.fedi-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;text-align:left}.fedi-list .post{display:flex;flex-direction:column;gap:5px;background:#f4f2fb;color:#16131f;border-radius:14px;padding:14px;text-decoration:none;font-size:.9em;overflow-wrap:anywhere}.fedi-list small{color:#5c576e}.fedi-list:not(:has(a)){display:block;text-align:center}');
    s.id = 'fedi-css'; document.head.append(s);
  }
  const keyOf = tag => tag === 'VatraRO' ? 'vatra' : tag.replace(/^Vatra/, '').toLowerCase();
  function panel(box, tag, lang) {
    style();
    const tabs = el('div'), list = el('div'), topic = TOPICS[keyOf(tag)] ?? TOPICS.vatra;
    tabs.className = 'fedi-tabs'; list.className = 'fedi-list'; list.setAttribute('aria-live', 'polite');
    for (const kind of Object.keys(SOURCES)) {
      const b = el('button', t(lang, kind)); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.onclick = async () => {
        for (const x of tabs.children) x.setAttribute('aria-pressed', x === b);
        list.textContent = '…'; list.dataset.kind = kind;
        let found = [];
        try { found = await SOURCES[kind](tag, topic, lang); } catch { /* serverul nu răspunde */ }
        if (list.dataset.kind !== kind) return;
        list.replaceChildren(...found);
        if (!found.length) list.textContent = t(lang, kind === 'posts' ? 'none' : 'nothing');
      };
      tabs.append(b);
    }
    box.replaceChildren(tabs, list);
  }
  // fereastră: alegi platforma și serverul tău, plus ce se postează în fedivers despre subiect
  function share(text, lang) {
    const d = el('dialog'), form = el('form'), pick = el('select'), input = el('input'), ok = el('button', '🌐 ' + t(lang, 'share')), no = el('button', t(lang, 'cancel')), note = el('p'), more = el('div');
    const l1 = el('label', t(lang, 'platform')), l2 = el('label', t(lang, 'server'));
    const field = 'display:block;width:100%;box-sizing:border-box;margin:6px 0 12px;padding:11px;border:1px solid #bbb;border-radius:10px;font:inherit;background:#fff';
    d.style.cssText = 'border:0;border-radius:18px;padding:20px;width:min(520px,94vw);max-height:88vh;box-shadow:0 20px 60px #0006;color:#16131f';
    pick.style.cssText = input.style.cssText = field;
    ok.style.cssText = 'padding:12px 16px;border:0;border-radius:12px;background:#563acc;color:#fff;font:700 1em system-ui;margin-right:8px';
    no.style.cssText = 'padding:12px 14px;border:1px solid #bbb;border-radius:12px;background:#fff;font:inherit'; no.type = 'button';
    for (const name of Object.keys(PLATFORMS)) pick.append(el('option', name));
    try { input.value = localStorage.getItem('fedi:server') || ''; pick.value = localStorage.getItem('fedi:platform') || 'Mastodon'; } catch {}
    if (!pick.value) pick.value = 'Mastodon';
    input.placeholder = 'mastodon.social'; input.autocapitalize = 'off'; input.spellcheck = false;
    l1.append(pick); l2.append(input); form.append(l1, l2, ok, no, note);
    d.append(form, el('h3', t(lang, 'from')), more);
    no.onclick = () => d.close(); d.onclose = () => d.remove();
    form.onsubmit = ev => {
      ev.preventDefault();
      const host = (input.value.trim() || 'mastodon.social').toLowerCase().replace(/^https?:\/\//, '').replace(/^.*@/, '').replace(/\/.*$/, '');
      if (!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(host)) { input.focus(); return; }
      try { localStorage.setItem('fedi:server', host); localStorage.setItem('fedi:platform', pick.value); } catch {}
      if (!PLATFORMS[pick.value]) { navigator.clipboard?.writeText(text).then(() => { note.textContent = t(lang, 'copied'); }, () => { note.textContent = text; }); }
      window.open(shareUrl(pick.value, host, text), '_blank', 'noopener');
      if (PLATFORMS[pick.value]) d.close();
    };
    panel(more, text.match(/#(Vatra\w+)/)?.[1] ?? 'VatraRO', lang);
    document.body.append(d); d.showModal(); input.focus();
  }
  // etichetă proprie, ca să nu se amestece cu alte postări („banca”, „pompa”…)
  const tagFor = name => name === 'VATRA' ? 'VatraRO' : 'Vatra' + hashtag(name);
  globalThis.VatraFedi = { STR, t, tagFor, share, panel, shareUrl };
})();
