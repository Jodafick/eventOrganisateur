export const EVENTFLOW = {
  brand: {
    name: 'EventFlow',
    tagline: 'Festival tech & culture — expérience premium.',
    email: 'hello@eventflow.africa',
    phone: '+225 07 00 00 00 00',
    address: 'Abidjan Plateau, Côte d’Ivoire',
    organizer: 'Groupe Prestige',
  },
  featuredEventId: 'abj-2026',
  categories: ['Tous', 'Tech', 'Culture', 'Business', 'Musique'],
  events: [
    {
      id: 'abj-2026',
      title: 'EventFlow Abidjan 2026',
      category: 'Tech',
      date: '2026-11-14',
      endDate: '2026-11-16',
      venue: 'Sofitel Hôtel Ivoire',
      city: 'Abidjan',
      status: 'Publié',
      tags: ['Featured', 'Festival', 'Premium'],
      image:
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80',
      summary:
        '3 jours de conférences, concerts, ateliers et networking au cœur de la scène tech & culture d’Abidjan.',
      lineup: ['Tems', 'Asake', 'Angélique Kidjo', 'Wizkid', 'Fally Ipupa'],
      kpi: { tickets: 1248, checkins: 612, capacity: 1500 },
    },
    {
      id: 'africa-summit',
      title: 'Africa Creators Summit',
      category: 'Business',
      date: '2026-08-03',
      endDate: '2026-08-04',
      venue: 'Radisson Blu',
      city: 'Abidjan',
      status: 'Brouillon',
      tags: ['Conférence', 'Networking'],
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80',
      summary:
        'Le rendez-vous des créateurs, marques et médias africains: masterclass, panels, matchmaking.',
      lineup: ['Oulimata Sarr', 'Didier Drogba', 'Idris Elba', 'Yvonne Mburu'],
      kpi: { tickets: 0, checkins: 0, capacity: 800 },
    },
    {
      id: 'nuits-treichville',
      title: 'Nuits de Treichville',
      category: 'Musique',
      date: '2026-05-21',
      endDate: '2026-05-23',
      venue: 'Palais de la Culture',
      city: 'Abidjan',
      status: 'Publié',
      tags: ['Live', 'Afrobeats'],
      image:
        'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1600&q=80',
      summary:
        'Trois nuits de scène ouverte pour célébrer la nouvelle génération afrobeats et coupé-décalé.',
      lineup: ['Serge Beynaud', 'Roseline Layo', 'Didi B'],
      kpi: { tickets: 430, checkins: 0, capacity: 2500 },
    },
    {
      id: 'design-lab',
      title: 'Design Lab Abidjan',
      category: 'Culture',
      date: '2026-10-09',
      endDate: '2026-10-10',
      venue: 'Rotonde des Arts',
      city: 'Abidjan',
      status: 'Publié',
      tags: ['Atelier', 'Gratuit'],
      image:
        'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1600&q=80',
      summary:
        'Ateliers design system, UI kits et créativité appliquée pour les studios ouest-africains.',
      lineup: ['Studio Kéré', 'Agence Orkos', 'Bureau Pala'],
      kpi: { tickets: 180, checkins: 0, capacity: 220 },
    },
    {
      id: 'founders-night',
      title: 'Founders Night',
      category: 'Business',
      date: '2026-06-12',
      endDate: '2026-06-12',
      venue: 'Rooftop Cocody',
      city: 'Abidjan',
      status: 'Publié',
      tags: ['Networking', 'Invitation'],
      image:
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80',
      summary:
        'Une soirée privée pour les fondateurs, opérateurs et investisseurs de la tech ivoirienne.',
      lineup: ['Panel investisseurs', 'Fireside chats'],
      kpi: { tickets: 120, checkins: 0, capacity: 160 },
    },
    {
      id: 'code-africa',
      title: 'Code Africa',
      category: 'Tech',
      date: '2026-09-05',
      endDate: '2026-09-06',
      venue: 'Institut Français',
      city: 'Abidjan',
      status: 'Publié',
      tags: ['Dev', 'Hackathon'],
      image:
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1600&q=80',
      summary:
        'Hackathon & talks autour de l’IA, du web et des outils open-source pour l’Afrique.',
      lineup: ['Tracks IA', 'Tracks Web', 'Tracks Mobile'],
      kpi: { tickets: 640, checkins: 0, capacity: 900 },
    },
  ],
  pillars: [
    {
      title: 'Tech',
      desc: 'Talks, démos et hackathons autour de l’IA, du web et des outils open-source.',
    },
    {
      title: 'Culture',
      desc: 'Cinéma, mode, arts visuels et littérature: le meilleur de la scène africaine.',
    },
    {
      title: 'Musique',
      desc: 'Concerts live, DJ sets et découvertes labels sur trois scènes iconiques.',
    },
    {
      title: 'Business',
      desc: 'Matchmaking, fireside chats et rencontres opérateurs ↔ investisseurs.',
    },
  ],
  passes: [
    {
      id: 'starter',
      name: 'Starter',
      perks: ['Accès journée', 'Zones principales', 'Programme officiel'],
    },
    {
      id: 'pro',
      name: 'Pro',
      perks: ['Accès complet 3 jours', 'Networking privé', 'Goodies premium'],
      highlight: true,
    },
    {
      id: 'vip',
      name: 'VIP',
      perks: ['Lounge VIP', 'Backstage & meet', 'Conciergerie dédiée'],
    },
  ],
  checkoutMethods: [
    { id: 'card', label: 'Carte bancaire' },
    { id: 'orange', label: 'Orange Money' },
    { id: 'mtn', label: 'MTN MoMo' },
    { id: 'wave', label: 'Wave' },
  ],
  participants: [
    { id: 'P-001', name: 'Aïcha K.', email: 'aicha@example.com', pass: 'Pro', status: 'Payé', checkedIn: false },
    { id: 'P-002', name: 'Koffi D.', email: 'koffi@example.com', pass: 'VIP', status: 'Check-in', checkedIn: true },
    { id: 'P-003', name: 'Fatou S.', email: 'fatou@example.com', pass: 'Starter', status: 'Invité', checkedIn: false },
    { id: 'P-004', name: 'Marc O.', email: 'marc@example.com', pass: 'Pro', status: 'Payé', checkedIn: false },
    { id: 'P-005', name: 'Leïla B.', email: 'leila@example.com', pass: 'Pro', status: 'Payé', checkedIn: true },
    { id: 'P-006', name: 'Yao T.', email: 'yao@example.com', pass: 'VIP', status: 'Invité', checkedIn: false },
  ],
  speakers: [
    {
      id: 'sp-1',
      name: 'Nadia Keïta',
      role: 'Head of AI — Orange Labs',
      talk: 'IA générative: souveraineté & data africaine',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
      socials: { x: '#', li: '#' },
    },
    {
      id: 'sp-2',
      name: 'Samuel Koffi',
      role: 'CTO — Wakanda Studios',
      talk: 'Construire des produits pour 1,5B d’utilisateurs',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      socials: { x: '#', li: '#' },
    },
    {
      id: 'sp-3',
      name: 'Amina Diop',
      role: 'Directrice — Galerie Arte Afrika',
      talk: 'Design & identité: arts visuels au 21e',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
      socials: { ig: '#', li: '#' },
    },
    {
      id: 'sp-4',
      name: 'Didi B',
      role: 'Artiste',
      talk: 'Live: le nouveau son d’Abidjan',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
      socials: { ig: '#', x: '#' },
    },
    {
      id: 'sp-5',
      name: 'Ibrahim N.',
      role: 'Partner — Janngo Capital',
      talk: 'Investir en Afrique: thèses 2026',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
      socials: { li: '#' },
    },
    {
      id: 'sp-6',
      name: 'Roseline Layo',
      role: 'Artiste',
      talk: 'Concert d’ouverture',
      image: 'https://images.unsplash.com/photo-1492447166138-50c3889fccb1?auto=format&fit=crop&w=800&q=80',
      socials: { ig: '#' },
    },
    {
      id: 'sp-7',
      name: 'Oulimata Sarr',
      role: 'Économiste & stratège',
      talk: 'Afrique 2030: chaînes de valeur',
      image: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?auto=format&fit=crop&w=800&q=80',
      socials: { li: '#', x: '#' },
    },
    {
      id: 'sp-8',
      name: 'Yao T.',
      role: 'Creative Director — Pala Studio',
      talk: 'Design system & direction artistique',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80',
      socials: { li: '#', ig: '#' },
    },
  ],
  program: [
    {
      day: 'Jour 1',
      date: '14 nov.',
      theme: 'Tech & IA',
      items: [
        { time: '09:30', title: 'Ouverture & keynote', speaker: 'Nadia Keïta', stage: 'Scène principale' },
        { time: '11:00', title: 'IA générative souveraine', speaker: 'Panel expert', stage: 'Studio A' },
        { time: '14:00', title: 'Atelier Vue 3 & Vite', speaker: 'Samuel Koffi', stage: 'Studio B' },
        { time: '17:00', title: 'Fireside: founders africains', speaker: 'Ibrahim N.', stage: 'Scène principale' },
        { time: '20:30', title: 'Concert d’ouverture', speaker: 'Roseline Layo', stage: 'Scène principale' },
      ],
    },
    {
      day: 'Jour 2',
      date: '15 nov.',
      theme: 'Culture & création',
      items: [
        { time: '10:00', title: 'Arts visuels & identité', speaker: 'Amina Diop', stage: 'Studio A' },
        { time: '12:00', title: 'Design system: cas pratique', speaker: 'Yao T.', stage: 'Studio B' },
        { time: '15:30', title: 'Masterclass mode & textile', speaker: 'Panel', stage: 'Scène principale' },
        { time: '18:00', title: 'Projection film documentaire', speaker: 'Sélection officielle', stage: 'Cinéma' },
        { time: '22:00', title: 'Afrobeats Night', speaker: 'Didi B + invités', stage: 'Scène principale' },
      ],
    },
    {
      day: 'Jour 3',
      date: '16 nov.',
      theme: 'Business & futur',
      items: [
        { time: '09:30', title: 'Afrique 2030: chaînes de valeur', speaker: 'Oulimata Sarr', stage: 'Scène principale' },
        { time: '11:00', title: 'Pitch session (12 startups)', speaker: 'Jury', stage: 'Studio A' },
        { time: '14:30', title: 'Matchmaking investisseurs', speaker: 'VC panel', stage: 'Studio B' },
        { time: '18:00', title: 'Clôture & awards', speaker: 'Équipe EventFlow', stage: 'Scène principale' },
        { time: '21:00', title: 'Closing party', speaker: 'Line-up surprise', stage: 'Scène principale' },
      ],
    },
  ],
  highlights: [
    { label: 'Scènes', value: '3' },
    { label: 'Conférences', value: '60+' },
    { label: 'Concerts', value: '12' },
    { label: 'Pays représentés', value: '18' },
  ],
  testimonials: [
    {
      quote:
        'Une production sans compromis: scénographie léchée, logistique carrée et un line-up qui claque.',
      author: 'Awa M.',
      role: 'Directrice marketing, Orange',
    },
    {
      quote:
        'Le rendez-vous business le plus utile de l’année à Abidjan. On y signe des deals.',
      author: 'Fabrice L.',
      role: 'Partner, Janngo Capital',
    },
    {
      quote:
        'EventFlow a redéfini ce que peut être un festival tech & culture en Afrique.',
      author: 'Linda K.',
      role: 'Journaliste, Jeune Afrique',
    },
  ],
  sponsors: [
    { name: 'Orange', tier: 'Platinum' },
    { name: 'MTN', tier: 'Platinum' },
    { name: 'Wave', tier: 'Gold' },
    { name: 'Ecobank', tier: 'Gold' },
    { name: 'Société Générale', tier: 'Silver' },
    { name: 'Canal+', tier: 'Silver' },
    { name: 'CFAO', tier: 'Silver' },
    { name: 'RTI', tier: 'Média' },
  ],
  faq: [
    {
      q: 'Où se tient EventFlow Abidjan 2026 ?',
      a: 'Au Sofitel Hôtel Ivoire, Abidjan, du 14 au 16 novembre 2026. Des navettes partenaires sont prévues depuis Cocody et le Plateau.',
    },
    {
      q: 'Les pass sont-ils remboursables ?',
      a: 'Les pass sont nominatifs mais transférables gratuitement jusqu’à 72 h avant l’événement. Remboursement complet si l’événement est annulé.',
    },
    {
      q: 'Y a-t-il un tarif étudiant ?',
      a: 'Oui, un tarif réduit est proposé sur justificatif, exclusivement via la préinscription par email.',
    },
    {
      q: 'Puis-je proposer un talk ?',
      a: 'Absolument. Utilisez le formulaire de contact en précisant "Call for speakers" et joignez un pitch de 5 lignes.',
    },
    {
      q: 'Quels moyens de paiement sont acceptés ?',
      a: 'Carte bancaire, Orange Money, MTN MoMo et Wave. La simulation côté front illustre le parcours en 3 étapes.',
    },
  ],
  gallery: [
    { id: 'g1', category: 'Scène', src: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g2', category: 'Public', src: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g3', category: 'Conférences', src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g4', category: 'Scène', src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g5', category: 'Networking', src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g6', category: 'Public', src: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g7', category: 'Conférences', src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g8', category: 'Scène', src: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g9', category: 'Networking', src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g10', category: 'Public', src: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80' },
  ],
  team: [
    { name: 'Rachel K.', role: 'Direction générale' },
    { name: 'Aboubacar D.', role: 'Production' },
    { name: 'Marine T.', role: 'Programmation' },
    { name: 'Jean-Luc M.', role: 'Partenariats' },
  ],
  stats: [
    { label: 'Éditions', value: '6' },
    { label: 'Spectateurs', value: '45k+' },
    { label: 'Partenaires', value: '120' },
    { label: 'Pays', value: '18' },
  ],
  values: [
    { title: 'Premium', desc: 'Chaque détail est pensé pour marquer durablement: scénographie, accueil, digital.' },
    { title: 'Inclusif', desc: 'Programmation et accessibilité ouvertes à toutes les communautés du continent.' },
    { title: 'Durable', desc: 'Écoconception, sobriété logistique et partenariats locaux ancrés.' },
  ],
}

export function getEventById(id) {
  return EVENTFLOW.events.find((e) => e.id === id) || null
}

export function getFeaturedEvent() {
  return getEventById(EVENTFLOW.featuredEventId)
}

export function getSimilarEvents(id, limit = 3) {
  const target = getEventById(id)
  if (!target) return []
  return EVENTFLOW.events
    .filter((e) => e.id !== id)
    .sort((a, b) => (a.category === target.category ? -1 : 1))
    .slice(0, limit)
}
