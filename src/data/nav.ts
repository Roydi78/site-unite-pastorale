export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const nav: NavItem[] = [
  { label: 'Accueil', href: '/' },
  {
    label: "L'unité",
    href: '/unite/',
    children: [
      { label: 'Archidiocèse', href: '/unite/archidiocese/' },
      { label: 'Saint Jean-Paul II', href: '/unite/saint-jean-paul-ii/' },
      { label: 'Catéchèse', href: '/unite/catechese/' },
      { label: 'Le personnel', href: '/unite/personnel/' },
      { label: 'Bénévoles responsables des comités et services', href: '/unite/benevoles/' },
      { label: 'Lampions', href: '/unite/lampions/' },
    ],
  },
  { label: 'Nos paroisses', href: '/paroisses/' },
  {
    label: 'Célébrations',
    href: '/celebrations/horaire-des-messes/',
    children: [
      { label: 'Horaire des messes', href: '/celebrations/horaire-des-messes/' },
      { label: 'Funérailles', href: '/celebrations/funerailles/' },
      { label: 'Adoration du Saint Sacrement', href: '/celebrations/adoration/' },
      { label: 'Intentions de messe et lampe du sanctuaire', href: '/celebrations/intentions-de-messe/' },
    ],
  },
  { label: 'Évènements', href: '/evenements/' },
  {
    label: 'Sacrements',
    href: '/sacrements/bapteme/',
    children: [
      { label: 'Baptême', href: '/sacrements/bapteme/' },
      { label: 'Confirmation', href: '/sacrements/confirmation/' },
      { label: 'Première communion', href: '/sacrements/premiere-communion/' },
      { label: 'Mariage', href: '/sacrements/mariage/' },
      { label: 'Réconciliation', href: '/sacrements/reconciliation/' },
      { label: 'Onction des malades', href: '/sacrements/onction-des-malades/' },
      { label: 'Ordre', href: '/sacrements/ordre/' },
    ],
  },
  { label: 'Bulletins', href: '/bulletins/' },
  {
    label: 'Donner',
    href: '/donner/dons/',
    children: [
      { label: 'Bénévolat', href: '/donner/benevolat/' },
      { label: 'Dons', href: '/donner/dons/' },
      { label: 'Prévoir un don dans votre testament', href: '/donner/don-testamentaire/' },
    ],
  },
  { label: 'Contact', href: '/contact/' },
];
