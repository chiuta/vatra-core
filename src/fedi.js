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
  // fereastră mică: alegi serverul tău, se deschide editorul lui cu textul pregătit
  function share(text, lang) {
    const d = el('dialog'), form = el('form'), label = el('label', t(lang, 'server')), input = el('input'), ok = el('button', '🌐 ' + t(lang, 'share')), no = el('button', t(lang, 'cancel'));
    d.style.cssText = 'border:0;border-radius:18px;padding:20px;width:min(360px,92vw);box-shadow:0 20px 60px #0006';
    input.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:8px 0 14px;padding:12px;border:1px solid #bbb;border-radius:10px;font:inherit';
    ok.style.cssText = 'padding:12px 16px;border:0;border-radius:12px;background:#563acc;color:#fff;font:700 1em system-ui;margin-right:8px';
    no.style.cssText = 'padding:12px 14px;border:1px solid #bbb;border-radius:12px;background:#fff;font:inherit'; no.type = 'button';
    try { input.value = localStorage.getItem('fedi:server') || ''; } catch {}
    input.placeholder = 'mastodon.social'; input.autocapitalize = 'off'; input.spellcheck = false;
    label.append(input); form.append(label, ok, no); d.append(form);
    no.onclick = () => d.close(); d.onclose = () => d.remove();
    form.onsubmit = e => {
      e.preventDefault();
      const host = (input.value.trim() || 'mastodon.social').toLowerCase().replace(/^https?:\/\//, '').replace(/^.*@/, '').replace(/\/.*$/, '');
      if (!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(host)) { input.focus(); return; }
      try { localStorage.setItem('fedi:server', host); } catch {}
      window.open(`https://${host}/share?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      d.close();
    };
    document.body.append(d); d.showModal(); input.focus();
  }
  // postările publice cu eticheta: doar text, fără cele marcate sensibile; se cer numai la apăsare
  async function posts(tag, box, lang) {
    box.textContent = '…';
    try {
      const r = await fetch(`https://mastodon.social/api/v1/timelines/tag/${encodeURIComponent(tag)}?limit=12`);
      if (!r.ok) throw new Error(r.status);
      const list = (await r.json()).filter(p => !p.sensitive && !p.spoiler_text && p.visibility === 'public' && !p.account.bot).slice(0, 6);
      box.replaceChildren(...list.map(p => {
        const a = el('a'); a.className = 'post'; a.href = p.url; a.target = '_blank'; a.rel = 'noopener nofollow';
        const text = new DOMParser().parseFromString(p.content.replace(/<\/p>|<br\s*\/?>/g, ' '), 'text/html').body.textContent.trim();
        a.append(el('b', '@' + p.account.acct), el('span', text.slice(0, 280)), el('small', new Date(p.created_at).toLocaleDateString(lang)));
        return a;
      }));
      if (!list.length) box.textContent = t(lang, 'none');
    } catch { box.textContent = t(lang, 'none'); }
  }
  // etichetă proprie, ca să nu se amestece cu alte postări („banca”, „pompa”…)
  const tagFor = name => name === 'VATRA' ? 'VatraRO' : 'Vatra' + hashtag(name);
  globalThis.VatraFedi = { STR, t, tagFor, share, posts };
})();
