export type Language = 'en' | 'uk' | 'es' | 'fr';

export interface TranslationSchema {
  metaTitle: string;
  nav: {
    collection: string;
    video: string;
    craft: string;
    contacts: string;
    order: string;
    ariaNav: string;
    languageMenuAria: string;
    moreLanguagesLabel: string;
    backToTop: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaTelegram: string;
    telegramLabel: string;
    instagramLabel: string;
    pauseVideoAria: string;
    playVideoAria: string;
    muteVideoAria: string;
    unmuteVideoAria: string;
  };
  collection: {
    kicker: (count: number) => string;
    title: string;
    filterAria: string;
    tabs: {
      all: string;
      signature: string;
      crystal: string;
      pearl: string;
    };
    handmadeLabel: string;
    photosCount: (count: number) => string;
    orderCta: string;
    detailsCta: string;
    viewBagAria: (name: string) => string;
    anglesLabel: string;
    angleAria: (idx: number, total: number) => string;
  };
  modal: {
    closeAria: string;
    prevAngleAria: string;
    nextAngleAria: string;
    thumbAlt: (name: string, idx: number) => string;
    handmadeLabel: string;
    materialLabel: string;
    hardwareLabel: string;
    dimensionsLabel: string;
    craftLabel: string;
    orderTelegram: (handle: string) => string;
    brandInstagram: (handle: string) => string;
  };
  video: {
    kicker: string;
    title: string;
    description: string;
    ctaOrder: string;
    ctaInstagram: string;
    featuredBagName: string;
    videoAria: string;
    pauseAria: string;
    playAria: string;
    muteAria: string;
    unmuteAria: string;
    caption: string;
  };
  craft: {
    kicker: string;
    title: string;
    steps: {
      title: string;
      body: string;
    }[];
    contactKicker: string;
    contactTitle: string;
    contactBody: string;
    ctaTelegram: (handle: string) => string;
    ctaInstagram: (handle: string) => string;
  };
  footer: {
    tagline: string;
    creditLabel: string;
  };
  telegramPrefill: (bagName?: string) => string;
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    metaTitle: 'PRYSIAZHNIKOVA — Handmade Beaded Bags',
    nav: {
      collection: 'Collection',
      video: 'Video',
      craft: 'Atelier',
      contacts: 'Contact',
      order: 'Order',
      ariaNav: 'Primary navigation',
      languageMenuAria: 'More languages and menu',
      moreLanguagesLabel: 'More languages',
      backToTop: 'Back to top',
    },
    hero: {
      kicker: 'Handmade Beaded Bags · 2026 Collection',
      title: 'Sculptural bags handwoven from every single bead',
      subtitle:
        'PRYSIAZHNIKOVA unites architectural geometry, light-catching crystal facets, and the delicate lustre of pearls. Every piece is crafted by hand to order with meticulous attention to detail.',
      ctaPrimary: 'Explore Collection',
      ctaTelegram: 'Order on Telegram',
      telegramLabel: 'Direct order on Telegram',
      instagramLabel: 'Atelier Instagram',
      pauseVideoAria: 'Pause background video',
      playVideoAria: 'Play background video',
      muteVideoAria: 'Mute background video',
      unmuteVideoAria: 'Unmute background video',
    },
    collection: {
      kicker: (count) => `Catalog · ${count} designs`,
      title: 'Handwoven Collection',
      filterAria: 'Filter bags by material',
      tabs: {
        all: 'All Designs',
        signature: 'Signature & Textured',
        crystal: 'Crystal',
        pearl: 'Pearl',
      },
      handmadeLabel: 'Handmade',
      photosCount: (count) => `${count} photos`,
      orderCta: 'Order',
      detailsCta: 'Details',
      viewBagAria: (name) => `Inspect details for ${name}`,
      anglesLabel: 'Angle selector',
      angleAria: (idx, total) => `View ${idx} of ${total}`,
    },
    modal: {
      closeAria: 'Close details window',
      prevAngleAria: 'Previous angle',
      nextAngleAria: 'Next angle',
      thumbAlt: (name, idx) => `${name} thumbnail ${idx}`,
      handmadeLabel: 'Handmade',
      materialLabel: 'Material',
      hardwareLabel: 'Hardware',
      dimensionsLabel: 'Dimensions',
      craftLabel: 'Craft time',
      orderTelegram: (handle) => `Order on Telegram (${handle})`,
      brandInstagram: (handle) => `Brand Instagram (${handle})`,
    },
    video: {
      kicker: 'Campaign Film · PRYSIAZHNIKOVA',
      title: 'Light dancing across every faceted bead',
      description:
        'In motion, textured hand-weaving reveals depth of color and crisp architectural form. Every bag holds its silhouette effortlessly, elevating both daytime resort looks and evening attire.',
      ctaOrder: 'Order a design from the film',
      ctaInstagram: 'Watch more on Instagram',
      featuredBagName: 'Riviera Navy & Gold',
      videoAria: 'PRYSIAZHNIKOVA handmade beaded bags campaign video',
      pauseAria: 'Pause video',
      playAria: 'Play video',
      muteAria: 'Mute video',
      unmuteAria: 'Unmute video',
      caption: 'Collection in motion · 2026',
    },
    craft: {
      kicker: 'Craftsmanship · Bespoke Approach',
      title: 'How your bag comes to life',
      steps: [
        {
          title: '01. Silhouette & Palette Selection',
          body: 'Choose a model from the catalog or message us on Telegram to customize the bead shade, hardware finish, and handle or strap length.',
        },
        {
          title: '02. Dense Hand-Weaving',
          body: 'Each bag takes 12 to 18 hours of dedicated handwork. High-tension monofilament and double-secured knots ensure lasting structural shape.',
        },
        {
          title: '03. Packaging & Worldwide Delivery',
          body: 'Your finished piece is carefully wrapped in a branded dust bag and protective box for safe worldwide shipping.',
        },
      ],
      contactKicker: 'Place an Order',
      contactTitle: 'Ready to choose or commission your custom shade?',
      contactBody:
        'Message us directly on Telegram or explore our latest pieces and styling inspiration on the PRYSIAZHNIKOVA Instagram.',
      ctaTelegram: (handle) => `Order on Telegram (${handle})`,
      ctaInstagram: (handle) => `Instagram (${handle})`,
    },
    footer: {
      tagline: '© 2026 PRYSIAZHNIKOVA · Handmade Beaded Bags',
      creditLabel: 'Website by',
    },
    telegramPrefill: (bagName) =>
      bagName
        ? `Hello! I would like to order the handmade bag "${bagName}" by PRYSIAZHNIKOVA.`
        : 'Hello! I would like to inquire about ordering a handmade bag by PRYSIAZHNIKOVA.',
  },

  uk: {
    metaTitle: 'PRYSIAZHNIKOVA — Сумки ручної роботи',
    nav: {
      collection: 'Колекція',
      video: 'Відео',
      craft: 'Майстерня',
      contacts: 'Контакти',
      order: 'Замовити',
      ariaNav: 'Основна навігація',
      languageMenuAria: 'Додаткові мови та меню',
      moreLanguagesLabel: 'Інші мови',
      backToTop: 'Нагору',
    },
    hero: {
      kicker: 'Авторські сумки ручної роботи · Колекція 2026',
      title: 'Скульптурні сумки, сплетені вручну з кожної намистини',
      subtitle:
        'PRYSIAZHNIKOVA — це поєднання бездоганної геометрії, гри світла на гранях кришталю та делікатного блиску перлин. Кожен виріб створюється вручну під замовлення з увагою до найменшої деталі.',
      ctaPrimary: 'Дивитись колекцію',
      ctaTelegram: 'Замовити в Telegram',
      telegramLabel: 'Пряме замовлення в Telegram',
      instagramLabel: 'Instagram ательє',
      pauseVideoAria: 'Призупинити фонове відео',
      playVideoAria: 'Відтворити фонове відео',
      muteVideoAria: 'Вимкнути звук фонового відео',
      unmuteVideoAria: 'Увімкнути звук фонового відео',
    },
    collection: {
      kicker: (count) => `Каталог виробів · ${count} моделей`,
      title: 'Колекція ручного плетіння',
      filterAria: 'Фільтр моделей за матеріалом',
      tabs: {
        all: 'Усі моделі',
        signature: 'Фактурні та акцентні',
        crystal: 'Кришталь',
        pearl: 'Перлини',
      },
      handmadeLabel: 'Ручна робота',
      photosCount: (count) => `${count} фото`,
      orderCta: 'Замовити',
      detailsCta: 'Детальніше',
      viewBagAria: (name) => `Переглянути деталі сумки ${name}`,
      anglesLabel: 'Перемикач ракурсів',
      angleAria: (idx, total) => `Ракурс ${idx} з ${total}`,
    },
    modal: {
      closeAria: 'Закрити вікно перегляду',
      prevAngleAria: 'Попередній ракурс',
      nextAngleAria: 'Наступний ракурс',
      thumbAlt: (name, idx) => `${name} мініатюра ${idx}`,
      handmadeLabel: 'Ручна робота',
      materialLabel: 'Матеріал',
      hardwareLabel: 'Фурнітура',
      dimensionsLabel: 'Розміри',
      craftLabel: 'Виготовлення',
      orderTelegram: (handle) => `Замовити в Telegram (${handle})`,
      brandInstagram: (handle) => `Instagram бренду (${handle})`,
    },
    video: {
      kicker: 'Кампейн колекції · PRYSIAZHNIKOVA',
      title: 'Гра світла в кожній грані намистин',
      description:
        'У русі фактурне плетіння розкриває глибину кольору та архітектуру силуету. Кожна сумка тримає форму, підкреслює лінію рухів і доповнює як денний круїзний образ, так і вечірній вихід.',
      ctaOrder: 'Замовити сумку з відео',
      ctaInstagram: 'Дивитись більше в Instagram',
      featuredBagName: 'Riviera Navy & Gold',
      videoAria: 'Відео кампейну сумок ручної роботи PRYSIAZHNIKOVA',
      pauseAria: 'Призупинити відео',
      playAria: 'Відтворити відео',
      muteAria: 'Вимкнути звук',
      unmuteAria: 'Увімкнути звук',
      caption: 'Колекція в русі · 2026',
    },
    craft: {
      kicker: 'Процес створення · Індивідуальний підхід',
      title: 'Як народжується ваша сумка',
      steps: [
        {
          title: '01. Вибір силуету та палітри',
          body: 'Оберіть модель із каталогу або напишіть у Telegram для підбору відтінку намистин, типу фурнітури та довжини ручки чи ланцюжка.',
        },
        {
          title: '02. Щільне ручне плетіння',
          body: 'На створення однієї сумки йде від 12 до 18 годин кропіткої роботи. Міцна волосінь і подвійна фіксація вузлів гарантують ідеальну форму.',
        },
        {
          title: '03. Пакування та відправка',
          body: 'Готовий виріб дбайливо пакується у фірмовий мішечок і коробку, щоб безпечно дістатися до вас у будь-яку точку світу.',
        },
      ],
      contactKicker: 'Оформлення замовлення',
      contactTitle: 'Готові обрати або замовити свій особливий колір?',
      contactBody:
        'Напишіть нам напряму в Telegram або перегляньте нові роботи та примірки в Instagram бренду PRYSIAZHNIKOVA.',
      ctaTelegram: (handle) => `Замовити в Telegram (${handle})`,
      ctaInstagram: (handle) => `Instagram (${handle})`,
    },
    footer: {
      tagline: '© 2026 PRYSIAZHNIKOVA · Сумки ручної роботи',
      creditLabel: 'Розробка сайту —',
    },
    telegramPrefill: (bagName) =>
      bagName
        ? `Вітаю! Хочу замовити сумку ручної роботи «${bagName}» від PRYSIAZHNIKOVA.`
        : 'Вітаю! Хочу замовити сумку ручної роботи від PRYSIAZHNIKOVA.',
  },

  es: {
    metaTitle: 'PRYSIAZHNIKOVA — Bolsos artesanales de cuentas',
    nav: {
      collection: 'Colección',
      video: 'Vídeo',
      craft: 'Taller',
      contacts: 'Contacto',
      order: 'Pedir',
      ariaNav: 'Navegación principal',
      languageMenuAria: 'Más idiomas y menú',
      moreLanguagesLabel: 'Más idiomas',
      backToTop: 'Volver arriba',
    },
    hero: {
      kicker: 'Bolsos artesanales de cuentas · Colección 2026',
      title: 'Bolsos escultóricos tejidos a mano cuenta a cuenta',
      subtitle:
        'PRYSIAZHNIKOVA une geometría arquitectónica, facetas de cristal luminosas y el brillo delicado de las perlas. Cada pieza se elabora a mano bajo pedido cuidando cada detalle.',
      ctaPrimary: 'Ver colección',
      ctaTelegram: 'Pedir por Telegram',
      telegramLabel: 'Pedido directo en Telegram',
      instagramLabel: 'Instagram del taller',
      pauseVideoAria: 'Pausar vídeo de fondo',
      playVideoAria: 'Reproducir vídeo de fondo',
      muteVideoAria: 'Silenciar vídeo de fondo',
      unmuteVideoAria: 'Activar sonido del vídeo de fondo',
    },
    collection: {
      kicker: (count) => `Catálogo · ${count} modelos`,
      title: 'Colección tejida a mano',
      filterAria: 'Filtrar modelos por material',
      tabs: {
        all: 'Todos',
        signature: 'Textura y Firma',
        crystal: 'Cristal',
        pearl: 'Perlas',
      },
      handmadeLabel: 'Hecho a mano',
      photosCount: (count) => `${count} fotos`,
      orderCta: 'Pedir',
      detailsCta: 'Detalles',
      viewBagAria: (name) => `Ver detalles de ${name}`,
      anglesLabel: 'Selector de ángulos',
      angleAria: (idx, total) => `Vista ${idx} de ${total}`,
    },
    modal: {
      closeAria: 'Cerrar ventana de detalles',
      prevAngleAria: 'Ángulo anterior',
      nextAngleAria: 'Siguiente ángulo',
      thumbAlt: (name, idx) => `${name} miniatura ${idx}`,
      handmadeLabel: 'Hecho a mano',
      materialLabel: 'Material',
      hardwareLabel: 'Herrajes',
      dimensionsLabel: 'Dimensiones',
      craftLabel: 'Elaboración',
      orderTelegram: (handle) => `Pedir en Telegram (${handle})`,
      brandInstagram: (handle) => `Instagram de la marca (${handle})`,
    },
    video: {
      kicker: 'Vídeo de campaña · PRYSIAZHNIKOVA',
      title: 'La luz bailando en cada faceta',
      description:
        'En movimiento, el tejido artesanal revela la profundidad del color y una silueta impecable. Cada bolso mantiene su estructura y realza tanto estilismos de día como looks de noche.',
      ctaOrder: 'Pedir modelo del vídeo',
      ctaInstagram: 'Ver más en Instagram',
      featuredBagName: 'Riviera Navy & Gold',
      videoAria: 'Vídeo de campaña de bolsos artesanales PRYSIAZHNIKOVA',
      pauseAria: 'Pausar vídeo',
      playAria: 'Reproducir vídeo',
      muteAria: 'Silenciar vídeo',
      unmuteAria: 'Activar sonido',
      caption: 'Colección en movimiento · 2026',
    },
    craft: {
      kicker: 'Artesanía · Enfoque a medida',
      title: 'Cómo cobra vida tu bolso',
      steps: [
        {
          title: '01. Elección de silueta y tono',
          body: 'Elige un diseño del catálogo o escríbenos por Telegram para personalizar el color de las cuentas, los herrajes y el largo de la asa o cadena.',
        },
        {
          title: '02. Tejido manual firme',
          body: 'Cada bolso requiere entre 12 y 18 horas de trabajo manual. El hilo de alta resistencia y los nudos dobles aseguran una estructura perfecta.',
        },
        {
          title: '03. Empaque y envío global',
          body: 'Cada pieza se prepara en su funda protectora y caja de presentación para viajar con total seguridad a cualquier país.',
        },
      ],
      contactKicker: 'Realizar pedido',
      contactTitle: '¿Lista para elegir o encargar tu color especial?',
      contactBody:
        'Escríbenos directamente por Telegram o descubre nuestras creaciones más recientes en el Instagram de PRYSIAZHNIKOVA.',
      ctaTelegram: (handle) => `Pedir en Telegram (${handle})`,
      ctaInstagram: (handle) => `Instagram (${handle})`,
    },
    footer: {
      tagline: '© 2026 PRYSIAZHNIKOVA · Bolsos hechos a mano',
      creditLabel: 'Sitio web por',
    },
    telegramPrefill: (bagName) =>
      bagName
        ? `¡Hola! Me gustaría pedir el bolso hecho a mano "${bagName}" de PRYSIAZHNIKOVA.`
        : '¡Hola! Me gustaría pedir un bolso hecho a mano de PRYSIAZHNIKOVA.',
  },

  fr: {
    metaTitle: 'PRYSIAZHNIKOVA — Sacs perlés faits main',
    nav: {
      collection: 'Collection',
      video: 'Vidéo',
      craft: 'Atelier',
      contacts: 'Contact',
      order: 'Commander',
      ariaNav: 'Navigation principale',
      languageMenuAria: 'Autres langues et menu',
      moreLanguagesLabel: 'Autres langues',
      backToTop: 'Retour en haut',
    },
    hero: {
      kicker: 'Sacs perlés faits main · Collection 2026',
      title: 'Des sacs sculpturaux tissés à la main perle après perle',
      subtitle:
        'PRYSIAZHNIKOVA réunit géométrie architecturale, éclats de cristal facetté et douceur nacrée des perles. Chaque création est façonnée à la main sur commande avec une précision absolue.',
      ctaPrimary: 'Voir la collection',
      ctaTelegram: 'Commander sur Telegram',
      telegramLabel: 'Commande directe sur Telegram',
      instagramLabel: 'Instagram de l’atelier',
      pauseVideoAria: 'Mettre la vidéo en pause',
      playVideoAria: 'Lire la vidéo d’arrière-plan',
      muteVideoAria: 'Couper le son de la vidéo',
      unmuteVideoAria: 'Activer le son de la vidéo',
    },
    collection: {
      kicker: (count) => `Catalogue · ${count} modèles`,
      title: 'Collection tissée main',
      filterAria: 'Filtrer les modèles par matière',
      tabs: {
        all: 'Tous les modèles',
        signature: 'Signature & Texturé',
        crystal: 'Cristal',
        pearl: 'Perles',
      },
      handmadeLabel: 'Fait main',
      photosCount: (count) => `${count} photos`,
      orderCta: 'Commander',
      detailsCta: 'Détails',
      viewBagAria: (name) => `Voir les détails de ${name}`,
      anglesLabel: 'Sélecteur d’angles',
      angleAria: (idx, total) => `Vue ${idx} sur ${total}`,
    },
    modal: {
      closeAria: 'Fermer la fenêtre',
      prevAngleAria: 'Angle précédent',
      nextAngleAria: 'Angle suivant',
      thumbAlt: (name, idx) => `${name} miniature ${idx}`,
      handmadeLabel: 'Fait main',
      materialLabel: 'Matière',
      hardwareLabel: 'Fermoirs & anse',
      dimensionsLabel: 'Dimensions',
      craftLabel: 'Confection',
      orderTelegram: (handle) => `Commander sur Telegram (${handle})`,
      brandInstagram: (handle) => `Instagram de la marque (${handle})`,
    },
    video: {
      kicker: 'Film de campagne · PRYSIAZHNIKOVA',
      title: 'La lumière vibrante sur chaque facette',
      description:
        'En mouvement, le tissage artisanal révèle toute la profondeur des teintes et une ligne architecturale nette. Chaque sac garde sa tenue et sublime aussi bien une silhouette estivale qu’une tenue de soirée.',
      ctaOrder: 'Commander le modèle du film',
      ctaInstagram: 'Voir plus sur Instagram',
      featuredBagName: 'Riviera Navy & Gold',
      videoAria: 'Vidéo de campagne des sacs faits main PRYSIAZHNIKOVA',
      pauseAria: 'Mettre en pause',
      playAria: 'Lire la vidéo',
      muteAria: 'Couper le son',
      unmuteAria: 'Activer le son',
      caption: 'Collection en mouvement · 2026',
    },
    craft: {
      kicker: 'Savoir-faire · Sur-mesure',
      title: 'Comment naît votre sac',
      steps: [
        {
          title: '01. Choix du modèle et des teintes',
          body: 'Sélectionnez une création du catalogue ou écrivez-nous sur Telegram pour personnaliser la couleur des perles, les finitions métalliques et la longueur de la chaîne.',
        },
        {
          title: '02. Tissage artisanal dense',
          body: 'Chaque pièce demande 12 à 18 heures de travail minutieux à la main. Un fil haute ténacité et des nœuds doublés garantissent une tenue irréprochable.',
        },
        {
          title: '03. Écrin & livraison internationale',
          body: 'Votre sac est soigneusement protégé dans son pochon et son coffret pour voyager en toute sécurité partout dans le monde.',
        },
      ],
      contactKicker: 'Passer commande',
      contactTitle: 'Prête à choisir ou commander votre teinte sur mesure ?',
      contactBody:
        'Écrivez-nous directement sur Telegram ou découvrez nos dernières créations et essayages sur l’Instagram PRYSIAZHNIKOVA.',
      ctaTelegram: (handle) => `Commander sur Telegram (${handle})`,
      ctaInstagram: (handle) => `Instagram (${handle})`,
    },
    footer: {
      tagline: '© 2026 PRYSIAZHNIKOVA · Sacs faits main',
      creditLabel: 'Site réalisé par',
    },
    telegramPrefill: (bagName) =>
      bagName
        ? `Bonjour ! Je souhaite commander le sac fait main « ${bagName} » de PRYSIAZHNIKOVA.`
        : 'Bonjour ! Je souhaite commander un sac fait main PRYSIAZHNIKOVA.',
  },
};
