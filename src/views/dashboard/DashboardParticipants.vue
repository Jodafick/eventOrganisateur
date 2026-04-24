<script setup>
import { computed, reactive, ref } from 'vue'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import StatusPill from '../../components/dashboard/StatusPill.vue'
import {
  useEvents,
  createParticipant,
  updateParticipant,
  deleteParticipant,
} from '../../stores/events'

const { events, participants, passes } = useEvents()

const q = ref('')
const status = ref('Tous')
const pass = ref('Tous')
const eventFilter = ref('Tous')
const statuses = ['Tous', 'Payé', 'Invité', 'Check-in', 'En attente']
const availablePasses = computed(() => ['Tous', ...Array.from(new Set(passes.value.map((p) => p.name)))])
const eventOptions = computed(() => ['Tous', ...events.value.map((e) => e.id)])

const filtered = computed(() => {
  const needle = q.value.trim().toLowerCase()
  return participants.value.filter((p) => {
    const okStatus = status.value === 'Tous' ? true : p.status === status.value
    const okPass = pass.value === 'Tous' ? true : p.pass === pass.value
    const okEv = eventFilter.value === 'Tous' ? true : p.eventId === eventFilter.value
    const okQ = !needle ? true : `${p.id} ${p.name} ${p.email} ${p.pass}`.toLowerCase().includes(needle)
    return okStatus && okPass && okEv && okQ
  })
})

function toggleCheckIn(id) {
  const p = participants.value.find((x) => x.id === id)
  if (!p) return
  updateParticipant(id, {
    checkedIn: !p.checkedIn,
    status: !p.checkedIn ? 'Check-in' : 'Payé',
  })
}

function removeRow(id) {
  if (confirm('Supprimer ce participant ?')) deleteParticipant(id)
}

const counters = computed(() => ({
  total: participants.value.length,
  paid: participants.value.filter((p) => p.status === 'Payé').length,
  invited: participants.value.filter((p) => p.status === 'Invité').length,
  checked: participants.value.filter((p) => p.checkedIn).length,
}))

const selected = reactive(new Set())
function toggleSelect(id) {
  selected.has(id) ? selected.delete(id) : selected.add(id)
}
function selectAll() {
  filtered.value.forEach((p) => selected.add(p.id))
}
function clearSelection() {
  selected.clear()
}
function bulkCheckin() {
  participants.value.forEach((p) => {
    if (selected.has(p.id)) {
      updateParticipant(p.id, { checkedIn: true, status: 'Check-in' })
    }
  })
  clearSelection()
}

function exportCsv() {
  const header = ['id', 'event', 'name', 'email', 'phone', 'pass', 'status'].join(',')
  const rows = filtered.value.map((p) => [p.id, p.eventId, p.name, p.email, p.phone || '', p.pass, p.status].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'participants.csv'
  a.click()
  URL.revokeObjectURL(url)
}

const addOpen = ref(false)
const draft = reactive({ name: '', email: '', phone: '', pass: 'Starter', status: 'Invité', eventId: '' })
function openAdd() {
  draft.eventId = events.value[0]?.id || ''
  addOpen.value = true
}
function createRow() {
  if (!draft.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email) || !draft.eventId) return
  createParticipant({ ...draft, checkedIn: draft.status === 'Check-in' })
  draft.name = ''
  draft.email = ''
  draft.phone = ''
  addOpen.value = false
}

function eventLabel(id) {
  return events.value.find((e) => e.id === id)?.title || id
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Participants"
      title="Recherche & tags"
      desc="Gère les inscrits: filtres, actions de masse, ajout manuel, export CSV."
    >
      <template #actions>
        <Btn variant="primary" @click="openAdd">+ Ajouter un participant</Btn>
        <Btn variant="secondary" @click="exportCsv">Exporter CSV</Btn>
        <Btn as="a" href="/check-in" variant="pill">Check-in</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Inscrits" :value="counters.total" sub="tous événements" />
      <StatTile label="Payés" :value="counters.paid" sub="encaissés" tone="success" />
      <StatTile label="Invités" :value="counters.invited" sub="gratuit" tone="warn" />
      <StatTile label="Check-in" :value="counters.checked" sub="validés" tone="success" />
    </section>

    <section class="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="s in statuses"
          :key="s"
          class="h-10 px-4 rounded-full border text-sm font-semibold transition"
          :class="s === status ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
          @click="status = s"
        >{{ s }}</button>
      </div>
      <div class="flex gap-2">
        <select v-model="eventFilter" class="h-11 rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
          <option v-for="id in eventOptions" :key="id" :value="id">{{ id === 'Tous' ? 'Tous événements' : eventLabel(id) }}</option>
        </select>
        <select v-model="pass" class="h-11 rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
          <option v-for="p in availablePasses" :key="p" :value="p">{{ p }}</option>
        </select>
        <input
          v-model="q"
          type="text"
          class="h-11 w-full lg:w-[280px] rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          placeholder="Rechercher (nom, email, id)…"
        />
      </div>
    </section>

    <transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <Card v-if="selected.size > 0" class="p-4 flex flex-wrap items-center gap-3">
        <div class="text-sm text-txt-2">{{ selected.size }} sélectionné{{ selected.size > 1 ? 's' : '' }}</div>
        <div class="ml-auto flex gap-2">
          <Btn variant="secondary" size="sm" @click="clearSelection">Annuler</Btn>
          <Btn variant="primary" size="sm" @click="bulkCheckin">Valider check-in</Btn>
        </div>
      </Card>
    </transition>

    <Card class="overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-surface-2 text-[11px] font-black uppercase tracking-[0.2em] text-txt-2">
            <tr>
              <th class="text-left px-4 py-3 w-10">
                <button class="h-5 w-5 rounded border border-border bg-surface grid place-items-center" @click="filtered.every((p) => selected.has(p.id)) ? clearSelection() : selectAll()">
                  <span v-if="filtered.length > 0 && filtered.every((p) => selected.has(p.id))" class="text-accent font-black">✓</span>
                </button>
              </th>
              <th class="text-left px-4 py-3">ID</th>
              <th class="text-left px-4 py-3">Participant</th>
              <th class="text-left px-4 py-3 hidden lg:table-cell">Événement</th>
              <th class="text-left px-4 py-3 hidden md:table-cell">Email</th>
              <th class="text-left px-4 py-3">Pass</th>
              <th class="text-left px-4 py-3">Statut</th>
              <th class="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in filtered" :key="p.id" class="border-t border-border" :class="selected.has(p.id) ? 'bg-accent/5' : ''">
              <td class="px-4 py-3">
                <button class="h-5 w-5 rounded border border-border bg-surface grid place-items-center" @click="toggleSelect(p.id)">
                  <span v-if="selected.has(p.id)" class="text-accent font-black">✓</span>
                </button>
              </td>
              <td class="px-4 py-3 font-black text-txt tabular-nums">{{ p.id }}</td>
              <td class="px-4 py-3 text-txt">{{ p.name }}</td>
              <td class="px-4 py-3 hidden lg:table-cell text-txt-2 truncate max-w-[200px]">{{ eventLabel(p.eventId) }}</td>
              <td class="px-4 py-3 hidden md:table-cell text-txt-2">{{ p.email }}</td>
              <td class="px-4 py-3 text-txt">{{ p.pass }}</td>
              <td class="px-4 py-3"><StatusPill :value="p.status" /></td>
              <td class="px-4 py-3 text-right">
                <div class="inline-flex gap-1.5">
                  <Btn variant="secondary" size="sm" @click="toggleCheckIn(p.id)">{{ p.checkedIn ? 'Annuler' : 'Valider' }}</Btn>
                  <Btn variant="pill" size="sm" :as="'a'" :href="`mailto:${p.email}`">Email</Btn>
                  <Btn variant="pill" size="sm" class="text-danger" @click="removeRow(p.id)">Suppr.</Btn>
                </div>
              </td>
            </tr>
            <tr v-if="filtered.length === 0">
              <td colspan="8" class="px-4 py-8 text-center text-txt-2">Aucun participant ne correspond aux filtres.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>

    <Teleport to="body">
    <transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="addOpen" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto scrollbar-thin">
          <div class="min-h-dvh w-full flex items-start sm:items-center justify-center p-4">
            <Card class="w-full max-w-[520px] p-6 relative">
          <button class="absolute top-4 right-4 h-9 w-9 rounded-xl border border-border bg-surface-2 text-txt" @click="addOpen = false">✕</button>
          <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Nouveau</div>
          <div class="mt-2 text-2xl font-black tracking-tight text-txt">Ajouter un participant</div>
          <form class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3" @submit.prevent="createRow">
            <label class="block sm:col-span-2">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Événement</div>
              <select v-model="draft.eventId" required class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
                <option value="" disabled>Sélectionner…</option>
                <option v-for="e in events" :key="e.id" :value="e.id">{{ e.title || '(sans titre)' }}</option>
              </select>
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Nom</div>
              <input v-model="draft.name" required class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" />
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Email</div>
              <input v-model="draft.email" type="email" required class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" />
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Téléphone</div>
              <input v-model="draft.phone" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" />
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Pass</div>
              <input v-model="draft.pass" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" placeholder="Starter / Pro / VIP" />
            </label>
            <label class="block sm:col-span-2">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Statut</div>
              <select v-model="draft.status" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
                <option>Invité</option>
                <option>Payé</option>
                <option>Check-in</option>
                <option>En attente</option>
              </select>
            </label>
            <div class="sm:col-span-2 flex justify-end gap-2">
              <Btn variant="secondary" type="button" @click="addOpen = false">Annuler</Btn>
              <Btn variant="primary" type="submit">Ajouter</Btn>
            </div>
          </form>
        </Card>
        </div>
      </div>
    </transition>
    </Teleport>
  </div>
</template>
