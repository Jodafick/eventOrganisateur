<script setup>
import { computed, ref, watch } from 'vue'
import { RouterView, RouterLink, useRoute } from 'vue-router'
import Btn from '../../components/ui/Btn.vue'
import DashSidebarLink from '../../components/dashboard/DashSidebarLink.vue'
import Topbar from '../../components/dashboard/Topbar.vue'
import { useEvents } from '../../stores/events'

const route = useRoute()
const { events, participants } = useEvents()

const collapsed = ref(localStorage.getItem('eventflow:sidebar-collapsed') === '1')
watch(collapsed, (v) => {
  try { localStorage.setItem('eventflow:sidebar-collapsed', v ? '1' : '0') } catch {}
})

const mobileOpen = ref(false)
watch(() => route.fullPath, () => (mobileOpen.value = false))

const sections = computed(() => [
  {
    title: 'Pilotage',
    items: [
      { to: '/', label: 'Dashboard', icon: '◎', exact: true },
      { to: '/analytics', label: 'Analytics', icon: '📊' },
    ],
  },
  {
    title: 'Événements',
    items: [
      { to: '/evenements', label: 'Événements', icon: '🎫', badge: events.value.length },
      { to: '/billets', label: 'Billets', icon: '🎟' },
      { to: '/participants', label: 'Participants', icon: '👥', badge: participants.value.length },
      { to: '/check-in', label: 'Check-in', icon: '✓' },
    ],
  },
  {
    title: 'Organisation',
    items: [
      { to: '/staff', label: 'Staff', icon: '🧑‍💼' },
      { to: '/sponsors', label: 'Sponsors', icon: '★' },
      { to: '/contenu', label: 'Contenu', icon: '✎' },
    ],
  },
  {
    title: 'Compte',
    items: [
      { to: '/parametres', label: 'Paramètres', icon: '⚙' },
    ],
  },
])

function toggleSidebar() {
  if (window.matchMedia('(max-width: 1023px)').matches) {
    mobileOpen.value = !mobileOpen.value
  } else {
    collapsed.value = !collapsed.value
  }
}
</script>

<template>
  <div class="min-h-dvh bg-bg text-txt">
    <div class="flex">
      <!-- Desktop Sidebar -->
      <aside
        class="hidden lg:flex flex-col border-r border-border bg-surface sticky top-0 h-dvh shrink-0 transition-[width] duration-200"
        :class="collapsed ? 'w-[72px]' : 'w-[260px]'"
      >
        <div class="h-16 px-4 flex items-center border-b border-border" :class="collapsed ? 'justify-center px-0' : 'justify-between'">
          <RouterLink to="/" class="flex items-center gap-2 min-w-0">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white font-black shrink-0">E</span>
            <span v-if="!collapsed" class="text-base font-black tracking-tight brand-text truncate">EventFlow</span>
          </RouterLink>
          <button
            v-if="!collapsed"
            class="h-8 w-8 grid place-items-center rounded-md border border-border bg-surface-2 text-txt-2 hover:text-txt"
            @click="collapsed = true"
            aria-label="Rétracter la sidebar"
          >«</button>
        </div>

        <div class="flex-1 overflow-y-auto scrollbar-thin py-3" :class="collapsed ? 'px-2' : 'px-3'">
          <div v-for="s in sections" :key="s.title" class="mb-4">
            <div
              v-if="!collapsed"
              class="px-3 mb-1 text-[10px] font-black uppercase tracking-[0.3em] text-txt-2"
            >{{ s.title }}</div>
            <nav class="space-y-0.5">
              <DashSidebarLink
                v-for="i in s.items"
                :key="i.to"
                :to="i.to"
                :label="i.label"
                :icon="i.icon"
                :exact="!!i.exact"
                :badge="i.badge"
                :collapsed="collapsed"
              />
            </nav>
          </div>
        </div>

        <div class="p-3 border-t border-border">
          <RouterLink
            v-if="!collapsed"
            to="/evenements/nouveau"
            class="inline-flex items-center justify-center w-full h-10 rounded-lg bg-accent text-white font-semibold text-sm hover:brightness-110 transition"
          >+ Nouvel événement</RouterLink>
          <RouterLink
            v-else
            to="/evenements/nouveau"
            class="inline-flex items-center justify-center h-10 w-full rounded-lg bg-accent text-white font-black text-lg hover:brightness-110"
            aria-label="Nouvel événement"
          >+</RouterLink>
          <button
            class="mt-2 h-8 w-full grid place-items-center rounded-md border border-border bg-surface-2 text-txt-2 hover:text-txt text-xs font-semibold"
            @click="collapsed = !collapsed"
          >{{ collapsed ? '»' : 'Rétracter' }}</button>
        </div>
      </aside>

      <!-- Mobile Drawer -->
      <transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div v-if="mobileOpen" class="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" @click="mobileOpen = false" />
      </transition>
      <transition
        enter-active-class="transition duration-200"
        enter-from-class="-translate-x-full"
        enter-to-class="translate-x-0"
        leave-active-class="transition duration-150"
        leave-from-class="translate-x-0"
        leave-to-class="-translate-x-full"
      >
        <aside
          v-if="mobileOpen"
          class="lg:hidden fixed inset-y-0 left-0 z-50 w-[280px] bg-surface border-r border-border flex flex-col"
        >
          <div class="h-16 px-4 flex items-center justify-between border-b border-border">
            <RouterLink to="/" class="flex items-center gap-2" @click="mobileOpen = false">
              <span class="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white font-black">E</span>
              <span class="text-base font-black tracking-tight brand-text">EventFlow</span>
            </RouterLink>
            <button class="h-9 w-9 grid place-items-center rounded-lg border border-border bg-surface-2 text-txt" @click="mobileOpen = false">✕</button>
          </div>
          <div class="flex-1 overflow-y-auto scrollbar-thin py-3 px-3">
            <div v-for="s in sections" :key="s.title" class="mb-4">
              <div class="px-3 mb-1 text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">{{ s.title }}</div>
              <nav class="space-y-0.5">
                <DashSidebarLink
                  v-for="i in s.items"
                  :key="i.to"
                  :to="i.to"
                  :label="i.label"
                  :icon="i.icon"
                  :exact="!!i.exact"
                  :badge="i.badge"
                />
              </nav>
            </div>
          </div>
          <div class="p-3 border-t border-border">
            <RouterLink
              to="/evenements/nouveau"
              class="inline-flex items-center justify-center w-full h-10 rounded-lg bg-accent text-white font-semibold text-sm hover:brightness-110 transition"
              @click="mobileOpen = false"
            >+ Nouvel événement</RouterLink>
          </div>
        </aside>
      </transition>

      <!-- Main -->
      <div class="flex-1 min-w-0 flex flex-col">
        <Topbar :on-toggle-sidebar="toggleSidebar" />
        <main class="flex-1 p-4 sm:p-6 lg:p-8">
          <div class="mx-auto max-w-[1400px]">
            <RouterView />
          </div>
        </main>
      </div>
    </div>
  </div>
</template>
