export interface PaymentPlanTier {
  size: string;
  price: string;
  deposit?: string;
}

export interface PaymentPlanGroup {
  label: string;
  items: string[];
  initialDeposit?: string;
}

export interface EstateProperty {
  slug: string;
  name: string;
  displayName?: string;
  template: 'featured' | 'standard';
  status: 'Available' | 'Sold Out';
  category: string;
  tagline: string;
  location: string;
  shortLocation: string;
  titleDocument: string;
  /** Which plan line is the headline price: [group, item]. */
  headlinePrice?: [group: number, item: number];
  /** Filled from headlinePrice. */
  priceHighlight?: string;
  priceUnit?: string;
  cardSummary: string;
  cardHighlights: string[];
  descriptionParagraphs: string[];
  locationDescription: string[];
  featuresHeading?: string;
  features: string[];
  documents?: string[];
  pricingTiers?: PaymentPlanTier[];
  paymentPlanGroups?: PaymentPlanGroup[];
  heroImage: string;
  cardImage: string;
  galleryImages: string[];
  subEstateSlugs?: string[];
  relatedSlugs: string[];
  hasMap?: boolean;
  hasNewsletter?: boolean;
  brochure?: string;
}

const STANDARD_PROVIDENCE_DOCS = [
  'Free Provisional Survey (in client’s name)',
  'Deed of Assignment',
  'Contract of Sale of Land',
  'Allocation Letter',
  'Acknowledgment Letter',
  'Payment Receipt'
];

const STANDARD_ESTATE_FEATURES = [
  'Excellent Road Network',
  'Proximity to the Expressway',
  'Green Space (Gardens)',
  'Gate House',
  '24-Hour Security',
  'Perimeter Fencing',
  'Power – Street Lights',
  'Efficient Drainage System'
];

export const PROPERTIES: EstateProperty[] = [
  // ===================== ABUJA ESTATES (data-driven pages: components/site/EstatePage) =====================
  {
    "slug": "capital-gardens",
    "name": "Capital Gardens",
    "template": "standard",
    "status": "Available",
    "category": "Land",
    "tagline": "Own your ground. Grow your future.",
    "location": "Kuje, Abuja, FCT",
    "shortLocation": "Kuje, Abuja",
    "titleDocument": "Area Council R of O",
    headlinePrice: [0,0],
    "priceUnit": "Per 300 SQM",
    "cardSummary": "“Capital Gardens” is where the ambition of the city meets the calm of green living. Planned roads, drainage, power, security and green spaces give Nigerians at home and abroad land in the FCT that they can build on and grow with.",
    "cardHighlights": [
      "Kuje, Abuja, FCT",
      "300, 450 and 600 SQM plots",
      "30% initial deposit"
    ],
    "descriptionParagraphs": [
      "Capital Gardens is a new land development by EVC in Kuje, Abuja. It is planned for homes and long-term investment, with a road network, drainage, power and street lights, a gate house and perimeter fencing, set among green spaces.",
      "Made for Nigerians at home and abroad who want land they can build on and grow with."
    ],
    "locationDescription": [
      "Kuje is one of the six Area Councils of the FCT, to the south-west of the city centre. Its open land and growing residential districts make it a natural place to build a home within reach of the capital.",
      "Reference points around the Kuje axis include Nnamdi Azikiwe International Airport, Kuje Main Market, Almat Farms and Centenary City."
    ],
    "features": [
      "Gate House",
      "24-Hour Security",
      "Perimeter Fencing",
      "Road Network",
      "Power and Street Lights",
      "Efficient Drainage",
      "Green Spaces",
      "Commercial Area",
      "Recreational Centres"
    ],
    "paymentPlanGroups": [
      {
        "label": "Plot prices",
        "items": [
          "300 SQM — ₦4,050,000",
          "450 SQM — ₦6,075,000",
          "600 SQM — ₦8,000,000"
        ],
        "initialDeposit": "30% initial deposit, balance over 3 months"
      }
    ],
    "heroImage": "/images/estates/capital-gardens/gate-house.jpg",
    "cardImage": "/images/estates/capital-gardens/gate-house.jpg",
    galleryImages: ['/images/estates/capital-gardens/gate-house.jpg', '/images/estates/capital-gardens/roads.jpg', '/images/estates/capital-gardens/homes.jpg', '/images/estates/capital-gardens/plots.jpg'],
    "relatedSlugs": [
      "grandville",
      "eden-crest",
      "afonja-boulevard"
    ],
    "brochure": "/brochures/capital-gardens.pdf"
  },
  {
    "slug": "grandville",
    "name": "Grandville Estate",
    "template": "standard",
    "status": "Available",
    "category": "Land",
    "tagline": "Live inspired. Own in Idu.",
    "location": "Idu, Abuja, FCT",
    "shortLocation": "Idu, Abuja",
    "titleDocument": "FCDA Approved",
    headlinePrice: [0,0],
    "priceUnit": "Semi-detached plot, pre-launch",
    "cardSummary": "“Grandville” brings art and everyday living to one address. Created with the National Gallery of Art in Idu, Abuja, its semi-detached and fully detached homes offer families an FCDA-approved place to belong and to invest with confidence.",
    "cardHighlights": [
      "Idu, Abuja, FCT",
      "Semi-detached and fully detached plots",
      "FCDA approved"
    ],
    "descriptionParagraphs": [
      "Grandville Estate is a planned residential community in Idu, Abuja, developed by EVC in collaboration with the National Gallery of Art, for smart investors and future homeowners.",
      "Idu is one of the FCT’s fastest-developing industrial and infrastructure corridors. The estate has clearly demarcated plots and good access roads."
    ],
    "locationDescription": [
      "Idu is where Abuja is moving next: a growth district driven by industry and transport, with easy access to the city centre.",
      "Nearby: Idu Train Station, Idu Industrial Layout, Central Business District and NASENI."
    ],
    "features": [
      "Demarcated Plots",
      "Good Access Roads",
      "Drainage Layout",
      "Development Roadmap",
      "Perimeter Security",
      "FCDA Approved"
    ],
    "documents": [
      "Contract of Sale",
      "Payment Receipt",
      "Deed of Assignment",
      "Building Plan",
      "Building Permit",
      "Certificate of Allocation",
      "Provisional Survey Plan"
    ],
    "paymentPlanGroups": [
      {
        "label": "Semi-detached duplex plot",
        "items": [
          "Pre-launch price — ₦18,500,000",
          "Balance ₦12,650,000 over 6 months"
        ],
        "initialDeposit": "Initial Deposit of ₦5,850,000"
      },
      {
        "label": "Fully detached duplex plot",
        "items": [
          "Pre-launch price — ₦28,250,000",
          "Balance ₦19,475,000 over 6 months"
        ],
        "initialDeposit": "Initial Deposit of ₦8,775,000"
      }
    ],
    "heroImage": "/images/estates/grandville/gate.jpg",
    "cardImage": "/images/estates/grandville/gate.jpg",
    galleryImages: ['/images/estates/grandville/gate.jpg', '/images/estates/grandville/station.jpg', '/images/estates/grandville/semi.jpg', '/images/estates/grandville/detached.jpg'],
    "relatedSlugs": [
      "capital-gardens",
      "eden-crest",
      "broadway-residentials"
    ],
    "brochure": "/brochures/grandville.pdf"
  },

  // ===================== TEMPLATE B: STANDARD LAND ESTATES (8) =====================
  {
    slug: 'broadway-residentials',
    name: 'Broadway Residentials',
    template: 'standard',
    status: 'Available',
    category: 'Land',
    tagline: 'Granting access to a smarter communal living.',
    location: 'Malete, Kwara State University.',
    shortLocation: 'Malete, Kwara State University',
    titleDocument: 'C of O',
    headlinePrice: [0,0],
    priceUnit: 'Room & Parlor Studio Apartment',
    cardSummary:
      '“Broadway” is designed for a fuller urban life in the Kwara State University community of Malete, bringing solar power, a serene setting and well-planned homes and plots together for comfort today and value that grows.',
    cardHighlights: [
      'Malete, Kwara State University.',
      'Solar Powered Estate',
      'Available in Studio Apartment, 2 and 3 Bedroom Flat',
      'Serene Environment'
    ],
    descriptionParagraphs: [
      'Over the years, especially since inception of the Kwara State University, the Malete community of Kwara state has experienced significant changes and increase in economic, social and academic lifestyle. However, the ever increasing lifestyle in the Malete community has not been matched with adequate infrastructural needs, especially in relation to housing needs.',
      'At EVC, our aim is to close this gap, bridging the housing deficit as well as introducing a new way of living to Malete and its environs. An initiative that seeks to serve a win-win situation for investors, students as well as community hosts. Way forward? Look into BROADWAY RESIDENTIALS',
      'There are 3 categories of buildings in Broadway Residentials to cater for different level of needs of our clients.',
      '1. THE STUDIO APARTMENT: Comprising of a living room, a bedroom, a 3 piece bathroom and kitchen. There would be only 30 units of this available in the estate and 2 units of this apartment serve as a building.',
      '2. THE 2 BEDROOM BUNGALOWS: This is a stand alone building comprising of a living room, 2 bedrooms, a 3 piece bathroom and kitchen. There would be only 15 units of this available in the estate.',
      '3. THE 3 BEDROOM BUNGALOWS: This is a stand alone building comprising of a living room, 3 bedrooms, a 3 piece bathroom and kitchen. There would be only 15 units of this available in the estate.'
    ],
    locationDescription: [
      'Due to the limited number of housing units to be developed by EVC, we understand that more investors would look into Broadway Residentials. This would serve as an extension of what we have in the estate. The road is open and the way is clear for more investors to buy lands to be developed by themselves (in a situation where land owners wants EVC to build for them, that is also possible)'
    ],
    features: [
      'Excellent Road Network',
      'Proximity to the Expressway',
      'Solar Powered EState Energy',
      'Gate House',
      '24-Hour Security',
      'Perimeter Fencing',
      'Central Estate Borehole',
      'Efficient Drainage System'
    ],
    documents: STANDARD_PROVIDENCE_DOCS,
    paymentPlanGroups: [
      {
        label: 'Building Sizes',
        items: [
          'Room & Parlor Studio Apartment — ₦25 Million',
          '2 Bedroom Flat — ₦45 Million',
          '3 Bedroom Flat — ₦45 Million'
        ],
        initialDeposit: 'Initial Deposit of ₦2M'
      },
      {
        label: 'IN SQUARE METERS',
        items: ['300 SQM — ₦2,000,000', '500 SQM — ₦3,200,000'],
        initialDeposit: 'Initial Deposit of ₦500K'
      }
    ],
    heroImage: '/images/RbQbI6tcH466lV1Ac7bijsLVw.png',
    cardImage: '/images/jYqc15Nu84m2ZoP6eOY7LowXOk.png',
    galleryImages: ['/images/SCUdBotjsyVdBgyySJI0ucFu1Y.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/estates/broadway/studio.jpg', '/images/estates/broadway/two-bedroom.jpg'],
    relatedSlugs: ['afonja-boulevard', 'eden-crest', 'idera-farm-city']
  },
  {
    slug: 'eden-crest',
    name: 'Eden Crest',
    template: 'standard',
    status: 'Available',
    category: 'Land',
    tagline: 'Where every sunrise signals opportunity.',
    location: 'Off Agbowa Ikosi, Ikorodu',
    shortLocation: 'Off Agbowa Ikosi, Ikorodu',
    titleDocument: 'C of O in View',
    headlinePrice: [0,1],
    priceUnit: 'Per 500 SQM',
    cardSummary:
      'A project that aims to re-awaken the heritage and excellence that Ikorodu is known for.',
    cardHighlights: [
      'Off Agbowa Ikosi, Ikorodu.',
      'Available in Acres & Square Meters',
      'Perimeter Fencing'
    ],
    descriptionParagraphs: [
      'Eden Crest is a premium residential development strategically located at the Ikorodu–Ogun State corridor, one of the fastest-growing real estate belts bordering Lagos. Designed as a serene, future-forward community, Eden Crest offers investors the dual advantage of Lagos proximity and Ogun State affordability, backed by massive regional development currently reshaping the zone.',
      'Whether you are a Nigerian in the diaspora, an institutional investor, or a homeowner seeking future appreciation, Eden Crest provides a secure and high-yield pathway into one of the most promising corridors in South-West Nigeria.'
    ],
    locationDescription: [
      'Strategic Tri-State Advantage: Lagos – Ogun – Ikorodu Nexus',
      'Eden Crest sits within a unique developmental ribbon where Lagos expansion meets Ogun’s growth policies, giving investors proximity to:',
      '• Lagos Mainland (35–45 mins)',
      '• Ikorodu CBD (15–20 mins)',
      '• Ogun industrial corridors (10–15 mins)',
      'This coupling of Lagos demand + Ogun opportunities has historically delivered some of the highest land appreciation rates in Nigeria'
    ],
    features: [
      'Excellent Road Network',
      'Proximity to the Expressway',
      'Estate Electrical Plan',
      'Gate House',
      '24-Hour Security',
      'Perimeter Fencing',
      'Land Scaping and Green Recreational Pockets',
      'Efficient Drainage System'
    ],
    documents: STANDARD_PROVIDENCE_DOCS,
    paymentPlanGroups: [
      {
        label: 'IN SQUARE METERS',
        items: ['300 SQM — ₦3,000,000', '500 SQM — ₦4,800,000', '1000 SQM — ₦9,600,000'],
        initialDeposit: 'Initial Deposit of ₦500K'
      },
      {
        label: 'IN ACRES',
        items: ['300 SQM — ₦18,000,000', '500 SQM — ₦28,800,000', '1000 SQM — ₦57,600,000'],
        initialDeposit: 'Initial Deposit of ₦2M'
      }
    ],
    heroImage: '/images/IkRFbDpoMDnpxsbQDOf9zBhK8EQ.png',
    cardImage: '/images/IkRFbDpoMDnpxsbQDOf9zBhK8EQ.png',
    galleryImages: ['/images/estates/eden-crest/gate.jpg', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/v5zzfDLItaj4gx4tVGVG2oO5Pg4.jpeg'],
    relatedSlugs: ['afonja-boulevard', 'broadway-residentials', 'idera-farm-city']
  },
  {
    slug: 'idera-farm-city',
    name: 'Idera Farm City',
    displayName: 'Idera Farms City',
    template: 'standard',
    status: 'Available',
    category: 'Farm Land Banking',
    tagline: 'Tucked Between Nature and Promise',
    location: 'Ado Awaye, Iseyin, Oyo State.',
    shortLocation: 'Ado Awaye, Iseyin, Oyo.',
    titleDocument: 'C of O in View',
    headlinePrice: [0,1],
    priceUnit: 'Per 1,000 SQM',
    cardSummary:
      '“Idera,” meaning Ease, Peace & Relief, reflects our commitment to building agricultural communities that offer ease of entry, peace of mind, and long term financial relief through land appreciation and optional agricultural earnings',
    cardHighlights: [
      'Ado Awaye, Iseyin, Oyo State',
      'Available in Square Meters & Acres',
      'Functional water source',
      'Solar-powered street lights'
    ],
    descriptionParagraphs: [
      '“Idera, ” meaning Ease, Peace & Relief, reflects our commitment to building agricultural communities that offer ease of entry, peace of mind, and long term financial relief through land appreciation and optional agricultural earnings.',
      "IDERA FARMS is more than farmland—it's a doorway into long term wealth, food security relevance, and inter-generational prosperity. With rising demand for agricultural land and ongoing infrastructural expansion, investors are positioned for strong appreciation and optional agricultural earnings.",
      'EVCNG continues to lead Nigerians into profitable and sustainable agriculture—truly reflecting the meaning of IDERA: Ease. Peace. Relief.'
    ],
    locationDescription: [
      'IDERA FARMS is a pioneering Agro-Realty Development designed to empower investors with secure, high value agricultural land ownership in Ado Awaye, Iseyin, Oyo State.',
      'It can bring potential economic benefits and growth opportunities to the city, making it an attractive location for investors. It is a potentially good choice for Farm land investment.'
    ],
    featuresHeading: 'Farm Land Features',
    features: [
      'Surveyed farmland parcels',
      'Pegged and mapped plots',
      'Access road layout',
      'Farm management services',
      'Crop cultivation packages (optional)',
      'Livestock packages (optional)',
      'Water access plan',
      'Security and controlled farm access'
    ],
    documents: STANDARD_PROVIDENCE_DOCS,
    paymentPlanGroups: [
      {
        label: 'IN SQUARE METERS',
        items: [
          '500 SQM — ₦750,000',
          '1,000 SQM — ₦1,500,000',
          '3,000 SQM — ₦4,200,000',
          '1 Hectre — ₦11,250,000'
        ],
        initialDeposit: 'Initial Deposit of ₦300K'
      },
      {
        label: 'IN ACRES',
        items: ['500 SQM — ₦4,500,000', '1,000 SQM — ₦9,000,000', '3,000 SQM — ₦27,000,000']
      }
    ],
    heroImage: '/images/G9uTJ1zaMXb8x7hYRKfrQQlu8c.png',
    cardImage: '/images/KNIElSTrdisOJNKtbFfOZc4mzA.png',
    galleryImages: ['/images/G9uTJ1zaMXb8x7hYRKfrQQlu8c.png', '/images/Y0eFfLFNqI6YRiKJCcCQbxn5LXo.png', '/images/VDK01MkEvZA1IkIHmPx4ANwd4wk.jpg'],
    relatedSlugs: ['afonja-boulevard', 'eden-crest', 'broadway-residentials']
  },
  {
    slug: 'afonja-boulevard',
    name: 'Afonja Boulevard',
    displayName: 'Afonja Boulevard District 1',
    template: 'standard',
    status: 'Available',
    category: 'Land',
    tagline: 'Embodying the Future of Urban Living!',
    location: 'Oke Oyi, Ilorin',
    shortLocation: 'Oke Oyi, Ilorin.',
    titleDocument: 'C of O in View',
    headlinePrice: [0,2],
    priceUnit: 'Per 500 SQM',
    cardSummary:
      'Where innovation meets elegance, where visionary design and cutting-edge technology converge to create the ultimate urban lifestyle.',
    cardHighlights: ['Oke Oyi, Ilorin.', 'Available in Acres & Square Meters', 'Perimeter Fencing'],
    descriptionParagraphs: [
      'With a balance between history and the future, the Afonja Boulevard offers opportunity particularly for indigenes and residents of Ilorin to invest in an estate which they can connect with which would also yield good returns and provide maximum luxury and comfortable living. With closeness to the Ilorin Smart city visionary project which promises a reshaping of the city’s and provision of world class infrastructure and amenities, Afonja Boulevard boasts of seamless connectivity and cutting-edge infrastructure. You get to enjoy streamlined services, efficient transportation and superior quality of life.'
    ],
    locationDescription: [
      'With governmental plans to build the Ilorin Smart City, the Afonja Boulevard is strategically located in Oke-Oyi, axis of Ilorin, the emerging business hub. Afonja Boulevard offers effortless access to the city’s major hubs. You get to experience work, play, relaxation and all you need.'
    ],
    features: STANDARD_ESTATE_FEATURES,
    documents: STANDARD_PROVIDENCE_DOCS,
    paymentPlanGroups: [
      {
        label: 'IN SQUARE METERS',
        items: ['150 SQM — ₦750,000', '300 SQM — ₦1,500,000', '500 SQM — ₦2,500,000'],
        initialDeposit: 'Initial Deposit of ₦200K'
      },
      {
        label: 'IN ACRES',
        items: ['150 SQM — ₦4,500,000', '300 SQM — ₦9,000,000', '500 SQM — ₦15,000,000'],
        initialDeposit: 'Initial Deposit of ₦1M'
      }
    ],
    heroImage: '/images/T6j9XjxzmbLmuO8ygeXmh8pJNEM.png',
    cardImage: '/images/ShZHFc2W5LjWZSqlOFseIXtCric.png',
    galleryImages: ['/images/T6j9XjxzmbLmuO8ygeXmh8pJNEM.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/v6e2QGOukcBK33svqHyfV3yYQ8.jpeg'],
    relatedSlugs: ['alabata', 'broadway-residentials', 'idera-farm-city']
  },
  {
    slug: 'moniya',
    name: 'The Providence - Moniya, Ibadan',
    template: 'standard',
    status: 'Available',
    category: 'Land',
    tagline: 'Planting Your Dreams on Solid Grounds!',
    location: 'Moniya, Ibadan',
    shortLocation: 'Ibadan, Oyo State.',
    titleDocument: 'C of O in View',
    headlinePrice: [0,2],
    priceUnit: 'Per 600 SQM',
    cardSummary:
      'The providence is here to make that your envisioned future a reality. Welcome to comfort, welcome to THE PROVIDENCE',
    cardHighlights: ['Ibadan, Oyo State.', '100% Dry Land', 'Perimeter Fencing'],
    descriptionParagraphs: [
      'The future belongs to those with vision and foresight. This project seeks to create an estate in line with SDG goals 7 and 11. Imagine an estate, serene yet secure where you don’t have to deal with the daily combustion, the peace it brings. You and your family do not bother about any form of pollution whether noise, water or air pollution. We bring to you peace of mind and comfort.',
      'The providence is here to make that your envisioned future a reality. Welcome to comfort, welcome to THE PROVIDENCE'
    ],
    locationDescription: [
      'Moniya, located on the northern edge of Ibadan, has rapidly become a prime destination for land buyers due to its strategic location and infrastructural growth. As the gateway to cities like Iseyin and Oyo town, it benefits from direct access to major roads and the newly revamped Moniya–Iseyin road, making transportation seamless. The presence of the modern Moniya Railway Station, part of the Lagos–Ibadan rail project, enhances connectivity and makes the area ideal for logistics, commercial, and residential developments. Additionally, the proposed Ibadan Inland Dry Port in Moniya is set to boost economic activity, attracting more businesses and increasing the value of nearby properties.'
    ],
    features: STANDARD_ESTATE_FEATURES,
    documents: STANDARD_PROVIDENCE_DOCS,
    paymentPlanGroups: [
      {
        label: 'IN SQUARE METERS',
        items: ['300 SQM — ₦2,400,000', '450 SQM — ₦3,600,000', '600 SQM — ₦4,800,000'],
        initialDeposit: 'Initial Deposit: ₦500K (300 SQM), ₦700K (450 SQM), ₦1M (600 SQM)'
      },
      {
        label: 'IN ACRES',
        items: ['300 SQM — ₦14,400,000', '450 SQM — ₦21,600,000', '600 SQM — ₦28,800,000'],
        initialDeposit: 'Initial Deposit of ₦1M'
      }
    ],
    heroImage: '/images/dJ4DsaWLcjmQNZd18IOgK1IRCv4.png',
    cardImage: '/images/dJ4DsaWLcjmQNZd18IOgK1IRCv4.png',
    galleryImages: ['/images/dJ4DsaWLcjmQNZd18IOgK1IRCv4.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/FpbAiiHc6SRnQoorGDVdhhixGHc.jpeg'],
    relatedSlugs: ['omu-epe', 'alabata', 'broadway-residentials']
  },
  {
    slug: 'omu-epe',
    name: 'The Providence - Omu, Epe',
    template: 'standard',
    status: 'Available',
    category: 'Land',
    tagline: 'Enjoy the Lagos Access Without the Stress',
    location: 'Omu Epe',
    shortLocation: 'Epe, Lagos State.',
    titleDocument: 'C of O in View',
    headlinePrice: [0,1],
    priceUnit: 'Per 500 SQM',
    cardSummary:
      'The providence is here to make that your envisioned future a reality. Welcome to comfort, welcome to THE PROVIDENCE',
    cardHighlights: ['Omu, Epe, Lagos', '100% Dry Land', 'Perimeter Fencing'],
    descriptionParagraphs: [
      'The future belongs to those with vision and foresight. This project seeks to create an estate in line with SDG goals 7 and 11. Imagine an estate, serene yet secure where you don’t have to deal with the daily combustion, the peace it brings. You and your family do not bother about any form of pollution whether noise, water or air pollution. We bring to you peace of mind and comfort.',
      'The providence is here to make that your envisioned future a reality. Welcome to comfort, welcome to THE PROVIDENCE'
    ],
    locationDescription: [
      'Epe has transformed into a bustling epicentre of progress. The rapid surge ofdevelopment initiatives has paved the way for an exceptionalally promising future. As investors seek new avenues for growth and ongoing advancements shaping it’s lansdcape, Epe shines brightly as an irresistible choice, promising not only growth but a substantial return on investments.',
      'Omu Epe is to Epe what Berger is to Mainland. It’s a stone throw from the Dangote constructed concrete paved road leading to Ijebu Ode of Ogun state.'
    ],
    features: STANDARD_ESTATE_FEATURES,
    documents: STANDARD_PROVIDENCE_DOCS,
    paymentPlanGroups: [
      {
        label: 'IN SQUARE METERS',
        items: ['300 SQM — ₦2,250,000', '500 SQM — ₦3,750,000', '1000 SQM — ₦7,500,000'],
        initialDeposit: 'Initial Deposit of ₦500K'
      },
      {
        label: 'IN ACRES',
        items: ['300 SQM — ₦13,500,000', '500 SQM — ₦22,500,000', '1000 SQM — ₦45,000,000'],
        initialDeposit: 'Initial Deposit of ₦3M'
      }
    ],
    heroImage: '/images/95oFgmJhGUmueUW57ndCFE0pNBY.png',
    cardImage: '/images/95oFgmJhGUmueUW57ndCFE0pNBY.png',
    galleryImages: ['/images/95oFgmJhGUmueUW57ndCFE0pNBY.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/OpsShYNmBQ6tq7N5rwHkddlrkhk.jpeg'],
    relatedSlugs: ['moniya', 'alabata', 'idera-farm-city']
  },
  {
    slug: 'alabata',
    name: 'The Providence - Alabata, Abeoukuta',
    displayName: 'The Providence - Alabata, Abeokuta',
    template: 'standard',
    status: 'Available',
    category: 'Land',
    tagline: 'Tucked Between Nature and Promise',
    location: 'Alabata, Abeokuta',
    shortLocation: 'Abeokuta, Ogun State.',
    titleDocument: 'C of O in View',
    headlinePrice: [0,1],
    priceUnit: 'Per 500 SQM',
    cardSummary:
      'The providence is here to make that your envisioned future a reality. Welcome to comfort, welcome to THE PROVIDENCE',
    cardHighlights: ['Abeokuta, Ogun State.', '100% Dry Land', 'Perimeter Fencing'],
    descriptionParagraphs: [
      'The future belongs to those with vision and foresight. This project seeks to create an estate in line with SDG goals 7 and 11. Imagine an estate, serene yet secure where you don’t have to deal with the daily combustion, the peace it brings. You and your family do not bother about any form of pollution whether noise, water or air pollution. We bring to you peace of mind and comfort.',
      'The providence is here to make that your envisioned future a reality. Welcome to comfort, welcome to THE PROVIDENCE'
    ],
    locationDescription: [
      "Abeokuta is a city located in southwestern Nigeria and the capital of Ogun State. Abeokuta's location is strategic, as it is situated close to Lagos, one of Nigeria's major economic hubs. Being in proximity to Lagos can bring potential economic benefits and growth opportunities to the city, making it an attractive location for investors. It is a potentially good choice for land investment."
    ],
    features: STANDARD_ESTATE_FEATURES,
    documents: STANDARD_PROVIDENCE_DOCS,
    paymentPlanGroups: [
      {
        label: 'IN SQUARE METERS',
        items: ['300 SQM — ₦800,000', '500 SQM — ₦1,500,000', '1000 SQM — ₦3,000,000'],
        initialDeposit: 'Initial Deposit of ₦300K'
      },
      {
        label: 'IN ACRES',
        items: ['300 SQM — ₦4,800,000', '500 SQM — ₦9,000,000', '1000 SQM — ₦18,000,000'],
        initialDeposit: 'Initial Deposit of ₦1M'
      }
    ],
    heroImage: '/images/7ELlBAYBhgoR8q934aNaAmIOVaI.png',
    cardImage: '/images/7ELlBAYBhgoR8q934aNaAmIOVaI.png',
    galleryImages: ['/images/7ELlBAYBhgoR8q934aNaAmIOVaI.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/S9grLRzX6K5g1RDW7Zlp6ID1eyg.jpeg'],
    relatedSlugs: ['omu-epe', 'moniya', 'almond-garden']
  },
  {
    slug: 'vision-smart-city',
    name: 'Vision Smart City',
    displayName: 'Vision Smart City Phase 2',
    template: 'standard',
    status: 'Sold Out',
    category: 'Land',
    tagline: 'Rooted in Heritage , Designed for the Future!',
    location: 'Ido, Ibadan',
    shortLocation: 'Ido, Ibadan.',
    titleDocument: 'C of O',
    headlinePrice: [0,2],
    priceUnit: 'Per 600 SQM',
    cardSummary:
      'A project that aims to re-awaken the heritage and excellence that Ibadan is known for.',
    cardHighlights: ['Ido, Ibadan, Oyo State.', 'Available in Acres & Square Meters', 'Perimeter Fencing'],
    descriptionParagraphs: [
      'The Vision Smart City is a project that aims to re-awaken the heritage and excellence that Ibadan is known for. Forged in the quieter neighborhood of Ido away from the bustling corridors of Ojo, Challenge and Iwo road; Vision smart City is a pure bliss to behold. With less than 30mins travel time to Ibadan Train station, commuters and Business Owners journeying to Lagos have just signed pact with ease and comfortability with Vision Smart City.VSC is a succor to anchor all fears and uncertainties that the Lagos Real Estate market portrays and thus a viable investment opportunity. The Developer, EVC whom have sold out successful serviced plots in the past across states is set to set a new record with this lovely Project of Heritage and Technology.'
    ],
    locationDescription: [
      "Aside being one of the largest Cities in West Africa today, Ibadan boast of close proximity to Lagos. Its also a strategic masterpiece in the South Western region of the Country and also an easy gateway to the North through it's Ogbomosho border to Ilorin."
    ],
    features: STANDARD_ESTATE_FEATURES,
    documents: STANDARD_PROVIDENCE_DOCS,
    paymentPlanGroups: [
      {
        label: 'IN SQUARE METERS',
        items: ['300 SQM — ₦2,400,000', '450 SQM — ₦3,600,000', '600 SQM — ₦4,800,000'],
        initialDeposit: 'Initial Deposit of ₦500K'
      },
      {
        label: 'IN ACRES',
        items: ['300 SQM — ₦14,400,000', '450 SQM — ₦21,600,000', '600 SQM — ₦28,800,000'],
        initialDeposit: 'Initial Deposit of ₦2M'
      }
    ],
    heroImage: '/images/AONfpWfc0Kh6HV9vx9KFwgjydxg.png',
    cardImage: '/images/5eqGm69BuZHVq1GCk7XxuBW9Ig.png',
    galleryImages: ['/images/estates/vision/gate.jpg', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/KHwU499X9jvz1xFfrAuZiUftpc4.jpeg'],
    relatedSlugs: ['afonja-boulevard', 'eden-crest', 'broadway-residentials']
  },

  // ===================== TEMPLATE A: FEATURED / RICH ESTATES (5) =====================
  {
    slug: 'the-providence',
    name: 'The Providence',
    template: 'featured',
    status: 'Available',
    category: 'Land',
    tagline: 'Embodying the Future of Urban Living!',
    location: 'Lagos, Ibadan and Ogun State',
    shortLocation: 'Lagos, Ibadan and Ogun State',
    titleDocument: 'C of O in View',
    cardSummary:
      'The providence is here to make that your envisioned future a reality. Welcome to comfort, welcome to THE PROVIDENCE',
    cardHighlights: ['Lagos, Ibadan and Ogun State', '100% Dry Land', 'Perimeter Fencing'],
    descriptionParagraphs: [
      'Enjoy the Lagos Access Without the Stress',
      'The future belongs to those with vision and foresight. This project seeks to create an estate in line with SDG goals 7 and 11. Imagine an estate, serene yet secure where you don’t have to deal with the daily combustion, the peace it brings. You and your family do not bother about any form of pollution whether noise, water or air pollution. We bring to you peace of mind and comfort.',
      'The providence is here to make that your envisioned future a reality. Welcome to comfort, welcome to THE PROVIDENCE'
    ],
    locationDescription: ['Available across Moniya (Ibadan), Omu (Epe, Lagos), and Alabata (Abeokuta, Ogun State).'],
    features: STANDARD_ESTATE_FEATURES,
    documents: STANDARD_PROVIDENCE_DOCS,
    pricingTiers: [
      { size: '150SQM', price: 'N400K Initial Deposit', deposit: 'N100K Initial Deposit' },
      { size: '300SQM', price: 'N800K Outright Payment', deposit: 'N150K Initial Deposit' },
      { size: '500SQM', price: 'N1.5M Outright Payment', deposit: 'N200K Initial Deposit' }
    ],
    heroImage: '/images/sl5PcJHaYEnJk65qJjnFbJQPwhM.png',
    cardImage: '/images/A6SUnqTWpzbAJ0GJd3yYXhPpUM.png',
    galleryImages: ['/images/sl5PcJHaYEnJk65qJjnFbJQPwhM.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/FpbAiiHc6SRnQoorGDVdhhixGHc.jpeg', '/images/OpsShYNmBQ6tq7N5rwHkddlrkhk.jpeg', '/images/S9grLRzX6K5g1RDW7Zlp6ID1eyg.jpeg'],
    subEstateSlugs: ['moniya', 'omu-epe', 'alabata'],
    relatedSlugs: ['eden-crest', 'broadway-residentials', 'idera-farm-city'],
    hasMap: true,
    hasNewsletter: true
  },
  {
    slug: 'riyadh-golf-city',
    name: 'Riyadh Golf City',
    template: 'featured',
    status: 'Sold Out',
    category: 'Land',
    tagline: 'Explore a Symphony of Urbanity & Relaxation.',
    location: 'Asa Dam, Ilorin, Kwara State.',
    shortLocation: 'Asa-Dam, Ilorin.',
    titleDocument: 'Land Registration Number / C of O in View',
    cardSummary:
      'This new masterpiece of crafts and expertise stands tall as an embodiment of modernity intertwined with the pleasure and soothing ease that comes with the serenity that the calm waves of Asadam ocean has to offer',
    cardHighlights: ['Asa Dam, Ilorin, Kwara State.', 'Available in Square Meters Only.', 'Mini Golf Course'],
    descriptionParagraphs: [
      'Riyadh Golf City, born from the success of its Predecessor, Riyadh Tech City, this new masterpiece of crafts and expertise stands tall as an embodiment of modernity intertwined with the pleasure and soothing ease that comes with the serenity that the calm waves of Asadam ocean has to offer.',
      'Riyadh Tech City sold Out and its success has inspired Us to dream bigger and better. A Community where relaxation and fun are seen as bringing contemporary status to life. A home must be an abode for relaxation and productivity.',
      'Welcome to Riyadh Golf City, where elegance is infused in a never seen touch of ingenuity for the privileged few who understands luxury and urban landscape.'
    ],
    locationDescription: [
      'With governmental plans to build the Ilorin Smart City, the Afonja Boulevard is strategically located in Oke-Oyi, axis of Ilorin, the emerging business hub.',
      'Afonja Boulevard offers effortless access to the city’s major hubs. You get to experience work, play, relaxation and all you need.'
    ],
    features: ['Perimeter Fencing', 'Cornerpiece Allocation', 'Gated House'],
    pricingTiers: [
      { size: '300SQM', price: 'N3 Million Outright Payment', deposit: 'N500K Initial Deposit' },
      { size: '450SQM', price: 'N4.5 Million Outright Payment', deposit: 'N1 Million Initial Deposit' },
      { size: '600SQM', price: 'N6 Million Outright Payment', deposit: 'N1.5 Million Initial Deposit' }
    ],
    heroImage: '/images/cYaWvddfaKJoHAnZNEXZL1RIPwE.png',
    cardImage: '/images/cYaWvddfaKJoHAnZNEXZL1RIPwE.png',
    galleryImages: ['/images/cYaWvddfaKJoHAnZNEXZL1RIPwE.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/v6e2QGOukcBK33svqHyfV3yYQ8.jpeg'],
    relatedSlugs: ['eden-crest', 'broadway-residentials', 'idera-farm-city'],
    hasMap: true,
    hasNewsletter: true
  },
  {
    slug: 'almond-garden',
    name: 'Almond Garden',
    displayName: 'Almond Gardens',
    template: 'featured',
    status: 'Sold Out',
    category: 'Land',
    tagline: 'Affordability Has a New Name!',
    location: 'Malete, Kwara State.',
    shortLocation: 'Malete, Kwara State.',
    titleDocument: 'Registered Survey',
    cardSummary:
      'The land is located in a serene neighborhood, and has everything you need to accommodate a large group.',
    cardHighlights: ['Malete, Kwara State.', 'Gate Housing', 'Perimeter Fencing'],
    descriptionParagraphs: [
      'With ever rising population of the Malete Community and urgent need to close the housing deficit of the area, Almond Gardens have proven to be a wise move for investors.'
    ],
    locationDescription: [
      'Situated in a rapidly booming neighborhood of Host Community of Kwara State University Malete, ALMOND GARDENS is carefully crafted Estate to mix Affordability with Class. It is a project that aims to bring lifelong Fulfillment to its subscribers without breaking the Bank.'
    ],
    features: ['Perimeter Fencing', 'Cornerpiece Allocation', 'Gated House'],
    pricingTiers: [
      { size: '150SQM', price: 'N500K Outright Payment', deposit: 'N100K Initial Deposit' },
      { size: '300SQM', price: 'N1 Million Outright Payment', deposit: 'N200K Initial Deposit' },
      { size: '500SQM', price: 'N1.5 Million Outright Payment', deposit: 'N250K Initial Deposit' }
    ],
    heroImage: '/images/rxcjacbPYTvNuqhWwirONVZJQZk.jpg',
    cardImage: '/images/3567dUTcokeWcTEEk7jZzt4zaE.png',
    galleryImages: ['/images/3567dUTcokeWcTEEk7jZzt4zaE.png', '/images/rxcjacbPYTvNuqhWwirONVZJQZk.jpg', '/images/v5zzfDLItaj4gx4tVGVG2oO5Pg4.jpeg'],
    relatedSlugs: ['riyadh-golf-city', 'afonja-boulevard', 'vision-smart-city'],
    hasMap: true,
    hasNewsletter: true
  },
  {
    slug: 'riyadh-tech-city',
    name: 'Riyadh Tech City',
    template: 'featured',
    status: 'Sold Out',
    category: 'Land',
    tagline: '1st Smart City in Ilorin',
    location: 'Asa-Dam, Ilorin, Kwara State.',
    shortLocation: 'Asa-Dam, Ilorin.',
    titleDocument: 'Land Registration Number',
    cardSummary:
      'Situated in a rapidly booming neighborhood of Asa-dam in the Heartbeat of Kwara State Capital, Ilorin.',
    cardHighlights: ['Asa-Dam, Ilorin.', 'Smart Residential & Business Hub', 'Perimeter Fencing'],
    descriptionParagraphs: [
      'Asa-Dam is a known neighborhood for the wealthy and powerful in llorin of Kwara State. Owning a property here affords you that luxury to be friends to the people that matter. This will in turn give you both freedom of access and exponential returns on investments as foreigners and investors alike both see here as a viable destination to live and invest hard earned fortunes.'
    ],
    locationDescription: [
      'Situated in a rapidly booming neighborhood of Asa-dam in the Heartbeat of Kwara State Capital, Ilorin. RIYADH Tech City is a smart Residential and business friendly establishment powered by EVC. It is a project that aims to bring lifelong Fulfillment to its subscribers.'
    ],
    features: ['Perimeter Fencing', 'Cornerpiece Allocation', 'Gated House'],
    pricingTiers: [
      { size: '300SQM', price: 'N1.5 Million Outright Payment', deposit: 'N300K Initial Deposit' },
      { size: '450SQM', price: 'N2.250 Million Outright Payment', deposit: 'N500K Initial Deposit' },
      { size: '600SQM', price: 'N3 Million Outright Payment', deposit: 'N1 Million Initial Deposit' }
    ],
    heroImage: '/images/qxr5RlG86cBxRuuHc2cOwQ9z5E.png',
    cardImage: '/images/MCM2PlCECWPqCN3voEfgTzmVwc.png',
    galleryImages: ['/images/qxr5RlG86cBxRuuHc2cOwQ9z5E.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/AZCkl4klEZXeCDWrjQlMBSGw.jpeg'],
    relatedSlugs: ['riyadh-golf-city', 'vision-smart-city', 'afonja-boulevard'],
    hasMap: true,
    hasNewsletter: true
  },
  {
    slug: 'the-castle',
    name: 'The Castle',
    template: 'featured',
    status: 'Sold Out',
    category: 'Land',
    tagline: 'Welcome to a Redefined Living Experience.',
    location: 'Malete, Moro LG, Kwara State.',
    shortLocation: 'Malete, Kwara State.',
    titleDocument: 'Registered Survey',
    cardSummary:
      'Experience the Opulent & Lifestyle of a Castle. The Castle is the proposed site that will house one of the foremost carefully planned Estate in Malete.',
    cardHighlights: ['Malete, Kwara State.', 'Registered Survey', 'Gated House'],
    descriptionParagraphs: [
      'Experience the Opulent & Lifestyle of a Castle. The Castle is the proposed site that will house one of the foremost carefully planned Estate in Malete.'
    ],
    locationDescription: [
      'Host community of Kwara State University, Moro LG, Kwara State. A less than 30mins drive from the state Capital, Ilorin, Kwara State.'
    ],
    features: ['Perimeter Fencing', 'Cornerpiece Allocation', 'Gated House'],
    pricingTiers: [
      { size: '450SQM', price: 'N800K Outright Payment', deposit: 'N200K Initial Deposit' }
    ],
    heroImage: '/images/Tb6tgPkGuF2MzuTVITysXm8.png',
    cardImage: '/images/k2OwjUBlB76NyQVxznLcm7dwg0.png',
    galleryImages: ['/images/Tb6tgPkGuF2MzuTVITysXm8.png', '/images/P4ndptReiYenfDbbkHTUf9Mt4.jpeg', '/images/WDafiueZMfQul9ybUGa6uNLibHA.jpeg'],
    relatedSlugs: ['riyadh-golf-city', 'vision-smart-city', 'afonja-boulevard'],
    hasMap: true,
    hasNewsletter: true
  }
];

const asNaira = (line: string) => {
  const [, digits = '', million] = line.match(/₦([\d,.]+)( Million)?/) ?? [];
  return `₦${(Number(digits.replace(/,/g, '')) * (million ? 1_000_000 : 1)).toLocaleString('en-NG')}`;
};

for (const property of PROPERTIES) {
  const [group, item] = property.headlinePrice ?? [];
  if (group !== undefined && item !== undefined) {
    property.priceHighlight = asNaira(property.paymentPlanGroups![group]!.items[item]!);
  }
}

export const PROPERTY_BY_SLUG: Record<string, EstateProperty> = Object.fromEntries(
  PROPERTIES.map((p) => [p.slug, p])
);

/** Lookup for pages that show one estate. Fails the build on a bad slug. */
export function estate(slug: string): EstateProperty {
  const found = PROPERTY_BY_SLUG[slug];
  if (!found) throw new Error(`Unknown estate: ${slug}`);
  return found;
}

export const trimDot = (text: string) => text.replace(/\.$/, '');
export const afterLabel = (text: string) => text.slice(text.indexOf(':') + 1);

/** The amount in a "size — amount" plan line. */
export const planAmount = (slug: string, group: number, item: number) =>
  estate(slug).paymentPlanGroups![group]!.items[item]!.split('— ')[1]!;

const TIER_KIND = / (Initial Deposit|Outright Payment)$/;
const tierText = (slug: string, tier: number, field: 'price' | 'deposit') => estate(slug).pricingTiers![tier]![field]!;
export const tierAmount = (slug: string, tier: number, field: 'price' | 'deposit') => tierText(slug, tier, field).replace(TIER_KIND, '');
export const tierKind = (slug: string, tier: number, field: 'price' | 'deposit') => tierText(slug, tier, field).match(TIER_KIND)![1]!;

export function getPropertyBySlug(slug: string): EstateProperty | undefined {
  return PROPERTY_BY_SLUG[slug];
}

export function getPropertiesBySlugs(slugs: readonly string[]): EstateProperty[] {
  return slugs
    .map((s) => PROPERTY_BY_SLUG[s])
    .filter((p): p is EstateProperty => Boolean(p));
}

export function galleryOf(slug: string): string[] {
  return PROPERTY_BY_SLUG[slug]?.galleryImages ?? [];
}
