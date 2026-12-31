/**
 * Ibikubiye mu blog ya ALIPAX — Ikirundi (RN).
 * Imiterere ikwiye n’iyo mu gifaransa no mu cyongereza: slugs n’id za h2 zimwe.
 */
export default {
  'comment-structurer-base-de-donnees-perenne': {
    title: 'Uko wubaka ububiko bw’amakuru burambye kugira ngo ishirahamwe ryawe rikore neza',
    seoTitle: 'Uko wubaka ububiko bw’amakuru burambye (PostgreSQL) | ALIPAX',
    seoDescription: 'Uburyo bwo gutunganya amakuru, index n’umutekano w’ibikorwa: amahame meza ya PostgreSQL yo gufasha ishirahamwe ryawe.',
    excerpt: 'Umuharuro (clés), amategeko, index n’ibikorwa binyuze: imizi ihagaze neza yo gufasha amakuru yawe kuba meza igihe ishirahamwe rikura.',
    lead: 'Porogarama ihuta kandi itera umutekano itangira mbere y’iboneza (interface): itangirira mu miterere y’ububiko bw’amakuru. Dore amategeko tukoresha muri porogarama z’abakiriya bacu i Bujumbura na Uvira.',
    imageAlt: 'Porogarama yo mu rubuga ikerekana konti z’amafranga — igisobanuro co kubaka ububiko bw’amakuru ALIPAX',
    tags: ['PostgreSQL', 'Ububiko bw’amakuru', 'Architecture', 'SQL'],
    blocks: [
      { type: 'p', text: 'Mu porogarama z’ishirahamwe, igicuruzwa kibeshwa mu kubara, amafranga yishurwa kabiri canke urutonde rwibagirana mu kosa ntibikosa bigufi vy’iboneza: n’isabora ry’amafranga kandi umukiriya abura ukwizera. Ububiko bw’amakuru niwo murinzore wa nyuma muri ibyo bikorwa. Niko gituma tububaka kuva ku munsi wa mbere nk’igice c’ibanze c’umurimo, ntis’aho abika amakuru uko bishoboye.' },
      { type: 'h2', id: 'normaliser-avant-optimiser', text: '1. Banza ugeze amakuru mu murongo (normalisation) mbere yo guhuta' },
      { type: 'p', text: 'Amategeko akomeye mu buhinga bw’amakuru ashingiye kuri normalisation ni uko dutagomba gusubiriza amakuru mu bice bitandukanye. Gutandukanya abakiriya, ibicuruzwa, ibitumwa n’ibigize bitumwa birinda ko aderesi imwe canke igiciro kimwe bibikwa ahantu runaka runaka. Igihe amakuru ahinduka, ahindukira aho kimwe: niko gikwirwa c’imizi y’ububiko (3FN).' },
      { type: 'p', text: 'Hariho ibisigazwa bifite isoni neza, nk’ukubika igiciro c’akanya k’ugucuruza mu murongo w’ibiciye kugira ngo amafatura y’ibanze adahinduka igihe igiciro mu gatunguru cahindutse. Ariko iyo nshamwa igomba kuba umugambi ushiraho kandi wurikidzwa mu mabasa, si ikosa ry’ibiganiro.' },
      { type: 'h2', id: 'contraintes-et-types', text: '2. Rinda amakuru ukoresheje ubwoko n’amategeko' },
      { type: 'p', text: 'Ntwitangeye kuri forme yo mu browser gusa: abakoresha bashobora kuyinyuza, API na yo ishobora guhamagiriwa diregika. Ububiko bw’amakuru bwenyine bugomba kwanga amakuru adakwiye ukoresheje ibikoresho bihuje PostgreSQL:' },
      { type: 'ul', items: [
        'NOT NULL na UNIQUE ku mirongo igomba izo ngingo (numero y’umukiriya, nimero y’ibiciye idakorwa kabiri).',
        'FOREIGN KEY kugira ngo umurongo w’ibiciye ujye ujya ku bitumwa canke ku bicuruzwa biriho.',
        'CHECK kugira ngo hafatanwe igibanira (stock) gusigara hasi ya zero canke amafranga kuba zero (nk’agaragaza CHECK (montant > 0)).',
        'Ubwoko NUMERIC / DECIMAL bwihagaze neza ku mafranga — ntukoreshe FLOAT ugirango ngo ntibone amakosa y’ibiringo.',
        'TIMESTAMPTZ ifitanije n’isaha ya akahebu kugira ngo imikorere yose irekurwa neza hagati ya Bujumbura, Uvira n’amahanga.'
      ] },
      { type: 'h2', id: 'index-avec-mesure', text: '3. Shira index ku bijyanye n’ibisabwa by’ukuri' },
      { type: 'p', text: 'Index ihuta ibirwemwo ariko inyorera kuri buri gushira canke kuvugurura kandi irafata ikibanza ku disiki. Aho gushira index kuri buri kirangiri kimwe kubera ko ubigeneye, tangira ku bintu bigendanye n’uko porogarama yawe ikoresha amakuru: gushaka umukiriya mu numero ya telefone, kuraba ibiciye by’igihe runaka, gushiraho fayirutu zidasohotse.' },
      { type: 'code', label: 'SQL — Gupima ikibazwa giherereza', code: 'EXPLAIN ANALYZE\nSELECT id, reference, total\nFROM commandes\nWHERE client_id = 42\n  AND statut = \'validee\'\nORDER BY created_at DESC\nLIMIT 20;' },
      { type: 'p', text: 'EXPLAIN ANALYZE wugura uko ikibazwa kirihokera n’igihe cy’intambwe yose. Niyo nyungu yawe y’ibanze mbere yo gushiraho index ijyanye n’ibisabwa no kuringaniza.' },
      { type: 'h2', id: 'transactions-acid', text: '4. Koresha ibikorwa binyuze (transactions) ku bice bifise agaciro' },
      { type: 'p', text: 'Igihe igikorwa kimwe giheza ku mirongo myinshi — nk’ukuvana amafranga kuri konti imwe no kubishira kuri iyindi, kugabanya igibanira no kubika icuruzwa — ivyo bintu vyose bigomba kuba ikiborano kimwe (transaction atomique). Cyangwa vyose birakwiye, cyangwa nta na kimwe gihindutse: niko kwitwararika ACID kwa PostgreSQL gutuma icupurwa rya reseau canke ikosa mu porogarama ntibirekereza ikiborano hagati.' },
      { type: 'p', text: 'Ku kwishura no kwemera ibiva hanze, ongeraho urupapuro rwo kubara ikiborano kimwe (nk’inyojyambere y’ikiborano irindwa na UNIQUE). Niba reseau yaciye hanyuma ikibazo kisubirwamwo, ububiko bwanga ikiborano gishikana inyuma aho kubitsa amafranga kabiri.' },
      { type: 'h2', id: 'migrations-et-sauvegardes', text: '5. Shiraho migrations zihambirwa kandi ugenzere ubutsa bw’amakuru' },
      { type: 'p', text: 'Imiterere y’amakuru ihinduka iyo ibitabazi byongera: ingingo nshasha, amasomo mashasha, index nshasha. Hinduka ryose rigomba kugendanirwa na migration SQL ihambirwa, isomwa n’ishyirwa nk’umwe mu nzira zose (développement, test, production). Rindira guhindura ibintu ku maboko kuri serveur y’umukoreshaji kuko ni soko y’urwangiro rukomeye hagati y’ibikorwa.' },
      { type: 'p', text: 'Nyuma, amakuru y’amatungwa (sauvegardes) afise agaciro ugerako ashobora kugarurwa iyo ukeneye. Shiraho gutwara amakuru ku gihe gateganijwe, ayashire ku giti cy’ikindi kibanza (serveur itandukanye), kandi urebe ko ashobora kugarurwa neza.' },
      { type: 'callout', title: 'Inyungu ngenderwako', text: 'Ububiko bw’amakuru burambye butungwa neza bitewe n’ibintu bine: imiterere neza igerekeranywa, amategeko arinze amakuru, index zishingiye ku byabereyemo kandi n’ibikorwa binyuze kuri buri gikorwa gifise akarorero.' }
    ]
  },

  'paiement-mobile-ecommerce-burundi-rdc': {
    title: 'E-commerce no kwishura kuri telefone mu Burundi no muri RDC: uko wubaka iduka rizerekanwa',
    seoTitle: 'E-commerce no kwishura mobile mu Burundi & RDC | ALIPAX',
    seoDescription: 'Kubaka urubuga rw’icuruzwa rukwiye i Burundi no muri Sud-Kivu: urupapuro rwa telefone, kwishura mobile kugenziwe kuri serveur, kwizera kw’abakiriya.',
    excerpt: 'Mobile money, reseau idahagaze neza, kwizera kw’abakiriya: uko wubaka inzira yo gucuruza ikora neza i Bujumbura na Uvira.',
    lead: 'Gushira iduka rya mbere kuri Internet i Bujumbura, Uvira canke mu karere k’Ibiyaga Bigera atari ugusubiranya modeli y’i Burayi. Imigenzo yo kwishura kuri telefone no guhagarara kwa reseau bisaba amatora atandukanye mu buryo bwo gukoresha no mu miterere.',
    imageAlt: 'Porogarama y’urubuga rw’icuruzwa ku isoko ry’imyenda n’ubukerarugendo bw’Afrika y’uburasirazuba',
    tags: ['E-commerce', 'Mobile money', 'Umukiriya', 'Burundi'],
    blocks: [
      { type: 'p', text: 'Abaguzi n’abacuruzi bo mu karere bakoresha cyane telefone nk’icapiro cyabo c’ibanze. Tuzibitse, iduka z’icuruzwa kuri Internet nyinshi zisama ku rupapuro rwa nyuma (paiement): ibakete bidasobanutse neza, amafranga y’itwaro y’ibiciye yazimyeko, kwishura kutemezwa canke ibiciye vyibagirana igice ca reseau gihe iciye. Gushira icuruzwa kizira guhinduka bisaba kubanza gupima uko ibintu biri mu karere.' },
      { type: 'h2', id: 'mobile-dabord-simple', text: '1. Tangira ku telefone: urupapuro ruhagaze kandi rwihuta' },
      { type: 'p', text: 'Urupapuro rw’igicuruzwa rigomba kuvuguka vuba n’iyo reseau ya telefone ikozwa kidahagaze neza: amasoka yagabanyiwe mu format WebP, ibipimo vibikwa mbere kugira ngo urupapuro ruteze kurenga, amagambo magufi n’ibipingwa bikomeye byoroha kugakinywa na nkumi.' },
      { type: 'p', text: 'Gabanya umubare w’intambwe mbere yo gucuruza. Ku buri rupapuro rushya, abashitsi bamwe barekera. Inzira ishimishije y’intambwe zitatu — ibakete, amakuru y’aho itwaro rijya, uburyo bwo kwishura — ifitaniye n’igisumbizamwo kigaragara kwizera neza kuruta formula ndende.' },
      { type: 'h2', id: 'mobile-money-verifie-serveur', text: '2. Genzura buri kwishura kuri serveur, nt’ibice bo ku telefone' },
      { type: 'p', text: 'Niko kintu c’umutekano giherereza. Ukwo umukiriya ajya ku rupapuro rw’ishimwe canke yerekana ishusho ya ecran ntibihamya ko amafranga yishuriwe. Kumenyesha kwishura bigomba kuzishira kuri kugenzura kuri serveur ukoresheje uburyo bwemewe bwa porogarama yo kwishura ukoresha.' },
      { type: 'ul', items: [
        'Genzura ibitangazo by’kwishura (webhooks) ukoresheje uburyo bwo kwitiranya bwemewe na sosiyete yo kwishura.',
        'Baza API ya statut ya kwishura iyo itangazo riponje, reseau yagenzura canke igihe kirerutse (timeout).',
        'Rinda guha amafranga kabiri ukoresheje nimero yihariye y’ikiborano n’ibikorwa bishobora gusubirwamwo (idempotents).',
        'Bika igisobanuro gihambirwa na isaha ry’isaha ry’ibiciye byose (birindiriye, byemejwe, byanze, byasubijwe).',
        'Ntushire umunero w’ibanga (clé secrète) mu code JavaScript igendana na porogarama yo mu rubuga.'
      ] },
      { type: 'h2', id: 'prix-transport-confiance', text: '3. Sohora ibiciro, itwaro n’igihe bigaragara' },
      { type: 'p', text: 'Gushikama ni ngendo y’ubucuruzi. Andika neza amafranga akoreshwa (FBu, USD canke CDF bijanye n’isoko), ibiciro by’itwaro mbere yo kwemeza icuruzwa, ahahana itwaro — nko mu nzigwa ya Bujumbura, canke i Uvira — n’igihe itegekanyijwe ryo guterana.' },
      { type: 'p', text: 'Shiriho na wayo yoroheje yo guhura n’abakiriya bihuse (WhatsApp, guhamagara) kuri buri kibazo cy’icuruzwa. Mu karere kacu, ubushobozi bwo kwandika canke guhamagara umuntu ubonetse burushijeho kwizera kuruta formula nta mazina.' },
      { type: 'h2', id: 'gerer-pics-et-ruptures', text: '4. Fata igibanira neza kandi uganire neza amakosa' },
      { type: 'p', text: 'Nta kindi gisimbura ukwizera kw’iduka nk’ugurisha ibiciye vyarashize canke gukora amafranga kabiri igice kinini c’ugusumba kantu inshuro ebyiri. Mu buhinga, ikipingwa c’icuruzwa kigomba gufungwa mugihe ibisabwa birikuja, igibanira kigomba kugenzurwa canke kubikwa mu transaction, kandi buri kosa rigomba kugaragaza ubutumwa bw’ukuri bugira uko umukiriya agomba kugendera.' },
      { type: 'h2', id: 'accompagner-dans-la-duree', text: '5. Tegura ibijanya n’ibijyana nawe: fayirutu, igibanira n’umukiriya' },
      { type: 'p', text: 'Iduka riyo kuri Internet ntirabaho ryishwe ryenyine: rigomba guhuza n’umukorere wawe w’umunsi ku munsi (kurondera igibanira, kohereza ibiciye, fayirutu zikwiye imiterere y’akahebu). Tukunda imiterere y’ibice byegeranira (modulaire) ishobora gukura intambwe nyuma y’intambwe — mbere iduka ritere umutekano, hanyuma tableau de bord yo gucunga canke porogarama ya telefone mugihe umubare w’icuruzwa uri kurema.' },
      { type: 'callout', title: 'Inyungu ngenderwako', text: 'E-commerce inyuma mu Burundi no muri RDC yihuriza: urupapuro ruhagaze kwa telefone, ibiciro bigaragara mu ndangakibanza y’akahebu, kugenzura kwishura ku serveur n’umuntu mu bona byihuse ubonetse.' }
    ]
  },

  'seo-local-bujumbura-uvira-pme': {
    title: 'SEO y’akarere i Bujumbura na Uvira: uko abakiriya bagushakira kuri Google',
    seoTitle: 'SEO local i Bujumbura & Uvira: inama z’abafasha ALIPAX',
    seoDescription: 'Tegura ubutungwa bwa Google bw’ishirahamwe ryawe i Bujumbura, Uvira no muri Sud-Kivu: Google Business Profile, amagambo y’akarere, ubwato bw’urupapuro.',
    excerpt: 'Karte ya Google, gushakisha kuri telefone, adresi zimwe: intambwe zikwiye kugira ngo ubonekane mu karere.',
    lead: 'Iyo umukiriya ashaka « porogarama Bujumbura », « hospitali Uvira » canke « icuruzwa ry’imyenda »: ibikorwa byinshi by’ubucuruzi butangirira kuri telefone. Dore uko wategura ubukurikirane bwawe kuri Internet ku bisabwa vyo gushakisha.',
    imageAlt: 'Porogarama ya caisse no kubika amakuru y’igibanira mu bucuruzi',
    tags: ['SEO local', 'Google', 'Kugaragara', 'Ishirahamwe'],
    blocks: [
      { type: 'p', text: 'Kugaragara mu ngero za mbere za Google ntibisaba ubwoba canke kugura link z’ibinyoma. Moteur de recherche zishaka kugaragaza igisubizo gikwiye, gikomeye kandi gishikiye ku kibazo c’umukoresha. Ku ishirahamwe ryo mu Burundi canke mu Sud-Kivu, bigomba guhuriwa hagati y’urubuga rwawe, amakuru y’ishirahamwe no kuvamwo kw’ivy’amakuru wandika.' },
      { type: 'h2', id: 'fiche-google-business-profile', text: '1. Tegura neza karte yawe ya Google Business Profile' },
      { type: 'p', text: 'Karte yawe ya Google niyo abakiriya babona mbere, mbere y’uko baza kuraba urubuga rwawe. Iyerekana aho uriko kuri Maps, amasaha yo gukora, numero za telefone n’amasoka. Menya ko uwayigereye, irambuye kandi ivuguruwe, ukagaragaza neza umudugudu wawe n’umutumba (nk’i Maramvya muri Bujumbura, canke i Kibondwe muri Uvira).' },
      { type: 'ul', items: [
        'Izina ry’ishirahamwe rimwe, aderesi imwe na numero ya telefone imwe kuri Google, ku rubuga no mu mbuga z’imigendano (réseaux sociaux).',
        'Ubwoko bukuru (catégorie principale) bukerekana umurimo wawe nyakuri, burwemwo n’imikorere minini.',
        'Amasaha y’ukuri yo gukora agenziwe neza, anyongeragwa ku musi mukuru (jours fériés).',
        'Amasoka akomoka ku bantu bawe, aho mukorera canke ku mirimo yanyu — ntay’abandi mwayamuse muri Internet.'
      ] },
      { type: 'h2', id: 'pages-locales-utiles', text: '2. Andika amapapuro asubiza ibibazo by’ukuri by’akarere' },
      { type: 'p', text: 'Urupapuro rw’ibanze rumwe ntirushobora kugaragara ku mirimo yawe yose. Andika amasomo yiyoberanyije ku mirimo yawe ikomeye, usobanura neza ivyo ukora, kuri bande (Bujumbura, Uvira, Sud-Kivu, Burundi, RDC...) no kugerera uko bakuhamagara.' },
      { type: 'p', text: 'Andika mu ngezi z’abakiriya bawe nt’usitire gusa mu magambo y’abahinguzi. Kwandika inyandiko zizibaza ibibazo by’ukuri — nko uko tugikora kuri uyu blog — bigererera abashitsi bafise ibishimangiro kandi biyereka ubumenyi bwawe mbere y’uko umukiriya aguhamagara.' },
      { type: 'h2', id: 'vitesse-et-mobile-seo', text: '3. Tera agaciro ku bwato bwo gufunguka kuri telefone' },
      { type: 'p', text: 'Urubuga rutwara amasegonda cumi n’atanu gufunguka kuri telefone ya 3G rupfusha abashitsi bwinshi kandi ruraterwa mu ngero za Google kuri telefone. Gaba amasoka, gabanya JavaScript, kandi menya ko inyandiko isomwa neza kuri ecran y’uburebure bwa 360px.' },
      { type: 'p', text: 'Mu buhinga, fata ibice bihagaze ariko bitari biremwo: title yihariye yerekana neza ibikubiye mu rupapuro (hagati ya 50 na 60 inyuguti), meta description yongera ukwitabira (clic), canonical zisohoye neza, sitemap.xml ivuguruwe neza na robots.txt iteguwe neza.' },
      { type: 'h2', id: 'donnees-structurees-confiance', text: '4. Koresha amakuru mategekanyije (données structurées) mu ukuri' },
      { type: 'p', text: 'Amakuru mategekanyije (JSON-LD bijanye na schema.org) fasha Google kumenya uwo muriwe: izina ry’ishirahamwe, aderesi, numero za telefone, amasaha n’akarere. Ku nyandiko za blog, BlogPosting ihambira uwandika, italiki yo gushira hanze n’ishusho y’ibanze.' },
      { type: 'p', text: 'Amategeko agenderwako: ntushire muri JSON-LD ico kitari ku rupapuro rw’ukuri. Amakuru y’ibinyoma, ibipimo (notes) vy’ibinyoma canke aderesi z’ibinyoma bishira kuremba ukwizera no kwishiriza imbavura ya Google.' },
      { type: 'h2', id: 'mesurer-et-persister', text: '5. Pima ibisubizo kandi urambye mu mugambi' },
      { type: 'p', text: 'SEO ni umugambi w’amezi, nt’igikorwa c’umunsi umwe: ibisubizo bigaragara bishobora kujya nyuma y’ibyumweru bitarikiro by’inyandiko nziza. Kurikirana amagambo abakiriya bashaka kuri Google ukoresheje ibikoresho vy’analytics, hanyuma uvugurure amapapuro afise umushikiramuko aho kwongera amapapuro atariho na kimwe.' },
      { type: 'callout', title: 'Inyungu ngenderwako', text: 'SEO y’akarere idazima iterwa ku bintu bitatu: amakuru y’ukuri ageraniye aho hose, urubuga ruhuta kandi rukora neza kuri telefone, n’inyandiko itanga ibisubizo ku bibazo by’abakiriya i Bujumbura, Uvira no mu bindi bice.' }
    ]
  },

  'securite-application-web-bonnes-pratiques': {
    title: 'Umutekano w’amaporogarama yo mu rubuga: imitwarire 7 yo kurinda ishirahamwe no kw’abakiriya',
    seoTitle: 'Umutekano w’urubuga: imitwarire 7 y’ibipimo ALIPAX',
    seoDescription: 'SQL injection, uburenganzira, code y’ibanga, HTTPS: uko imitwarire 7 y’umutekano w’amaporogarama y’ibikorwa vyanditswe n’umutohoji w’amakosa (bug hunter).',
    excerpt: 'SQL injection, guhita ibihamagarwa bibujijwe, code z’ibanga mu JavaScript: ingingo zitagomba kunyurwa kuva mu code ya mbere.',
    lead: 'Ibyo kuvunwa ntibisaba ishirahamwe rinini gusa. Porogarama nto y’ibikorwa, urubuga rw’abakiriya canke iduka riryihuta kuri Internet guhera ku munsi watangiriye. Dore imitwarire tukoresha nk’abahinguzi b’ikoranabuhanga n’abatorwa w’amakosa (bug hunters).',
    imageAlt: 'Porogarama y’umumaro wa santé cyangwa y’ishirahamwe ikerekana umutekano w’amakuru',
    tags: ['Umutekano', 'Bug hunting', 'Imitwarire myiza', 'Backend'],
    blocks: [
      { type: 'p', text: 'Umutekano ntushirwaho ku munsi wa nyuma nka certificat SSL wenyine. Wubakwa intambwe nyuma y’intambwe: mu bubiko bw’amakuru, mu API, mu miterere ya serveur no mu mitwarire ya buri munsi y’abahinguzi. Dore ibintu 7 bigomba kugenzurwa ku porogarama y’umwuga yose.' },
      { type: 'h2', id: 'requetes-parametrees', text: '1. Koresha SQL paramétrées kurwego wose' },
      { type: 'p', text: 'SQL injection itera igihe umuntu wanga ashira mu murongo w’inyandiko canke mu URL code y’inkuru ya SQL. Iyo code yawe ihuza strings z’abakoresha diregika mu query, ashobora gusoma, guhindura canke kumeshwa amakuru yawe yose.' },
      { type: 'p', text: 'Umuti ni wira kandi ntiguhinduka: twiganya imiterere y’ibisabwa no bikamwajo ukoresheje ibisabwa bitegereje (prepared statements) bika pilote za base de données (placeholders $1, $2 canke ?). Ntugumana ibintu binokeziwe n’abakoresha uhuze mu code SQL.' },
      { type: 'h2', id: 'controle-acces-serveur', text: '2. Genzura uburenganzira kuri serveur kuri buri kibazo' },
      { type: 'p', text: 'Kubita ibutwa rya « Admin » mu maso rwiza ntibirinda URL ibiheibereza. Uwase umwe ashobora guhamagara API diregika ukoresheje ikoresho nk’i curl. Buri gice gifise agaciro kigomba kugenzura ibintu bibiri kuri serveur: umukoresha yinjiye (authentifié)? Kandi aritagira uburenganzira bwo gubona ico bice runaka (nt’ice c’umukiriya ukundi byo kubitsa umubare mu URL).' },
      { type: 'h2', id: 'secrets-hors-frontend', text: '3. Shira imbangi zose hanze y’ibiboneka ku bumoso' },
      { type: 'p', text: 'Clés secrètes zo kwishura, password za base de données, token za API: nta na kimwe muri ibyo gihabwa mu JavaScript igenda mu browser canke muri dépôt Git yerekeye. Izo mpangi zihwera gusa muri variables d’environnement za serveur, zisomwa porogarama igururiwa.' },
      { type: 'p', text: 'Ku ruhande rw’umukoresha, clés zigenewe kubera public gusa zifise amategeko arinze kuri serveur (nk’ibikoresho vya Supabase rls) ni zo zikwiye kuba. Ushobora gushaka: ibintu vyose bihereza ku browser ni public.' },
      { type: 'h2', id: 'validation-et-echappement', text: '4. Genzura ivyo bingizwa kandi hindura ivyo asohoza' },
      { type: 'p', text: 'Genzura ku serveur ubwoko, uburebure n’imere y’akazi (email, telefone, amafranga, itariki) kandi wange ibirenga ibipimo bihuje. Kugira ngo uhumeza, koresha uburyo bwica code nk’inyandiko — nk’i textContent mu JavaScript aho kwakoresha innerHTML — kugira ngo code ya JavaScript ivunjwe ntishirwe mu maso y’abandi (XSS).' },
      { type: 'h2', id: 'https-et-en-tetes', text: '5. Fata HTTPS kandi shira en-têtes z’umutekano' },
      { type: 'p', text: 'HTTPS igomba kuba ngenderwako aho hose, kusanze no ku masomo adafise ikibazo. Shiraho en-têtes za HTTP zirwanya ibice vy’imbavura: X-Content-Type-Options: nosniff, X-Frame-Options: DENY (canke frame-ancestors), Referrer-Policy idatewe kure na Content-Security-Policy (CSP) ivugururwa ku domaine zawe za nyakuri.' },
      { type: 'h2', id: 'mots-de-passe-et-sessions', text: '6. Rinda amagambo y’ibanga n’ibikorwa vya session' },
      { type: 'p', text: 'Ijambo ry’ibanga (password) ntiryigumizwa mu nyandiko isanzwe canke na hash yoroheje. Koresha fonction ihambirwa password nka Argon2id, bcrypt canke scrypt ifitaniye n’umunero (sel) wihariye kuri buri mukoresha. Fata kandi umubare w’ingero z’ugusuzuma kwinjira (brute force) kandi utuke cookies za session muri HttpOnly na Secure.' },
      { type: 'h2', id: 'dependances-et-sauvegardes', text: '7. Vugurura ibikoresho biva hanze (dépendances) kandi ubike amakuru' },
      { type: 'p', text: 'Imitero (attaques) myinshi ikoresha amakosa yaboneye mu kwezi gahora ariko yavuguruwe mu vugururo rushya. Kurikirana amatangazo y’umutekano ku dépendances zawe, shira ibirimwo vuba kandi bika amakuru buri gihe ubone ko bishobora kugarurwa. Umutekano ni ugendana n’igihe, atari ikintu ukora kumwe kanda ntikisubirwamwo.' },
      { type: 'callout', title: 'Inyungu ngenderwako', text: 'Ntwitangeye kuri browser, shira amabazo yawe yose muri SQL paramétrées, genzura buri muri serveur kandi shira amabanga yose hanze y’frontend: iyo mitwe ine irafasha gukumira amakosa menshi y’urubuga.' }
    ]
  },

  'application-web-ou-mobile-choisir': {
    title: 'Porogarama yo mu rubuga canke ya telefone: uko uhitoranya n’umugambi wawe',
    seoTitle: 'Porogarama ya web canke mobile: uko uhitoranya | ALIPAX',
    seoDescription: 'Web, mobile native canke hybride: ibisuzuma by’ibiciro, gihe, kugenza porogarama no gukora ntada Internet kugira ngo uhitoranye neza.',
    excerpt: 'Budget, maintenance, magasin de téléchargement, gukora ntada reseau: rukumbure inama zacu mbere y’uko utandika.',
    lead: 'Ni kimwe mu bibazo abakiriya bacu babaza cyane i Bujumbura na Uvira. Hagati ya porogarama yo mu rubuga, iy’agaciro yashuka muri stores canke porogarama huriwe (hybride), igitekerezo kigomba kuzishirira ku bakoresha nyakuri atari ku myidango y’akanya.',
    imageAlt: 'Porogarama ya telefone y’amafranga ierekana amasahani y’amafranga no kugenza ibimaze',
    tags: ['Application web', 'Mobile', 'Stratégie', 'Développement'],
    blocks: [
      { type: 'p', text: 'Kuhitoranya hagati y’urubuga no kwa mobile bigeragezwa na budget yawe y’iteramo (développement), ibiciro vy’ugenza porogarama mu myaka igiye kujya no kugerera uko abakiriya bakoresha serivise yawe. Inama izobye igomba kujya mu mikorere yawe ya buri munsi atari mu mihamya y’ikoranabuhanga.' },
      { type: 'h2', id: 'application-web-accessibilite', text: '1. Porogarama yo mu rubuga: iboneka aho hose, nta download' },
      { type: 'p', text: 'Porogarama yo mu rubuga yubatswe neza iruguka diregika mu browser ya Android, iPhone canke mu ordinateur. Umukoresha ntarekwa kujya muri store canke gushuka vugururo rikomeye — ibintu bihagaze iyo igibanga (stockage) cya telefone gitoya.' },
      { type: 'ul', items: [
        'Code imwe uko guhingura no kugenza ku bipimana vyose.',
        'Imipaka (mises à jour) zihuta kuri serveur: buri mukoresha ahabwa version iheruka ako kanya.',
        'Amasomo y’igihugu bishakishwa muri Google.',
        'Ibiciro vyo ku mvune (coût initial) n’ibyo kugenza porogarama biri kumuzwa kuruta iy’ibice vya Android na iOS byigenga.'
      ] },
      { type: 'h2', id: 'application-mobile-natif', text: '2. Porogarama ya telefone native: igihe imikore y’ikoresho canke kutari na reseau bishaka' },
      { type: 'p', text: 'Porogarama native yubatswe ku Android canke iOS iba ikomeye iyo umurimo ukeneye imikore y’igihanika (téléphone): notifications push zikora n’iyo porogarama idafunguwe, gukoresha caméra n’ibisuzuma (capteurs), kugenzura aho umuntu ari buri gihe (géolocalisation), canke gukora igihe kirekire nta reseau hanyuma guhuza nyuma (synchronisation).' },
      { type: 'p', text: 'Mu nyungu, fata ibipimo vya kugenza systeme ebyiri (cyangwa framework cross-platform yatoranijwe neza), guhereza mu stores n’ibihe vy’ivugururwa by’abakoresha badahora bavugurura porogarama zabo.' },
      { type: 'h2', id: 'realite-terrain-connectivite', text: '3. Uganire na miterere y’ukuri ya reseau n’ibipimana' },
      { type: 'p', text: 'I Bujumbura nk’i Uvira, ubwato bwa reseau bwa Internet bugira ubunini butandukanye bitewe n’aho ugendereye n’isaha. Interface igendeye kuri fibre nticacika igashika aho umukoresha ari. Na kuberiki uhitamo, banza tegura: ibintu bigufi vyo gufungura mbere, ubutumwa bukwiye iyo reseau yaciye, ubushobozi bwo gusubiramo igikorwa utavuye ku ntangiriro, no kugaba amasoka neza.' },
      { type: 'h2', id: 'approche-progressive', text: '4. Uburyo bwo gutera: tangira ku rubuga, ukura nyuma' },
      { type: 'p', text: 'Ku mishinga myinshi y’amashirahamwe atoyi, ibitaro (ONG) canke abashaka kubaka serivise nshasha, tuvuga ko bategurwa intambwe. Emezako umurimo wawe uwanze ukoresheje porogarama yo mu rubuga itere umutekano kandi ihuta (bita PWA iyo ishobora kubikwa mu telefone kandi ikora neza na reseau). Igihe abakoresha ba buri munsi bamaze kuba benshi n’ibikenewe vyaragatse, wongera porogarama ya telefone ikozeseza API imwe.' },
      { type: 'p', text: 'Ubu buryo burinda kupfusha budget yawe yinshi muri porogarama ya telefone iduhura mbere y’uko menya ko abakiriya bawe bazayikoresha neza.' },
      { type: 'h2', id: 'questions-avant-decider', text: '5. Ibibazo 5 ukwiye kubaza wenyine mbere yo kuhitamo' },
      { type: 'ul', items: [
        'Abakoresha bange baremewe bari bifuza gushira porogarama mu telefone yabo canke bifuza kuyigera vuba na link?',
        'Serivise yange igomba gukora amasaha atatse Internet?',
        'Nkeneye real push notifications canke SMS n’ibikurikira WhatsApp birahagije?',
        'Budget yange ya buri mwaka n’ingahi yo kugenza porogarama no kuvugurura?',
        'Abakiriya b’ejo bazanye neza uko bamwibonera: gushakisha kuri Google, gufatana link canke muri store?'
      ] },
      { type: 'callout', title: 'Inyungu ngenderwako', text: 'Ku mishinga myinshi y’ibikorwa, porogarama yo mu rubuga y’ikoranabuhanga iheze (mobile-first) itanga umuhigo mwinshi mu bijanye n’ibisabwa. Porogarama ya telefone native igenderera aho ibishaka by’ukuri — gukora kirekire nta Internet, capteurs, notifications z’agaciro — vishaka.' }
    ]
  },

  'optimiser-vitesse-site-web-core-web-vitals': {
    title: 'Ubwato bw’urubuga: uko wongera Core Web Vitals no gukurija abashitsi kuba abakiriya',
    seoTitle: 'Core Web Vitals: uko wongera ubwato bw’urubuga | ALIPAX',
    seoDescription: 'LCP, INP na CLS bisobanuriwe neza: ongera ubwato bwo gufunguka kw’urubuga, ukwibutsa neza no guhagara kw’ibintu kuri telefone.',
    excerpt: 'LCP, INP, CLS nta gusobanura bikabije: ivyo bipimo vya Google bishaka kuvuga no kugerera uko ubiwongera neza.',
    lead: 'Ubwato bw’urubuga atari icyizere cya test nambere: ni igihe n’inyumbe y’umukoresha, cyane cyane kuri telefone. Dore uko tusobanura Core Web Vitals n’ibishobora kugabanya amasegonda by’ukuri.',
    imageAlt: 'Interface moderne yo kuraba amakuru n’ibishobozwa vyo kupima ubwato',
    tags: ['Performance web', 'Core Web Vitals', 'SEO technique', 'Optimisation'],
    blocks: [
      { type: 'p', text: 'Iyo umushitsi akunye kuri link yawe ikurikije kuri Google canke WhatsApp hanyuma araba ecran itemye (blanche) amasegonda menshi, kwizera kumwibagirana. Google ipima ubu buhura bw’umukoresha ukoresheje ibipimo bitatu bivugwa Core Web Vitals: LCP, INP na CLS.' },
      { type: 'h2', id: 'comprendre-lcp-inp-cls', text: '1. Menya LCP, INP na CLS mu rurimi ruroho' },
      { type: 'ul', items: [
        'LCP (Largest Contentful Paint) ipima igihe gitwara kugira ngo ikitangwa c’ibanze kiboneke — mbere n’ishusho y’ibanze canke title. Igipimo Google yifata: segonda 2,5 canke pfoyi (moins).',
        'INP (Interaction to Next Paint) ipima ubwato bwo kwitabira iyo umukoresha yakanze butwa (bouton), menu ifunguwe canke utangiye kwandika. Igipimo: milliseconds 200 canke pfoyi.',
        'CLS (Cumulative Layout Shift) ipima uko ibice vy’urupapuro bishituka by’ibintu atategerezwe mugihe urupapuro rufunguka. Igipimo: 0,1 canke pfoyi.'
      ] },
      { type: 'h2', id: 'images-poids-et-format', text: '2. Tangira ku masoka: gabanya ubunini bwawo' },
      { type: 'p', text: 'Ku masomo menshi y’urubuga, amasoka adagabaniye niwo bikoreshwa (données) vyinshi. Guhindura amasoka aremereye (mégaoctets) muri WebP yagenewe urupapuro bigabanya ubunini inshuro 5 kugeza kuri 10, nta mpaka iboneka ku maso.' },
      { type: 'code', label: 'HTML — Ishusho yagabanijwe kandi yegerekanwe neza', code: '<img\n  src="/assets/images/exemple.webp"\n  alt="Ibisobanuro nyakuri by’ishusho"\n  width="1400" height="876"\n  loading="lazy"\n  decoding="async"\n/>' },
      { type: 'p', text: 'Ibisobanuro bibiri bigeragezwa: loading="lazy" igomba ku masoka ari munsi (aho umukoresha agomba kumanika urupapuro ngo abisome) gusa — ntibigomba ku ishusho y’ibanze igaragara ku isura ya mbere kugirango iboneke ako kanya (ishobora gukoresha fetchpriority="high"). Kugenzura buri gihe width na height buha navigateur gushiraho ikibanza gisabwa neza: niwo muti wa mbere w’ikintu cyo kushituka kw’ibice (CLS).' },
      { type: 'h2', id: 'scripts-js-et-fonts', text: '3. Gabanya code JavaScript iremereye n’imyandiko (polices)' },
      { type: 'p', text: 'Scripts iremereye zifunga canke zinyorera thread y’ibikorwa mu navigateur, kandi bigabanya INP. Shira scripts zawe muri modules (type="module") canke koresha defer, rinda kugeretseza bibliothèques zishobora gukora kimwe kandi sukura code idakoreshwa mbere yo gushira mu kazi (production).' },
      { type: 'p', text: 'Ku mitwe y’inyandiko (polices), gabanya umubare w’imitwe (graisses) utshuka, koresha font-display: swap kugira ngo inyandiko y’ibanze (secours) iboneke ako kanya kandi preconnect ugire kuri domaine zikoreshwa nyakuri ku mvune gusa.' },
      { type: 'h2', id: 'mise-en-cache-et-cdn', text: '4. Koresha cache n’akarere ka réseau de diffusion (CDN)' },
      { type: 'p', text: 'Gushira fichiers statiques mu réseau de diffusion (CDN) bigera data hafi y’abashitsi mu bihugu no kugabanya latence. Shiraho en-têtes za cache zikodwa neza (nko igihe kirekire ku fichiers vifise version, kandi ku rupapuro rwa HTML kugenzura kugira ngo abashitsi babe bafise amakuru mashasha).' },
      { type: 'p', text: 'Compression Brotli canke gzip ku fichiers za HTML, CSS, JavaScript na JSON na yo igabanya ibikorwa vyoherezwa ku forfait ya telefone.' },
      { type: 'h2', id: 'mesurer-en-conditions-reelles', text: '5. Pima kuri bipimana by’ukuri na reseau y’ukuri' },
      { type: 'p', text: 'Urubuga rupimwa gusa ku ordinateur ifitaniye kuri fibre ntivugurura ko yihuta nk’uko abakiriya bawe babumva. Koresha PageSpeed Insights ngo ubone ibisubizo by’laboratoire (Lighthouse) n’ibyo baturage ba Chrome mu kibanza (CrUX) iyo biriho, hanyuma ugenze intambwe zawe ku maboko kuri smartphone Android isanzwe.' },
      { type: 'callout', title: 'Inyungu ngenderwako', text: 'Kongera vuba Core Web Vitals: gaba amasoka kandi ubeho size (width/height buri gihe, nta lazy-loading ku ishusho y’ibanze), gabanya JavaScript iremereye kandi upime ku telefone nyakuri.' }
    ]
  }
};
