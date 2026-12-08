import { Language, TRANSLATIONS } from '../i18n/translations';

export type BagCategory = 'all' | 'pearl' | 'crystal' | 'signature';

export interface LocalizedBagText {
  collection: string;
  material: string;
  dimensions: string;
  hardware: string;
  craftHours: string;
  description: string;
  imageAlts: string[];
}

export interface BagProduct {
  id: string;
  name: string;
  category: Exclude<BagCategory, 'all'>;
  images: string[];
  translations: Record<Language, LocalizedBagText>;
}

export const BRAND_INFO = {
  name: 'PRYSIAZHNIKOVA',
  telegramHandle: '@katrin_pskv',
  telegramUrl: 'https://t.me/katrin_pskv',
  instagramHandle: '@prysiazhnikova',
  instagramUrl: 'https://www.instagram.com/prysiazhnikova/',
  videoSrc: '/assets/videos/seven-handbag-walks-1080p.mp4',
  video4kSrc: '/assets/videos/seven-handbag-walks-4k.mp4',
  videoPoster: '/assets/videos/seven-handbag-walks-poster.jpg',
  heroBackgroundVideoSrc: '/assets/aistudio/5757575785_abbe0525.mp4',
} as const;

export function getTelegramOrderUrl(lang: Language, bagName?: string): string {
  const messageText = TRANSLATIONS[lang].telegramPrefill(bagName);
  return `${BRAND_INFO.telegramUrl}?text=${encodeURIComponent(messageText)}`;
}

export const BAGS: BagProduct[] = [
  {
    id: 'riviera-navy-gold',
    name: 'Riviera Navy & Gold',
    category: 'signature',
    images: [
      '/assets/aistudio/01-front_4e7a5c8f.png',
      '/assets/aistudio/02-three-quarter_9131f224.png',
      '/assets/aistudio/03-top_3f319363.png',
    ],
    translations: {
      en: {
        collection: 'Limited Edition',
        material: 'Textured navy beads & brushed gold spheres',
        dimensions: '21 × 15 × 7 cm',
        hardware: 'Gold-tone clasps & woven beaded strap',
        craftHours: '16 hours of handweaving',
        description:
          'A sculptural day-to-evening bag featuring contrasting checkered beadwork. Includes a rigid golden top handle and a detachable handwoven crossbody strap.',
        imageAlts: [
          'Riviera Navy & Gold handbag front view with beaded strap',
          'Riviera Navy & Gold handbag three-quarter angle showing side clasp',
          'Riviera Navy & Gold handbag top view with golden handle',
        ],
      },
      uk: {
        collection: 'Лімітована серія',
        material: 'Фактурні темно-сині намистини та золоті кульки',
        dimensions: '21 × 15 × 7 см',
        hardware: 'Позолочені карабіни та плетений ремінець',
        craftHours: '16 годин ручного плетіння',
        description:
          'Скульптурна вечірня й повсякденна модель із контрастним шаховим плетінням. У комплекті — жорстка золота ручка та довгий знімний плетений ремінець через плече.',
        imageAlts: [
          'Сумка Riviera Navy & Gold — фронтальний вигляд з ремінцем',
          'Сумка Riviera Navy & Gold — ракурс три чверті з кріпленням',
          'Сумка Riviera Navy & Gold — вигляд зверху з акцентною золотою ручкою',
        ],
      },
      es: {
        collection: 'Edición Limitada',
        material: 'Cuentas azul marino texturizadas y esferas doradas',
        dimensions: '21 × 15 × 7 cm',
        hardware: 'Mosquetones dorados y correa tejida',
        craftHours: '16 horas de tejido a mano',
        description:
          'Modelo escultórico de día y noche con entramado en contraste. Incluye asa rígida dorada y correa larga tejida desmontable para llevar al hombro.',
        imageAlts: [
          'Bolso Riviera Navy & Gold vista frontal con correa',
          'Bolso Riviera Navy & Gold vista tres cuartos con cierre',
          'Bolso Riviera Navy & Gold vista superior con asa dorada',
        ],
      },
      fr: {
        collection: 'Édition Limitée',
        material: 'Perles bleu marine texturées et billes dorées',
        dimensions: '21 × 15 × 7 cm',
        hardware: 'Mousquetons dorés et bandoulière tissée',
        craftHours: '16 heures de tissage à la main',
        description:
          'Modèle sculptural de jour comme de soirée au motif damier contrasté. Livré avec une poignée rigide dorée et une bandoulière perlée amovible.',
        imageAlts: [
          'Sac Riviera Navy & Gold vue de face avec bandoulière',
          'Sac Riviera Navy & Gold vue trois-quarts avec fermoir',
          'Sac Riviera Navy & Gold vue de dessus avec poignée dorée',
        ],
      },
    },
  },
  {
    id: 'sapphire-facet',
    name: 'Sapphire Facet',
    category: 'crystal',
    images: [
      '/assets/aistudio/01-front-ai_9762f6e8.png',
      '/assets/aistudio/02-three-quarter_5a967ace.png',
      '/assets/aistudio/03-top-ai_8a339238.png',
    ],
    translations: {
      en: {
        collection: 'Crystal Line',
        material: 'Cobalt-blue faceted acrylic crystal beads',
        dimensions: '20 × 14 × 6 cm',
        hardware: 'Integrated woven arch handle',
        craftHours: '14 hours of handweaving',
        description:
          'Deep sapphire hues and precision geometric facets catch the light from every angle. Its structured frame holds a crisp silhouette effortlessly.',
        imageAlts: [
          'Sapphire Facet cobalt crystal handbag front view',
          'Sapphire Facet cobalt crystal handbag three-quarter view',
          'Sapphire Facet cobalt crystal handbag top view',
        ],
      },
      uk: {
        collection: 'Кришталева колекція',
        material: 'Гранований акриловий кришталь кольору кобальт',
        dimensions: '20 × 14 × 6 см',
        hardware: 'Цільноплетена арочна ручка',
        craftHours: '14 годин ручного плетіння',
        description:
          'Глибокий сапфіровий відтінок і геометрична огранка кожної намистини заломлюють світло під будь-яким кутом. Жорстка форма бездоганно тримає силует.',
        imageAlts: [
          'Сапфірова кришталева сумка Sapphire Facet — фронтальний вигляд',
          'Сапфірова кришталева сумка Sapphire Facet — ракурс три чверті',
          'Сапфірова кришталева сумка Sapphire Facet — вигляд зверху',
        ],
      },
      es: {
        collection: 'Colección Cristal',
        material: 'Cristal acrílico facetado en tono azul cobalto',
        dimensions: '20 × 14 × 6 cm',
        hardware: 'Asa arqueada tejida de una pieza',
        craftHours: '14 horas de tejido a mano',
        description:
          'Su tono zafiro profundo y el corte geométrico de cada cuenta reflejan la luz desde cualquier ángulo manteniendo una silueta firme.',
        imageAlts: [
          'Bolso azul cobalto Sapphire Facet vista frontal',
          'Bolso azul cobalto Sapphire Facet vista tres cuartos',
          'Bolso azul cobalto Sapphire Facet vista superior',
        ],
      },
      fr: {
        collection: 'Collection Cristal',
        material: 'Cristal acrylique facetté bleu cobalt',
        dimensions: '20 × 14 × 6 cm',
        hardware: 'Poignée arquée tissée d’un seul tenant',
        craftHours: '14 heures de tissage à la main',
        description:
          'Sa teinte saphir profonde et ses facettes géométriques captent la lumière sous tous les angles tout en conservant une silhouette structurée.',
        imageAlts: [
          'Sac cristal bleu cobalt Sapphire Facet vue de face',
          'Sac cristal bleu cobalt Sapphire Facet vue trois-quarts',
          'Sac cristal bleu cobalt Sapphire Facet vue de dessus',
        ],
      },
    },
  },
  {
    id: 'obsidian-noir-tote',
    name: 'Obsidian Noir Tote',
    category: 'signature',
    images: [
      '/assets/aistudio/01-front-ai_b5fc68ff.png',
      '/assets/aistudio/02-three-quarter_44c1d594.png',
      '/assets/aistudio/03-top-ai_b856a5d1.png',
    ],
    translations: {
      en: {
        collection: 'Evening Classic',
        material: 'Jet-black textured & high-gloss beads',
        dimensions: '23 × 16 × 8 cm',
        hardware: 'Twin arched handles with beaded cuffs',
        craftHours: '18 hours of handweaving',
        description:
          'A monochrome architectural tote pairing matte textured spheres with mirror-gloss black beads. Spacious enough for evening essentials and city styling.',
        imageAlts: [
          'Obsidian Noir Tote black beaded handbag front view',
          'Obsidian Noir Tote black beaded handbag three-quarter angle',
          'Obsidian Noir Tote black beaded handbag top view',
        ],
      },
      uk: {
        collection: 'Вечірня класика',
        material: 'Чорні фактурні та глянцеві намистини',
        dimensions: '23 × 16 × 8 см',
        hardware: 'Подвійні арочні ручки з манжетами',
        craftHours: '18 годин ручного плетіння',
        description:
          'Монохромна архітектурна форма, у якій поєднано матові фактурні сфери та дзеркальний чорний глянець. Містка модель для вечірніх виходів і міських образів.',
        imageAlts: [
          'Чорна сумка Obsidian Noir Tote — фронтальний вигляд',
          'Чорна сумка Obsidian Noir Tote — ракурс три чверті',
          'Чорна сумка Obsidian Noir Tote — вигляд зверху',
        ],
      },
      es: {
        collection: 'Clásico de Noche',
        material: 'Cuentas negras texturizadas y acabado brillante',
        dimensions: '23 × 16 × 8 cm',
        hardware: 'Doble asa arqueada con detalle tejido',
        craftHours: '18 horas de tejido a mano',
        description:
          'Diseño arquitectónico monocromático que combina esferas mate texturizadas y brillo negro espejo. Amplio para eventos nocturnos y looks urbanos.',
        imageAlts: [
          'Bolso negro Obsidian Noir Tote vista frontal',
          'Bolso negro Obsidian Noir Tote vista tres cuartos',
          'Bolso negro Obsidian Noir Tote vista superior',
        ],
      },
      fr: {
        collection: 'Classique du Soir',
        material: 'Perles noires texturées et finition brillante',
        dimensions: '23 × 16 × 8 cm',
        hardware: 'Doubles poignées arquées avec manchons perlés',
        craftHours: '18 heures de tissage à la main',
        description:
          'Un cabas architectural monochrome mariant sphères mates texturées et éclat noir miroir. Idéal pour le soir comme pour la ville.',
        imageAlts: [
          'Sac noir Obsidian Noir Tote vue de face',
          'Sac noir Obsidian Noir Tote vue trois-quarts',
          'Sac noir Obsidian Noir Tote vue de dessus',
        ],
      },
    },
  },
  {
    id: 'crimson-ruby-mini',
    name: 'Crimson Ruby Mini',
    category: 'crystal',
    images: [
      '/assets/aistudio/01-front-ai_d60dcb5e.png',
      '/assets/aistudio/02-three-quarter_45aa0b53.png',
      '/assets/aistudio/03-top-ai_de75536b.png',
    ],
    translations: {
      en: {
        collection: 'Crystal Line',
        material: 'Rich ruby-red faceted crystal beads',
        dimensions: '18 × 13 × 6 cm',
        hardware: 'Detachable silver shoulder chain',
        craftHours: '12 hours of handweaving',
        description:
          'An expressive trapezoid mini silhouette in saturated crimson red. Designed as the signature statement piece for monochrome or evening looks.',
        imageAlts: [
          'Crimson Ruby Mini red beaded handbag front view',
          'Crimson Ruby Mini red beaded handbag three-quarter angle',
          'Crimson Ruby Mini red beaded handbag top view',
        ],
      },
      uk: {
        collection: 'Кришталева колекція',
        material: 'Насичені червоні грановані намистини',
        dimensions: '18 × 13 × 6 см',
        hardware: 'Знімний срібний ланцюжок на плече',
        craftHours: '12 годин ручного плетіння',
        description:
          'Виразна трапецієподібна форма в глибокому рубіново-червоному кольорі. Створена як головний акцент монохромного або вечірнього вбрання.',
        imageAlts: [
          'Червона сумка Crimson Ruby Mini — фронтальний вигляд',
          'Червона сумка Crimson Ruby Mini — ракурс три чверті',
          'Червона сумка Crimson Ruby Mini — вигляд зверху',
        ],
      },
      es: {
        collection: 'Colección Cristal',
        material: 'Cuentas facetadas rojo rubí intenso',
        dimensions: '18 × 13 × 6 cm',
        hardware: 'Cadena plateada desmontable al hombro',
        craftHours: '12 horas de tejido a mano',
        description:
          'Expresiva silueta trapezoidal en tono rojo carmesí. Creada como la pieza protagonista para conjuntos monocromáticos o de noche.',
        imageAlts: [
          'Bolso rojo Crimson Ruby Mini vista frontal',
          'Bolso rojo Crimson Ruby Mini vista tres cuartos',
          'Bolso rojo Crimson Ruby Mini vista superior',
        ],
      },
      fr: {
        collection: 'Collection Cristal',
        material: 'Perles facettées rouge rubis intense',
        dimensions: '18 × 13 × 6 cm',
        hardware: 'Chaîne argentée amovible pour l’épaule',
        craftHours: '12 heures de tissage à la main',
        description:
          'Une mini-silhouette trapèze affirmée d’un rouge carmin profond, pensée comme la pièce maîtresse d’une tenue monochrome ou de soirée.',
        imageAlts: [
          'Sac rouge Crimson Ruby Mini vue de face',
          'Sac rouge Crimson Ruby Mini vue trois-quarts',
          'Sac rouge Crimson Ruby Mini vue de dessus',
        ],
      },
    },
  },
  {
    id: 'ivory-pearl-trapezoid',
    name: 'Ivory Pearl Trapezoid',
    category: 'pearl',
    images: [
      '/assets/aistudio/01-front_82af9258.png',
      '/assets/aistudio/02-three-quarter-ai_6df7dad2.png',
      '/assets/aistudio/03-top-ai_381a92cb.png',
    ],
    translations: {
      en: {
        collection: 'Pearl Line',
        material: 'Lustrous ivory pearl beads',
        dimensions: '18 × 13 × 6 cm',
        hardware: 'Silver D-rings & fine chain strap',
        craftHours: '13 hours of handweaving',
        description:
          'A delicate ivory-toned trapezoid mini bag. Pairs seamlessly with bridal attire, cocktail dresses, and effortless summer ensembles.',
        imageAlts: [
          'Ivory Pearl Trapezoid mini pearl handbag front view',
          'Ivory Pearl Trapezoid mini pearl handbag three-quarter view',
          'Ivory Pearl Trapezoid mini pearl handbag top view',
        ],
      },
      uk: {
        collection: 'Перлинна лінія',
        material: 'Глянцеві намистини під натуральні перли',
        dimensions: '18 × 13 × 6 см',
        hardware: 'Срібні D-кільця та тонкий ланцюжок',
        craftHours: '13 годин ручного плетіння',
        description:
          'Ніжна трапецієподібна міні-сумка кольору слонової кістки. Ідеально пасує до весільних, коктейльних і легких літніх образів.',
        imageAlts: [
          'Перлинна міні-сумка Ivory Pearl Trapezoid — фронтальний вигляд',
          'Перлинна міні-сумка Ivory Pearl Trapezoid — ракурс три чверті',
          'Перлинна міні-сумка Ivory Pearl Trapezoid — вигляд зверху',
        ],
      },
      es: {
        collection: 'Línea Perlas',
        material: 'Cuentas nacaradas tono marfil',
        dimensions: '18 × 13 × 6 cm',
        hardware: 'Anillas plateadas y cadena fina',
        craftHours: '13 horas de tejido a mano',
        description:
          'Delicado minibolso trapezoidal en tono marfil. Ideal para bodas, vestidos de cóctel y estilismos veraniegos.',
        imageAlts: [
          'Minibolso Ivory Pearl Trapezoid vista frontal',
          'Minibolso Ivory Pearl Trapezoid vista tres cuartos',
          'Minibolso Ivory Pearl Trapezoid vista superior',
        ],
      },
      fr: {
        collection: 'Ligne Perles',
        material: 'Perles nacrées couleur ivoire',
        dimensions: '18 × 13 × 6 cm',
        hardware: 'Anneaux argentés et fine chaîne',
        craftHours: '13 heures de tissage à la main',
        description:
          'Un délicat mini-sac trapèze couleur ivoire, idéal pour les mariages, les tenues de cocktail et les looks d’été.',
        imageAlts: [
          'Mini-sac Ivory Pearl Trapezoid vue de face',
          'Mini-sac Ivory Pearl Trapezoid vue trois-quarts',
          'Mini-sac Ivory Pearl Trapezoid vue de dessus',
        ],
      },
    },
  },
  {
    id: 'classic-pearl-tote',
    name: 'Classic Pearl Arch',
    category: 'pearl',
    images: [
      '/assets/aistudio/01-front_d56ae189.png',
      '/assets/aistudio/02-three-quarter-ai_df122063.png',
      '/assets/aistudio/03-top-ai_ebaf2a8d.png',
    ],
    translations: {
      en: {
        collection: 'Pearl Line',
        material: 'Milky mother-of-pearl sheen beads',
        dimensions: '20 × 14 × 6 cm',
        hardware: 'Tall integrated pearl arch handle',
        craftHours: '14 hours of handweaving',
        description:
          'A clean rectangular body crowned by an elongated arched handle. Timeless minimalism that elevates every silhouette without excess.',
        imageAlts: [
          'Classic Pearl Arch rectangular pearl handbag front view',
          'Classic Pearl Arch rectangular pearl handbag three-quarter angle',
          'Classic Pearl Arch rectangular pearl handbag top view',
        ],
      },
      uk: {
        collection: 'Перлинна лінія',
        material: 'Перламутрові намистини молочного відтінку',
        dimensions: '20 × 14 × 6 см',
        hardware: 'Висока цільноплетена перлинна ручка',
        craftHours: '14 годин ручного плетіння',
        description:
          'Лаконічний прямокутний корпус із витягнутою арочною ручкою. Позачасова класика, що підкреслює витонченість силуету без зайвих деталей.',
        imageAlts: [
          'Перлинна сумка Classic Pearl Arch — фронтальний вигляд',
          'Перлинна сумка Classic Pearl Arch — ракурс три чверті',
          'Перлинна сумка Classic Pearl Arch — вигляд зверху',
        ],
      },
      es: {
        collection: 'Línea Perlas',
        material: 'Perlas nacaradas tono leche',
        dimensions: '20 × 14 × 6 cm',
        hardware: 'Asa alta arqueada de perlas',
        craftHours: '14 horas de tejido a mano',
        description:
          'Cuerpo rectangular limpio con asa arqueada estilizada. Un clásico atemporal que realza la elegancia sin adornos innecesarios.',
        imageAlts: [
          'Bolso Classic Pearl Arch vista frontal',
          'Bolso Classic Pearl Arch vista tres cuartos',
          'Bolso Classic Pearl Arch vista superior',
        ],
      },
      fr: {
        collection: 'Ligne Perles',
        material: 'Perles nacrées teinte lait',
        dimensions: '20 × 14 × 6 cm',
        hardware: 'Haute poignée arquée tissée en perles',
        craftHours: '14 heures de tissage à la main',
        description:
          'Une coupe rectangulaire épurée surmontée d’une haute poignée arquée. Un classique intemporel d’une grande finesse.',
        imageAlts: [
          'Sac Classic Pearl Arch vue de face',
          'Sac Classic Pearl Arch vue trois-quarts',
          'Sac Classic Pearl Arch vue de dessus',
        ],
      },
    },
  },
];
