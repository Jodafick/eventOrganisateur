<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import Breadcrumbs from './Breadcrumbs.vue'
import Btn from '../ui/Btn.vue'
import { useAuth } from '../../stores/auth'
import { useEvents } from '../../stores/events'
import { useTheme } from '../../composables/useTheme'

defineProps({
  onToggleSidebar: { type: Function, default: null },
})

const route = useRoute()
const router = useRouter()
const { user, logout } = useAuth()
const { events, participants } = useEvents()
const { theme, toggleTheme } = useTheme()

const initials = computed(() => {
  if (!user.value?.name) return '?'
  return user.value.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
})

const query = ref('')
const searchOpen = ref(false)
const userOpen = ref(false)
const notifOpen = ref(false)

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  const evs = events.value
    .filter((e) => `${e.title} ${e.venue} ${e.city}`.toLowerCase().includes(q))
    .slice(0, 4)
    .map((e) => ({ type: 'event', id: e.id, label: e.title || '(sans titre)', sub: `${e.venue || '—'} · ${e.city}`, to: `/evenements/${e.id}` }))
  const parts = participants.value
    .filter((p) => `${p.name} ${p.email} ${p.id}`.toLowerCase().includes(q))
    .slice(0, 3)
    .map((p) => ({ type: 'participant', id: p.id, label: p.name, sub: p.email, to: `/participants` }))
  return [...evs, ...parts]
})

const notifications = ref([
  { id: 1, title: 'Nouvelle commande', desc: 'EF-504821 · Pro · Wave', at: 'il y a 2 min', tone: 'success', unread: true },
  { id: 2, title: 'Capacité proche', desc: 'EventFlow Abidjan 2026 à 83%', at: 'il y a 1 h', tone: 'warn', unread: true },
  { id: 3, title: 'Paiement en attente', desc: '3 commandes > 24h', at: 'il y a 2 h', tone: 'danger', unread: false },
])
const unread = computed(() => notifications.value.filter((n) => n.unread).length)

function goResult(r) {
  searchOpen.value = false
  query.value = ''
  router.push(r.to)
}

function onLogout() {
  logout()
  userOpen.value = false
  router.push('/connexion')
}

watch(() => route.fullPath, () => {
  searchOpen.value = false
  userOpen.value = false
  notifOpen.value = false
})

function onKey(e) {
  const isMac = /Mac/.test(navigator.platform)
  const mod = isMac ? e.metaKey : e.ctrlKey
  if (mod && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchOpen.value = true
    setTimeout(() => document.getElementById('global-search')?.focus(), 0)
  }
  if (e.key === 'Escape') {
    searchOpen.value = false
    userOpen.value = false
    notifOpen.value = false
  }
}

function onDocClick(e) {
  const root = document.getElementById('topbar')
  if (root && !root.contains(e.target)) {
    userOpen.value = false
    notifOpen.value = false
    searchOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKey)
  document.addEventListener('mousedown', onDocClick)
})
onUnmounted(() => {
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('mousedown', onDocClick)
})
</script>

<template>
  <header id="topbar" class="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur">
    <div class="flex items-center gap-3 h-16 px-4 sm:px-6">
      <button
        type="button"
        class="lg:hidden h-9 w-9 grid place-items-center rounded-lg border border-border bg-surface text-txt"
        aria-label="Ouvrir le menu"
        @click="onToggleSidebar && onToggleSidebar()"
      >
        <div class="space-y-1">
          <span class="block h-0.5 w-4 bg-txt"></span>
          <span class="block h-0.5 w-4 bg-txt"></span>
          <span class="block h-0.5 w-4 bg-txt"></span>
        </div>
      </button>

      <div class="hidden sm:flex min-w-0 flex-1">
        <Breadcrumbs />
      </div>

      <div class="relative ml-auto sm:ml-0">
        <button
          type="button"
          aria-label="Rechercher"
          class="sm:hidden h-9 w-9 grid place-items-center rounded-lg border border-border bg-surface text-txt hover:border-accent/50 transition"
          @click="searchOpen = true"
        >⌕</button>
        <button
          type="button"
          class="hidden sm:flex h-9 pl-3 pr-2 rounded-lg border border-border bg-surface hover:border-accent/50 text-sm text-txt-2 items-center gap-2 transition w-[240px] lg:w-[320px] xl:w-[380px] justify-between"
          @click="searchOpen = true"
        >
          <span class="flex items-center gap-2 min-w-0">
            <span class="opacity-70">⌕</span>
            <span class="truncate">Rechercher…</span>
          </span>
          <kbd class="text-[10px] font-black uppercase tracking-[0.2em] px-1.5 py-0.5 rounded border border-border bg-surface-2">⌘K</kbd>
        </button>

        <transition
          enter-active-class="transition duration-150"
          enter-from-class="opacity-0 -translate-y-1"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-100"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-1"
        >
          <div
            v-if="searchOpen"
            class="absolute right-0 top-full mt-2 w-[min(420px,calc(100vw-2rem))] rounded-xl border border-border bg-surface shadow-lift p-2"
          >
            <input
              id="global-search"
              v-model="query"
              class="h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
              placeholder="Événement, participant, commande…"
              autofocus
            />
            <div v-if="results.length" class="mt-2 space-y-1 max-h-[320px] overflow-auto scrollbar-thin">
              <button
                v-for="r in results"
                :key="r.type + r.id"
                class="w-full flex items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-surface-2"
                @click="goResult(r)"
              >
                <span class="h-7 w-7 rounded-lg bg-surface-2 border border-border grid place-items-center text-[10px] font-black uppercase tracking-[0.2em] text-accent shrink-0">
                  {{ r.type === 'event' ? 'EV' : 'P' }}
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-sm font-black text-txt">{{ r.label }}</span>
                  <span class="block truncate text-xs text-txt-2">{{ r.sub }}</span>
                </span>
              </button>
            </div>
            <div v-else-if="query" class="mt-2 p-6 text-center text-sm text-txt-2">Aucun résultat.</div>
            <div v-else class="mt-2 p-4 text-xs text-txt-2">
              Astuce : <kbd class="px-1 py-0.5 rounded border border-border bg-surface-2 text-[10px] font-black uppercase tracking-[0.2em]">⌘K</kbd>
              pour ouvrir la recherche.
            </div>
          </div>
        </transition>
      </div>

      <button
        type="button"
        aria-label="Basculer le thème"
        class="hidden sm:grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-txt hover:border-accent/50 transition"
        @click="toggleTheme"
      >
        {{ theme === 'dark' ? '☀' : '☾' }}
      </button>

      <div class="relative">
        <button
          type="button"
          class="h-9 w-9 grid place-items-center rounded-lg border border-border bg-surface text-txt hover:border-accent/50 transition relative"
          @click="notifOpen = !notifOpen"
          aria-label="Notifications"
        >
          <span>🔔</span>
          <span
            v-if="unread > 0"
            class="absolute -top-1 -right-1 h-4 min-w-4 px-1 grid place-items-center rounded-full bg-danger text-white text-[10px] font-black"
          >{{ unread }}</span>
        </button>

        <transition
          enter-active-class="transition duration-150"
          enter-from-class="opacity-0 -translate-y-1"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-100"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-1"
        >
          <div
            v-if="notifOpen"
            class="absolute right-0 top-full mt-2 w-[min(340px,calc(100vw-2rem))] rounded-xl border border-border bg-surface shadow-lift p-2"
          >
            <div class="px-3 py-2 flex items-center justify-between">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-accent">Notifications</div>
              <button class="text-[11px] font-semibold text-txt-2 hover:text-accent" @click="notifications.forEach((n) => (n.unread = false))">
                Tout marquer lu
              </button>
            </div>
            <ul class="space-y-1 max-h-[360px] overflow-auto scrollbar-thin">
              <li v-for="n in notifications" :key="n.id" class="rounded-lg px-3 py-3 hover:bg-surface-2 transition">
                <div class="flex items-start gap-3">
                  <span
                    class="mt-1 h-2 w-2 rounded-full shrink-0"
                    :class="n.tone === 'success' ? 'bg-success' : n.tone === 'warn' ? 'bg-warn' : n.tone === 'danger' ? 'bg-danger' : 'bg-accent'"
                  ></span>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-2">
                      <div class="text-sm font-black text-txt truncate">{{ n.title }}</div>
                      <span v-if="n.unread" class="h-1.5 w-1.5 rounded-full bg-accent shrink-0"></span>
                    </div>
                    <div class="text-xs text-txt-2">{{ n.desc }}</div>
                    <div class="text-[11px] text-txt-2 opacity-70 mt-0.5">{{ n.at }}</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </transition>
      </div>

      <div class="relative">
        <button
          type="button"
          class="h-9 pl-1 pr-3 rounded-lg border border-border bg-surface hover:border-accent/50 flex items-center gap-2 transition"
          @click="userOpen = !userOpen"
          :aria-expanded="userOpen"
        >
          <span class="h-7 w-7 rounded-md bg-accent/20 grid place-items-center text-accent font-black text-xs">{{ initials }}</span>
          <span class="hidden sm:block text-sm font-black text-txt max-w-[140px] truncate">{{ user?.name }}</span>
          <span class="hidden sm:block text-txt-2 transition" :class="userOpen ? 'rotate-180' : ''">▾</span>
        </button>

        <transition
          enter-active-class="transition duration-150"
          enter-from-class="opacity-0 -translate-y-1"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-100"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-1"
        >
          <div
            v-if="userOpen"
            class="absolute right-0 top-full mt-2 w-[260px] rounded-xl border border-border bg-surface shadow-lift p-2"
          >
            <div class="px-3 py-2 border-b border-border mb-1">
              <div class="text-sm font-black text-txt truncate">{{ user?.name }}</div>
              <div class="text-[11px] text-txt-2 truncate">{{ user?.email }}</div>
            </div>
            <RouterLink to="/parametres" class="block rounded-lg px-3 py-2 text-sm font-semibold text-txt hover:bg-surface-2" @click="userOpen = false">
              Paramètres du compte
            </RouterLink>
            <button class="w-full text-left rounded-lg px-3 py-2 text-sm font-semibold text-txt hover:bg-surface-2" @click="toggleTheme">
              Thème : {{ theme === 'dark' ? 'Sombre' : 'Clair' }}
            </button>
            <div class="my-1 border-t border-border"></div>
            <button
              class="w-full text-left rounded-lg px-3 py-2 text-sm font-semibold text-danger hover:bg-danger/10"
              @click="onLogout"
            >Déconnexion</button>
          </div>
        </transition>
      </div>
    </div>
  </header>
</template>
