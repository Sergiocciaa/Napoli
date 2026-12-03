import { MonumentItem, NeighborhoodZone } from '../types/guide';

export const NEIGHBORHOOD_ZONES: NeighborhoodZone[] = [
  'Centro Antico & Spaccanapoli',
  'Centro Monumentale & Toledo',
  'Sanità, Foria & Capodimonte',
  'Lungomare, Chiaia & Posillipo',
  'Vomero & Camaldoli',
];

export const MONUMENTS: MonumentItem[] = [
  {
    id: 'spaccanapoli-gesu-nuovo',
    kind: 'monument',
    name: 'Piazza del Gesù Nuovo e Chiesa del Gesù Nuovo',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Spaccanapoli',
    address: 'Piazza del Gesù Nuovo, Napoli',
    visualDescription:
      'L’imponente facciata a punte di diamante in piperno scuro fronteggia la scenografica Guglia barocca dell’Immacolata.',
    audioScript:
      'Benvenuti a Piazza del Gesù Nuovo, la vera porta d’ingresso nel ventre antico di Napoli, quel centro storico tutelato dall’Unesco che conserva intatto l’antico impianto greco-romano fatto di decumani e cardini. Davanti ai vostri occhi si staglia una facciata inconfondibile, scolpita nel piperno grigio con piccole piramidi a punta di diamante. Prima di diventare una chiesa gesuita nel tardo Cinquecento, questo edificio era infatti il palazzo nobiliare della potente famiglia Sanseverino, una vera e propria reggia urbana. Varcando il portale marmoreo, lo stupore è assicurato: l’austerità esterna lascia spazio a un tripudio barocco di marmi policromi, stucchi dorati e grandi affreschi firmati da maestri come Francesco Solimena, Luca Giordano e Massimo Stanzione. Al centro della piazza, volgete lo sguardo verso l’alto per ammirare la Guglia dell’Immacolata, eretta nel mille settecento quarantasette come ex voto cittadino. Da qui parte Spaccanapoli, l’arteria rettilinea che taglia letteralmente in due la città vecchia tra botteghe artigiane, profumo di caffè e voci vivaci.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Gesu Nuovo Church Naples Spaccanapoli',
    imageUrl: './images/napoli/img_41.jpg',
    culturalInfo: {
      eraAndStyle: 'Bugnato rinascimentale del Quattrocento (1470) e interno barocco napoletano; Guglia rococò del 1747.',
      artistsAndFigures: 'Novello da San Lucano (palazzo originario), Francesco Solimena, Luca Giordano, Massimo Stanzione, Giuseppe Sanmartino.',
      curiosity:
        'Sulle bugne a punta di diamante della facciata sono incisi misteriosi segni simili a caratteri aramaici: secondo una suggestiva leggenda esoterica, comporrebbero addirittura uno spartito musicale.',
      visitingTip:
        'Osservate la facciata con la luce radente del mattino per cogliere i giochi d’ombra del piperno, poi entrate nella cappella dedicata a San Giuseppe Moscati, il medico dei poveri.',
      travelerQuote: {
        text: 'Non c’è nessuno che non abbia sognato di vedere Napoli.',
        author: 'Paul Edme de Musset, 1885',
      },
    },
  },
  {
    id: 'santa-chiara-chiostro',
    kind: 'monument',
    name: 'Basilica e Chiostro Maiolicato di Santa Chiara',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Spaccanapoli',
    address: 'Via Santa Chiara 49, Napoli',
    visualDescription:
      'Un’austera basilica gotica provenzale custodisce al suo interno l’oasi silenziosa di colonne ottagonali rivestite di maioliche dipinte.',
    audioScript:
      'A pochi passi dal Gesù Nuovo si apre il complesso monumentale di Santa Chiara, voluto nel mille trecento dieci da re Roberto d’Angiò e dalla regina Sancia di Maiorca. La grande chiesa, nata in elegante stile gotico provenzale, fu rivestita di fastose decorazioni barocche nel Settecento, ma durante i bombardamenti del mille novecento quarantatré un incendio devastò la navata. Il restauro successivo scelse coraggiosamente di riportare alla luce le linee asciutte e slanciate del gotico originario, dove riposano i monumentali sepolcri della dinastia angioina scolpiti dai maestri toscani. Ma il vero incanto vi attende appena fuori dalla navata, nel celebre Chiostro delle Clarisse. Progettato nel Settecento da Domenico Antonio Vaccaro, questo giardino chiuso trasforma improvvisamente il frastuono dei vicoli in silenzio e profumo di agrumi, glicini e narcisi. Sessantaquattro pilastri ottagonali e i sedili lungo i viali sono interamente rivestiti dalle straordinarie maioliche gialle, verdi e blu dipinte dai riggiolari napoletani Donato e Giuseppe Massa con scene campestri, feste popolari e allegorie mitologiche.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Chiostro di Santa Chiara Naples majolica',
    imageUrl: './images/napoli/img_43.jpg',
    culturalInfo: {
      eraAndStyle: 'Gotico provenzale angioino (1310-1340) e Chiostro barocco-rococò maiolicato (1739-1742).',
      artistsAndFigures: 'Roberto d’Angiò, Tino di Camaino, Domenico Antonio Vaccaro, Donato e Giuseppe Massa.',
      curiosity:
        'Il termine napoletano riggiolari indica gli antichi maestri ceramisti che decoravano le mattonelle smaltate, qui capaci di resistere all’umidità e al sole da quasi tre secoli.',
      visitingTip:
        'All’interno del complesso meritano una sosta anche i resti delle terme romane del primo secolo dopo Cristo e il Museo dell’Opera.',
    },
  },
  {
    id: 'piazza-san-domenico-maggiore',
    kind: 'monument',
    name: 'Piazza San Domenico Maggiore e Palazzo Filomarino',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Spaccanapoli',
    address: 'Piazza San Domenico Maggiore, Napoli',
    visualDescription:
      'Un salotto monumentale d’età aragonese incorniciato dalla grande chiesa gotica, dalla guglia seicentesca e da palazzi nobiliari.',
    audioScript:
      'Proseguendo lungo Spaccanapoli si apre una delle piazze più scenografiche dell’età aragonese: Piazza San Domenico Maggiore. Qui gli stili architettonici di sette secoli dialogano in perfetta armonia. Sull’invaso domina la maestosa chiesa duecentesca di San Domenico, che fu chiesa ufficiale della corte aragonese e custodisce nella sagrestia le suggestive arche funebri dei sovrani, oltre al crocifisso ligneo che secondo la tradizione parlò a San Tommaso d’Aquino, che qui insegnò teologia. Al centro svetta la guglia barocca di San Domenico, eretta come ringraziamento per la fine della peste del mille seicento cinquantasei. Attorno alla piazza si affacciano nobili dimore come il settecentesco Palazzo Corigliano, oggi sede dell’Università Orientale, e lungo via Benedetto Croce l’antico Palazzo Filomarino della Rocca, dove visse il filosofo Benedetto Croce e dove fondò l’Istituto Italiano per gli Studi Storici, tuttora vivo con la sua preziosa biblioteca.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Piazza San Domenico Maggiore Naples',
    imageUrl: './images/napoli/img_40.jpg',
    culturalInfo: {
      eraAndStyle: 'Gotico-aragonese (XIII-XV sec.) e Barocco napoletano (Guglia completata da Vaccaro nel 1737).',
      artistsAndFigures: 'Cosimo Fanzago, Domenico Antonio Vaccaro, Tino di Camaino, San Tommaso d’Aquino, Benedetto Croce.',
      curiosity:
        'Nella vicina via San Biagio dei Librai al numero ottantuno si trova lo storico Ospedale delle Bambole, fondato a fine Ottocento da Luigi Grassi, dove da oltre tre generazioni si restaurano bambole e giocattoli antichi.',
      visitingTip:
        'La piazza è ideale per una pausa dolce con vista sulla guglia prima di addentrarsi nei vicoli verso la Cappella Sansevero.',
    },
  },
  {
    id: 'cappella-sansevero-cristo-velato',
    kind: 'monument',
    name: 'Cappella Sansevero e il Cristo Velato',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Vico San Domenico',
    address: 'Via Francesco de Sanctis 19, Napoli',
    visualDescription:
      'Un gioiello barocco ricco di simboli alchemici che custodisce la prodigiosa scultura marmorea dal velo trasparente.',
    audioScript:
      'Nascosta in una stretta traversa accanto a Piazza San Domenico, la piccola Cappella Sansevero rappresenta uno dei vertici assoluti del genio artistico e misterioso di Napoli. Voluta e trasformata nella metà del Settecento dal geniale ed eclettico Raimondo di Sangro, settimo principe di Sansevero, questa cappella gentilizia è un concentrato di scultura virtuosa e simbolismo massonico ed esoterico. Al centro della navata giace l’opera che lascia senza fiato i visitatori di tutto il mondo: il Cristo Velato, scolpito nel mille settecento cinquantatré dal giovane artista napoletano Giuseppe Sanmartino in un unico blocco di marmo. La trasparenza del sudario, che lascia intravedere i lineamenti sofferti del volto, le ferite e le pieghe morbide della stoffa, è così perfetta da aver alimentato per secoli la leggenda che il principe, famoso alchimista, avesse marmorizzato un vero tessuto. Prima di uscire, scendete nella cavea sotterranea per osservare le celebri Macchine Anatomiche, due scheletri con il sistema circolatorio ricostruito in modo prodigioso, che contribuirono a creare intorno al principe la fama leggendaria di stregone e scienziato.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Veiled Christ Cappella Sansevero Naples',
    imageUrl: './images/napoli/img_44.jpg',
    culturalInfo: {
      eraAndStyle: 'Barocco esoterico e virtuosismo scultoreo settecentesco (1749-1766).',
      artistsAndFigures: 'Raimondo di Sangro principe di Sansevero, Giuseppe Sanmartino, Antonio Corradini (Pudicizia), Francesco Queirolo (Disinganno).',
      curiosity:
        'Lo scultore Antonio Canova rimase così colpito dal Cristo Velato da dichiarare che avrebbe dato volentieri dieci anni della propria vita pur di esserne l’autore.',
      visitingTip:
        'L’ingresso è a fasce orarie contingentate: è fortemente consigliato prenotare i biglietti online con diversi giorni di anticipo.',
    },
  },
  {
    id: 'statua-nilo-monte-pieta',
    kind: 'monument',
    name: 'Corpo di Napoli, Sant’Angelo a Nilo e Monte di Pietà',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Via San Biagio dei Librai',
    address: 'Piazzetta Nilo e Via San Biagio dei Librai 114, Napoli',
    visualDescription:
      'L’antica statua ellenistica del dio Nilo dialoga con il sepolcro di Donatello e gli affreschi manieristi lungo Spaccanapoli.',
    audioScript:
      'Camminando lungo via San Biagio dei Librai, il tratto più popolare di Spaccanapoli tra botteghe di antiquari, arredi sacri e botteghe storiche, si arriva in piazzetta Nilo. Qui vi accoglie un’antica scultura ellenistica raffigurante il dio fluviale del Nilo sdraiato su una sfinge e circondato da piccoli putti. Fu collocata in epoca romana dagli abitanti del quartiere provenienti da Alessandria d’Egitto e, dopo essere stata ritrovata nel Medioevo, i napoletani le diedero l’affettuoso nome di Corpo di Napoli. Proprio sulla piazzetta si affaccia la chiesa di Sant’Angelo a Nilo, fondata alla fine del Trecento, che custodisce un tesoro rinascimentale arrivato dal mare: il monumento funebre del cardinale Rinaldo Brancaccio, scolpito a Pisa tra il mille quattrocento ventisei e il ventotto da Donatello e Michelozzo. Proseguendo fino al numero centoquattordici di via San Biagio dei Librai, entrate nel cortile monumentale di Palazzo Carafa per scoprire la Cappella del Monte di Pietà, un gioiello del tardo manierismo seicentesco impreziosito dagli affreschi di Belisario Corenzio e Battistello Caracciolo.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Spaccanapoli Via San Biagio dei Librai Naples',
    imageUrl: './images/napoli/img_45.jpg',
    culturalInfo: {
      eraAndStyle: 'Scultura ellenistico-romana (II-III sec. d.C.), Rinascimento toscano (1428) e Manierismo napoletano (fine XVI sec.).',
      artistsAndFigures: 'Donatello, Michelozzo, Pagno di Lapo, Belisario Corenzio, Battistello Caracciolo.',
      curiosity:
        'Il palazzo dove sorge la Cappella del Monte di Pietà fu fondato nel 1539 per concedere prestiti su pegno senza interessi e combattere l’usura cittadina.',
      visitingTip:
        'Da non perdere al numero 81 della stessa via la visita su appuntamento all’Ospedale delle Bambole, bottega unica nel suo genere.',
    },
  },
  {
    id: 'san-gregorio-armeno',
    kind: 'monument',
    name: 'Via San Gregorio Armeno e Complesso Conventuale',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Via dei Presepi',
    address: 'Via San Gregorio Armeno, Napoli',
    visualDescription:
      'La celebre strada dei maestri presepiali, sovrastata dal campanile pensile e affiancata da un chiostro barocco immerso negli agrumi.',
    audioScript:
      'Ecco la strada più celebre dell’artigianato partenopeo: Via San Gregorio Armeno, conosciuta in tutto il mondo come la via dei presepi. Questo stretto vicolo in salita, che collega i due decumani maggiori fin dall’epoca greco-romana, è tutto l’anno un teatro vivo di botteghe dove i maestri modellano a mano pastori in terracotta, casette di sughero, mulini ad acqua e scene di vita popolare. Nei mesi che precedono il Natale la strada si trasforma in un fiume festoso di visitatori, e accanto alla Sacra Famiglia compaiono le ironiche statuine dei personaggi dell’attualità, dello sport e dello spettacolo. Ma oltre le botteghe si nasconde un tesoro di silenzio: il complesso conventuale di San Gregorio Armeno, annunciato dal caratteristico campanile pensile che fa da ponte sulla strada. Entrate nella chiesa dalla sfarzosa navata barocca e dal prezioso soffitto ligneo a cassettoni, e poi affacciatevi nel meraviglioso chiostro conventuale, dove una fontana marmorea con statue seicentesche riposa tra giardini, orti e profumati alberi di arance e limoni.',
    estimatedMinutes: '2 min',
    imageKeyword: 'San Gregorio Armeno Naples nativity street',
    imageUrl: './images/napoli/img_42.jpg',
    culturalInfo: {
      eraAndStyle: 'Impianto viario greco-romano; chiesa e chiostro barocco napoletano (XVI-XVII sec.).',
      artistsAndFigures: 'Luca Giordano (affreschi della cupola e chiesa), Matteo Bottigliero, maestri artigiani presepiali napoletani.',
      curiosity:
        'Già nell’antichità classica questa strada era dedicata alle statuette votive in terracotta offerte al vicino tempio di Cerere: una tradizione che sopravvive da oltre duemila anni.',
      visitingTip:
        'Entrate nel chiostro di San Gregorio Armeno (foto visibile anche nei pressi del campanile) per godere di uno degli angoli più tranquilli e fotogenici del centro storico.',
      travelerQuote: {
        text: 'In questo palazzo nacque il più illustre cittadino di Napoli, San Gennaro. E il portiere risponde: Accussì dicono.',
        author: 'Giovanni Ansaldo, 1961',
      },
    },
  },
  {
    id: 'piazza-san-gaetano-lorenzo',
    kind: 'monument',
    name: 'Piazza San Gaetano: San Lorenzo e San Paolo Maggiore',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Via dei Tribunali',
    address: 'Piazza San Gaetano, Napoli',
    visualDescription:
      'Il cuore dell’antica agorà greca e del foro romano, incorniciato da due basiliche monumentali e da scavi archeologici sotterranei.',
    audioScript:
      'Al termine della salita di San Gregorio Armeno sbuchiamo su Via dei Tribunali e proprio davanti a noi si apre Piazza San Gaetano. Qui vi trovate nel centro esatto dell’antica Neapolis: duemilacinquecento anni fa questo spazio ospitava l’agorà greca e poi il foro romano, il luogo delle assemblee pubbliche, dei templi e dei mercati. La stratificazione millenaria è visibile a occhio nudo. Sul lato nord sorge la basilica di San Paolo Maggiore, sulla cui facciata spiccano ancora due altissime colonne corinzie appartenute all’antico tempio dei Dioscuri. Sul lato opposto si erge la chiesa gotica di San Lorenzo Maggiore, famosa per le splendide volte e per una storia d’amore letteraria: fu proprio tra queste navate che il Sabato Santo del mille trecento trentasei il giovane Giovanni Boccaccio incontrò per la prima volta la sua amata Fiammetta. Dal chiostro di San Lorenzo potrete inoltre scendere direttamente negli scavi sotterranei, camminando lungo un’intera strada romana del primo secolo con le sue antiche botteghe, il panificio e l’erario ancora intatti sotto la città moderna.',
    estimatedMinutes: '2 min',
    imageKeyword: 'San Lorenzo Maggiore Naples Gothic vaults',
    imageUrl: './images/napoli/img_36.jpg',
    culturalInfo: {
      eraAndStyle: 'Sito greco-romano (V sec. a.C. - I sec. d.C.), Basilica gotico-angioina (XIII-XIV sec.) e facciata barocca di San Paolo Maggiore.',
      artistsAndFigures: 'Giovanni Boccaccio (legato a Fiammetta), Simone Martini (autore della celebre pala di San Ludovico, oggi a Capodimonte), Francesco Grimaldi.',
      curiosity:
        'Nel convento di San Lorenzo Maggiore visse anche Francesco Petrarca durante la terribile tempesta del 1343, da lui descritta in una celebre lettera.',
      visitingTip:
        'Visitate il percorso archeologico della Neapolis Sotterrata dal chiostro di San Lorenzo Maggiore per vedere il macellum romano meglio conservato d’Italia.',
    },
  },
  {
    id: 'napoli-sotterranea',
    kind: 'monument',
    name: 'Napoli Sotterranea e Teatro Greco-Romano',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Piazza San Gaetano',
    address: 'Piazza San Gaetano 68, Napoli',
    visualDescription:
      'Un labirinto di cisterne di tufo giallo, cunicoli d’acquedotto e un antico teatro romano nascosto dentro un basso napoletano.',
    audioScript:
      'Sotto i passi frenetici di chi passeggia nel centro storico esiste una seconda città silenziosa, vasta e affascinante: Napoli Sotterranea. Gli speleologi hanno censito circa settecento cavità per oltre un milione di metri cubi scavati nel tufo giallo fin dall’epoca greca, quando la pietra estratta serviva a costruire le mura e i palazzi in superficie, lasciando sotto terra enormi camere poi trasformate in cisterne per l’acqua piovana e in un ingegnoso acquedotto romano. Scendendo lungo le scale da Piazza San Gaetano, a quaranta metri di profondità, si attraversano cunicoli illuminati dalla luce soffusa delle candele e si scopre la storia più toccante del Novecento: durante la Seconda Guerra Mondiale queste gallerie divennero rifugi antiaerei che salvarono la vita a decine di migliaia di napoletani. Risalendo in superficie, basta entrare attraverso un caratteristico basso in vico Cinquesanti per trovarsi improvvisamente sui gradoni originali del grande teatro greco-romano di Neapolis, dove persino l’imperatore Nerone volle esibirsi davanti al pubblico partenopeo.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Napoli Sotterranea underground tunnels Naples',
    imageUrl: './images/napoli/img_19.jpg',
    culturalInfo: {
      eraAndStyle: 'Cave di tufo greche (IV sec. a.C.), acquedotto romano e rifugi antiaerei della Seconda Guerra Mondiale (1940-1944).',
      artistsAndFigures: 'Imperatore Nerone, storici pozzari napoletani, comunità speleologica locale.',
      curiosity:
        'Nei Quartieri Spagnoli esiste un altro accesso sotterraneo a 40 metri di profondità lungo una scala scavata per raggiungere le cisterne dell’antico acquedotto della Bolla.',
      visitingTip:
        'Indossate scarpe comode e portate una felpa leggera: nel sottosuolo la temperatura rimane costante tutto l’anno intorno ai sedici gradi.',
    },
  },
  {
    id: 'purgatorio-arco-bellini-girolamini',
    kind: 'monument',
    name: 'Purgatorio ad Arco, San Pietro a Majella e Girolamini',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Via dei Tribunali & Piazza Bellini',
    address: 'Via dei Tribunali 39, Napoli',
    visualDescription:
      'Teschi bronzei all’ingresso della chiesa delle anime pezzentelle, tra le tele di Mattia Preti e la vita letteraria di Piazza Bellini.',
    audioScript:
      'Lungo Via dei Tribunali vi imbatterete in una piccola chiesa barocca dalla facciata sorprendente e macabra: Santa Maria delle Anime del Purgatorio ad Arco. Sul muretto davanti al portale sporgono teschi e tibie scolpiti nel bronzo, simbolo della profonda e antichissima devozione popolare verso le anime del Purgatorio, chiamate a Napoli anime pezzentelle perché prive di parenti che pregassero per loro. Scendendo nell’ipogeo sottostante, le donne del popolo adottavano simbolicamente un teschio, lucidandolo e portando fiori in cambio di protezione e numeri al lotto sognati di notte. Proseguendo lungo l’asse viario si incontra il complesso di San Pietro a Majella, che dal mille ottocento ventisei ospita uno dei conservatori musicali più prestigiosi d’Italia e conserva nella chiesa splendide tele seicentesche di Mattia Preti. Poco oltre si apre la vivacissima Piazza Bellini, regno di caffè letterari e resti delle mura greche a cielo aperto, mentre nella direzione opposta di Via dei Tribunali sorge il monumentale complesso dei Girolamini, celebre per la sua storica biblioteca e la ricca quadreria d’arte dal Cinque al Settecento.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Purgatorio ad Arco Naples bronze skull',
    imageUrl: './images/napoli/img_38.jpg',
    culturalInfo: {
      eraAndStyle: 'Barocco napoletano seicentesco (1616-1638) e Complesso dei Girolamini (fine XVI-XVII sec.).',
      artistsAndFigures: 'Giovan Cola di Franco, Dionisio Lazzari, Mattia Preti, Massimo Stanzione, Giambattista Vico.',
      curiosity:
        'Al Conservatorio di San Pietro a Majella si sono formati grandi compositori come Vincenzo Bellini, Saverio Mercadante e Riccardo Muti.',
      visitingTip:
        'Piazza Bellini, a due minuti a piedi, è il punto di ritrovo ideale nel tardo pomeriggio o la sera tra librerie, caffè all’aperto e musica.',
    },
  },
  {
    id: 'duomo-tesoro-san-gennaro',
    kind: 'monument',
    name: 'Duomo di Napoli e Cappella del Tesoro di San Gennaro',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Via Duomo',
    address: 'Via Duomo 147, Napoli',
    visualDescription:
      'La cattedrale gotica custodisce il battistero più antico d’Occidente e la fastosa cappella argentea del Santo Patrono.',
    audioScript:
      'All’incrocio tra Via dei Tribunali e Via Duomo si innalza maestoso il Duomo di Napoli, edificato in stile gotico e portato a termine nel mille trecento tredici per volontà di Roberto d’Angiò. Oltrepassata la facciata ottocentesca, l’interno a tre navate racchiude secoli di storia sacra. Sul lato sinistro si accede all’antichissima basilica paleocristiana di Santa Restituta, fondata nel quarto secolo dall’imperatore Costantino, sotto la quale sono visitabili straordinari resti archeologici greci e romani. Sul fondo, il battistero di San Giovanni in Fonte vi lascerà incantati con la sua cupola rivestita di mosaici paleocristiani del quarto e quinto secolo: è il battistero più antico di tutto l’Occidente cristiano. Ma il cuore pulsante della cattedrale è la Cappella del Tesoro di San Gennaro, costruita tra il mille seicento nove e il trentasette per ringraziare il patrono. Decorata dai grandi maestri del Barocco come Domenichino, Ribera e Lanfranco, e arricchita da busti reliquiari in argento massiccio, la cappella custodisce le due ampolle del sangue di San Gennaro, protagoniste tre volte l’anno dello storico rito della liquefazione.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Naples Cathedral Duomo di San Gennaro',
    imageUrl: './images/napoli/img_39.jpg',
    culturalInfo: {
      eraAndStyle: 'Gotico angioino (1294-1313), Paleocristiano (IV-V sec.) e Barocco (Cappella del Tesoro, 1609-1637).',
      artistsAndFigures: 'Cosimo Fanzago, Domenichino, Jusepe de Ribera, Giovanni Lanfranco, Massimo Stanzione.',
      curiosity:
        'Il miracolo della liquefazione del sangue di San Gennaro si rinnova da oltre 600 anni in tre date: il sabato precedente la prima domenica di maggio, il 19 settembre (festa del patrono) e il 16 dicembre.',
      visitingTip:
        'Accanto al Duomo visitate anche il Museo del Tesoro di San Gennaro e scendete al numero 288 di Via Duomo per scoprire le collezioni d’arte e armi antiche del Museo Civico Filangieri.',
      travelerQuote: {
        text: 'Il Duomo contiene il sacro e celebre sangue di San Gennaro. Tre volte all’anno si scioglie miracolosamente fra il grande entusiasmo del popolo.',
        author: 'Charles Dickens, 1845',
      },
    },
  },
  {
    id: 'madre-pio-monte-misericordia',
    kind: 'monument',
    name: 'Museo MADRE e Pio Monte della Misericordia',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Via Settembrini & Via dei Tribunali',
    address: 'Via Luigi Settembrini 79 / Via dei Tribunali 253, Napoli',
    visualDescription:
      'Il dialogo sorprendente tra il museo d’arte contemporanea firmato Alvaro Siza e il capolavoro assoluto di Caravaggio.',
    audioScript:
      'A pochi minuti a piedi dal Duomo si compie uno straordinario salto nel tempo tra il Seicento più drammatico e l’arte contemporanea internazionale. Salendo verso Palazzo Donnaregina si trova il MADRE, il Museo d’Arte Contemporanea Donnaregina, ripensato dal celebre architetto portoghese Alvaro Siza. Nelle sue ampie sale luminose dialogano opere site-specific e capolavori di maestri contemporanei come Anish Kapoor, Jannis Kounellis, Sol LeWitt, Richard Serra e Francesco Clemente. Tornando invece su Via dei Tribunali, appena superata Via Duomo, si apre sulla destra il complesso seicentesco del Pio Monte della Misericordia, una delle più antiche istituzioni benefiche napoletane, fondata nel mille seicento uno. All’interno della raccolta chiesa a pianta ottagonale, proprio sopra l’altare maggiore, campeggia uno dei dipinti più rivoluzionari di tutta la storia dell’arte: le Sette Opere di Misericordia, realizzato da Caravaggio nel mille seicento sette durante il suo intenso soggiorno napoletano, dove luci radenti e vicoli reali diventano teatro di pura umanità.',
    estimatedMinutes: '2 min',
    imageKeyword: 'MADRE Museum Naples Caravaggio Pio Monte',
    imageUrl: './images/napoli/img_35.jpg',
    culturalInfo: {
      eraAndStyle: 'Seicento caravaggesco (1607) e Architettura museale contemporanea (Alvaro Siza, 2005).',
      artistsAndFigures: 'Michelangelo Merisi detto Caravaggio, Francesco De Mura, Alvaro Siza, Jannis Kounellis, Anish Kapoor, Sol LeWitt.',
      curiosity:
        'Nella tela delle Sette Opere di Misericordia, Caravaggio fuse tutte le sette azioni caritatevoli cristiane in un’unica scena notturna ambientata in un vicolo napoletano.',
      visitingTip:
        'Al Pio Monte della Misericordia è visitabile anche la storica Quadreria al piano superiore, che custodisce 42 opere donate dal pittore Francesco De Mura.',
    },
  },
  {
    id: 'castel-capuano-carbonara-mercato',
    kind: 'monument',
    name: 'Castel Capuano, San Giovanni a Carbonara e Piazza Mercato',
    neighborhood: 'Centro Antico & Spaccanapoli',
    subZone: 'Porta Capuana & Piazza Mercato',
    address: 'Piazza Enrico De Nicola / Piazza Mercato, Napoli',
    visualDescription:
      'L’antico castello normanno e le porte orientali tra i mercati di Porta Nolana, la chiesa gotica e la piazza di Masaniello.',
    audioScript:
      'All’estremità orientale di Via dei Tribunali si innalza la mole severa di Castel Capuano, il più antico dei castelli napoletani dopo Castel dell’Ovo. Costruito in epoca normanna e poi trasformato nel Cinquecento dal viceré Pedro de Toledo in palazzo di giustizia, mantiene tuttora la funzione di sede giudiziaria civile. Accanto si apre l’imponente arco rinascimentale di Porta Capuana, eretto nel mille quattrocento ottantaquattro come grande ingresso orientale alla città, e poco distante si snoda il colorato mercato del pesce di Porta Nolana, uno degli angoli più autentici e vitali di Napoli. Risalendo verso nord si incontra la chiesa trecentesca di San Giovanni a Carbonara, che custodisce lo straordinario monumento funebre gotico di re Ladislao di Durazzo e la rinascimentale Cappella Caracciolo di Vico. Scendendo infine verso il porto si giunge a Piazza Mercato, teatro di eventi cruciali come l’esecuzione di Corradino di Svevia nel mille duecento sessantotto e la rivolta antispagnola guidata da Masaniello nel mille seicento quarantasette, dominata dall’altissimo campanile di settantacinque metri della Basilica di Santa Maria del Carmine.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Castel Capuano Porta Capuana Naples',
    imageUrl: './images/napoli/img_32.jpg',
    culturalInfo: {
      eraAndStyle: 'Origine normanna (XII sec.), Rinascimento aragonese (1484) e Gotico-rinascimentale.',
      artistsAndFigures: 'Giuliano da Maiano (Porta Capuana), Andrea da Firenze, Masaniello, Corradino di Svevia.',
      curiosity:
        'Ogni anno a luglio, in onore della Madonna Bruna del Carmine, si celebra in Piazza Mercato la tradizionale festa con il suggestivo incendio pirotecnico del campanile alto 75 metri.',
      visitingTip:
        'Visitate i mercati popolari di Porta Capuana e Porta Nolana al mattino presto per vivere l’atmosfera verace dei banchi di pesce fresco e prodotti vesuviani.',
    },
  },
  {
    id: 'castel-nuovo-maschio-angioino',
    kind: 'monument',
    name: 'Castel Nuovo (Maschio Angioino) e Piazza Municipio',
    neighborhood: 'Centro Monumentale & Toledo',
    subZone: 'Piazza Municipio',
    address: 'Via Vittorio Emanuele III, Piazza Municipio, Napoli',
    visualDescription:
      'Cinque imponenti torri cilindriche in piperno e tufo circondate dal fossato incorniciano il candido Arco di Trionfo aragonese.',
    audioScript:
      'Giganteggia al centro di Piazza Municipio il simbolo medievale e rinascimentale di Napoli: Castel Nuovo, da tutti conosciuto come il Maschio Angioino. Iniziato nel mille duecento settantanove da Carlo Primo d’Angiò su progetto di architetti francesi e ricostruito interamente sotto Alfonso d’Aragona alla metà del Quattrocento, il castello presenta una poderosa pianta trapezoidale difesa da cinque altissime torri cilindriche affacciate sul porto. Tra due torri scure spicca il candore marmoreo dello splendido Arco di Trionfo, eretto per celebrare l’ingresso trionfale di Alfonso d’Aragona nel mille quattrocento quarantatré: un capolavoro assoluto della scultura rinascimentale nel Mezzogiorno. All’interno della corte vi attendono la trecentesca Cappella Palatina, unico ambiente sopravvissuto all’età angioina con frammenti di affreschi attribuiti alla bottega di Giotto, e la grandiosa Sala dei Baroni, con la sua spettacolare volta stellata alta ventotto metri, teatro nel Quattrocento della celebre congiura dei baroni contro re Ferrante. Nella parte alta della piazza sorge Palazzo San Giacomo, sede del Comune, mentre a pochi passi si snoda la pittoresca Rua Catalana con le botteghe dei maestri lattonieri.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Castel Nuovo Maschio Angioino Naples',
    imageUrl: './images/napoli/img_30.jpg',
    culturalInfo: {
      eraAndStyle: 'Gotico angioino (1279) e Rinascimento aragonese (1443-1471).',
      artistsAndFigures: 'Guillem Sagrera (Sala dei Baroni), Francesco Laurana e Pietro da Milano (Arco di Trionfo), Giotto.',
      curiosity:
        'Il nome Castel Nuovo nacque nel XIII secolo per distinguerlo dai due castelli più antichi già esistenti in città: Castel dell’Ovo sul mare e Castel Capuano.',
      visitingTip:
        'Nella vicina Rua Catalana e in vicolo Graziella ammirate i lampioni ironici e le sculture in ferro e rame realizzate dalle botteghe artigiane dei lattonieri.',
      travelerQuote: {
        text: 'Ma che muraglie minacciose vedo? Una fortezza, nel cuor della città? Proprio così. L’osservo affascinato.',
        author: 'Herman Melville, 1857',
      },
    },
  },
  {
    id: 'galleria-umberto-san-carlo',
    kind: 'monument',
    name: 'Galleria Umberto I e Teatro di San Carlo',
    neighborhood: 'Centro Monumentale & Toledo',
    subZone: 'San Ferdinando',
    address: 'Via San Carlo 98 / Galleria Umberto I, Napoli',
    visualDescription:
      'La volta ottocentesca in ferro e vetro alta 57 metri dialoga con i sei ordini di palchi dorati del più antico teatro d’opera del mondo.',
    audioScript:
      'Tra Piazza Municipio e Piazza del Plebiscito si concentrano due capolavori monumentali dedicati alla vita mondana e alla grande musica. Da un lato si apre la spettacolare Galleria Umberto Primo, costruita tra il mille ottocento ottantasette e il novanta come elegante salotto cittadino coperto da una luminosa cupola in ferro e vetro alta cinquantasette metri, sotto la quale si stende un pavimento a intarsi marmorei con i segni dello zodiaco. Proprio di fronte si erge il Teatro di San Carlo, inaugurato il quattro novembre mille settecento trentasette per volontà di re Carlo di Borbone: è il più antico teatro lirico al mondo ancora in attività. Ricostruito da Antonio Niccolini dopo un incendio nel mille ottocento sedici, il San Carlo visse una stagione leggendaria nell’Ottocento sotto la guida dell’impresario Domenico Barbaja, che vi chiamò geni assoluti come Gioachino Rossini e Gaetano Donizetti. Entrando nella grande sala a ferro di cavallo, tra velluti rossi, ori e il maestoso palco reale, si comprende immediatamente perché Stendhal rimase letteralmente abbagliato alla sua prima vista.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Galleria Umberto I Teatro San Carlo Naples',
    imageUrl: './images/napoli/img_28.jpg',
    culturalInfo: {
      eraAndStyle: 'Neoclassicismo borbonico (Teatro San Carlo, 1737/1816) e Architettura eclettica in ferro e vetro (Galleria Umberto I, 1890).',
      artistsAndFigures: 'Giovanni Antonio Medrano, Antonio Niccolini, Gioachino Rossini, Gaetano Donizetti, Luca Giordano (cupola della vicina Santa Brigida).',
      curiosity:
        'Il Teatro San Carlo fu costruito in soli 270 giorni nel 1737 e collegato direttamente al Palazzo Reale tramite un passaggio interno riservato al sovrano.',
      visitingTip:
        'Anche senza assistere a uno spettacolo serale, il Teatro San Carlo offre brevi visite guidate giornaliere all’interno della sala storica.',
      travelerQuote: {
        text: 'La prima impressione è quella di essere piovuti nel palazzo di un imperatore orientale. Gli occhi ne restano abbagliati, l’anima rapita.',
        author: 'Stendhal',
      },
    },
  },
  {
    id: 'piazza-plebiscito-palazzo-reale',
    kind: 'monument',
    name: 'Piazza del Plebiscito, Palazzo Reale e Pizzofalcone',
    neighborhood: 'Centro Monumentale & Toledo',
    subZone: 'Piazza del Plebiscito & Trieste e Trento',
    address: 'Piazza del Plebiscito 1, Napoli',
    visualDescription:
      'Il grande emiciclo neoclassico ispirato al Pantheon fronteggia la reggia seicentesca e le statue equestri dei re Borbone.',
    audioScript:
      'Uscendo dal San Carlo si attraversa la vivace Piazza Trieste e Trento, dove dal mille ottocento sessanta accoglie artisti e scrittori lo storico Gran Caffè Gambrinus accanto alla chiesa barocca di San Ferdinando. Subito dopo lo sguardo si apre sull’ampiezza scenografica di Piazza del Plebiscito, la piazza più vasta e simbolica di Napoli. Su un lato abbraccia lo spazio il grande colonnato neoclassico della Basilica di San Francesco di Paola, la cui cupola si ispira dichiaratamente al Pantheon di Roma. Sul lato opposto svetta l’elegante facciata rossa e piperno del Palazzo Reale, iniziato nei primi anni del Seicento su progetto di Domenico Fontana e impreziosito nei secoli dalle sale neoclassiche di Murat e dal grazioso Teatrino di Corte rococò. Oltrepassando il cortile d’onore si sale lungo il maestoso scalone marmoreo per visitare le trenta sale dell’Appartamento Storico e la Biblioteca Nazionale, dove sono custoditi anche i preziosi papiri carbonizzati di Ercolano. Salendo infine da piazza del Plebiscito verso la collina di Pizzofalcone, primo nucleo greco di Partenope, si raggiunge Palazzo Serra di Cassano, sede dell’Istituto Italiano per gli Studi Filosofici con il suo portone storico murato per lutto nel mille settecento novantanove.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Piazza del Plebiscito Palazzo Reale Naples',
    imageUrl: './images/napoli/img_27.jpg',
    culturalInfo: {
      eraAndStyle: 'Tardo Rinascimento e Barocco (Palazzo Reale, 1600) e Neoclassicismo (San Francesco di Paola, 1817-1846).',
      artistsAndFigures: 'Domenico Fontana, Luigi Vanvitelli, Ferdinando Fuga, Antonio Canova (statua equestre di Carlo di Borbone), Gaetano Genovese.',
      curiosity:
        'Un famoso gioco napoletano sfida i visitatori ad attraversare bendati Piazza del Plebiscito partendo dalla porta del Palazzo Reale fino a passare esattamente tra i due cavalli di bronzo al centro: quasi nessuno ci riesce per la leggera pendenza del selciato.',
      visitingTip:
        'Sulla facciata di Palazzo Reale si trovano le otto grandi statue dei re di Napoli in ordine cronologico, da Ruggero il Normanno fino a Vittorio Emanuele II.',
    },
  },
  {
    id: 'via-toledo-quartieri-spagnoli',
    kind: 'monument',
    name: 'Via Toledo, Quartieri Spagnoli e Chiese Rinascimentali',
    neighborhood: 'Centro Monumentale & Toledo',
    subZone: 'Via Toledo & Carità',
    address: 'Via Toledo / Piazza Carità, Napoli',
    visualDescription:
      'L’arteria cinquecentesca fiancheggiata da palazzi storici, dall’intricata scacchiera dei Quartieri Spagnoli e da tesori del Rinascimento.',
    audioScript:
      'Da Piazza del Plebiscito si snoda verso nord Via Toledo, aperta nel mille cinquecento trentasei per volere del viceré spagnolo Pedro de Toledo e rimasta nei secoli il cuore commerciale e pulsante della città. Passeggiando lungo questa strada rettilinea incontrerete grandi palazzi nobiliari come Palazzo Doria d’Angri, progettato da Luigi Vanvitelli, dal cui balcone il sette settembre mille ottocento sessanta Giuseppe Garibaldi proclamò l’annessione del Regno delle Due Sicilie all’Italia. Alla vostra sinistra, risalendo verso la collina di San Martino, si apre la fitta scacchiera dei Quartieri Spagnoli, nati nel Cinquecento per ospitare le truppe spagnole e oggi trasformati in un quartiere pittoresco, popolare e vitale, ricco di panni stesi, botteghe artigiane, street art e trattorie storiche. Tornando su Via Toledo all’altezza di Piazza Carità, concedetevi una breve deviazione verso due capolavori assoluti del Rinascimento: la chiesa di Sant’Anna dei Lombardi, che custodisce lo struggente gruppo scultoreo in terracotta del Compianto sul Cristo morto, e Santa Maria la Nova, celebre per lo straordinario soffitto a cassettoni dorati con quarantasei tavole dipinte.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Via Toledo Quartieri Spagnoli Naples',
    imageUrl: './images/napoli/img_22.jpg',
    culturalInfo: {
      eraAndStyle: 'Urbanistica vicereale cinquecentesca (1536) e Rinascimento napoletano (XV-XVI sec.).',
      artistsAndFigures: 'Pedro de Toledo, Luigi Vanvitelli, Guido Mazzoni (Compianto sul Cristo morto), Giorgio Vasari (refettorio di Monteoliveto).',
      curiosity:
        'All’interno della scacchiera dei Quartieri Spagnoli si trova anche la famosa Stazione Toledo della Linea 1, premiata più volte tra le stazioni della metropolitana più belle d’Europa.',
      visitingTip:
        'Al mattino esplorate il vicino mercato della Pignasecca, il più antico mercato rionale all’aperto di Napoli, tra voci dei venditori e profumi di mare.',
      travelerQuote: {
        text: 'Parto. Non dimenticherò né via Toledo né tutti gli altri quartieri di Napoli; ai miei occhi è la città più bella dell’universo.',
        author: 'Stendhal, 1817',
      },
    },
  },
  {
    id: 'piazza-dante-metro-arte',
    kind: 'monument',
    name: 'Piazza Dante, Port’Alba e le Stazioni dell’Arte',
    neighborhood: 'Centro Monumentale & Toledo',
    subZone: 'Piazza Dante & Museo',
    address: 'Piazza Dante / Stazione Museo, Napoli',
    visualDescription:
      'L’emiciclo progettato da Luigi Vanvitelli si apre sulle librerie storiche di Port’Alba e sulle stazioni museali della Linea 1.',
    audioScript:
      'Il tratto finale di Via Toledo sbocca nell’ampia Piazza Dante, ornata al centro dalla statua ottocentesca dedicata al sommo poeta e abbracciata dall’elegante emiciclo porticato del Foro Carolino, capolavoro neoclassico disegnato da Luigi Vanvitelli. Sul lato sinistro della curva si apre l’arco seicentesco di Port’Alba, eretto nel mille seicento venticinque, che introduce in una piccola strada pedonale celebre da secoli come il regno delle librerie antiche, dei libri usati e degli editori napoletani. Da Piazza Dante inizia anche un percorso museale unico al mondo, noto come il Metrò dell’Arte: la Linea uno della metropolitana, nel tratto tra Dante e il Vomero, è stata infatti definita il miglior museo d’arte contemporanea d’Italia. Architetti internazionali come Gae Aulenti e Oscar Tusquets hanno trasformato le stazioni sotterranee in gallerie pubbliche. Alla vicina stazione Museo, per esempio, i passeggeri sono accolti da una monumentale copia in bronzo della testa del Cavallo Carafa e da una riproduzione dell’Ercole Farnese, in dialogo diretto con il sovrastante Museo Archeologico.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Naples Metro Art Stations Piazza Dante',
    imageUrl: './images/napoli/img_24.jpg',
    culturalInfo: {
      eraAndStyle: 'Tardo Barocco / Neoclassicismo vanvitelliano (Foro Carolino, 1757) e Architettura contemporanea (Stazioni dell’Arte).',
      artistsAndFigures: 'Luigi Vanvitelli, Tito Angelini, Gae Aulenti, Michelangelo Pistoletto, Jannis Kounellis, Domenico Bianchi.',
      curiosity:
        'A Port’Alba nacque nel 1738 l’Antica Pizzeria Port’Alba, considerata da molti storici la prima pizzeria al mondo con forno a legna e tavoli.',
      visitingTip:
        'Con un semplice biglietto della metropolitana potete scendere alle stazioni Toledo, Università, Dante e Museo per un itinerario di arte contemporanea sotterranea.',
    },
  },
  {
    id: 'museo-archeologico-nazionale',
    kind: 'monument',
    name: 'Museo Archeologico Nazionale di Napoli (MANN)',
    neighborhood: 'Centro Monumentale & Toledo',
    subZone: 'Piazza Museo Nazionale',
    address: 'Piazza Museo 19, Napoli',
    visualDescription:
      'Lo storico Palazzo degli Studi custodisce la collezione Farnese, i mosaici di Pompei e i tesori sepolti dal Vesuvio.',
    audioScript:
      'A pochi passi da Piazza Dante sorge uno dei musei più importanti del pianeta per l’archeologia classica: il Museo Archeologico Nazionale di Napoli. Ospitato nello splendido palazzo seicentesco che fu sede dell’Università, il museo fu voluto da Carlo di Borbone per riunire la straordinaria collezione d’arte della famiglia Farnese ereditata dalla madre Elisabetta e i tesori appena riportati alla luce dagli scavi di Pompei, Ercolano e Stabia. Al piano terra vi attende l’imponenza monumentale delle sculture farnesiane, come l’Ercole Farnese, il gigantesco Toro Farnese ricavato da un unico blocco di marmo e il gruppo dei Tirannicidi. Salendo nei piani superiori potrete ammirare i celebri mosaici della Casa del Fauno di Pompei, tra cui l’emozionante battaglia di Alessandro Magno, gli affreschi dai colori ancora vivissimi delle ville vesuviane, la preziosa Tazza Farnese in agata sardonica, una ricchissima collezione egizia e la celebre sezione del Gabinetto Segreto, dedicata alle testimonianze d’arte erotica dell’antichità romana.',
    estimatedMinutes: '2 min',
    imageKeyword: 'National Archaeological Museum Naples Alexander Mosaic',
    imageUrl: './images/napoli/img_23.jpg',
    culturalInfo: {
      eraAndStyle: 'Palazzo tardorinascimentale (1585-1615) con collezioni dall’età egizia e greca fino all’eruzione del 79 d.C.',
      artistsAndFigures: 'Carlo di Borbone, famiglia Farnese, Lysippos (copia dell’Ercole), scultori di Rodi (Toro Farnese).',
      curiosity:
        'Il Gabinetto Segreto fu chiuso e murato a più riprese nell’Ottocento borbonico perché ritenuto inadatto alla morale pubblica, ed è stato riaperto definitivamente solo nel Duemila.',
      visitingTip:
        'Dedicate almeno due o tre ore alla visita, concentrandovi sul Salone della Meridiana, la sala dei Mosaici di Pompei e i bronzi della Villa dei Papiri di Ercolano.',
      travelerQuote: {
        text: 'Il più giovane, fermo davanti a una vetrina del Museo degli Studi, non pareva udire i compagni, tanto era assorto in contemplazione.',
        author: 'Théophile Gautier, 1852',
      },
    },
  },
  {
    id: 'rione-sanita-santa-maria-sanfelice',
    kind: 'monument',
    name: 'Rione Sanità, Santa Maria della Sanità e Palazzi Barocchi',
    neighborhood: 'Sanità, Foria & Capodimonte',
    subZone: 'Rione Sanità',
    address: 'Piazza Sanità 14 / Via Vergini, Napoli',
    visualDescription:
      'Le spettacolari scale a tenaglia e ad ali di falco dei palazzi settecenteschi nel quartiere natale di Totò.',
    audioScript:
      'Attraversando Piazza Cavour e Via Foria si entra in uno dei quartieri più autentici, teatrali e popolari della città: il Rione Sanità. Questo quartiere, amato e celebrato dal grande Totò che qui nacque nel mille ottocento novantotto in via Santa Maria Antesaecula e da Eduardo De Filippo che gli dedicò una commedia memorabile, unisce vitalità popolare e capolavori architettonici unici. Nel cuore del rione si apre la chiesa seicentesca di Santa Maria della Sanità, detta del Monacone, riconoscibile per la sua spettacolare scalinata a tenaglia che incornicia il presbiterio e la cripta. Dalla chiesa si accede direttamente alle suggestive catacombe paleocristiane di San Gaudioso, decorate nel Seicento con affreschi macabri e teschi incastonati nelle pareti. Camminando tra i vicoli dei Vergini fermatevi davanti ai cortili di Palazzo dello Spagnolo e Palazzo Sanfelice: entrambi furono disegnati nel Settecento da Ferdinando Sanfelice con audaci scaloni aperti a doppia rampa chiamati ad ali di falco, così scenografici da sembrare quinte teatrali sospese nell’aria.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Santa Maria della Sanita Palazzo dello Spagnolo Naples',
    imageUrl: './images/napoli/img_21.jpg',
    culturalInfo: {
      eraAndStyle: 'Barocco e Rococò scenografico napoletano (XVII-XVIII sec.); Catacombe paleocristiane (V sec.).',
      artistsAndFigures: 'Fra Nuvolo, Ferdinando Sanfelice, Luca Giordano, Totò (Antonio de Curtis), Eduardo De Filippo.',
      curiosity:
        'Il ponte della Sanità, costruito nell’Ottocento da Gioacchino Murat per collegare direttamente il centro a Capodimonte, tagliò fuori il rione per decenni preservandone però intatta l’anima verace.',
      visitingTip:
        'Passeggiate da Via dei Vergini fino a Borgo dei Cristallini per vedere la celebre street art e le storiche botteghe del rione.',
    },
  },
  {
    id: 'cimitero-delle-fontanelle',
    kind: 'monument',
    name: 'Cimitero delle Fontanelle',
    neighborhood: 'Sanità, Foria & Capodimonte',
    subZone: 'Fontanelle',
    address: 'Via Fontanelle 80, Napoli',
    visualDescription:
      'Immense gallerie scavate nel tufo custodiscono migliaia di teschi e ossa al centro di un antico culto popolare napoletano.',
    audioScript:
      'Risalendo la vallata della Sanità fino a Via Fontanelle ci si trova davanti a uno dei luoghi più suggestivi e particolari di tutto il Mediterraneo: il Cimitero delle Fontanelle. Si tratta di un gigantesco ossario ricavato dentro antiche cave di tufo giallo, dove a partire dal Seicento furono raccolte centinaia di migliaia di spoglie anonime, soprattutto vittime della grande peste del mille seicento cinquantasei e delle successive epidemie di colera. Nell’Ottocento il popolo napoletano trasformò queste caverne silenziose nel santuario spontaneo del culto delle anime pezzentelle. Ogni fedele sceglieva un teschio, chiamato capuzzella, gli costruiva una piccola teca di legno, lo lucidava con cura e gli accendeva candele, pregando per l’anima abbandonata in cambio di grazie, protezione o sogni premonitori. Nel silenzio fresco e suggestivo del tufo, questo rapporto intimo e quasi familiare tra i vivi e i morti racconta una pagina profondissima dell’antropologia e della spiritualità di Napoli.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Fontanelle Cemetery Naples tuff caves',
    imageUrl: './images/napoli/img_19.jpg',
    culturalInfo: {
      eraAndStyle: 'Cave di tufo d’epoca greco-romana trasformate in ossario cittadino dal XVII al XIX secolo.',
      artistsAndFigures: 'Culto popolare napoletano delle capuzzelle e di Donna Concetta.',
      curiosity:
        'Uno dei teschi più venerati è quello noto come il Capitano, attorno al quale fiorirono numerose leggende popolari sulla sua misteriosa apparizione in sogno.',
      visitingTip:
        'Verificate sempre gli orari di apertura prima di recarvi sul posto poiché il sito è gestito con visite organizzate.',
    },
  },
  {
    id: 'orto-botanico-albergo-poveri',
    kind: 'monument',
    name: 'Real Orto Botanico e Albergo dei Poveri',
    neighborhood: 'Sanità, Foria & Capodimonte',
    subZone: 'Via Foria & Piazza Carlo III',
    address: 'Via Foria 223 / Piazza Carlo III, Napoli',
    visualDescription:
      'Un polmone verde ottocentesco con venticinquemila piante precede la monumentale facciata settecentesca di Ferdinando Fuga.',
    audioScript:
      'Percorrendo Via Foria verso Piazza Carlo Terzo si incontrano due delle più grandi opere civili della Napoli tra Settecento e Ottocento. La prima è il Real Orto Botanico, istituito nel mille ottocento sette da Giuseppe Bonaparte per studiare le piante medicinali, agrarie e ornamentali. Oggi questo straordinario giardino scientifico si estende per dodici ettari nel cuore della città e ospita circa diecimila specie diverse per un totale di quasi venticinquemila esemplari, con serre monumentali, felci rare, un agrumeto profumato e una spettacolare collezione di piante succulente e grasse. Pochi passi più avanti lo sguardo viene rapito dalla facciata sterminata del Real Albergo dei Poveri, chiamato dai napoletani Palazzo Fuga dal nome del grande architetto Ferdinando Fuga che lo iniziò nel mille settecento cinquantuno per volontà di Carlo di Borbone. Lunga oltre trecento metri e concepita per accogliere tutti i bisognosi del Regno, l’opera rimase incompiuta rispetto al disegno originario, ma resta una delle architetture settecentesche più grandiose d’Europa.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Naples Botanical Garden Orto Botanico succulents',
    imageUrl: './images/napoli/img_20.jpg',
    culturalInfo: {
      eraAndStyle: 'Tardo Barocco civile (Albergo dei Poveri, 1751) e Neoclassicismo napoletano (Orto Botanico, 1807).',
      artistsAndFigures: 'Ferdinando Fuga, Giuseppe Bonaparte, Michele Tenore (primo direttore dell’Orto Botanico).',
      curiosity:
        'Il progetto originale dell’Albergo dei Poveri prevedeva una facciata lunga addirittura 600 metri con cinque cortili interni, di cui ne furono realizzati solo tre.',
      visitingTip:
        'L’Orto Botanico è visitabile al mattino su prenotazione ed è una tappa incantevole e ombreggiata nelle giornate estive più calde.',
    },
  },
  {
    id: 'catacombe-san-gennaro',
    kind: 'monument',
    name: 'Catacombe di San Gennaro',
    neighborhood: 'Sanità, Foria & Capodimonte',
    subZone: 'Capodimonte',
    address: 'Via Capodimonte 13, Napoli',
    visualDescription:
      'Ampie basiliche ipogee scavate su due livelli nel tufo giallo custodiscono affreschi paleocristiani e mosaici del V secolo.',
    audioScript:
      'Risalendo lungo Via Santa Teresa degli Scalzi verso la collina di Capodimonte, accanto alla grande basilica dell’Incoronata Madre del Buon Consiglio, si apre l’ingresso a uno dei complessi sotterranei più monumentali del mondo cristiano antico: le Catacombe di San Gennaro. A differenza delle strette catacombe romane, questi ambienti scavati nella morbida pietra di tufo giallo sorprendono per la loro vastità e luminosità, con soffitti alti fino a sei metri e ampi corridoi disposti su due livelli sovrapposti. Nati tra il secondo e il terzo secolo come sepolcro di una nobile famiglia pagana, gli spazi si ampliarono dopo la traslazione delle reliquie di San Gennaro nel quinto secolo, diventando luogo di pellegrinaggio e la sepoltura dei primi vescovi napoletani. Sulle volte e negli arcosoli potrete ammirare affreschi e mosaici di straordinaria bellezza, tra cui il più antico ritratto conosciuto del Santo Patrono, testimonianza preziosa dell’arte paleocristiana nel Mezzogiorno.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Catacombs of San Gennaro Naples',
    imageUrl: './images/napoli/img_19.jpg',
    culturalInfo: {
      eraAndStyle: 'Arte e architettura paleocristiana (II-V secolo d.C.).',
      artistsAndFigures: 'San Gennaro, San Agrippino, San Giovanni I vescovo di Napoli, cooperativa La Paranza.',
      curiosity:
        'Oggi le Catacombe di San Gennaro sono diventate un modello internazionale di rinascita sociale grazie ai giovani del Rione Sanità che le gestiscono e le valorizzano.',
      visitingTip:
        'Le visite guidate partono ogni ora e offrono un accesso comodo senza barriere architettoniche lungo il livello inferiore.',
    },
  },
  {
    id: 'reggia-museo-capodimonte',
    kind: 'monument',
    name: 'Palazzo Reale e Museo Nazionale di Capodimonte',
    neighborhood: 'Sanità, Foria & Capodimonte',
    subZone: 'Capodimonte',
    address: 'Via Miano 2, Napoli',
    visualDescription:
      'La maestosa reggia rosso pompeiano e piperno domina un immenso bosco reale e custodisce capolavori da Masaccio a Warhol.',
    audioScript:
      'In cima alla collina più alta della città storica, il cui nome latino Caput de Monte spiega l’origine di Capodimonte, si distende l’immenso Real Bosco con il Palazzo Reale e il Museo Nazionale. Tutto iniziò nel mille settecento trentotto quando re Carlo di Borbone, grande appassionato di caccia, decise di trasformare il casino reale in una grandiosa reggia capace di ospitare l’inestimabile collezione d’arte della famiglia Farnese ereditata dalla madre. Oggi il museo è una delle più ricche pinacoteche del mondo. Al primo piano si sfilano capolavori di Masaccio, Botticelli, Raffaello, Tiziano, Mantegna e Bruegel, insieme al celeberrimo Salottino di Porcellana della regina Maria Amalia, interamente rivestito di preziose porcellane della Real Fabbrica fondata proprio qui nel bosco. Al secondo piano il percorso prosegue tra i grandi maestri napoletani, dove domina la drammatica e sconvolgente Flagellazione di Cristo di Caravaggio, fino alla sezione contemporanea con l’iconico Vesuvio pop firmato da Andy Warhol. All’esterno, centoventiquattro ettari di bosco storico invitano a passeggiare tra casini di caccia, la Fagianeria e il belvedere sul Golfo.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Museo di Capodimonte Naples palace park',
    imageUrl: './images/napoli/img_09.jpg',
    culturalInfo: {
      eraAndStyle: 'Neoclassicismo borbonico (1738-1839) con collezioni dal XIII secolo all’arte contemporanea.',
      artistsAndFigures: 'Antonio Medrano, Ferdinando Fuga, Masaccio, Tiziano, Caravaggio, Simone Martini, Andy Warhol.',
      curiosity:
        'Nel 1737 Carlo di Borbone fondò nel parco la celebre Fabbrica delle Porcellane di Capodimonte, ispirata a quella di Meissen in Sassonia di cui la moglie Maria Amalia era nipote del fondatore.',
      visitingTip:
        'Poco distante, sul colle di Miradois, si trova anche lo storico Osservatorio Astronomico di Capodimonte fondato nel 1819 da Giuseppe Piazzi.',
      travelerQuote: {
        text: 'Capodimonte è un vasto palazzo iniziato da don Carlos. L’esposizione di questo palazzo è la migliore del mondo.',
        author: 'Marchese de Sade, 1776',
      },
    },
  },
  {
    id: 'castel-dell-ovo-borgo-marinari',
    kind: 'monument',
    name: 'Castel dell’Ovo e Borgo Marinari',
    neighborhood: 'Lungomare, Chiaia & Posillipo',
    subZone: 'Santa Lucia & Megaride',
    address: 'Via Eldorado 3, Isolotto di Megaride, Napoli',
    visualDescription:
      'Le massicce mura di tufo giallo si protendono nel mare blu sull’isolotto di Megaride sopra il pittoresco porticciolo di pescatori.',
    audioScript:
      'Eccoci lungo l’immagine più iconica di Napoli: la via del mare, dominata dalle mura imponenti di Castel dell’Ovo sull’isolotto di Megaride, davanti al quartiere di Santa Lucia. È il castello più antico della città e racchiude oltre duemila anni di storia. Nel primo secolo avanti Cristo il patrizio romano Licinio Lucullo vi costruì una fastosa villa marittima; nel quinto secolo dopo Cristo vi si insediarono i monaci basiliani, e infine nel dodicesimo secolo i Normanni lo trasformarono in fortezza reale. Il suo nome curioso nasce da un’antica leggenda medievale legata al poeta romano Virgilio, considerato dai napoletani un grande mago: si narrava che egli avesse nascosto nelle segrete del castello un uovo incantato dentro una caraffa e una gabbia di ferro, e che finché l’uovo fosse rimasto intatto la fortezza e l’intera città sarebbero rimaste al sicuro. Salite fino alla Terrazza dei Cannoni per godere di un panorama mozzafiato sul Vesuvio, e poi passeggiate sotto le mura nel suggestivo Borgo Marinari, nato nell’Ottocento per i pescatori e oggi vivace approdo di circoli nautici e ristoranti sul mare.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Castel dell Ovo Borgo Marinari Naples',
    imageUrl: './images/napoli/img_18.jpg',
    culturalInfo: {
      eraAndStyle: 'Villa romana (I sec. a.C.), Monastero basiliano (492 d.C.), Fortezza normanna e angioina (XII-XIV sec.).',
      artistsAndFigures: 'Licinio Lucullo, Romolo Augustolo (esiliato qui nel 476), Federico II, Virgilio Mago nella leggenda popolare.',
      curiosity:
        'Nella suggestiva Sala delle Colonne all’interno del castello sono ancora visibili le antiche colonne di granito appartenute alla villa romana di Lucullo.',
      visitingTip:
        'Il tramonto dalla Terrazza dei Cannoni regala una delle viste più emozionanti su tutta la curva del lungomare fino a Posillipo.',
      travelerQuote: {
        text: 'Se v’è un luogo sulla terra dove si possa essere felice, è il lungomare di Santa Lucia.',
        author: 'Paul Edme de Musset, 1885',
      },
    },
  },
  {
    id: 'via-caracciolo-villa-comunale-acquario',
    kind: 'monument',
    name: 'Via Caracciolo, Villa Comunale e Acquario Anton Dohrn',
    neighborhood: 'Lungomare, Chiaia & Posillipo',
    subZone: 'Riviera di Chiaia',
    address: 'Via Francesco Caracciolo / Villa Comunale, Napoli',
    visualDescription:
      'La passeggiata pedonale sul blu del Golfo corre parallela ai giardini settecenteschi di Vanvitelli e al più antico acquario d’Europa.',
    audioScript:
      'Da Castel dell’Ovo si apre la celebre passeggiata pedonale di Via Caracciolo, un balcone naturale sul mare che abbraccia con un solo sguardo il profilo maestoso del Vesuvio, l’isola di Capri all’orizzonte e la verde collina di Posillipo. Paralleli al lungomare si distendono i viali ombrosi della Villa Comunale, anticamente chiamata Villa Reale, progettata alla fine del Settecento da Carlo Vanvitelli come giardino reale lungo l’elegante Riviera di Chiaia. Tra palme, fontane neoclassiche e statue, il parco custodisce un primato scientifico europeo: la Stazione Zoologica fondata nel mille ottocento settantadue dal biologo tedesco Anton Dohrn, al cui interno è visitabile l’Acquario più antico d’Europa. Qui, in vasche storiche alimentate direttamente dall’acqua marina del Golfo, si possono osservare le specie mediterranee proprio come le ammiravano gli studiosi e i viaggiatori del Grand Tour nell’Ottocento.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Via Caracciolo Villa Comunale Naples seafront',
    imageUrl: './images/napoli/img_17.jpg',
    culturalInfo: {
      eraAndStyle: 'Giardino reale tardo-settecentesco (1780) e Architettura scientifica ottocentesca (1872).',
      artistsAndFigures: 'Carlo Vanvitelli, Anton Dohrn, Hans von Marées (affreschi della Stazione Zoologica).',
      curiosity:
        'Nella Villa Comunale ogni terzo fine settimana del mese si svolge la tradizionale Fiera Antiquaria Napoletana tra mobili d’epoca, stampe e oggetti d’arte.',
      visitingTip:
        'Perfetta per una passeggiata mattutina o serale sul lungomare completamente chiuso al traffico, ideale anche per famiglie e bambini.',
      travelerQuote: {
        text: 'Ai miei piedi i prati della Villa Reale, sparsi di rose, verdeggianti già come nelle nostre più belle primavere.',
        author: 'Alphonse de Lamartine, 1820',
      },
    },
  },
  {
    id: 'chiaia-villa-pignatelli-pan',
    kind: 'monument',
    name: 'Villa Pignatelli, Salotto di Chiaia e Museo PAN',
    neighborhood: 'Lungomare, Chiaia & Posillipo',
    subZone: 'Chiaia & Via dei Mille',
    address: 'Riviera di Chiaia 200 / Via dei Mille 60, Napoli',
    visualDescription:
      'Dimore neoclassiche immerse nel verde, eleganti strade dello shopping liberty e sale dedicate all’arte contemporanea.',
    audioScript:
      'Affacciata direttamente sulla Riviera di Chiaia, dietro un cancello immerso tra alberi secolari, sorge la candida eleganza neoclassica di Villa Pignatelli. Costruita nell’Ottocento e abitata dai principi Diego Aragona Pignatelli Cortes, la dimora conserva al suo interno gli arredi originali, le porcellane pregiate, una ricca raccolta di dipinti e, nelle antiche scuderie sul retro, il curioso Museo delle Carrozze con finimenti e vetture d’epoca. Basta poi attraversare poche strade dell’elegante quartiere di Chiaia, tra Piazza dei Martiri, Via Filangieri e Via dei Mille — dove brillano le architetture liberty napoletane e le botteghe storiche della sartoria e delle cravatte — per raggiungere lo storico Palazzo Roccella del Settecento. Qui ha sede il PAN, il Palazzo delle Arti di Napoli, centro culturale dedicato alla promozione della fotografia, del design, del cinema e delle arti visive contemporanee.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Villa Pignatelli Chiaia Naples neoclassical',
    imageUrl: './images/napoli/img_15.jpg',
    culturalInfo: {
      eraAndStyle: 'Neoclassicismo (Villa Pignatelli, 1826), Barocco settecentesco (Palazzo Roccella) e Liberty napoletano (Rione Amedeo).',
      artistsAndFigures: 'Pietro Valente, Guglielmo Bechi, maestri della sartoria e pelletteria napoletana.',
      curiosity:
        'Nel salotto di Piazza dei Martiri, l’obelisco centrale è sorretto da quattro leoni ciascuno scolpito per ricordare i caduti delle diverse rivoluzioni napoletane dal 1799 al 1860.',
      visitingTip:
        'Il giardino di Villa Pignatelli ospita spesso rassegne di musica jazz e concerti all’aperto durante la bella stagione.',
    },
  },
  {
    id: 'mergellina-parco-vergiliano-piedigrotta',
    kind: 'monument',
    name: 'Mergellina, Parco Vergiliano e Piedigrotta',
    neighborhood: 'Lungomare, Chiaia & Posillipo',
    subZone: 'Mergellina & Fuorigrotta',
    address: 'Salita della Grotta 20, Mergellina, Napoli',
    visualDescription:
      'Il porticciolo legato al mito della sirena Partenope custodisce la memoria dei poeti Virgilio e Leopardi ai piedi della collina.',
    audioScript:
      'Alla fine di Via Caracciolo si apre la baia di Mergellina, il luogo in cui secondo il mito le onde deposero il corpo della sirena Partenope, dando origine al nome più poetico di Napoli. Qui, tra gli chalet sul molo e il profilo delle barche, sorge la chiesa di Santa Maria di Piedigrotta, protagonista nei secoli della celebre festa settembrina tra carri allegorici e fuochi d’artificio, durante la quale nel mille ottocento trentacinque nacque la canzone napoletana moderna con il celebre brano Te voglio bene assaje musicato da Donizetti. Proprio accanto alla stazione di Mergellina si apre l’ingresso al Parco Vergiliano a Piedigrotta, una delle tappe più amate dai viaggiatori del Grand Tour. Salendo tra il verde e i sentieri terrazzati potrete visitare l’antico colombario romano del primo secolo identificato dalla tradizione come la tomba del poeta Virgilio, accanto al monumento funebre che dal mille novecento trentanove custodisce le spoglie di Giacomo Leopardi, morto a Napoli nel mille ottocento trentasette. Oltre la collina, attraversando la galleria romana verso Fuorigrotta, si apre invece l’imponente parco monumentale ed espositivo della Mostra d’Oltremare.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Mergellina Parco Vergiliano Naples',
    imageUrl: './images/napoli/img_14.jpg',
    culturalInfo: {
      eraAndStyle: 'Sepolcro romano (I sec. a.C.), Galleria Crypta Neapolitana, Santuario di Piedigrotta e Razionalismo anni ’30 (Mostra d’Oltremare).',
      artistsAndFigures: 'Publio Virgilio Marone, Giacomo Leopardi, Gaetano Donizetti, Christopher Marlowe.',
      curiosity:
        'Nel 1588 il drammaturgo inglese Christopher Marlowe visitò il parco, meravigliandosi della leggenda secondo cui Virgilio avrebbe scavato la lunga galleria verso Pozzuoli in una sola notte.',
      visitingTip:
        'L’ingresso al Parco Vergiliano si trova proprio a pochi metri dall’uscita della stazione ferroviaria e metropolitana di Mergellina.',
      travelerQuote: {
        text: 'Qui abbiamo ammirato la tomba d’oro del sapiente Marone e quella strada lunga un miglio ch’egli tagliò in una sola notte nella roccia viva.',
        author: 'Christopher Marlowe, 1588',
      },
    },
  },
  {
    id: 'palazzo-donn-anna-posillipo',
    kind: 'monument',
    name: 'Palazzo Donn’Anna e la Via Posillipo',
    neighborhood: 'Lungomare, Chiaia & Posillipo',
    subZone: 'Posillipo',
    address: 'Largo Donn’Anna 9, Via Posillipo, Napoli',
    visualDescription:
      'L’imponente palazzo barocco incompiuto sembra emergere direttamente dalle onde come una scultura di tufo al tramonto.',
    audioScript:
      'Da Mergellina la strada panoramica risale dolcemente la collina di Posillipo, il cui nome deriva dal greco Pausilypon, che significa letteralmente ciò che placa il dolore. Appena superata la curva sulla spiaggia, il mare abbraccia uno dei monumenti più romantici e misteriosi di Napoli: Palazzo Donn’Anna. Progettato nel mille seicento quarantadue dal geniale architetto Cosimo Fanzago per Anna Carafa, moglie del viceré spagnolo Ramiro Guzman, il palazzo fu concepito come una grandiosa villa teatrale con logge aperte direttamente sulle onde e accessi privati dal mare per le barche. La morte prematura della proprietaria e la rivolta di Masaniello interruppero però i lavori, lasciando l’edificio volutamente incompiuto. Proprio questo aspetto di rovina monumentale sospesa tra cielo e acqua alimentò nei secoli oscure leggende popolari di amori traditi, fantasmi e feste sfarzose. Quando il sole cala sul Golfo, la pietra dorata di Palazzo Donn’Anna si accende di riflessi caldi che hanno stregato pittori e poeti di ogni epoca.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Palazzo Donn Anna Posillipo Naples sea',
    imageUrl: './images/napoli/img_13.jpg',
    culturalInfo: {
      eraAndStyle: 'Barocco scenografico napoletano (1642).',
      artistsAndFigures: 'Cosimo Fanzago, Anna Carafa principessa di Stigliano, pittori della Scuola di Posillipo.',
      curiosity:
        'Il palazzo era dotato di un vero teatro privato sul mare e di ampi finestroni che incorniciavano il Vesuvio e Capri come tele naturali.',
      visitingTip:
        'Palazzo Donn’Anna è residenza privata ma è ammirabile perfettamente dalla spiaggia pubblica adiacente, dalla via Posillipo o dal mare in kayak e barca.',
      travelerQuote: {
        text: 'Errando per le strade e per le piazze, poi su e giù sulla riva del mare. Si è sopraffatti dalla sensazione della infinità dello spazio.',
        author: 'Johann Wolfgang Goethe, 1787',
      },
    },
  },
  {
    id: 'pausilypon-parco-virgiliano-gaiola',
    kind: 'monument',
    name: 'Parco Virgiliano, Pausilypon, Gaiola e Marechiaro',
    neighborhood: 'Lungomare, Chiaia & Posillipo',
    subZone: 'Capo Posillipo & Coroglio',
    address: 'Viale Virgilio / Discesa Coroglio 36, Napoli',
    visualDescription:
      'I belvedere sospesi sull’isola di Nisida dialogano con l’antico teatro romano di Pollione, la grotta di Seiano e le acque della Gaiola.',
    audioScript:
      'Sulla sommità estrema di Posillipo il verde del Parco Virgiliano offre la terrazza panoramica più spettacolare di tutta la città. Da qui lo sguardo spazia a perdita d’occhio sull’isolotto vulcanico di Nisida, sui Campi Flegrei, su Procida, Ischia e Capri, uno scenario incantato che nell’Ottocento ispirò la celebre Scuola pittorica di Posillipo. Scendendo lungo le pareti di tufo giallo verso il promontorio di Coroglio, si attraversa la monumentale Grotta di Seiano, una galleria romana lunga settecentosettanta metri scavata nella roccia nel primo secolo avanti Cristo, per sbucare sui resti della lussuosa Villa del Pausilypon appartenuta a Publio Vedio Pollione e poi all’imperatore Augusto, completa di teatro all’aperto e terme vista mare. Sotto la scogliera, tra il romantico borgo di pescatori di Marechiaro cantato da Salvatore Di Giacomo e l’anfiteatro naturale di Cala Trentaremi, le acque cristalline del Parco Sommerso della Gaiola custodiscono ancora visibili sotto il pelo dell’acqua le strutture romane sommerse dal bradisismo, mentre verso Bagnoli il polo interattivo della Città della Scienza racconta il futuro scientifico e tecnologico della città.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Parco Virgiliano Nisida Gaiola Posillipo Naples',
    imageUrl: './images/napoli/img_12.jpg',
    culturalInfo: {
      eraAndStyle: 'Villa imperiale romana (I sec. a.C. - IV sec. d.C.), Parco panoramico (1931) e Area Marina Protetta.',
      artistsAndFigures: 'Publio Vedio Pollione, Ottaviano Augusto, Giacinto Gigante e Anton Sminck Pitloo (Scuola di Posillipo), Salvatore Di Giacomo.',
      curiosity:
        'A Marechiaro una piccola lapide ricorda la celebre Finestrella resa immortale dalla canzone di Salvatore Di Giacomo e Francesco Paolo Tosti.',
      visitingTip:
        'Per visitare la Grotta di Seiano e la Villa del Pausilypon (accesso da Discesa Coroglio) o il Parco Sommerso della Gaiola conviene prenotare con anticipo.',
      travelerQuote: {
        text: 'Si dica, si racconti o si dipinga quel che si vuole ma qui ogni attesa è superata. Siano perdonati coloro che a Napoli escono di senno!',
        author: 'Johann Wolfgang Goethe, 1787',
      },
    },
  },
  {
    id: 'villa-floridiana-duca-martina',
    kind: 'monument',
    name: 'Villa Floridiana e Museo della Ceramica Duca di Martina',
    neighborhood: 'Vomero & Camaldoli',
    subZone: 'Vomero — Piazza Vanvitelli',
    address: 'Via Domenico Cimarosa 77, Napoli',
    visualDescription:
      'Un’elegante palazzina neoclassica immersa in un parco romantico affacciato sul mare ospita preziose porcellane europee e orientali.',
    audioScript:
      'Salendo sulle colline fino al cuore vivace del Vomero, quartiere ottocentesco celebre per le sue villette liberty e i panorami aperti sul Golfo, si raggiunge da Piazza Vanvitelli la splendida Villa Floridiana. Questo angolo di quiete fu donato da re Ferdinando di Borbone alla sua seconda moglie, Lucia Migliaccio duchessa di Floridia. La candida palazzina neoclassica, ristrutturata da Antonio Niccolini e circondata da un vasto parco all’inglese con viali sinuosi, finte rovine e un celebre belvedere a strapiombo sul mare, ospita oggi il Museo Nazionale della Ceramica Duca di Martina. Al suo interno potrete ammirare una delle raccolte di arti decorative più raffinate d’Italia, donata dagli eredi di Placido De Sangro: oltre seimila opere tra coralli trapanesi, avori scolpiti, smalti, tabacchiere e soprattutto straordinarie porcellane cinesi, giapponesi, di Meissen e di Capodimonte.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Villa Floridiana Museo Duca di Martina Vomero Naples',
    imageUrl: './images/napoli/img_10.jpg',
    culturalInfo: {
      eraAndStyle: 'Neoclassicismo e giardino romantico all’inglese (1817-1819).',
      artistsAndFigures: 'Antonio Niccolini, Ferdinando I di Borbone, Lucia Migliaccio, Placido De Sangro duca di Martina.',
      curiosity:
        'Il parco della Floridiana ospitava in origine perfino una piccola grotta delle tartarughe e un tempietto ionico immerso tra le camelie.',
      visitingTip:
        'Raggiungibile comodamente dal centro prendendo la storica Funicolare Centrale o la Funicolare di Chiaia fino al Vomero.',
      travelerQuote: {
        text: 'Ai piedi della montagna che domina la villa della principessa Florida. È forse il solo quartiere di Napoli un po’ tranquillo.',
        author: 'Stendhal, 1839',
      },
    },
  },
  {
    id: 'castel-sant-elmo-pedamentina',
    kind: 'monument',
    name: 'Castel Sant’Elmo e la Pedamentina di San Martino',
    neighborhood: 'Vomero & Camaldoli',
    subZone: 'San Martino',
    address: 'Via Tito Angelini 22, Napoli',
    visualDescription:
      'La fortezza stellare a sei punte domina la città dall’alto offrendo una terrazza a 360 gradi sul Golfo e sul Vesuvio.',
    audioScript:
      'Sulla sommità della collina del Vomero, visibile da quasi ogni angolo di Napoli, svetta l’inconfondibile profilo di Castel Sant’Elmo. Sorta nel Trecento su una preesistente chiesa dedicata a Sant’Erasmo per volere di Roberto d’Angiò, la fortezza fu completamente ricostruita a metà del Cinquecento dal viceré Pedro de Toledo su progetto dell’architetto militare Pedro Luis Escrivà. La sua straordinaria pianta a stella a sei punte, parzialmente scavata nella viva massa di tufo e difesa da bastioni e fossati, la rese per secoli una roccaforte inespugnabile capace di controllare l’intera città sottostante. Oggi si sale agilmente sugli ampi spalti panoramici — divenuti anche sede del Museo del Novecento — per godere di una vista mozzafiato a trecentosessanta gradi, dalla scacchiera perfetta di Spaccanapoli fino a Capri e al Vesuvio. Per tornare giù verso il centro a piedi, imboccate proprio da Largo San Martino la Pedamentina: una suggestiva e ripida scalinata storica di quattrocentoquattordici gradini che scende tra orti segreti e scorci indimenticabili fino a Corso Vittorio Emanuele e Via Toledo.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Castel Sant Elmo panoramic view Naples',
    imageUrl: './images/napoli/img_06.jpg',
    culturalInfo: {
      eraAndStyle: 'Fortezza militare rinascimentale a pianta stellare (1537-1546) su impianto angioino (1329).',
      artistsAndFigures: 'Pedro Luis Escrivà, Pedro de Toledo, Tino di Camaino, artisti del Museo Napoli Novecento.',
      curiosity:
        'Alla fine della prima rampa della Pedamentina si scorge ancora un antico cancello che conduce nel ventre della collina, usato un tempo dalle guardie reali per difendere il castello.',
      visitingTip:
        'La piazza d’armi di Castel Sant’Elmo è uno dei punti migliori in assoluto per orientarsi e riconoscere dall’alto l’intero impianto greco-romano di Spaccanapoli.',
      travelerQuote: {
        text: 'Sotto, la grande città con le sue quattrocentomila anime, le tegole rosse e i blocchi irregolari che contrastavano con le cupole d’oro.',
        author: 'A.J. O’Reilly, 1884',
      },
    },
  },
  {
    id: 'certosa-museo-san-martino',
    kind: 'monument',
    name: 'Certosa e Museo Nazionale di San Martino',
    neighborhood: 'Vomero & Camaldoli',
    subZone: 'San Martino',
    address: 'Largo San Martino 5, Napoli',
    visualDescription:
      'Il vertice del barocco napoletano abbraccia il Chiostro Grande, il Presepe Cuciniello e la famosa veduta della Tavola Strozzi.',
    audioScript:
      'Proprio accanto a Castel Sant’Elmo sorge il grandioso complesso della Certosa di San Martino, considerato la massima espressione del barocco napoletano. Iniziata nel mille trecento venticinque da Tino di Camaino per i monaci certosini, la certosa fu trasformata tra la fine del Cinquecento e la metà del Seicento dai più grandi architetti e artisti dell’epoca, tra cui Giovanni Antonio Dosio e Cosimo Fanzago. Varcando la chiesa si resta colpiti da un trionfo di marmi policromi commessi, stalli lignei intarsiati e affreschi di Giovanni Lanfranco, Battistello Caracciolo, Jusepe de Ribera e il luminoso Trionfo di Giuditta di Luca Giordano nella Cappella del Tesoro. Attorno al solenne Chiostro Grande dalle bianche colonne doriche si snodano le sale del Museo Nazionale di San Martino: potrete ammirare la celebre Tavola Strozzi che ritrae la flotta aragonese davanti alla Napoli del Quattrocento, la straordinaria sezione presepiale con il monumentale Presepe Cuciniello del Sette-Ottocento e infine il Quarto del Priore, con le sue logge e il giardino pensile sospeso letteralmente sopra il mare.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Certosa di San Martino Naples museum cloister',
    imageUrl: './images/napoli/img_07.jpg',
    culturalInfo: {
      eraAndStyle: 'Origine gotica angioina (1325) e trionfo del Barocco napoletano (1589-1656).',
      artistsAndFigures: 'Tino di Camaino, Giovanni Antonio Dosio, Cosimo Fanzago, Luca Giordano, Jusepe de Ribera, Michele Cuciniello.',
      curiosity:
        'Il Presepe Cuciniello raccoglie oltre ottocento pezzi tra pastori in terracotta, animali e minuziose miniature di cibi e strumenti popolari della Napoli del Settecento.',
      visitingTip:
        'Non lasciate la Certosa senza affacciarvi dai giardini terrazzati e dalla loggia del Quarto del Priore per una vista intima sul centro storico.',
    },
  },
  {
    id: 'eremo-parco-camaldoli',
    kind: 'monument',
    name: 'Eremo e Parco dei Camaldoli',
    neighborhood: 'Vomero & Camaldoli',
    subZone: 'Camaldoli',
    address: 'Strada Privata Eremo 87, Napoli',
    visualDescription:
      'A 457 metri d’altitudine, il punto più alto di Napoli regala silenzi monastici e un belvedere sull’intero Golfo e sui Campi Flegrei.',
    audioScript:
      'Spostandosi oltre il Vomero lungo la cresta verde che guarda i Campi Flegrei, si raggiunge il punto più elevato di tutta la città di Napoli, a quattrocentocinquantasette metri sopra il livello del mare: l’Eremo dei Camaldoli. Fondato nel mille cinquecento ottantacinque per i monaci camaldolesi su progetto di Domenico Fontana, questo santuario sorge ai margini del grande Parco Urbano dei Camaldoli, un’oasi boscosa di castagni e macchia mediterranea. Dai giardini dell’eremo e dalla celebre terrazza panoramica il silenzio della vita contemplativa si apre su uno degli orizzonti più vasti dell’Italia meridionale: sotto di voi si distendono contemporaneamente la conca vulcanica dei Campi Flegrei con i suoi laghi costieri, le isole di Nisida, Procida e Ischia, l’intera baia di Napoli, il Vesuvio e in lontananza persino la penisola sorrentina e Capri. È l’ultimo lembo di quiete prima di ridiscendere verso i colli di Capodimonte.',
    estimatedMinutes: '2 min',
    imageKeyword: 'Eremo dei Camaldoli Naples panorama gulf',
    imageUrl: './images/napoli/img_48.jpg',
    culturalInfo: {
      eraAndStyle: 'Architettura monastica tardo-rinascimentale (1585) e Parco naturalistico collinare.',
      artistsAndFigures: 'Domenico Fontana, Massimo Stanzione, Luca Giordano, comunità delle Suore Brigidine.',
      curiosity:
        'La collina dei Camaldoli si formò circa 39.000 anni fa con la colossale eruzione dell’Ignimbrite Campana ed è il punto naturale più alto della metropoli.',
      visitingTip:
        'Consigliato nelle giornate limpide dopo la pioggia o al mattino, quando la visibilità permette di distinguere nettamente le isole e i crateri flegrei.',
    },
  },
];
