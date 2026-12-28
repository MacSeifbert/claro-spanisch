export const TOPICS = [
  {
    id: 'begruessung',
    title: 'Begrüßung & Kennenlernen',
    subtitle: 'Erste Wörter, sich vorstellen & höflich sein',
    vocab: [
      { id: 'v1', es: 'hola', de: 'hallo', icon: '👋', scene: 'Zwei Personen winken sich freundlich zu' },
      { id: 'v2', es: 'buenos días', de: 'guten Morgen / guten Tag', icon: '☀️', scene: 'Aufgehende Sonne über einer ruhigen Straße' },
      { id: 'v3', es: 'gracias', de: 'danke', icon: '🙏', scene: 'Eine kleine Tasche wird dankend überreicht' },
      { id: 'v4', es: 'por favor', de: 'bitte', icon: '🤲', scene: 'Freundliche Geste mit offener Hand' },
      { id: 'v5', es: 'adiós', de: 'tschüss', icon: '🚪', scene: 'Winken zum Abschied an einer Tür' },
      { id: 'v6', es: 'me llamo…', de: 'ich heiße…', icon: '🏷️', scene: 'Namensschild mit leerem Feld' }
    ],
    sentences: [
      { id: 's1', es: 'Hola, ¿cómo estás?', de: 'Hallo, wie geht es dir?', blank: 'estás', options: ['estás', 'café', 'adiós'] },
      { id: 's2', es: 'Bien, gracias.', de: 'Gut, danke.', blank: 'gracias', options: ['gracias', 'por favor', 'hola'] },
      { id: 's3', es: 'Me llamo Anna.', de: 'Ich heiße Anna.', blank: 'llamo', options: ['llamo', 'estás', 'días'] },
      { id: 's4', es: 'Buenos días, por favor.', de: 'Guten Tag, bitte.', blank: 'días', options: ['días', 'adiós', 'bien'] }
    ],
    grammar: [
      {
        id: 'g1',
        prompt: 'Hola, ___ llamo Carlos.',
        translation: 'Hallo, ich heiße Carlos.',
        answer: 'me',
        options: ['me', 'te', 'se'],
        why: 'Bei „me llamo“ (ich heiße) gehört „me“ immer zu „yo“ (ich). Wörtlich bedeutet es „ich nenne mich“.'
      },
      {
        id: 'g2',
        prompt: '¿Cómo ___?',
        translation: 'Wie geht es dir?',
        answer: 'estás',
        options: ['estás', 'eres', 'es'],
        why: 'Für das Befinden („wie geht es dir?“) nutzt Spanisch immer „estar“ (estás), nicht „ser“ – weil sich die Stimmung ändern kann.'
      }
    ],
    dialog: [
      {
        id: 'd1',
        speaker: 'App',
        es: '¡Hola! ¿Cómo te llamas?',
        de: 'Hallo! Wie heißt du?',
        target: 'Hola, me llamo',
        hint: 'Hola, me llamo [dein Name].'
      },
      {
        id: 'd2',
        speaker: 'App',
        es: '¿Cómo estás hoy?',
        de: 'Wie geht es dir heute?',
        target: 'Bien, gracias',
        hint: 'Bien, gracias. (oder: Muy bien, gracias.)'
      }
    ]
  },
  {
    id: 'cafe',
    title: 'Im Café',
    subtitle: 'Getränke bestellen & die Rechnung verlangen',
    vocab: [
      { id: 'v7', es: 'el café', de: 'der Kaffee', icon: '☕', scene: 'Dampfende Kaffeetasse auf Holztisch' },
      { id: 'v8', es: 'el agua', de: 'das Wasser', icon: '💧', scene: 'Klares Glas Wasser mit Zitronenscheibe' },
      { id: 'v9', es: 'la leche', de: 'die Milch', icon: '🥛', scene: 'Kleine weiße Milchkanne' },
      { id: 'v10', es: 'el pan', de: 'das Brot / Brötchen', icon: '🥖', scene: 'Frisches Baguette auf einem Brett' },
      { id: 'v11', es: 'la cuenta', de: 'die Rechnung', icon: '🧾', scene: 'Kleiner Kassenbon auf einem Teller' },
      { id: 'v12', es: 'quiero', de: 'ich möchte', icon: '👆', scene: 'Person zeigt freundlich auf eine Speisekarte' }
    ],
    sentences: [
      { id: 's5', es: 'Quiero un café, por favor.', de: 'Ich möchte einen Kaffee, bitte.', blank: 'Quiero', options: ['Quiero', 'Cuenta', 'Leche'] },
      { id: 's6', es: 'Un café con leche, por favor.', de: 'Einen Kaffee mit Milch, bitte.', blank: 'leche', options: ['leche', 'pan', 'agua'] },
      { id: 's7', es: 'Quiero agua, por favor.', de: 'Ich möchte Wasser, bitte.', blank: 'agua', options: ['agua', 'café', 'cuenta'] },
      { id: 's8', es: 'La cuenta, por favor.', de: 'Die Rechnung, bitte.', blank: 'cuenta', options: ['cuenta', 'leche', 'quiero'] }
    ],
    grammar: [
      {
        id: 'g3',
        prompt: '___ café, por favor.',
        translation: 'Der Kaffee, bitte.',
        answer: 'el',
        options: ['el', 'la'],
        why: '„Café“ ist im Spanischen männlich, deshalb heißt es „el café“ (oder „un café“ für „einen Kaffee“).'
      },
      {
        id: 'g4',
        prompt: '___ cuenta, por favor.',
        translation: 'Die Rechnung, bitte.',
        answer: 'la',
        options: ['el', 'la'],
        why: 'Wörter auf -a (wie „cuenta“) sind im Spanischen fast immer weiblich und bekommen „la“.'
      }
    ],
    dialog: [
      {
        id: 'd3',
        speaker: 'Kellner',
        es: 'Buenos días, ¿qué desea tomar?',
        de: 'Guten Tag, was möchten Sie trinken?',
        target: 'Quiero un café',
        hint: 'Quiero un café con leche, por favor.'
      },
      {
        id: 'd4',
        speaker: 'Kellner',
        es: '¿Algo más?',
        de: 'Noch etwas?',
        target: 'La cuenta, por favor',
        hint: 'No, gracias. La cuenta, por favor.'
      }
    ]
  },
  {
    id: 'einkaufen',
    title: 'Einkaufen',
    subtitle: 'Nach Preisen fragen & bezahlen',
    vocab: [
      { id: 'v13', es: 'la tienda', de: 'das Geschäft / der Laden', icon: '🏪', scene: 'Kleiner, einladender Laden von außen' },
      { id: 'v14', es: 'la bolsa', de: 'die Tüte / Tasche', icon: '🛍️', scene: 'Stoff- oder Papiertüte' },
      { id: 'v15', es: 'el dinero', de: 'das Geld', icon: '💶', scene: 'Münzen und Geldschein' },
      { id: 'v16', es: 'caro', de: 'teuer', icon: '📈', scene: 'Preisschild mit hohem Betrag' },
      { id: 'v17', es: 'barato', de: 'günstig', icon: '🏷️', scene: 'Preisschild mit kleinem Betrag' },
      { id: 'v18', es: '¿cuánto cuesta?', de: 'wie viel kostet das?', icon: '❓', scene: 'Hand zeigt auf ein Preisschild' }
    ],
    sentences: [
      { id: 's9', es: '¿Cuánto cuesta esto?', de: 'Wie viel kostet das?', blank: 'cuesta', options: ['cuesta', 'bolsa', 'dinero'] },
      { id: 's10', es: 'Es muy barato.', de: 'Es ist sehr günstig.', blank: 'barato', options: ['barato', 'tienda', 'dinero'] },
      { id: 's11', es: 'No quiero una bolsa, gracias.', de: 'Ich möchte keine Tüte, danke.', blank: 'bolsa', options: ['bolsa', 'caro', 'tienda'] },
      { id: 's12', es: 'Aquí tiene el dinero.', de: 'Hier haben Sie das Geld.', blank: 'dinero', options: ['dinero', 'barato', 'cuesta'] }
    ],
    grammar: [
      {
        id: 'g5',
        prompt: '___ quiero una bolsa.',
        translation: 'Ich möchte keine Tüte.',
        answer: 'No',
        options: ['No', 'Sí', 'Muy'],
        why: 'Um einen Satz im Spanischen zu verneinen, setzt du einfach „no“ direkt vor das Verb (no quiero = ich möchte nicht).'
      },
      {
        id: 'g6',
        prompt: '¿Cuánto ___ esto?',
        translation: 'Wie viel kostet das?',
        answer: 'cuesta',
        options: ['cuesta', 'cuestan'],
        why: '„Cuesta“ nutzt man für ein einzelnes Teil („wie viel kostet das?“). Bei mehreren Teilen wäre es „cuestan“.'
      }
    ],
    dialog: [
      {
        id: 'd5',
        speaker: 'Verkäufer',
        es: '¡Hola! ¿Necesita una bolsa?',
        de: 'Hallo! Brauchen Sie eine Tüte?',
        target: 'No, gracias',
        hint: 'Sí, por favor. / No, gracias.'
      },
      {
        id: 'd6',
        speaker: 'Verkäufer',
        es: 'Son cinco euros.',
        de: 'Das macht fünf Euro.',
        target: 'Gracias',
        hint: 'Aquí tiene. Gracias.'
      }
    ]
  },
  {
    id: 'unterwegs',
    title: 'Unterwegs & Wegbeschreibung',
    subtitle: 'Nach dem Weg fragen & Richtungen verstehen',
    vocab: [
      { id: 'v19', es: 'la calle', de: 'die Straße', icon: '🛣️', scene: 'Ruhige Stadtstraße mit Bäumen' },
      { id: 'v20', es: 'la estación', de: 'der Bahnhof / die Haltestelle', icon: '🚉', scene: 'Kleines Bahnhofsschild mit Zug-Symbol' },
      { id: 'v21', es: 'a la derecha', de: 'rechts', icon: '➡️', scene: 'Pfeil nach rechts' },
      { id: 'v22', es: 'a la izquierda', de: 'links', icon: '⬅️', scene: 'Pfeil nach links' },
      { id: 'v23', es: 'todo recto', de: 'geradeaus', icon: '⬆️', scene: 'Pfeil geradeaus' },
      { id: 'v24', es: '¿dónde está…?', de: 'wo ist…?', icon: '🗺️', scene: 'Person schaut auf eine einfache Karte' }
    ],
    sentences: [
      { id: 's13', es: '¿Dónde está la estación?', de: 'Wo ist der Bahnhof?', blank: 'estación', options: ['estación', 'derecha', 'recto'] },
      { id: 's14', es: 'Todo recto, por favor.', de: 'Geradeaus, bitte.', blank: 'recto', options: ['recto', 'calle', 'izquierda'] },
      { id: 's15', es: 'Está a la derecha.', de: 'Es ist rechts.', blank: 'derecha', options: ['derecha', 'calle', 'estación'] },
      { id: 's16', es: 'La calle está a la izquierda.', de: 'Die Straße ist links.', blank: 'izquierda', options: ['izquierda', 'recto', 'dónde'] }
    ],
    grammar: [
      {
        id: 'g7',
        prompt: '¿Dónde ___ la estación?',
        translation: 'Wo ist der Bahnhof?',
        answer: 'está',
        options: ['es', 'está'],
        why: 'Für Orte und Positionen („wo ist etwas?“) verwendet Spanisch immer „estar“ (está), niemals „ser“.'
      },
      {
        id: 'g8',
        prompt: 'Está ___ la derecha.',
        translation: 'Es ist rechts.',
        answer: 'a',
        options: ['a', 'en', 'de'],
        why: 'Bei Richtungsangaben heißt es im Spanischen fest „a la derecha“ (rechts) und „a la izquierda“ (links).'
      }
    ],
    dialog: [
      {
        id: 'd7',
        speaker: 'Passant',
        es: 'Hola, ¿puedo ayudarle?',
        de: 'Hallo, kann ich Ihnen helfen?',
        target: '¿Dónde está la estación',
        hint: 'Sí, ¿dónde está la estación, por favor?'
      },
      {
        id: 'd8',
        speaker: 'Passant',
        es: 'Todo recto y luego a la derecha.',
        de: 'Geradeaus und dann rechts.',
        target: 'Muchas gracias',
        hint: 'Muchas gracias. ¡Adiós!'
      }
    ]
  },
  {
    id: 'restaurant',
    title: 'Im Restaurant',
    subtitle: 'Essen bestellen & nach der Karte fragen',
    vocab: [
      { id: 'v25', es: 'la carta', de: 'die Speisekarte', icon: '📋', scene: 'Aufgeschlagene Speisekarte auf dem Tisch' },
      { id: 'v26', es: 'el plato', de: 'der Teller / das Gericht', icon: '🍽️', scene: 'Angerichteter Teller mit Messer und Gabel' },
      { id: 'v27', es: 'la carne', de: 'das Fleisch', icon: '🥩', scene: 'Gegrilltes Stück Fleisch auf einem Teller' },
      { id: 'v28', es: 'el pescado', de: 'der Fisch', icon: '🐟', scene: 'Frischer Fisch mit Zitrone' },
      { id: 'v29', es: 'rico', de: 'lecker', icon: '😋', scene: 'Zufriedenes Lächeln nach dem Essen' },
      { id: 'v30', es: 'la mesa', de: 'der Tisch', icon: '🪑', scene: 'Gedeckter Tisch für zwei Personen' }
    ],
    sentences: [
      { id: 's17', es: 'La carta, por favor.', de: 'Die Speisekarte, bitte.', blank: 'carta', options: ['carta', 'mesa', 'carne'] },
      { id: 's18', es: 'Quiero pescado, por favor.', de: 'Ich möchte Fisch, bitte.', blank: 'pescado', options: ['pescado', 'plato', 'rico'] },
      { id: 's19', es: 'El plato está muy rico.', de: 'Das Gericht ist sehr lecker.', blank: 'rico', options: ['rico', 'mesa', 'carta'] },
      { id: 's20', es: 'Una mesa para dos, por favor.', de: 'Einen Tisch für zwei, bitte.', blank: 'mesa', options: ['mesa', 'carne', 'pescado'] }
    ],
    grammar: [
      {
        id: 'g9',
        prompt: 'El plato ___ muy rico.',
        translation: 'Das Gericht ist sehr lecker.',
        answer: 'está',
        options: ['es', 'está'],
        why: 'Wenn Essen gerade gut schmeckt, nutzt Spanisch „está rico“ (Zustand/Eindruck im Moment).'
      },
      {
        id: 'g10',
        prompt: 'Una mesa ___ dos.',
        translation: 'Einen Tisch für zwei.',
        answer: 'para',
        options: ['para', 'por'],
        why: 'Für Personenanzahl oder Empfänger („für zwei Personen“) verwendet man „para“.'
      }
    ],
    dialog: [
      {
        id: 'd9',
        speaker: 'Kellner',
        es: '¿Qué quiere comer hoy?',
        de: 'Was möchten Sie heute essen?',
        target: 'Quiero pescado',
        hint: 'Quiero pescado, por favor.'
      },
      {
        id: 'd10',
        speaker: 'Kellner',
        es: '¿Está todo bien?',
        de: 'Ist alles gut?',
        target: 'Sí, muy rico',
        hint: 'Sí, está muy rico. Gracias.'
      }
    ]
  },
  {
    id: 'zahlen',
    title: 'Zahlen & Uhrzeit',
    subtitle: 'Zählen bis 10 & nach der Uhrzeit fragen',
    vocab: [
      { id: 'v31', es: 'uno, dos, tres', de: 'eins, zwei, drei', icon: '🔢', scene: 'Die Ziffern 1, 2, 3' },
      { id: 'v32', es: 'la hora', de: 'die Uhrzeit / Stunde', icon: '🕒', scene: 'Runde Wanduhr' },
      { id: 'v33', es: 'hoy', de: 'heute', icon: '📅', scene: 'Markiertes heutiges Datum im Kalender' },
      { id: 'v34', es: 'mañana', de: 'morgen', icon: '🌅', scene: 'Nächster Tag auf dem Kalenderblatt' },
      { id: 'v35', es: 'ahora', de: 'jetzt', icon: '⏱️', scene: 'Stoppuhr im aktuellen Moment' },
      { id: 'v36', es: '¿qué hora es?', de: 'wie spät ist es?', icon: '⌚', scene: 'Blick auf die Armbanduhr' }
    ],
    sentences: [
      { id: 's21', es: '¿Qué hora es ahora?', de: 'Wie spät ist es jetzt?', blank: 'hora', options: ['hora', 'hoy', 'mañana'] },
      { id: 's22', es: 'Son las tres.', de: 'Es ist drei Uhr.', blank: 'tres', options: ['tres', 'hora', 'ahora'] },
      { id: 's23', es: 'Hoy es un buen día.', de: 'Heute ist ein guter Tag.', blank: 'Hoy', options: ['Hoy', 'Mañana', 'Ahora'] },
      { id: 's24', es: 'Hasta mañana.', de: 'Bis morgen.', blank: 'mañana', options: ['mañana', 'hoy', 'hora'] }
    ],
    grammar: [
      {
        id: 'g11',
        prompt: '___ las tres.',
        translation: 'Es ist drei Uhr.',
        answer: 'Son',
        options: ['Es', 'Son'],
        why: 'Bei allen Uhrzeiten ab 2 Uhr nutzt man die Mehrzahl „Son las…“. Nur bei 1 Uhr heißt es „Es la una“.'
      },
      {
        id: 'g12',
        prompt: '¿Qué hora ___?',
        translation: 'Wie spät ist es?',
        answer: 'es',
        options: ['es', 'está'],
        why: 'Für die Frage nach der Uhrzeit nutzt Spanisch immer „ser“: „¿Qué hora es?“.'
      }
    ],
    dialog: [
      {
        id: 'd11',
        speaker: 'Freund',
        es: 'Perdón, ¿qué hora es?',
        de: 'Entschuldigung, wie spät ist es?',
        target: 'Son las',
        hint: 'Son las tres.'
      },
      {
        id: 'd12',
        speaker: 'Freund',
        es: '¡Gracias! ¿Nos vemos mañana?',
        de: 'Danke! Sehen wir uns morgen?',
        target: 'Sí, hasta mañana',
        hint: 'Sí, hasta mañana.'
      }
    ]
  },
  {
    id: 'hotel',
    title: 'Im Hotel',
    subtitle: 'Einchecken, Zimmer & WLAN',
    vocab: [
      { id: 'v37', es: 'la habitación', de: 'das Zimmer', icon: '🛏️', scene: 'Gemütliches Hotelzimmer mit Bett' },
      { id: 'v38', es: 'la llave', de: 'der Schlüssel', icon: '🔑', scene: 'Zimmerschlüssel auf dem Tresen' },
      { id: 'v39', es: 'el desayuno', de: 'das Frühstück', icon: '🥐', scene: 'Croissant und Kaffee am Morgen' },
      { id: 'v40', es: 'la noche', de: 'die Nacht', icon: '🌙', scene: 'Sternenhimmel mit Mond' },
      { id: 'v41', es: 'el wifi', de: 'das WLAN', icon: '📶', scene: 'WLAN-Symbol' },
      { id: 'v42', es: 'tengo una reserva', de: 'ich habe eine Reservierung', icon: '📱', scene: 'Buchungsbestätigung auf dem Handy' }
    ],
    sentences: [
      { id: 's25', es: 'Tengo una reserva.', de: 'Ich habe eine Reservierung.', blank: 'reserva', options: ['reserva', 'llave', 'noche'] },
      { id: 's26', es: 'Aquí está la llave.', de: 'Hier ist der Schlüssel.', blank: 'llave', options: ['llave', 'wifi', 'habitación'] },
      { id: 's27', es: '¿Cuál es el wifi?', de: 'Wie ist das WLAN?', blank: 'wifi', options: ['wifi', 'desayuno', 'noche'] },
      { id: 's28', es: 'El desayuno es a las ocho.', de: 'Das Frühstück ist um acht.', blank: 'desayuno', options: ['desayuno', 'llave', 'reserva'] }
    ],
    grammar: [
      {
        id: 'g13',
        prompt: '___ una reserva.',
        translation: 'Ich habe eine Reservierung.',
        answer: 'Tengo',
        options: ['Tengo', 'Tiene'],
        why: '„Tengo“ heißt „ich habe“ (von tener). „Tiene“ bedeutet „er/sie/Sie haben“.'
      },
      {
        id: 'g14',
        prompt: '___ habitación es grande.',
        translation: 'Das Zimmer ist groß.',
        answer: 'La',
        options: ['El', 'La'],
        why: 'Wörter auf -ción (wie habitación) sind im Spanischen immer weiblich und bekommen „la“.'
      }
    ],
    dialog: [
      {
        id: 'd13',
        speaker: 'Rezeption',
        es: 'Buenas tardes, ¿tiene reserva?',
        de: 'Guten Tag, haben Sie eine Reservierung?',
        target: 'Sí, tengo una reserva',
        hint: 'Sí, tengo una reserva.'
      },
      {
        id: 'd14',
        speaker: 'Rezeption',
        es: 'Su habitación es la diez.',
        de: 'Ihr Zimmer ist die Zehn.',
        target: 'Muchas gracias',
        hint: 'Muchas gracias. ¿Cuál es el wifi?'
      }
    ]
  },
  {
    id: 'familie',
    title: 'Familie & Freunde',
    subtitle: 'Über Familie und Freunde sprechen',
    vocab: [
      { id: 'v43', es: 'la familia', de: 'die Familie', icon: '👨‍👩‍👧', scene: 'Kleine Familie zusammen' },
      { id: 'v44', es: 'el amigo', de: 'der Freund', icon: '🤝', scene: 'Zwei Freunde lachen zusammen' },
      { id: 'v45', es: 'la madre', de: 'die Mutter', icon: '👩', scene: 'Lächelnde Frau' },
      { id: 'v46', es: 'el padre', de: 'der Vater', icon: '👨', scene: 'Lächelnder Mann' },
      { id: 'v47', es: 'la casa', de: 'das Haus / Zuhause', icon: '🏠', scene: 'Kleines Wohnhaus' },
      { id: 'v48', es: 'vivo en…', de: 'ich wohne in…', icon: '📍', scene: 'Standort-Pin auf einer Stadt' }
    ],
    sentences: [
      { id: 's29', es: 'Vivo en Berlín.', de: 'Ich wohne in Berlin.', blank: 'Vivo', options: ['Vivo', 'Tengo', 'Quiero'] },
      { id: 's30', es: 'Es mi amigo Carlos.', de: 'Das ist mein Freund Carlos.', blank: 'amigo', options: ['amigo', 'casa', 'padre'] },
      { id: 's31', es: 'Mi familia es pequeña.', de: 'Meine Familie ist klein.', blank: 'familia', options: ['familia', 'madre', 'casa'] },
      { id: 's32', es: 'Estoy en casa.', de: 'Ich bin zu Hause.', blank: 'casa', options: ['casa', 'amigo', 'padre'] }
    ],
    grammar: [
      {
        id: 'g15',
        prompt: '___ en Madrid.',
        translation: 'Ich wohne in Madrid.',
        answer: 'Vivo',
        options: ['Vivo', 'Vive'],
        why: 'Die Endung -o (vivo) zeigt im Spanischen fast immer „ich“ an.'
      },
      {
        id: 'g16',
        prompt: 'Estoy ___ casa.',
        translation: 'Ich bin zu Hause.',
        answer: 'en',
        options: ['en', 'a'],
        why: '„Zu Hause“ heißt im Spanischen fest „en casa“ (wörtlich: im Haus).'
      }
    ],
    dialog: [
      {
        id: 'd15',
        speaker: 'Bekannte',
        es: '¿Dónde vives?',
        de: 'Wo wohnst du?',
        target: 'Vivo en',
        hint: 'Vivo en [deine Stadt].'
      },
      {
        id: 'd16',
        speaker: 'Bekannte',
        es: '¿Tienes hermanos?',
        de: 'Hast du Geschwister?',
        target: 'Sí',
        hint: 'Sí, tengo un hermano. / No, no tengo.'
      }
    ]
  },
  {
    id: 'arbeit',
    title: 'Arbeit & Alltag',
    subtitle: 'Beruf, Büro & Feierabend',
    vocab: [
      { id: 'v49', es: 'el trabajo', de: 'die Arbeit', icon: '💼', scene: 'Aktentasche auf einem Schreibtisch' },
      { id: 'v50', es: 'la oficina', de: 'das Büro', icon: '🖥️', scene: 'Schreibtisch mit Monitor' },
      { id: 'v51', es: 'el día', de: 'der Tag', icon: '🌤️', scene: 'Heller Tag mit leichter Wolke' },
      { id: 'v52', es: 'ocupado', de: 'beschäftigt', icon: '⏳', scene: 'Sanduhr läuft' },
      { id: 'v53', es: 'libre', de: 'frei', icon: '🕊️', scene: 'Offenes Fenster mit Blick ins Grüne' },
      { id: 'v54', es: 'trabajo en…', de: 'ich arbeite in/bei…', icon: '🏢', scene: 'Modernes Bürogebäude' }
    ],
    sentences: [
      { id: 's33', es: 'Trabajo en una oficina.', de: 'Ich arbeite in einem Büro.', blank: 'oficina', options: ['oficina', 'día', 'libre'] },
      { id: 's34', es: 'Hoy estoy muy ocupado.', de: 'Heute bin ich sehr beschäftigt.', blank: 'ocupado', options: ['ocupado', 'libre', 'trabajo'] },
      { id: 's35', es: 'Mañana estoy libre.', de: 'Morgen bin ich frei.', blank: 'libre', options: ['libre', 'ocupado', 'oficina'] },
      { id: 's36', es: 'Es un buen día.', de: 'Es ist ein guter Tag.', blank: 'día', options: ['día', 'trabajo', 'libre'] }
    ],
    grammar: [
      {
        id: 'g17',
        prompt: '___ día es bonito.',
        translation: 'Der Tag ist schön.',
        answer: 'El',
        options: ['El', 'La'],
        why: '„Día“ endet zwar auf -a, ist aber eine bekannte Ausnahme und männlich: „el día“.'
      },
      {
        id: 'g18',
        prompt: 'Hoy ___ ocupado.',
        translation: 'Heute bin ich beschäftigt.',
        answer: 'estoy',
        options: ['soy', 'estoy'],
        why: 'Beschäftigt sein ist ein vorübergehender Zustand heute – deshalb „estoy“.'
      }
    ],
    dialog: [
      {
        id: 'd17',
        speaker: 'Kollege',
        es: '¿Estás ocupado ahora?',
        de: 'Bist du gerade beschäftigt?',
        target: 'Un poco',
        hint: 'Sí, un poco. / No, estoy libre.'
      },
      {
        id: 'd18',
        speaker: 'Kollege',
        es: '¿Tomamos un café luego?',
        de: 'Trinken wir nachher einen Kaffee?',
        target: 'Sí, claro',
        hint: 'Sí, claro. ¡Buena idea!'
      }
    ]
  },
  {
    id: 'arzt',
    title: 'Arzt & Apotheke',
    subtitle: 'Sagen, was wehtut & Hilfe holen',
    vocab: [
      { id: 'v55', es: 'el médico', de: 'der Arzt', icon: '🩺', scene: 'Stethoskop' },
      { id: 'v56', es: 'la farmacia', de: 'die Apotheke', icon: '💊', scene: 'Grünes Apotheken-Kreuz' },
      { id: 'v57', es: 'me duele…', de: 'mir tut … weh', icon: '🤕', scene: 'Person hält sich den Kopf' },
      { id: 'v58', es: 'la cabeza', de: 'der Kopf', icon: '🧠', scene: 'Kopf-Silhouette' },
      { id: 'v59', es: 'cansado', de: 'müde', icon: '😴', scene: 'Person gähnt müde' },
      { id: 'v60', es: 'necesito ayuda', de: 'ich brauche Hilfe', icon: '🆘', scene: 'Hilfesymbol' }
    ],
    sentences: [
      { id: 's37', es: 'Me duele la cabeza.', de: 'Mir tut der Kopf weh.', blank: 'cabeza', options: ['cabeza', 'farmacia', 'médico'] },
      { id: 's38', es: 'Necesito un médico.', de: 'Ich brauche einen Arzt.', blank: 'médico', options: ['médico', 'cansado', 'cabeza'] },
      { id: 's39', es: '¿Dónde está la farmacia?', de: 'Wo ist die Apotheke?', blank: 'farmacia', options: ['farmacia', 'cabeza', 'ayuda'] },
      { id: 's40', es: 'Estoy muy cansado.', de: 'Ich bin sehr müde.', blank: 'cansado', options: ['cansado', 'médico', 'farmacia'] }
    ],
    grammar: [
      {
        id: 'g19',
        prompt: 'Me ___ la cabeza.',
        translation: 'Mir tut der Kopf weh.',
        answer: 'duele',
        options: ['duele', 'duelen'],
        why: 'Bei einem Körperteil (la cabeza = Einzahl) nutzt man „duele“. Bei mehreren (z. B. los ojos) wäre es „duelen“.'
      },
      {
        id: 'g20',
        prompt: '___ ayuda, por favor.',
        translation: 'Ich brauche Hilfe, bitte.',
        answer: 'Necesito',
        options: ['Necesito', 'Necesita'],
        why: '„Necesito“ ist die Ich-Form („ich brauche“).'
      }
    ],
    dialog: [
      {
        id: 'd19',
        speaker: 'Apotheke',
        es: 'Hola, ¿qué le pasa?',
        de: 'Hallo, was fehlt Ihnen?',
        target: 'Me duele la cabeza',
        hint: 'Me duele la cabeza.'
      },
      {
        id: 'd20',
        speaker: 'Apotheke',
        es: 'Tome esto con agua.',
        de: 'Nehmen Sie das mit Wasser.',
        target: 'Muchas gracias',
        hint: 'Muchas gracias.'
      }
    ]
  }
];
