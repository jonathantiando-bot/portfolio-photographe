export const SERVICES = [
  {
    id: 'portrait',
    number: '01',
    image: '/images/services/service-portrait.jpg',
    portfolioCategory: 'portrait',
    title: { fr: 'Photographie de portrait', en: 'Portrait Photography' },
    shortDescription: {
      fr: 'Des portraits intimes et intemporels sculptés par la lumière naturelle.',
      en: 'Intimate, timeless portraits sculpted by natural light.',
    },
    fullPresentation: {
      fr: 'En studio à Paris ou en extérieur, chaque séance est conçue comme une parenthèse calme et bienveillante. Qu’il s’agisse de portraits d’artistes, d’éditoriaux personnels ou de dirigeants souhaitant une image singulière, nous façonnons ensemble des clichés sincères et profonds.',
      en: 'In my Paris studio or on location, every session is conceived as a calm, unhurried collaboration. Whether photographing artists, personal editorials, or executives seeking a distinctive presence, we craft deeply honest imagery with enduring character.',
    },
    deliverables: {
      fr: [
        'Séance de 1h30 à 3h (studio ou lieu choisi)',
        'Direction artistique & conseils tenues',
        '20 à 40 photographies retouchées HD',
        'Galerie privée sécurisée & tirages en option',
      ],
      en: [
        '1.5 to 3-hour sitting (studio or location)',
        'Art direction & wardrobe guidance',
        '20 to 40 finely retouched HD photographs',
        'Private online gallery & optional archival prints',
      ],
    },
    startingNote: { fr: 'À partir de 450 € — Sur devis', en: 'From €450 — Custom quote' },
  },
  {
    id: 'mariage',
    number: '02',
    image: '/images/services/service-mariage.jpg',
    portfolioCategory: 'mariage',
    title: { fr: 'Photographie de mariage', en: 'Wedding Photography' },
    shortDescription: {
      fr: 'Un récit cinématique, discret et élégant de votre journée.',
      en: 'A discreet, cinematic, and timeless story of your celebration.',
    },
    fullPresentation: {
      fr: 'Mon approche du mariage privilégie la justesse des émotions, la beauté des architectures et le respect absolu de votre rythme. Présent avec discrétion des préparatifs jusqu’aux festivités nocturnes, je compose un patrimoine visuel fidèle à votre histoire en France et à l’international.',
      en: 'My wedding photography honors quiet emotion, atmospheric architecture, and the natural rhythm of your day. Working unobtrusively from morning preparations through midnight dancing, I craft a visual heirloom tailored to celebrations across France and worldwide.',
    },
    deliverables: {
      fr: [
        'Couverture journée complète ou week-end',
        'Rencontre préparatoire & repérage des lieux',
        '500 à 700 photographies harmonisées HD',
        'Galerie privée & album relié lin en option',
      ],
      en: [
        'Full-day or multi-day destination coverage',
        'Pre-wedding consultation & location scouting',
        '500 to 700 color-graded HD photographs',
        'Private gallery & optional linen heirloom album',
      ],
    },
    startingNote: { fr: 'Collection complète — Sur devis', en: 'Full collections — Custom quote' },
  },
  {
    id: 'mode',
    number: '03',
    image: '/images/services/service-mode.jpg',
    portfolioCategory: 'mode',
    title: { fr: 'Photographie de mode', en: 'Fashion Photography' },
    shortDescription: {
      fr: 'Éditoriaux, lookbooks et campagnes à l’esthétique affirmée.',
      en: 'Editorials, lookbooks, and campaigns with a bold visual signature.',
    },
    fullPresentation: {
      fr: 'J’accompagne les créateurs, maisons émergentes, agences et mannequins dans la création d’images fortes destinées à la presse, aux réseaux et aux campagnes internationales. Chaque série associe maîtrise des volumes, lumière dramatique et étalonnage cinématographique.',
      en: 'I partner with designers, independent houses, agencies, and talent to create arresting visuals for press, lookbooks, and global campaigns. Each series combines sculptural composition, dramatic lighting, and refined filmic grading.',
    },
    deliverables: {
      fr: [
        'Moodboard, repérage & préparation technique',
        'Shooting moyen format (studio ou extérieur)',
        'Sélection collaborative & retouche éditoriale',
        'Formats optimisés print, lookbook & digital',
      ],
      en: [
        'Moodboard, scouting & technical pre-production',
        'Medium-format shoot (studio or on-location)',
        'Collaborative selects & editorial retouching',
        'Deliverables tailored for print, web & lookbooks',
      ],
    },
    startingNote: { fr: 'Demi-journée ou journée — Sur devis', en: 'Half or full day — Custom quote' },
  },
  {
    id: 'evenementiel',
    number: '04',
    image: '/images/services/service-evenementiel.jpg',
    portfolioCategory: 'street',
    title: { fr: 'Photographie événementielle', en: 'Event Photography' },
    shortDescription: {
      fr: 'Soirées privées, galas, vernissages et lancements de marque.',
      en: 'Private galas, gallery openings, concerts, and brand launches.',
    },
    fullPresentation: {
      fr: 'Dans la pénombre d’une salle de concert ou l’effervescence d’un vernissage parisien, je capture l’énergie, les invités et les détails scénographiques sans jamais perturber le moment. Des images livrées rapidement pour accompagner vos retombées presse.',
      en: 'In dimly lit concert halls or vibrant gallery openings, I capture the energy, key moments, and scenographic details without ever intruding. Fast post-production ensures your press and social teams receive curated selects promptly.',
    },
    deliverables: {
      fr: [
        'Couverture discrète basse lumière',
        'Sélection presse express sous 24h',
        'Reportage complet livré sous 5 jours',
        'Droits de diffusion communication & presse',
      ],
      en: [
        'Discreet low-light documentary coverage',
        'Express press selection within 24 hours',
        'Full curated reportage delivered in 5 days',
        'PR & digital communications usage rights',
      ],
    },
    startingNote: { fr: 'Soirée ou séminaire — Sur devis', en: 'Evening or summit — Custom quote' },
  },
  {
    id: 'paysage',
    number: '05',
    image: '/images/services/service-paysage.jpg',
    portfolioCategory: 'paysage',
    title: { fr: 'Photographie de paysage', en: 'Landscape Photography' },
    shortDescription: {
      fr: 'Tirages d’art en édition limitée et commandes territoriales.',
      en: 'Limited-edition fine-art prints and architectural commissions.',
    },
    fullPresentation: {
      fr: 'Mes séries de paysages minimalistes sont disponibles en tirages d’art numérotés et signés sur papier musée pour les collectionneurs, architectes d’intérieur et hôtels de charme. Je réalise également des commandes spécifiques pour des destinations et domaines.',
      en: 'My minimalist landscape works are available as signed, numbered museum-grade prints for collectors, interior architects, and boutique hotels. I also undertake bespoke commissions for destinations, estates, and hospitality brands.',
    },
    deliverables: {
      fr: [
        'Tirages Fine Art signés & numérotés',
        'Certificat d’authenticité & encadrement sur mesure',
        'Conseil d’accrochage pour espaces & hôtels',
        'Commandes extérieures en Europe & monde',
      ],
      en: [
        'Signed & numbered fine-art archival prints',
        'Certificate of authenticity & custom framing',
        'Curation guidance for interiors & hospitality',
        'Bespoke commissions across Europe & beyond',
      ],
    },
    startingNote: { fr: 'Tirages & commandes — Sur devis', en: 'Prints & commissions — Custom quote' },
  },
  {
    id: 'commercial',
    number: '06',
    image: '/images/services/service-commercial.jpg',
    portfolioCategory: 'commercial',
    title: { fr: 'Photographie commerciale', en: 'Commercial Photography' },
    shortDescription: {
      fr: 'Natures mortes, artisanat d’art et campagnes de marque.',
      en: 'Still life, luxury craftsmanship, and bespoke brand campaigns.',
    },
    fullPresentation: {
      fr: 'De l’horlogerie à la haute parfumerie, en passant par l’hôtellerie et les métiers d’art, je conçois des images de caractère capables d’élever le positionnement de votre marque. Chaque détail est travaillé en lumière modelée pour une finition irréprochable.',
      en: 'From horology and fine fragrance to boutique hospitality and artisans, I craft atmospheric imagery that elevates brand positioning. Every highlight, surface, and reflection is sculpted with precision for gallery-level polish.',
    },
    deliverables: {
      fr: [
        'Direction de création & stylisme d’objet',
        'Prises de vue studio haute résolution',
        'Retouche colorimétrique & focus stacking',
        'Cession de droits adaptée à votre campagne',
      ],
      en: [
        'Creative direction & prop styling',
        'High-resolution studio production',
        'Color grading & precision focus stacking',
        'Tailored global usage licensing',
      ],
    },
    startingNote: { fr: 'Campagne sur mesure — Sur devis', en: 'Bespoke campaign — Custom quote' },
  },
];
