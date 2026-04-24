# EventFlow · Dashboard Organisateur

Back-office événementiel construit comme **partie organisateur d'un projet plus large**. Interface de type SaaS pro : sidebar rétractable, topbar avec recherche globale + notifications + menu utilisateur, CRUD complet d'événements / pass / participants / staff / sponsors / contenu, check-in plein écran, analytics, auth locale.

---

## Démarrage

Pré-requis : **Node.js 20.19+** (ou 22.12+).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build
npm run preview
```

**Compte démo** : `admin@eventflow.africa` / `admin123`
(Tu peux aussi créer un nouveau compte via `/inscription`.)

---

## Stack technique

- **Vue 3.5** (Composition API, `<script setup>`)
- **Vite 6**
- **Vue Router 4** (routes imbriquées + guards)
- **Tailwind CSS 3** (tokens CSS custom properties)
- Aucun backend : persistance **localStorage** (Auth + données + préférences UI)
- Dépendances minimales (aucun UI kit, aucune lib de charts)

---

## Palette & design system

### Codes couleurs (source de vérité)

| Rôle | Hex | RGB (var CSS) | Usage |
|---|---|---|---|
| **Rose primaire** | `#F24E8B` | `242 78 139` → `--accent` | CTA, liens actifs, labels "eyebrow", logos |
| **Rose clair** | `#FF76A8` | `255 118 168` → `--accent-2` | Dégradés, sparklines secondaires, highlights doux |
| **Magenta foncé** | `#D61F6D` | `214 31 109` → `--accent-3` | Surlignages, accents texte |
| **Blanc (texte)** | `#FFFFFF` | `255 255 255` → `--txt` | Texte principal (dark mode) |
| **Gris secondaire** | `#B7B7C2` | `183 183 194` → `--txt-2` | Texte secondaire, labels discrets |
| **Fond** | `#0B0A0D` | `11 10 13` → `--bg` | Fond global |
| **Surface** | `#14131A` | `20 19 26` → `--surface` | Cards, topbar, sidebar |
| Surface-2 (dérivé) | `#1B1923` | `27 25 35` → `--surface-2` | Sous-surfaces, tuiles internes |
| Border (dérivé) | `#312D3F` | `49 45 63` → `--border` | Bordures, séparateurs |

**Sémantiques** (ajustées par thème) :
- `--success` : `#34D399` (rgb 52 211 153)
- `--warn` : `#F59E0B` (rgb 245 158 11)
- `--danger` : `#FF4D6D` (rgb 255 77 109)

Le **light theme** (basculable via toggle) inverse `bg / surface / txt / txt-2 / border` et adapte `--accent` → `#D61F6D` pour garder le contraste.

### Classes Tailwind correspondantes

Les variables CSS sont mappées dans [tailwind.config.cjs](tailwind.config.cjs) :

```
bg-bg / bg-surface / bg-surface-2
text-txt / text-txt-2
border-border
bg-accent / text-accent / border-accent
bg-accent-2 / text-accent-2
bg-accent-3 / text-accent-3
bg-success / bg-warn / bg-danger
```

Toutes supportent les modificateurs d'opacité Tailwind (`bg-accent/10`, `text-accent/60`, …).

### Utilitaire de marque

```html
<span class="brand-text">EventFlow</span>
```

Applique un dégradé linéaire `--accent → --accent-2` sur le texte (effet signature pour le logo "EventFlow").

### Typographie

- Famille : `ui-sans-serif, system-ui, Inter, SF Pro Display, Arial`
- **Titres** : `font-black tracking-tight`
- **Eyebrow / labels** : `text-[11px] font-black uppercase tracking-[0.3em] text-accent` (ou `text-txt-2`)
- **Chiffres** : `tabular-nums` (alignement colonne)
- **Hiérarchie de taille** des titres : `text-3xl sm:text-4xl lg:text-5xl`
- **Corps** : `text-sm` par défaut, `text-xs` pour les meta

### Spacing & rayons

- Cards : `rounded-2xl border border-border bg-surface p-5` (ou `p-6` / `p-8` selon densité)
- Sous-cards : `rounded-xl border border-border bg-surface-2 p-4`
- Pills / boutons ronds : `rounded-full`
- Inputs : `h-11 rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60`

### Composants UI réutilisables

| Composant | Chemin | Rôle |
|---|---|---|
| `Btn` | [components/ui/Btn.vue](src/components/ui/Btn.vue) | Boutons (variants: `primary`, `secondary`, `ghost`, `pill`; sizes: `sm`, `md`, `lg`) |
| `Card` | [components/ui/Card.vue](src/components/ui/Card.vue) | Wrapper card standard |
| `ToastContainer` | [components/ui/ToastContainer.vue](src/components/ui/ToastContainer.vue) | Conteneur des toasts, monté globalement |

### Composants dashboard

| Composant | Rôle |
|---|---|
| [PageHeader](src/components/dashboard/PageHeader.vue) | En-tête de page (eyebrow + titre + desc + slot actions) |
| [StatTile](src/components/dashboard/StatTile.vue) | Tuile KPI responsive (label + valeur + sub + trend) |
| [Sparkline](src/components/dashboard/Sparkline.vue) | Mini-courbe SVG pure, 100% responsive |
| [StatusPill](src/components/dashboard/StatusPill.vue) | Pill d'état (tone auto selon valeur: Payé/Publié/Check-in → success, Brouillon/En attente → warn, Suspendu/Remboursé → danger) |
| [Topbar](src/components/dashboard/Topbar.vue) | Header sticky : breadcrumbs + search (⌘K) + thème + notifs + user menu |
| [Breadcrumbs](src/components/dashboard/Breadcrumbs.vue) | Fil d'Ariane calculé depuis `route.meta.label` + `route.meta.parent` |
| [DashSidebarLink](src/components/dashboard/DashSidebarLink.vue) | Lien de sidebar (icône + label + badge, variante rétractée) |
| [EventForm](src/components/dashboard/EventForm.vue) | Formulaire événement (tous champs, validation, sticky actions) |
| [PassForm](src/components/dashboard/PassForm.vue) | Formulaire pass (prix, quota, dates vente, avantages, highlight) |

---

## Architecture

```
src/
├── App.vue                      # Shell minimal: <RouterView /> + <ToastContainer />
├── main.js                      # Bootstrap
├── styles.css                   # Tokens CSS + utilitaires (scrollbar-thin, brand-text, ring-accent-soft)
├── router/
│   └── index.js                 # Routes + guards (auth / guest-only)
├── stores/
│   ├── auth.js                  # Users + session (persist localStorage)
│   ├── events.js                # Events + passes + participants + orders (persist)
│   └── toasts.js                # Toast queue
├── composables/
│   └── useTheme.js              # Dark/light, persisté
├── data/
│   ├── event.js                 # Seed: events, catégories, passes template, speakers, program, faq
│   └── organizer.js             # Seed: KPIs, sparklines, funnel, traffic, staff, sponsors, content, orders
├── components/
│   ├── ui/                      # Btn, Card, ToastContainer
│   └── dashboard/               # Topbar, Breadcrumbs, PageHeader, StatTile, Sparkline, StatusPill, DashSidebarLink, EventForm, PassForm
└── views/
    ├── auth/                    # LoginPage, SignupPage
    └── dashboard/               # Toutes les pages du dashboard
```

### Stores (Vue 3 `reactive` + `watch` deep → localStorage)

- **`auth.js`** — `useAuth()` expose `user`, `isAuthed`, `login(email,pw)`, `signup({name,email,password})`, `logout()`. Mots de passe hashés en base64 (démo only, non prod). Seed : un compte admin.
- **`events.js`** — état global `{ events, passes, participants, orders }` + helpers : `createEvent / updateEvent / deleteEvent / duplicateEvent`, `createPass / updatePass / deletePass`, `createParticipant / updateParticipant / deleteParticipant`, `resetData`. Suppression d'un événement cascade sur pass, participants, orders.
- **`toasts.js`** — `useToasts()` : `success / error / warn / info (message, { title?, timeout? })`. Auto-dismiss 3,2 s par défaut.

### Routes & guards

| Path | Nom | Accès | Vue |
|---|---|---|---|
| `/connexion` | `login` | guest only | LoginPage |
| `/inscription` | `signup` | guest only | SignupPage |
| `/` | `dashboard` | auth | DashboardOverview |
| `/evenements` | `events` | auth | DashboardEvents |
| `/evenements/nouveau` | `event-new` | auth | DashboardEventNew |
| `/evenements/:id` | `event-detail` | auth | DashboardEventDetail |
| `/evenements/:id/editer` | `event-edit` | auth | DashboardEventEdit |
| `/billets` | `tickets` | auth | DashboardTickets |
| `/participants` | `participants` | auth | DashboardParticipants |
| `/check-in` | `checkin` | auth | DashboardCheckIn |
| `/staff` | `staff` | auth | DashboardStaff |
| `/sponsors` | `sponsors` | auth | DashboardSponsors |
| `/contenu` | `content` | auth | DashboardContent |
| `/analytics` | `analytics` | auth | DashboardAnalytics |
| `/parametres` | `settings` | auth | DashboardSettings |
| `/:pathMatch(.*)*` | `not-found` | auth | DashboardNotFound |

Guards :
- `requiresAuth` → redirige vers `/connexion?redirect=<path>`
- `guestOnly` → si déjà connecté, redirige vers `/`

---

## Fonctionnalités

### Authentification

- **Connexion** ([LoginPage.vue](src/views/auth/LoginPage.vue)) : hero gauche (dégradé rose, features, copyright) + formulaire droite (email, mot de passe, toggle afficher, "rester connecté", compte démo pré-remplissable, feedback erreur, toast succès).
- **Inscription** ([SignupPage.vue](src/views/auth/SignupPage.vue)) : formulaire gauche avec **indicateur de force du mot de passe** (4 niveaux), acceptation CGV + confidentialité ; panneau marketing droite.
- **Déconnexion** depuis le menu utilisateur du topbar → retour à `/connexion`.
- Session persistée dans `localStorage` (clé `eventflow:session:v1`).

### Dashboard Overview (`/`)

- Salutation avec prénom (`Bonjour Rachel 👋`)
- 4 KPIs (ventes, check-in, revenu XOF, événements)
- 2 sparklines (ventes cumulées / check-ins) responsive, 100% width
- Barre de capacité globale (pourcentage + jauge)
- Panneau d'alertes colorées (info / warn / danger)
- Prochains événements publiés triés par date (card cliquable)
- Fil d'activité temps réel
- Table des commandes récentes
- Raccourcis vers actions fréquentes

### Événements (`/evenements`)

- **Filtres** : catégorie (pills), statut (select), recherche texte
- **Cards enrichies** : image miniature, catégorie, statut, badge Featured, KPIs (billets / inscrits / capacité), tags
- **Actions par événement** : Ouvrir · Modifier · Publier/Dépublier · Dupliquer · Supprimer (avec modal de confirmation)
- **Bouton "+ Nouvel événement"** en action principale

### Création / édition d'événement

Formulaire complet ([EventForm.vue](src/components/dashboard/EventForm.vue)) en **4 sections** :

1. **Identité** : titre, catégorie, résumé (compteur 160 chars), statut (Brouillon/Publié), featured, description longue
2. **Calendrier** : date début/fin, heures ouverture/fermeture
3. **Lieu & capacité** : lieu, ville, adresse, capacité (places)
4. **Visuel & tags** : URL image (+ aperçu live), tags (chips avec Entrée/virgule), line-up (chips)

Validation : titre, date, lieu, ville, capacité > 0, cohérence date de fin. Scroll automatique vers le premier champ en erreur. **Barre d'actions sticky** en bas.

### Billets (`/billets`)

Deux onglets :
- **Formules** : filtre par événement + statut, table avec prix XOF, vendus/quota, barre de progression, statut, édition, suppression. Modal de création (choix d'événement + PassForm).
- **Commandes** : filtres méthode / statut / recherche, table avec numéro, acheteur, événement, pass, méthode paiement, total, statut.

### Fiche événement (`/evenements/:id`)

Header avec statut + actions (Modifier, Publier/Dépublier, Supprimer) + 4 onglets :
- **Infos** : 4 KPIs + card éditable (lieu, dates, description, tags, line-up) + aperçu image
- **Billetterie** : stats + table passes avec CRUD complet via modal (PassForm)
- **Programme** : 3 cards jours avec les sessions horaires
- **Participants** : stats + extrait table avec lien vers table complète

### Participants (`/participants`)

- 4 KPIs (inscrits, payés, invités, check-in)
- Filtres : statut (pills), événement, pass, recherche
- **Table complète** avec sélection multiple (checkbox)
- **Actions bulk** : valider check-in groupé
- **Export CSV** réel (blob download)
- **Ajout manuel** via modal (nom, email, téléphone, pass, statut, événement)
- Toggle check-in individuel + envoi email + suppression

### Check-in (`/check-in`)

- Sélection d'événement (ou tous)
- Saisie de code participant (clavier physique ou scan)
- Validation : vérifie existence, état, et affiche feedback coloré (success / danger)
- **Mode plein écran** dédié (overlay noir, police XXL)
- Historique des 8 derniers scans
- État des scanners actifs/suspendus

### Staff (`/staff`)

- 4 KPIs (équipe, actifs, invités, suspendus)
- Filtres rôle + recherche
- Cards membres avec avatar initiales, rôle, périmètre, statut
- **Modal d'invitation** : nom, email, rôle (Owner / Admin / Editor / Scanner / Viewer), périmètre
- Toggle suspension/activation

### Sponsors (`/sponsors`)

- 4 KPIs (total, signés, en négo, pipeline XOF)
- Filtres par tier (Platinum / Gold / Silver / Média)
- Cards avec contact email, valeur, statut contrat

### Contenu (`/contenu`)

- 4 KPIs (total, publiés, brouillons, en revue)
- Filtres statut + type (Article / Page / Média) + recherche
- Table avec icônes type, auteur, MAJ, statut
- Toggle publier/dépublier
- Modal de création

### Analytics (`/analytics`)

- 4 KPIs (visiteurs, sessions, conversion, panier moyen)
- 2 grandes sparklines (ventes cumulées / check-ins)
- **Funnel de conversion** en 5 étapes avec % drop-off
- **Sources de trafic** (barres horizontales)
- 3 cards insights

### Paramètres (`/parametres`)

- Profil (nom modifiable, email verrouillé)
- Basculeur de thème
- État du stockage local (compteurs events / passes / participants / orders)
- **Bouton "Réinitialiser la démo"** (restaure les seeds)
- Déconnexion

---

## Patterns UI clés

### Topbar ([Topbar.vue](src/components/dashboard/Topbar.vue))

- Sticky `top-0 z-30 border-b bg-bg/80 backdrop-blur`
- Hamburger visible < `lg` (ouvre le drawer sidebar)
- Breadcrumbs calculés dynamiquement depuis `route.meta`
- **Recherche globale ⌘K / Ctrl+K** : dropdown avec résultats mixtes événements + participants, ouverture auto focus
- Toggle thème
- Cloche notifications avec badge de non-lus
- Menu utilisateur (avatar + nom) avec Paramètres / Thème / Déconnexion
- Fermeture auto sur Esc et clic extérieur

### Sidebar ([DashboardLayout.vue](src/views/dashboard/DashboardLayout.vue))

- Desktop : sticky, **rétractable** (largeur 260px ↔ 72px, persistée en localStorage)
- Mobile : drawer slide-in avec overlay noir, fermeture sur clic/route change
- 4 groupes : **Pilotage** (Dashboard, Analytics) · **Événements** (Événements + badge count, Billets, Participants + badge, Check-in) · **Organisation** (Staff, Sponsors, Contenu) · **Compte** (Paramètres)
- CTA "+ Nouvel événement" en bas

### Modales

Toutes les modales sont **téléportées vers `<body>`** (via `<Teleport to="body">`) pour garantir :
- Backdrop `bg-black/70 backdrop-blur-sm` **plein écran absolu** quelle que soit la hiérarchie
- Aucun parent ne peut contraindre le `position: fixed`
- Utilisation de `min-h-dvh` (dynamic viewport height) pour une hauteur fiable sur mobile

Pattern :
```html
<Teleport to="body">
  <transition ...>
    <div v-if="open" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto scrollbar-thin">
      <div class="min-h-dvh w-full flex items-start sm:items-center justify-center p-4">
        <Card class="w-full max-w-[XXX] p-6 relative">…</Card>
      </div>
    </div>
  </transition>
</Teleport>
```

### Toasts

```js
import { useToasts } from '@/stores/toasts'
const toasts = useToasts()

toasts.success('Événement créé.', { title: 'Succès' })
toasts.error('Échec de la sauvegarde.')
toasts.warn('Capacité proche.')
toasts.info('3 nouvelles inscriptions.')
```

Branchés sur : création/édition/suppression/duplication événement, publication, pass CRUD, connexion, inscription.

### Responsive

- **Mobile-first** systématique
- Topbar sur mobile : hamburger + bouton recherche icône (⌕) + notifs + avatar (texte masqué)
- StatTile : `text-xl sm:text-2xl lg:text-3xl`, trend placé au-dessus pour laisser toute la largeur au nombre
- Tables : `overflow-x-auto` + colonnes masquables (`hidden sm:table-cell`, `hidden md:table-cell`, …)
- PageHeader : `flex-col lg:flex-row`
- Sparkline : `width="100%"` + `viewBox` virtuel + `preserveAspectRatio="none"` → s'étire au conteneur

### Accessibilité & UX

- `focus:ring-accent-soft` sur les inputs (halo rose doux 18% opacité)
- `::selection` teintée en rose (18% opacité)
- `scrollbar-thin` utilitaire pour les zones scrollables
- Transitions d'onglets, modales, toasts : courbe douce 150–200ms
- Icônes d'état dans les pills (puce colorée)

---

## Données & persistence

**Aucun backend.** Tout vit dans `localStorage` :

| Clé | Contenu |
|---|---|
| `eventflow:users:v1` | Liste des comptes (incl. password hash base64) |
| `eventflow:session:v1` | Utilisateur connecté |
| `eventflow:data:v1` | `{ events, passes, participants, orders }` |
| `eventflow-theme` | `dark` ou `light` |
| `eventflow:sidebar-collapsed` | `0` ou `1` |

**Reset des données** disponible dans `/parametres` (restaure les seeds).

### Schémas (simplifiés)

**Event**
```js
{
  id, slug, title, category, status: 'Publié'|'Brouillon',
  summary, description, date, endDate, startTime, endTime,
  venue, city, address, capacity,
  image, tags: [], lineup: [], featured,
  createdAt, updatedAt, createdBy
}
```

**Pass**
```js
{
  id, eventId, name, description, price, quota, sold,
  status: 'En vente'|'Brouillon'|'Invité'|'Épuisé',
  highlight, perks: [], saleStart, saleEnd, createdAt
}
```

**Participant**
```js
{
  id, eventId, name, email, phone, pass,
  status: 'Payé'|'Invité'|'Check-in'|'En attente',
  checkedIn, createdAt
}
```

**Order**
```js
{
  id, eventId, buyer, email, pass, method, total, quantity,
  status: 'Payé'|'En attente'|'Remboursé', at
}
```

**User**
```js
{ id, name, email, passwordHash, role, createdAt }
```

---

## Conventions de code

- Composition API, `<script setup>` partout
- Tailwind en priorité, CSS custom uniquement pour tokens + utilitaires dans [styles.css](src/styles.css)
- Pas de props "option bag" quand un `v-model` ou slot suffit
- Pas de comments verbeux dans les composants (le nom des classes et composants parle)
- Nommage : `DashboardXxx.vue` pour les vues, `XxxForm.vue` pour les formulaires, `useXxx` pour les composables
- Emoji icônes dans la sidebar (zero-dépendance pour un projet de démo ; en prod, remplacer par `lucide-vue-next` ou `heroicons/vue`)

---

## Pour construire des fonctionnalités supplémentaires

Si tu veux que je te crée une **nouvelle partie** (autre dashboard, vitrine publique connectée, app mobile, back-office admin superuser, …), respecte :

1. **Palette stricte** : n'utilise que les tokens (`bg-accent`, `text-txt`, `border-border`, …). Jamais de couleurs hardcodées en dehors des dégradés radiaux signature.
2. **Composants UI existants** : réutilise `Btn`, `Card`, `PageHeader`, `StatTile`, `Sparkline`, `StatusPill`, `DashSidebarLink` avant d'en créer de nouveaux.
3. **Structure des pages** :
    ```
    PageHeader (eyebrow + titre + desc + actions)
    ── filtres / toolbar
    ── KPIs (grid-cols-2 lg:grid-cols-4)
    ── contenu principal (cards / table)
    ```
4. **Modales** : toujours `<Teleport to="body">` + `min-h-dvh` + pattern défini plus haut.
5. **Actions CRUD** : toujours suivies d'un toast (`success` ou `error`).
6. **Persistance** : si une entité doit survivre au refresh, étendre le store dans `src/stores/` (pattern `reactive` + `watch deep` + `localStorage`).
7. **Routes** : ajouter à [router/index.js](src/router/index.js) en enfant de `DashboardLayout` avec `meta: { label, parent? }` pour alimenter automatiquement les breadcrumbs.
8. **Responsive** : mobile-first, tables en `overflow-x-auto`, colonnes cacheables, tuiles qui shrink.
9. **Thème** : tout doit fonctionner en `dark` ET `light` — tester en basculant via le toggle.
10. **Dark mode par défaut**. Light est une option confort.

### Où ajouter quoi

| Besoin | Fichier |
|---|---|
| Nouvelle entité métier (CRUD persisté) | `src/stores/<entity>.js` sur le modèle de `events.js` |
| Nouveau formulaire partagé | `src/components/dashboard/<Entity>Form.vue` |
| Nouvelle page dashboard | `src/views/dashboard/Dashboard<Entity>.vue` + route |
| Nouveau widget réutilisable | `src/components/dashboard/<Widget>.vue` |
| Ajustement tokens couleur | `src/styles.css` (CSS custom properties) + `tailwind.config.cjs` si nouveau nom |
| Hook d'auth/redirection | `src/router/index.js` `beforeEach` |

---

## Commandes utiles

```bash
npm run dev          # serveur dev
npm run build        # build prod (dist/)
npm run preview      # preview du build
```

Compte démo : `admin@eventflow.africa` / `admin123`
Reset : `/parametres` → "Réinitialiser la démo".
