import { estate } from './properties';
export interface Article {
  slug: string;
  title: string;
  summary: string;
  topic: 'Titles' | 'Buying' | 'Places' | 'Money';
  image: string;
  minutes: number;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
}

/** Guides written for buyers. General information only, not legal or financial advice. */
/** Read from the Capital Gardens price list, so the example follows any price change. */
function workedExample() {
  const listed = Number(estate('capital-gardens').paymentPlanGroups![0]!.items[0]!.split('₦')[1]!.replace(/,/g, ''));
  const naira = (value: number) => `₦${Math.round(value).toLocaleString('en-NG')}`;
  const deposit = listed * 0.3;
  return `A 300 square metre plot at Capital Gardens is listed at ${naira(listed)}. On the plan, the 30% deposit is ${naira(deposit)} and the balance of ${naira(listed - deposit)} is paid over three months. Prices are as at December 2026 and subject to confirmation.`;
}

export const ARTICLES: Article[] = [
  {
    slug: 'land-title-documents',
    title: 'C of O, R of O, survey: what your land title really says',
    summary: 'Five phrases appear on almost every land listing in Nigeria. They are not equal, and the difference matters before you pay.',
    topic: 'Titles',
    image: '/images/estates/capital-gardens/plots.jpg',
    minutes: 4,
    sections: [
      {
        heading: 'Start with who holds the land',
        paragraphs: [
          'Under the Land Use Act of 1978, urban land in each state is held in trust by the Governor, and land in the Federal Capital Territory is vested in the Federal Government. What a buyer receives is a right to occupy and use land, for a term, on conditions.',
          'So the useful question is not only “who is selling?” but “what right do they hold, and who granted it?”'
        ]
      },
      {
        heading: 'What the common phrases mean',
        paragraphs: ['Read each listing against this list.'],
        list: [
          'Certificate of Occupancy: a certificate evidencing a statutory right of occupancy.',
          'C of O in view: not yet issued. Ask for proof of the application and its stage.',
          'Right of Occupancy: a grant of the right, usually before a certificate is prepared.',
          'Registered survey: identifies the land and its boundaries, but is not proof of ownership on its own.',
          'Deed of assignment: transfers the seller’s interest to you; it should be registered, with the required consent.'
        ]
      },
      {
        heading: 'A special word on Area Council titles in the FCT',
        paragraphs: [
          'In Abuja, the power to allocate land sits with the Minister of the Federal Capital Territory. Courts have questioned grants made by Area Councils alone, and holders have been asked to regularise them.',
          'If you are offered an Area Council Right of Occupancy, ask whether it has been submitted or regularised through the Abuja Geographic Information Systems (AGIS), and have a lawyer confirm the position before you pay.'
        ]
      }
    ]
  },
  {
    slug: 'inspect-before-you-pay',
    title: 'The site visit: nine things to check before you pay for land',
    summary: 'A good inspection takes an hour and can save you years. Take this list with you.',
    topic: 'Buying',
    image: '/images/estates/capital-gardens/roads.jpg',
    minutes: 3,
    sections: [
      { heading: 'Before you go', paragraphs: ['Ask for the estate layout, the title document and the plot number, so you can compare them with what you see.'] },
      {
        heading: 'On the ground',
        paragraphs: ['Walk, look and ask.'],
        list: [
          'Is the plot you are shown the plot on your paper?',
          'How do you reach it, in the dry season and in the rains?',
          'Does water stand anywhere, or are there signs that it has?',
          'Where are the nearest power lines and water sources?',
          'Is anyone farming or building on it?',
          'Are the boundaries marked with beacons?',
          'What has actually been built, and what is only planned?',
          'What do neighbours say about the area?',
          'What fees are payable besides the price of the land?'
        ]
      },
      { heading: 'Afterwards', paragraphs: ['Write down the coordinates and photographs, then have the title checked independently before any money moves.'] }
    ]
  },
  {
    slug: 'buying-land-from-abroad',
    title: 'Buying from abroad: how to own land at home without being there',
    summary: 'Distance is manageable when every step leaves a record.',
    topic: 'Buying',
    image: '/images/estates/capital-gardens/gate-house.jpg',
    minutes: 3,
    sections: [
      { heading: 'Choose your eyes on the ground', paragraphs: ['Pick one person who will inspect for you and owes the seller nothing: a lawyer, a surveyor or a relative you trust with a checklist. Ask for a live video from the plot, showing the road in.'] },
      {
        heading: 'Keep a paper trail',
        paragraphs: ['Do these every time.'],
        list: [
          'Pay only into an account in the company’s name.',
          'Get a receipt that names the estate, plot size and amount.',
          'Keep the payment plan and its dates in writing.',
          'If someone will sign for you, have a lawyer prepare a limited power of attorney.'
        ]
      },
      { heading: 'Be wary of hurry', paragraphs: ['A real opportunity can survive the two days it takes to verify a document. Pressure to send money today is a reason to stop.'] }
    ]
  },
  {
    slug: 'kuje-and-idu',
    title: 'Kuje and Idu: two ways into Abuja',
    summary: 'One offers room to build at your pace. The other sits by a rail station and an industrial district.',
    topic: 'Places',
    image: '/images/estates/grandville/station.jpg',
    minutes: 3,
    sections: [
      { heading: 'Kuje', paragraphs: ['Kuje is one of the six Area Councils of the FCT, south-west of the city centre. Its open land and growing residential districts suit buyers who want a plot to build on over time. Capital Gardens is planned here, with plots of 300, 450 and 600 square metres.'] },
      { heading: 'Idu', paragraphs: ['Idu is known for its industrial district and for the station on the Abuja-Kaduna rail line. Grandville Estate is here, with semi-detached and fully detached options, in collaboration with the National Gallery of Art.'] },
      { heading: 'Choosing between them', paragraphs: ['Ask how often you will travel into the city and from where, when you intend to build, and what you can pay now. Then visit both at the time of day you would be commuting.'] }
    ]
  },
  {
    slug: 'outright-or-instalment',
    title: 'Outright or instalment? Work out the real cost first',
    summary: 'Paying all at once is only a good idea if it does not leave you stretched.',
    topic: 'Money',
    image: '/images/estates/grandville/semi.jpg',
    minutes: 2,
    sections: [
      { heading: 'A worked example', paragraphs: [workedExample()] },
      {
        heading: 'Before you choose',
        paragraphs: ['Answer these honestly.'],
        list: [
          'Will you still have an emergency fund after paying outright?',
          'Is your income steady enough for every instalment date?',
          'What happens under the agreement if you pay late?',
          'Have you budgeted for survey, documentation and development fees?'
        ]
      }
    ]
  }
];

export const getArticle = (slug: string) => ARTICLES.find((article) => article.slug === slug);
