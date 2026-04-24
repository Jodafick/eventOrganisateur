import { EVENTFLOW } from './event'

export const ORGANIZER = {
  user: {
    name: 'Rachel K.',
    role: 'Direction générale',
    initials: 'RK',
    email: 'rachel@eventflow.africa',
  },
  kpis: {
    tickets: 1248,
    checkins: 612,
    revenue: 38_420_000,
    conversion: 4.6,
    capacity: 1500,
  },
  sparkTickets: [120, 180, 240, 310, 290, 360, 420, 510, 560, 630, 720, 820, 910, 1020, 1248],
  sparkCheckins: [0, 0, 0, 0, 0, 0, 0, 60, 140, 230, 320, 410, 520, 590, 612],
  funnel: [
    { label: 'Vitrine', value: 27200 },
    { label: 'Fiche événement', value: 9420 },
    { label: 'Ajout panier', value: 2110 },
    { label: 'Checkout', value: 1532 },
    { label: 'Achat', value: 1248 },
  ],
  traffic: [
    { source: 'Direct', value: 38 },
    { source: 'Social', value: 27 },
    { source: 'Presse', value: 14 },
    { source: 'Newsletter', value: 11 },
    { source: 'Partenaires', value: 10 },
  ],
  activity: [
    { when: 'il y a 2 min', who: 'Aïcha K.', what: 'a acheté un pass Pro', tone: 'success' },
    { when: 'il y a 8 min', who: 'Système', what: '5 préinscriptions reçues via email', tone: 'info' },
    { when: 'il y a 22 min', who: 'Koffi D.', what: 'check-in validé', tone: 'success' },
    { when: 'il y a 45 min', who: 'Yao T.', what: 'a créé une page "Stand sponsors"', tone: 'info' },
    { when: 'il y a 1 h', who: 'Système', what: 'Capacité EventFlow Abidjan 2026 à 83%', tone: 'warn' },
    { when: 'il y a 2 h', who: 'Marine T.', what: 'a publié le programme Jour 2', tone: 'info' },
  ],
  alerts: [
    { level: 'warn', title: 'Capacité proche', desc: 'EventFlow Abidjan 2026 atteint 83% de sa capacité (Pro).' },
    { level: 'info', title: 'Check-in prêt', desc: 'Mode plein écran activable. 14 scanners connectés.' },
    { level: 'danger', title: 'Preuve de paiement manquante', desc: '3 commandes en attente de validation depuis > 24h.' },
  ],
  tickets: [
    { id: 'pass-starter', eventId: 'abj-2026', name: 'Starter', price: 45000, sold: 520, quota: 700, status: 'En vente' },
    { id: 'pass-pro', eventId: 'abj-2026', name: 'Pro', price: 120000, sold: 612, quota: 650, status: 'En vente' },
    { id: 'pass-vip', eventId: 'abj-2026', name: 'VIP', price: 350000, sold: 116, quota: 150, status: 'En vente' },
    { id: 'pass-invite', eventId: 'abj-2026', name: 'Invitation', price: 0, sold: 42, quota: 120, status: 'Invité' },
    { id: 'summit-gold', eventId: 'africa-summit', name: 'Gold Pass', price: 250000, sold: 0, quota: 300, status: 'Brouillon' },
  ],
  orders: [
    { id: 'EF-504821', buyer: 'Aïcha K.', email: 'aicha@example.com', event: 'EventFlow Abidjan 2026', pass: 'Pro', method: 'Wave', total: 120000, status: 'Payé', at: '2026-04-24 10:42' },
    { id: 'EF-504820', buyer: 'Marc O.', email: 'marc@example.com', event: 'EventFlow Abidjan 2026', pass: 'Pro', method: 'Orange Money', total: 120000, status: 'Payé', at: '2026-04-24 10:18' },
    { id: 'EF-504819', buyer: 'Koffi D.', email: 'koffi@example.com', event: 'EventFlow Abidjan 2026', pass: 'VIP', method: 'Carte', total: 350000, status: 'Payé', at: '2026-04-24 09:55' },
    { id: 'EF-504818', buyer: 'Fatou S.', email: 'fatou@example.com', event: 'EventFlow Abidjan 2026', pass: 'Starter', method: 'MTN MoMo', total: 45000, status: 'En attente', at: '2026-04-24 09:12' },
    { id: 'EF-504817', buyer: 'Leïla B.', email: 'leila@example.com', event: 'EventFlow Abidjan 2026', pass: 'Pro', method: 'Wave', total: 120000, status: 'Payé', at: '2026-04-23 22:04' },
    { id: 'EF-504816', buyer: 'Yao T.', email: 'yao@example.com', event: 'EventFlow Abidjan 2026', pass: 'VIP', method: 'Carte', total: 350000, status: 'Remboursé', at: '2026-04-23 18:31' },
  ],
  staff: [
    { id: 's-1', name: 'Rachel K.', email: 'rachel@eventflow.africa', role: 'Owner', scope: 'Tous événements', status: 'Active' },
    { id: 's-2', name: 'Aboubacar D.', email: 'abou@eventflow.africa', role: 'Admin', scope: 'Production', status: 'Active' },
    { id: 's-3', name: 'Marine T.', email: 'marine@eventflow.africa', role: 'Editor', scope: 'Programmation', status: 'Active' },
    { id: 's-4', name: 'Jean-Luc M.', email: 'jl@eventflow.africa', role: 'Editor', scope: 'Partenariats', status: 'Active' },
    { id: 's-5', name: 'Issa B.', email: 'issa@eventflow.africa', role: 'Scanner', scope: 'Check-in', status: 'Invité' },
    { id: 's-6', name: 'Nina P.', email: 'nina@eventflow.africa', role: 'Viewer', scope: 'Analytics', status: 'Suspendu' },
  ],
  staffRoles: ['Owner', 'Admin', 'Editor', 'Scanner', 'Viewer'],
  sponsors: [
    { id: 'sp-orange', name: 'Orange', tier: 'Platinum', contact: 'partners@orange.ci', amount: 45_000_000, status: 'Signé' },
    { id: 'sp-mtn', name: 'MTN', tier: 'Platinum', contact: 'sponsors@mtn.ci', amount: 42_000_000, status: 'Signé' },
    { id: 'sp-wave', name: 'Wave', tier: 'Gold', contact: 'grow@wave.com', amount: 18_000_000, status: 'En négo' },
    { id: 'sp-ecobank', name: 'Ecobank', tier: 'Gold', contact: 'events@ecobank.com', amount: 16_000_000, status: 'Signé' },
    { id: 'sp-sg', name: 'Société Générale', tier: 'Silver', contact: 'partenariats@sg.ci', amount: 8_000_000, status: 'Brouillon' },
    { id: 'sp-canal', name: 'Canal+', tier: 'Silver', contact: 'partenariats@canalplus.ci', amount: 7_000_000, status: 'Signé' },
    { id: 'sp-cfao', name: 'CFAO', tier: 'Silver', contact: 'sponsors@cfao.com', amount: 6_500_000, status: 'En négo' },
    { id: 'sp-rti', name: 'RTI', tier: 'Média', contact: 'contact@rti.ci', amount: 0, status: 'Signé' },
  ],
  sponsorTiers: ['Tous', 'Platinum', 'Gold', 'Silver', 'Média'],
  contents: [
    { id: 'c-1', title: 'Annonce line-up Jour 1', type: 'Article', author: 'Marine T.', status: 'Publié', updated: '2026-04-22' },
    { id: 'c-2', title: 'Stand sponsors — guide pratique', type: 'Page', author: 'Yao T.', status: 'Publié', updated: '2026-04-20' },
    { id: 'c-3', title: 'Interview Nadia Keïta', type: 'Article', author: 'Marine T.', status: 'Brouillon', updated: '2026-04-19' },
    { id: 'c-4', title: 'Vidéo aftermovie 2025', type: 'Média', author: 'Aboubacar D.', status: 'Publié', updated: '2026-04-15' },
    { id: 'c-5', title: 'FAQ billetterie', type: 'Page', author: 'Rachel K.', status: 'En revue', updated: '2026-04-12' },
    { id: 'c-6', title: 'Partenariat Canal+', type: 'Article', author: 'Jean-Luc M.', status: 'Publié', updated: '2026-04-10' },
  ],
  contentStatuses: ['Tous', 'Publié', 'Brouillon', 'En revue'],
}

export function getEventsWithKpi() {
  return EVENTFLOW.events
}

export function fmtCurrency(n) {
  if (n === 0) return '—'
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(n)
}

export function fmtNumber(n) {
  return new Intl.NumberFormat('fr-FR').format(n)
}
