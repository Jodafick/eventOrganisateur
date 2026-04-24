<script setup>
import { computed, reactive, ref } from 'vue'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import StatusPill from '../../components/dashboard/StatusPill.vue'
import { ORGANIZER } from '../../data/organizer'

const staff = reactive([...ORGANIZER.staff])

const q = ref('')
const role = ref('Tous')
const roles = ['Tous', ...ORGANIZER.staffRoles]

const filtered = computed(() => {
  const needle = q.value.trim().toLowerCase()
  return staff.filter((s) => {
    const okR = role.value === 'Tous' ? true : s.role === role.value
    const okQ = !needle ? true : `${s.name} ${s.email} ${s.scope}`.toLowerCase().includes(needle)
    return okR && okQ
  })
})

const counters = computed(() => ({
  total: staff.length,
  active: staff.filter((s) => s.status === 'Active').length,
  invited: staff.filter((s) => s.status === 'Invité').length,
  suspended: staff.filter((s) => s.status === 'Suspendu').length,
}))

const inviteOpen = ref(false)
const draft = reactive({ name: '', email: '', role: 'Editor', scope: '' })

function invite() {
  if (!draft.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) return
  staff.push({
    id: `s-${Date.now()}`,
    name: draft.name,
    email: draft.email,
    role: draft.role,
    scope: draft.scope || '—',
    status: 'Invité',
  })
  draft.name = ''
  draft.email = ''
  draft.scope = ''
  inviteOpen.value = false
}

function initials(name) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
}

function toggleStatus(id) {
  const m = staff.find((s) => s.id === id)
  if (!m) return
  m.status = m.status === 'Active' ? 'Suspendu' : 'Active'
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Staff"
      title="Membres & rôles"
      desc="Gère l’équipe, les permissions et les invitations. Chaque rôle a un périmètre différent."
    >
      <template #actions>
        <Btn variant="primary" @click="inviteOpen = true">+ Inviter un membre</Btn>
        <Btn variant="secondary">Documentation rôles</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Équipe" :value="counters.total" sub="membres totaux" />
      <StatTile label="Actifs" :value="counters.active" sub="accès ouverts" tone="success" />
      <StatTile label="Invités" :value="counters.invited" sub="en attente" tone="warn" />
      <StatTile label="Suspendus" :value="counters.suspended" sub="accès bloqué" tone="danger" />
    </section>

    <section class="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="r in roles"
          :key="r"
          class="h-10 px-4 rounded-full border text-sm font-semibold transition"
          :class="r === role ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
          @click="role = r"
        >{{ r }}</button>
      </div>
      <input
        v-model="q"
        type="text"
        class="h-11 w-full lg:w-[320px] rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
        placeholder="Rechercher (nom, email, périmètre)…"
      />
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <Card v-for="m in filtered" :key="m.id" class="p-5">
        <div class="flex items-start gap-4">
          <div class="h-12 w-12 rounded-2xl bg-accent/20 grid place-items-center text-accent font-black shrink-0">
            {{ initials(m.name) }}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2">
              <div class="text-sm font-black text-txt truncate">{{ m.name }}</div>
              <StatusPill :value="m.status" />
            </div>
            <div class="mt-0.5 text-xs text-txt-2 truncate">{{ m.email }}</div>
            <div class="mt-3 flex flex-wrap gap-2">
              <span class="px-2.5 py-1 rounded-full border border-border bg-surface-2 text-[11px] font-black uppercase tracking-[0.2em] text-accent">{{ m.role }}</span>
              <span class="px-2.5 py-1 rounded-full border border-border bg-surface text-[11px] font-semibold text-txt-2">{{ m.scope }}</span>
            </div>
          </div>
        </div>
        <div class="mt-5 flex gap-2">
          <Btn variant="secondary" size="sm" class="flex-1" @click="toggleStatus(m.id)">
            {{ m.status === 'Active' ? 'Suspendre' : 'Activer' }}
          </Btn>
          <Btn variant="pill" size="sm" :as="'a'" :href="`mailto:${m.email}`">Email</Btn>
        </div>
      </Card>

      <Card v-if="filtered.length === 0" class="p-8 text-center md:col-span-2 xl:col-span-3">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Aucun membre</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">Essaie un autre rôle.</div>
      </Card>
    </section>

    <Teleport to="body">
    <transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="inviteOpen" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto scrollbar-thin">
          <div class="min-h-dvh w-full flex items-start sm:items-center justify-center p-4">
            <Card class="w-full max-w-[520px] p-6 relative">
          <button class="absolute top-4 right-4 h-9 w-9 rounded-xl border border-border bg-surface-2 text-txt" @click="inviteOpen = false">✕</button>
          <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Inviter</div>
          <div class="mt-2 text-2xl font-black tracking-tight text-txt">Nouveau membre</div>
          <form class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3" @submit.prevent="invite">
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Nom</div>
              <input v-model="draft.name" required class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" />
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Email</div>
              <input v-model="draft.email" type="email" required class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" />
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Rôle</div>
              <select v-model="draft.role" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
                <option v-for="r in ORGANIZER.staffRoles" :key="r" :value="r">{{ r }}</option>
              </select>
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Périmètre</div>
              <input v-model="draft.scope" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" placeholder="Ex: Production" />
            </label>
            <div class="sm:col-span-2 mt-2 flex justify-end gap-2">
              <Btn variant="secondary" type="button" @click="inviteOpen = false">Annuler</Btn>
              <Btn variant="primary" type="submit">Envoyer l’invitation</Btn>
            </div>
          </form>
        </Card>
        </div>
      </div>
    </transition>
    </Teleport>
  </div>
</template>
