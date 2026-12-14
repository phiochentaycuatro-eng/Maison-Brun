/* =========================================================
   MAISON BRUN — 20 Variaciones de Caca & Mierda de Lujo
   Contraste cómico: Haute Couture Francesa × Vulgaridad Pura
   ========================================================= */

const PACKAGING_OPTIONS = [
  {
    id: "lata-conserva",
    name: "Lata de Conserva Hermética",
    material: "Hojalata cepillada tipo caviar beluga",
    price: 0,
    seal: "Sellado al vacío industrial con abrefácil",
    description:
      "Inspirada en el caviar del Caspio, pero diseñada para que tu mierda viaje por paquetería sin que arresten al repartidor. Cero fuga hasta que jalan la anilla.",
    bestFor: "A prueba de guerras: sirve para mojones sólidos, plastas y hasta diarrea.",
    icon: "can",
    liquidSafe: true
  },
  {
    id: "frasco-ambar",
    name: "Frasco de Vidrio Ámbar Boticario",
    material: "Borosilicato alemán + tapa baquelita negra",
    price: 190,
    seal: "Rosca hermética con empaque de silicón",
    description:
      "Parece un sérum facial de $3,200 pesos de Aesop, pero adentro viene caca pura. Protege los pigmentos y el aroma de la luz ultravioleta.",
    bestFor: "Ideal para exhibir en repisa o confundir a alguien en el baño de visitas.",
    icon: "jar",
    liquidSafe: true
  },
  {
    id: "bolsa-vacio",
    name: "Bolsa al Vacío Metalizada",
    material: "Mylar negro mate multicapa",
    price: 110,
    seal: "Termosellado con válvula desgasificadora",
    description:
      "Idéntica a un café de especialidad de Oaxaca. La válvula permite apretar la bolsa y soltar un suspiro de mierda directo a la nariz del curioso.",
    bestFor: "Mortal para bromas de 'café orgánico recién tostado' o 'granola artesanal'.",
    icon: "pouch",
    liquidSafe: false
  },
  {
    id: "caja-cedro",
    name: "Estuche Humidor de Cedro",
    material: "Madera de cedro español + terciopelo negro",
    price: 490,
    seal: "Cierre magnético con cápsula interior de cristal",
    description:
      "Nuestro ataúd VIP de alta costura. Bisagras de latón, placa grabada y cama de terciopelo para que un mojón se sienta tratado como un reloj suizo.",
    bestFor: "Obligatorio para la Caca Gourmet con oro y regalos a exjefes millonarios.",
    icon: "box",
    liquidSafe: false
  },
  {
    id: "tubo-aluminio",
    name: "Tubo Metálico Exprimible",
    material: "Aluminio anodizado + llave enrolladora de latón",
    price: 160,
    seal: "Membrana metálica perforable",
    description:
      "Indistinguible de una pasta de trufa blanca de Alba. Permite exprimir tu caca cremosa con precisión quirúrgica sobre cualquier superficie.",
    bestFor: "Hecho a medida para plastas, berrinches cremosos y caca de café 8 AM.",
    icon: "tube",
    liquidSafe: false
  },
  {
    id: "ceramica-lacre",
    name: "Vasija de Cerámica con Lacre",
    material: "Gres artesanal esmaltado + sello de cera roja",
    price: 420,
    seal: "Tapón de corcho bañado en lacre real",
    description:
      "Torneada a mano por alfareros solemnes. Romper el sello de cera convierte el acto de abrir una cagada en una ceremonia digna de Versalles.",
    bestFor: "Brutal para piezas negras, betabel o aniversarios con rencor elegante.",
    icon: "ceramic",
    liquidSafe: true
  },
  {
    id: "ampolleta-cristal",
    name: "Ampolleta de Cristal Soplado",
    material: "Vidrio de laboratorio suizo + pedestal de latón",
    price: 320,
    seal: "Sellado hermético con gotero innecesariamente fino",
    description:
      "Alta ingeniería de laboratorio para lo que salió hecho agua. Convierte una diarrea vergonzosa en un elixir minimalista de galería.",
    bestFor: "El envase oficial para Chorro Impérial, Diarrea de Habanero y Pedo con Premio.",
    icon: "ampoule",
    liquidSafe: true
  },
  {
    id: "caja-bombonera",
    name: "Caja Bombonera de Lujo",
    material: "Cartón rígido forrado en lino + papel seda",
    price: 180,
    seal: "Moño de grosgrain y cápsulas doradas",
    description:
      "La trampa visual más cruel de la maison. Colócala en el escritorio de tu víctima y observa cómo se le hace agua la boca antes de abrirla.",
    bestFor: "10/10 con Perles de Chivo. ADVERTENCIA: jamás metas diarrea aquí adentro.",
    icon: "gift",
    liquidSafe: false
  }
];

const SEAL_LEVELS = [
  { id: "hermetico", name: "Hermético Absoluto (0% peste hasta el momento fatal)", price: 0 },
  { id: "valvula", name: "Válvula 'Cata Rápida' (aprieta y huele la tragedia)", price: 95 },
  { id: "dramatico", name: "Apertura Dramática (nube presurizada al destapar)", price: 160 }
];

const PRESENTATION_MODES = [
  { id: "anonimo", name: "Envío Anónimo Cobarde (sin remitente, máxima paz mental)", price: 0 },
  { id: "boutique", name: "Bolsa Boutique de Lujo + Certificado en Francés", price: 140 },
  { id: "coleccionista", name: "Kit Coleccionista (ficha clínica + guantes de nitrilo negros)", price: 210 }
];

const PRODUCTS = [
  {
    id: 1,
    lot: "PLANCHE Nº 01 · LOT-1897A",
    category: "Caca Gourmet",
    name: "Shit Française",
    subtitle: "Le Monolithe Classique · Caca gourmet de bulevar parisino",
    bristol: 4,
    consistency: "Sólida",
    origin: "Desayuno con croissant, espresso doble y superioridad moral.",
    shape: "Mojón cilíndrico impecable, liso y con curvatura áurea",
    colorName: "Caoba Borgoña",
    colorHex: "#5A351E",
    scentIntensity: 2,
    olfactory: {
      top: "Café recién pasado y arrogancia europea",
      heart: "Tierra húmeda de los Campos Elíseos",
      base: "Caca sobria, educada y sin pedir disculpas"
    },
    use: "El estándar de oro para regalar a jefes mamones o iniciarte en el coleccionismo.",
    description:
      "La pieza que fundó nuestra casa: una shit française con toda la elegancia de París y cero pretensiones de ser otra cosa que un mojón perfecto.",
    price: 980,
    image: "images/prod-01.jpg",
    recommendedPack: "caja-cedro"
  },
  {
    id: 2,
    lot: "PLANCHE Nº 02 · LOT-204B",
    category: "Colores Exóticos",
    name: "La Mierda Australiana",
    subtitle: "Outback Vintage · Seca, árida y más dura que tu ex",
    bristol: 2,
    consistency: "Granular",
    origin: "Cuarenta grados en el desierto sin tomar ni un vaso de agua.",
    shape: "Trozos nudosos, agrietados y polvosos de arcilla rojiza",
    colorName: "Terracota Canguro",
    colorHex: "#7E4226",
    scentIntensity: 2,
    olfactory: {
      top: "Polvo rojo del Outback y piedra tibia",
      heart: "Eucalipto marchito",
      base: "Mierda seca añejada al sol"
    },
    use: "Ideal como pisapapeles hostil o broma diplomática de peso sólido.",
    description:
      "Importada espiritualmente de Australia: áspera, agrietada y con la densidad exacta de un ladrillo. Si se te cae al piso, se rompe el mosaico.",
    price: 1120,
    image: "images/prod-02.jpg",
    recommendedPack: "lata-conserva"
  },
  {
    id: 3,
    lot: "PLANCHE Nº 03 · LOT-701C",
    category: "Diarrea & Chorro",
    name: "Chorro Impérial",
    subtitle: "Diarrea de Haute Couture · Fluido absoluto embotellado",
    bristol: 7,
    consistency: "Etérea",
    origin: "Ceviche dudoso de las 4 pm + exceso de confianza.",
    shape: "Líquido puro sin rastro de sólidos, con espuma fina",
    colorName: "Sepia Torrencial",
    colorHex: "#6B4B27",
    scentIntensity: 5,
    olfactory: {
      top: "Urgencia existencial a las 3:00 AM",
      heart: "Diarrea fina con notas de alcantarilla parisina",
      base: "Estela radioactiva de 45 minutos"
    },
    use: "Aromatizante inverso de alto calibre para correr visitas indeseadas.",
    description:
      "Cuando tu intestino renuncia sin aviso, Maison Brun lo rescata en cristal suizo. Una diarrea en estado de pureza líquida que desafía las leyes de la dignidad.",
    price: 1290,
    image: "images/prod-03.jpg",
    recommendedPack: "ampolleta-cristal"
  },
  {
    id: 4,
    lot: "PLANCHE Nº 04 · LOT-609D",
    category: "Enojo & Berrinche",
    name: "La Zurrada de Coraje",
    subtitle: "Édition Bilis & Furia · Hecha con un enojo genuino",
    bristol: 6,
    consistency: "Efervescente",
    origin: "Un correo pasivo-agresivo leído en ayunas + tráfico de periférico.",
    shape: "Plasta espesa, tensa, irregular y todavía humeante",
    colorName: "Verde Bilis Furiosa",
    colorHex: "#3D4E23",
    scentIntensity: 5,
    olfactory: {
      top: "Bilis caliente y ganas de renunciar",
      heart: "Mierda resentida en plena ebullición",
      base: "Rencor corporativo de larga duración"
    },
    use: "Mandarla anónimamente al responsable de tu último coraje en la oficina.",
    description:
      "No es solo caca: es rabia embotellada. Cosechada en pleno pico de cortisol, con un tono verde bilioso que intimida hasta al mensajero.",
    price: 1380,
    image: "images/prod-04.jpg",
    recommendedPack: "lata-conserva"
  },
  {
    id: 5,
    lot: "PLANCHE Nº 05 · LOT-505E",
    category: "Enojo & Berrinche",
    name: "Petit Berrinche",
    subtitle: "Caca de rabia infantil · Pegajosa, caótica e impertinente",
    bristol: 5,
    consistency: "Cremosa",
    origin: "Berrinche monumental porque no había lo que querías.",
    shape: "Dos plastas desordenadas, blandas y tercamente embarradas",
    colorName: "Mostaza Dramática",
    colorHex: "#9E7224",
    scentIntensity: 4,
    olfactory: {
      top: "Lágrimas fingidas y mantequilla rancia",
      heart: "Caca necia que no suelta el papel",
      base: "Pataleo húmedo persistente"
    },
    use: "Regalo sarcástico para ese amigo dramático que arma escándalo por todo.",
    description:
      "Hecha con un berrinche de primera categoría. Su consistencia terca y su color mostaza brillante le dan un aire de arte abstracto malcriado.",
    price: 1090,
    image: "images/prod-05.jpg",
    recommendedPack: "tubo-aluminio"
  },
  {
    id: 6,
    lot: "PLANCHE Nº 06 · LOT-1897Z",
    category: "Caca Gourmet",
    name: "Caca Gourmet",
    subtitle: "Réserve Truffée 24k · La caca es caca, pero esta trae oro",
    bristol: 4,
    consistency: "Sólida",
    origin: "Cena de siete tiempos + puro marketing pretencioso.",
    shape: "Espiral perfecta de pastelería coronada con hoja de oro 24k",
    colorName: "Chocolate Imperial + Oro",
    colorHex: "#442614",
    scentIntensity: 3,
    olfactory: {
      top: "Sándalo falso y ostentación ridícula",
      heart: "Caca auténtica sin maquillaje",
      base: "Opulencia absurdamente cara"
    },
    use: "Demostrarle a cualquier snob que con hoja de oro te compran hasta mierda.",
    description:
      "La joya suprema de la casa. Porque la caca es caca —en español, sin acento y sin rodeos— pero bañada en lámina de oro cuesta $3,450 pesos.",
    price: 3450,
    image: "images/prod-06.jpg",
    recommendedPack: "caja-cedro"
  },
  {
    id: 7,
    lot: "PLANCHE Nº 07 · LOT-101F",
    category: "Clásicos de Oficina",
    name: "Perles de Chivo",
    subtitle: "Bolitas de conejo nivel bombonería suiza",
    bristol: 1,
    consistency: "Granular",
    origin: "Tres días de pura junta sin probar fibra ni agua.",
    shape: "12 bolitas duras y secas en cápsulas doradas de bombón",
    colorName: "Nogal Estreñido",
    colorHex: "#472C1B",
    scentIntensity: 1,
    olfactory: {
      top: "Avellana seca engañosa",
      heart: "Piedra pómez orgánica",
      base: "Casi inodora (el golpe es psicológico)"
    },
    use: "La broma definitiva de 'trufas belgas' en la sala de juntas.",
    description:
      "Doce bolitas duras como canicas presentadas en papel dorado. Suenan finísimas al agitar la caja y engañan hasta al más goloso de la empresa.",
    price: 960,
    image: "images/prod-07.jpg",
    recommendedPack: "caja-bombonera"
  },
  {
    id: 8,
    lot: "PLANCHE Nº 08 · LOT-608G",
    category: "Clásicos de Oficina",
    name: "La Plasta del Lunes",
    subtitle: "Mousse de Cruda · Depresiva y con olor a arrepentimiento",
    bristol: 6,
    consistency: "Cremosa",
    origin: "Seis chelas, dos mezcales y tacos de suadero a las 2:30 AM.",
    shape: "Montículo colapsado, pastoso y sin voluntad de vivir",
    colorName: "Espresso Trasnochado",
    colorHex: "#3A2418",
    scentIntensity: 5,
    olfactory: {
      top: "Alcohol evaporado y cebolla cruda",
      heart: "Mierda de cruda nivel Dios",
      base: "Promesas rotas de 'ya no vuelvo a tomar'"
    },
    use: "Recuerdo conmemorativo para despedidas de soltero y cumpleaños 30.",
    description:
      "En frasco ámbar parece ganache de chocolate oaxaqueño al 85%. Al destaparla, te recuerda exactamente por qué juraste dejar el mezcal el domingo.",
    price: 1180,
    image: "images/prod-08.jpg",
    recommendedPack: "frasco-ambar"
  },
  {
    id: 9,
    lot: "PLANCHE Nº 09 · LOT-000H",
    category: "Caca Gourmet",
    name: "Le Mojón Fantôme",
    subtitle: "Édition Invisible · La cagada ninja que desaparece",
    bristol: 4,
    consistency: "Sólida",
    origin: "Un misterio cuántico del baño moderno.",
    shape: "Aerodinámica absoluta (desaparece antes de que voltees)",
    colorName: "Bronce Invisible",
    colorHex: "#9E8B76",
    scentIntensity: 1,
    olfactory: {
      top: "Aire acondicionado de museo",
      heart: "Duda existencial profunda",
      base: "Cero evidencia, 100% arte conceptual"
    },
    use: "Estafar con elegancia a amigos que coleccionan arte contemporáneo.",
    description:
      "Ese milagro diario donde juraste haber dejado una escultura, te asomas a admirarla y la taza está vacía. Te vendemos el frasco impecablemente sellado... vacío.",
    price: 1950,
    image: "images/prod-09.jpg",
    recommendedPack: "frasco-ambar"
  },
  {
    id: 10,
    lot: "PLANCHE Nº 10 · LOT-410I",
    category: "Colores Exóticos",
    name: "Betabel Bourgeois",
    subtitle: "Édition Infarto Mañanero · Rojo carmesí de pánico",
    bristol: 4,
    consistency: "Sólida",
    origin: "Ensalada orgánica de betabel olvidada a la mañana siguiente.",
    shape: "Cilindro firme, húmedo y de un rojo alarmantemente elegante",
    colorName: "Carmesí Remolacha",
    colorHex: "#6E1E2B",
    scentIntensity: 2,
    olfactory: {
      top: "Tierra dulce de huerto",
      heart: "Susto médico de diez segundos",
      base: "Alivio profundo al recordar tu cena"
    },
    use: "Regalo cruel para amigos hipocondríacos que googlean todo.",
    description:
      "Diez segundos buscando testamento en Google antes de acordarte que cenaste carpaccio de betabel. Un tono borgoña digno de un labial francés.",
    price: 1240,
    image: "images/prod-10.jpg",
    recommendedPack: "ceramica-lacre"
  },
  {
    id: 11,
    lot: "PLANCHE Nº 11 · LOT-511J",
    category: "Colores Exóticos",
    name: "Caca Verde Détox",
    subtitle: "Matcha de la Muerte · Mierda orgánica de jugo verde",
    bristol: 5,
    consistency: "Cremosa",
    origin: "Exceso criminal de kale, apio, espirulina y superioridad fitness.",
    shape: "Trozos suaves y fibrosos de verde bosque perturbador",
    colorName: "Matcha Ceremonial",
    colorHex: "#3E5629",
    scentIntensity: 2,
    olfactory: {
      top: "Pasto recién cortado y espinaca hervida",
      heart: "Clorofila agresiva",
      base: "Caca vegana que te juzga en silencio"
    },
    use: "Obsequio perfecto para el amigo que presume sus jugos verdes en Instagram.",
    description:
      "Tan verde que podrías confundirla con un postre japonés de moda. La prueba viviente de que comer sano tampoco te salva de hacer caca.",
    price: 1150,
    image: "images/prod-11.jpg",
    recommendedPack: "frasco-ambar"
  },
  {
    id: 12,
    lot: "PLANCHE Nº 12 · LOT-312K",
    category: "Colores Exóticos",
    name: "Mojón de Carbón",
    subtitle: "L'Obsidienne de Pepto · Negro mate gótico de farmacia",
    bristol: 3,
    consistency: "Sólida",
    origin: "Media botella de subsalicilato de bismuto tras una mala decisión.",
    shape: "Cilindro denso y agrietado en negro obsidiana absoluto",
    colorName: "Negro Carbón Mate",
    colorHex: "#1F1D1C",
    scentIntensity: 3,
    olfactory: {
      top: "Grafito y botiquín de madrugada",
      heart: "Carbón activado mineral",
      base: "Mierda oscura como tu sentido del humor"
    },
    use: "Sustituir el carbón en Navidad o decorar el departamento de un diseñador.",
    description:
      "Acabado mate que absorbe la luz y las buenas vibras. En vasija de cerámica negra con lacre rojo parece una pieza de museo nórdico.",
    price: 1390,
    image: "images/prod-12.jpg",
    recommendedPack: "ceramica-lacre"
  },
  {
    id: 13,
    lot: "PLANCHE Nº 13 · LOT-713L",
    category: "Diarrea & Chorro",
    name: "Diarrea de Habanero",
    subtitle: "Lave Volcanique · Quema al entrar y arde al destapar",
    bristol: 7,
    consistency: "Efervescente",
    origin: "Decir 'échale de la que pica' frente a alguien que querías impresionar.",
    shape: "Chorro semilíquido rojizo con burbujas y semillitas traidoras",
    colorName: "Rojo Chile Quemado",
    colorHex: "#8A301A",
    scentIntensity: 5,
    olfactory: {
      top: "Habanero tatemado y pánico",
      heart: "Diarrea volcánica a 80 grados emocionales",
      base: "Azufre especiado ilegal en 14 países"
    },
    use: "Broma de alto riesgo; recomendamos abrirla únicamente con ventanas abiertas.",
    description:
      "Nuestra diarrea más brava. Viene con etiqueta de advertencia térmica y está estrictamente prohibida en aviones y elevadores.",
    price: 1540,
    image: "images/prod-13.jpg",
    recommendedPack: "lata-conserva"
  },
  {
    id: 14,
    lot: "PLANCHE Nº 14 · LOT-314M",
    category: "Clásicos de Oficina",
    name: "L'Épi de Maíz",
    subtitle: "Caca con Elote Inmortal · Alta joyería biológica",
    bristol: 3,
    consistency: "Granular",
    origin: "Esquites con todo + la invencibilidad del grano amarillo.",
    shape: "Mojón rústico tachonado de granos de elote intactos",
    colorName: "Pardo con Elote 24k",
    colorHex: "#634021",
    scentIntensity: 3,
    olfactory: {
      top: "Elote hervido y epazote lejano",
      heart: "Mierda campestre con destellos amarillos",
      base: "Tierra húmeda obstinada"
    },
    use: "Pieza de conversación incómoda para cenas demasiado serias.",
    description:
      "Un homenaje al único alimento que entra, viaja por tu cuerpo y sale prácticamente intacto a saludarte. Mosaico natural irrepetible.",
    price: 1620,
    image: "images/prod-14.jpg",
    recommendedPack: "caja-cedro"
  },
  {
    id: 15,
    lot: "PLANCHE Nº 15 · LOT-515N",
    category: "Clásicos de Oficina",
    name: "Crème de Café 8:00 AM",
    subtitle: "Cagada Oficinista · Once minutos tras el primer sorbo",
    bristol: 5,
    consistency: "Cremosa",
    origin: "Americano cargado + el silencio del baño corporativo.",
    shape: "Lazo suave, brillante y untuoso digno de tubo metálico",
    colorName: "Caramelo Espresso",
    colorHex: "#764A26",
    scentIntensity: 4,
    olfactory: {
      top: "Café tostado francés",
      heart: "Prisa matutina antes de la daily de las 9",
      base: "Caca tibia de horario laboral"
    },
    use: "Dejarla en tubo exprimible junto a la cafetera de la oficina.",
    description:
      "La verdadera razón por la que nadie contesta mensajes entre las 8:40 y las 9:05 AM. Textura cremosa calibrada para nuestro tubo de aluminio.",
    price: 1020,
    image: "images/prod-15.jpg",
    recommendedPack: "tubo-aluminio"
  },
  {
    id: 16,
    lot: "PLANCHE Nº 16 · LOT-416O",
    category: "Caca Gourmet",
    name: "La Serpiente de Seda",
    subtitle: "Tripa Larga · Un solo trazo continuo de pura disciplina",
    bristol: 4,
    consistency: "Sólida",
    origin: "Dieta ejemplar de avena, agua y cero estrés (un mito).",
    shape: "Cinta alargada, delgada y enroscada como pasta artesanal",
    colorName: "Ocre Avellana",
    colorHex: "#7F562C",
    scentIntensity: 2,
    olfactory: {
      top: "Avena tibia y lino limpio",
      heart: "Caca minimalista de pasarela",
      base: "Notas terrosas civilizadas"
    },
    use: "Broma gastronómica disfrazada de tagliatelle fresco hecho a mano.",
    description:
      "Sinuosa, interminable y extrañamente fotogénica. En lata redonda parece un nido de pasta italiana hasta que te acercas dos centímetros.",
    price: 1140,
    image: "images/prod-16.jpg",
    recommendedPack: "lata-conserva"
  },
  {
    id: 17,
    lot: "PLANCHE Nº 17 · LOT-717P",
    category: "Diarrea & Chorro",
    name: "Pedo con Premio",
    subtitle: "Brume Surprise · Cuando confiaste demasiado y perdiste",
    bristol: 7,
    consistency: "Efervescente",
    origin: "Un exceso fatal de fe en tus esfínteres.",
    shape: "Micro-salpicadura espumosa preservada bajo campana de vidrio",
    colorName: "Ámbar Traición",
    colorHex: "#6E4F2C",
    scentIntensity: 5,
    olfactory: {
      top: "Pólvora húmeda y arrepentimiento instantáneo",
      heart: "Huevo sulfurado vintage",
      base: "Pánico silencioso en transporte público"
    },
    use: "Cápsula de emergencia para cancelar juntas presenciales de 3 horas.",
    description:
      "Pequeña en volumen, devastadora en espíritu. Preservada en cristal soplado para conmemorar esa apuesta que todos hemos perdido alguna vez.",
    price: 1590,
    image: "images/prod-17.jpg",
    recommendedPack: "ampolleta-cristal"
  },
  {
    id: 18,
    lot: "PLANCHE Nº 18 · LOT-218Q",
    category: "Clásicos de Oficina",
    name: "El Tronco Navideño",
    subtitle: "La Bûche Tapacaños · Humillación garantizada para cualquier plomero",
    bristol: 2,
    consistency: "Sólida",
    origin: "Recalentado del 25 de diciembre + dos litros de ponche.",
    shape: "Mojón monumental, grueso, pesado y nudoso",
    colorName: "Roble Envejecido",
    colorHex: "#4D311D",
    scentIntensity: 3,
    olfactory: {
      top: "Madera vieja y esfuerzo heroico",
      heart: "Mierda maciza de campeonato",
      base: "Orgullo silencioso y tubería herida"
    },
    use: "Nuestro bestseller absoluto para el Intercambio Godín de diciembre.",
    description:
      "Pesa más que tus pendientes de fin de año. Envuelta en papel seda color vino dentro de su caja, es un clásico navideño brutalmente honesto.",
    price: 1450,
    image: "images/prod-18.jpg",
    recommendedPack: "caja-bombonera"
  },
  {
    id: 19,
    lot: "PLANCHE Nº 19 · LOT-519R",
    category: "Enojo & Berrinche",
    name: "Le Flotteur",
    subtitle: "Caca Flotadora Insumergible · Se niega a irse aunque le jales",
    bristol: 3,
    consistency: "Sólida",
    origin: "Terquedad gaseosa + física doméstica en tu contra.",
    shape: "Mojón firme equipado con doble flotador inflable naranja neón",
    colorName: "Roble & Naranja Salvavidas",
    colorHex: "#5C3B22",
    scentIntensity: 3,
    olfactory: {
      top: "Plástico inflable de alberca y vergüenza en casa ajena",
      heart: "Caca obstinada con flotadores propios",
      base: "Silencio incómodo mientras vuelve a llenar el tanque"
    },
    use: "Regalo con indirecta para el invitado que jamás sabe cuándo largarse.",
    description:
      "Le jalas una vez, gira y vuelve a subir. Le jalas dos veces, te sonríe. Viene con sus propios bracitos salvavidas para garantizar flotabilidad vitalicia.",
    price: 1190,
    image: "images/prod-19.jpg",
    recommendedPack: "bolsa-vacio"
  },
  {
    id: 20,
    lot: "PLANCHE Nº 20 · LOT-320S",
    category: "Colores Exóticos",
    name: "Marmoleado de Carrara",
    subtitle: "Mierda Bicolor · Dos cenas peleando por el protagonismo",
    bristol: 3,
    consistency: "Sólida",
    origin: "Sushi de lujo el sábado + gorditas de chicharrón el domingo.",
    shape: "Cilindro escultórico con vetas naturales café oscuro y mostaza",
    colorName: "Mármol Café & Ocre",
    colorHex: "#66452E",
    scentIntensity: 2,
    olfactory: {
      top: "Yeso mineral y cacao suave",
      heart: "Contraste social en estado sólido",
      base: "Elegancia geológica inesperada"
    },
    use: "Objeto de diseño industrial para despachos de arquitectura.",
    description:
      "Veteada como mármol italiano de exportación, pero producida por tus pésimas combinaciones alimenticias. Cada pieza tiene un patrón único.",
    price: 1790,
    image: "images/prod-20.jpg",
    recommendedPack: "ceramica-lacre"
  }
];
