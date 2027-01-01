import { links } from './site'

type Item = readonly [string, string]
type Group = { title: string, items: Item[] }
type Menu = {
  title: string
  intro: string
  primary: Item
  groups: [Group, Group]
  feature: { file: string, label: string, title: string, url: string }
}

export const megaMenus: Menu[] = [
  {
    title: 'Solutions',
    intro: 'Explore how climate data informs financial decisions.',
    primary: ['All solutions', '#solutions'],
    groups: [
      { title: 'By audience', items: [
        ['Banks and financial institutions', '#banking'], ['Enterprises', '#enterprises'],
        ['Regulators', '#regulators'], ['Individuals', '#individuals'],
      ] },
      { title: 'By use case', items: [
        ['Carbon accounting', links.accounting], ['Climate risk', links.risk],
        ['Sustainable finance', links.finance], ['Business reporting', links.reporting],
      ] },
    ],
    feature: { file: 'london-480', label: 'Banking', title: 'Green Score inside SBI YONO', url: '#impact' },
  },
  {
    title: 'Technology',
    intro: 'Put emissions data to work in your existing systems.',
    primary: ['Platform overview', '#technology'],
    groups: [
      { title: 'Platform', items: [
        ['Core capabilities', '#capabilities'], ['Sample ledger', '#ledger'],
        ['Integration and data', '#trust'], ['Reporting methods', '#methodology'],
      ] },
      { title: 'Products', items: [
        ['Carbon iQ', links.carbon], ['Green Business Score', links.score],
        ['Green People Score', 'https://myplan8.earth/green-people-score/'],
        ['All innovations', links.products],
      ] },
    ],
    feature: { file: 'trade-small-640', label: 'Carbon iQ', title: 'From invoice to emissions estimate', url: '#ledger' },
  },
  {
    title: 'Resources',
    intro: 'See how financial institutions use climate data.',
    primary: ['Explore stories', links.stories],
    groups: [
      { title: 'Field notes', items: [
        ['SBI YONO deployment', '#impact'], ['Sample emissions report', '#ledger'],
        ['Stories and insights', links.stories],
      ] },
      { title: 'Guides', items: [
        ['The three emissions scopes', links.accounting], ['Climate risk modelling', links.risk],
        ['Frequently asked questions', links.faq],
      ] },
    ],
    feature: { file: 'wind-small-640', label: 'Finance', title: 'A guide to climate finance', url: links.finance },
  },
  {
    title: 'Company',
    intro: 'Meet the people behind Myplan8.',
    primary: ['About Myplan8', links.about],
    groups: [
      { title: 'Myplan8', items: [
        ['Our innovations', links.products], ['News and stories', links.stories],
        ['Technology and trust', '#trust'],
      ] },
      { title: 'Get in touch', items: [
        ['Request a demo', links.demo], ['Contact information', '#contact'],
        ['LinkedIn', links.linkedin],
      ] },
    ],
    feature: { file: 'port-small-640', label: 'Enterprise', title: 'Climate reporting for businesses', url: links.enterprise },
  },
]
