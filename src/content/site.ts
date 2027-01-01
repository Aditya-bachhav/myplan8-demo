import ghg from '../assets/ghg.webp'
import gri from '../assets/gri.webp'
import ifrs from '../assets/ifrs.webp'
import pcaf from '../assets/pcaf.webp'

const official = (route: string) => 'https://myplan8.earth/' + route + '/'

export const links = {
  banking: official('solutions/banks-regulators'),
  enterprise: official('solutions/businesses'),
  people: official('solutions/individuals'),
  risk: official('climate-risk'),
  accounting: official('carbon-accounting'),
  finance: official('climate-finance'),
  reporting: official('vsme-platform'),
  carbon: official('carbon-iq'),
  score: official('green-business-score'),
  about: official('why-myplan8'),
  products: official('innovations'),
  stories: official('stories'),
  demo: official('get-a-demo'),
  faq: official('faqs'),
  privacy: official('privacy-policy'),
  terms: official('terms-of-use'),
  linkedin: 'https://in.linkedin.com/company/myplan8-earth',
  yono: 'https://www.linkedin.com/posts/myplan8-earth_bank-smart-grow-sustainably-activity-7484597285721477120-ti65',
  email: 'mailto:info@myplan8.earth',
}

export const menus = [
  { title: 'Solutions', items: [
    ['All solutions', '#solutions'],
    ['Banks and financial institutions', '#banking'],
    ['Enterprises', '#enterprises'],
    ['Regulators', '#regulators'],
    ['Individuals', '#individuals'],
  ] },
  { title: 'Technology', items: [
    ['Platform capabilities', '#capabilities'],
    ['Product overview', '#technology'],
    ['Integration and data', '#trust'],
    ['Carbon iQ', links.carbon],
    ['Green Business Score', links.score],
  ] },
  { title: 'Resources', items: [
    ['SBI YONO deployment', '#impact'],
    ['Emissions ledger', '#ledger'],
    ['Stories', links.stories],
    ['FAQs', links.faq],
  ] },
  { title: 'Company', items: [
    ['About Myplan8', links.about],
    ['Innovations', links.products],
    ['Contact', '#contact'],
    ['LinkedIn', links.linkedin],
  ] },
] as const

export const photos = [
  { file: 'trade', topic: 'Maritime trade', location: 'San Francisco, USA',
    alt: 'An aerial view of a container ship and its white wake off San Francisco.' },
  { file: 'wind', topic: 'Offshore wind', location: 'Rampion, UK',
    alt: 'Turbines stretching across the sea at Rampion Offshore Wind Farm in the UK.' },
  { file: 'port', topic: 'Port infrastructure', location: 'Seattle, USA',
    alt: 'Container cranes and cargo terminals along the Seattle waterfront.' },
]

export const frameworks = [
  { name: 'GHG Protocol', logo: ghg, id: 'ghg', height: 134 },
  { name: 'IFRS Sustainability', logo: ifrs, id: 'ifrs', height: 222 },
  { name: 'GRI Standards', logo: gri, id: 'gri', height: 206 },
  { name: 'Partnership for Carbon Accounting Financials', logo: pcaf, id: 'pcaf', height: 91 },
]

export const capabilities = [
  { title: 'Measure emissions', url: links.accounting,
    copy: 'Use fuel records, electricity bills and supplier invoices to calculate direct emissions, purchased energy emissions and selected Scope 3 categories.' },
  { title: 'Assess climate risk', url: links.risk,
    copy: 'Identify borrowers and assets exposed to flooding or heat, then test how changes in policy and technology could affect the portfolio.' },
  { title: 'Support regulatory reporting', url: links.banking,
    copy: 'Prepare disclosures for IFRS S1 and S2, CSRD and India’s BRSR using the same underlying records.' },
  { title: 'Enable sustainable finance', url: links.finance,
    copy: 'Compare loan applications with your green lending criteria and track how borrowers use the funds.' },
]

export const audiences = [
  { id: 'banking', title: 'Banks and financial institutions', url: links.banking,
    copy: 'Use borrower scores and portfolio analysis to inform credit reviews. Give customers a view of their footprint inside your banking app.' },
  { id: 'enterprises', title: 'Enterprises', url: links.enterprise,
    copy: 'Bring operational and supplier emissions together. Share the Green Business Score with lenders and procurement teams.' },
  { id: 'regulators', title: 'Regulators', url: links.risk,
    copy: 'Compare exposure across sectors and regions using consistent climate scenarios and traceable data.' },
  { id: 'individuals', title: 'Individuals', url: links.people,
    copy: 'See how everyday purchases affect your footprint and track changes with the Green People Score.' },
]

export const requirements = [
  { title: 'Integration and deployment',
    copy: 'Connect existing banking systems through signed API requests. Myplan8 offers cloud, private cloud and on-premises deployment. The institution retains credit and approval decisions.' },
  { title: 'Data handling',
    copy: 'Myplan8 describes encrypted storage and access controls. Its banking API returns an audit identifier alongside each borrower score so teams can reference the assessment later.' },
  { title: 'Calculation methods',
    copy: 'Carbon iQ matches activity records with emissions factors. Green Compass links the calculation to its source data and methodology. Green Navigator highlights where reductions are possible.' },
  { title: 'Reporting and review',
    copy: 'Teams can map the same emissions records to different disclosure formats. Supporting records stay linked to the figures, so reviewers can trace each calculation back to its inputs.' },
]

// Published example entries from Myplan8's carbon accounting page, in tonnes of CO₂ equivalent.
export const entries = [
  { scope: 1, activity: 'Diesel · Plant A', record: 'Invoice', value: 412.0 },
  { scope: 2, activity: 'Grid electricity', record: 'Utility bill', value: 287.6 },
  { scope: 3, activity: 'Steel procurement', record: 'Purchase order', value: 1108.4 },
  { scope: 1, activity: 'Refrigerants', record: 'Logbook', value: 18.9 },
]

export const stats = [
  { value: '80M+', label: 'Transactions evaluated' },
  { value: '200,000', label: 'kg CO₂e calculated' },
]
