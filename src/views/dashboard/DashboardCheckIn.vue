<script setup>
import { computed, ref } from 'vue'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import { useEvents, updateParticipant } from '../../stores/events'
import { fmtNumber } from '../../data/organizer'

const { events, participants } = useEvents()

const code = ref('')
const last = ref(null)
const history = ref([])
const fullscreen = ref(false)
const eventFilter = ref('all')

const eventOptions = computed(() => [{ id: 'all', label: 'Tous événements' }, ...events.value.map((e) => ({ id: e.id, label: e.title || '(sans titre)' }))])

const checkinsCount = computed(() => {
  if (eventFilter.value === 'all') return participants.value.filter((p) => p.checkedIn).length
  return participants.value.filter((p) => p.checkedIn && p.eventId === eventFilter.value).length
})

const pendingCount = computed(() => {
  if (eventFilter.value === 'all') return participants.value.filter((p) => !p.checkedIn).length
  return participants.value.filter((p) => !p.checkedIn && p.eventId === eventFilter.value).length
})

const normalized = computed(() => code.value.trim().toUpperCase())

function validate() {
  const c = normalized.value
  if (!c) return
  let match = participants.value.find((p) => p.id === c)
  if (match && eventFilter.value !== 'all' && match.eventId !== eventFilter.value) match = undefined
  let entry
  if (match) {
    if (match.checkedIn) {
      entry = { ok: false, code: c, message: `Déjà scanné · ${match.name}`, at: new Date() }
    } else {
      updateParticipant(match.id, { checkedIn: true, status: 'Check-in' })
      entry = { ok: true, code: c, message: `Entrée validée · ${match.name} (${match.pass})`, at: new Date() }
    }
  } else {
    entry = { ok: false, code: c, message: `Code inconnu (${c})`, at: new Date() }
  }
  last.value = entry
  history.value = [entry, ...history.value].slice(0, 8)
  code.value = ''
}

function toggleFullscreen() {
  fullscreen.value = !fullscreen.value
}

const scanners = [
  { name: 'Entrée principale', status: 'Active', scans: 412 },
  { name: 'Entrée VIP', status: 'Active', scans: 128 },
  { name: 'Entrée artistes', status: 'Active', scans: 48 },
  { name: 'Entrée staff', status: 'Suspendu', scans: 24 },
]
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Check-in"
      title="Mode plein écran"
      desc="Saisie ou scan du code participant. Feedback immédiat, historique des 8 derniers scans. Liaison directe avec le store."
    >
      <template #actions>
        <Btn variant="primary" @click="toggleFullscreen">
          {{ fullscreen ? 'Quitter plein écran' : 'Passer en plein écran' }}
        </Btn>
        <Btn as="a" href="/participants" variant="secondary">Table participants</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Check-in" :value="fmtNumber(checkinsCount)" sub="validés" tone="success" />
      <StatTile label="En attente" :value="fmtNumber(pendingCount)" sub="à valider" tone="warn" />
      <StatTile label="Scanners" :value="scanners.filter((s) => s.status === 'Active').length" sub="actifs" />
      <StatTile label="Vitesse" :value="'1,8 /s'" sub="moyenne 5 min" />
    </section>

    <Card class="p-6 lg:p-8">
      <div class="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-3 lg:items-end">
        <label class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Événement</div>
          <select v-model="eventFilter" class="mt-2 h-14 rounded-2xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
            <option v-for="e in eventOptions" :key="e.id" :value="e.id">{{ e.label }}</option>
          </select>
        </label>
        <label class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Code participant</div>
          <input
            v-model="code"
            class="mt-2 h-14 w-full rounded-2xl border border-border bg-surface-2 px-5 text-xl font-black tracking-[0.3em] text-txt outline-none focus:border-accent/60"
            placeholder="P-000000"
            inputmode="latin"
            autofocus
            @keydown.enter.prevent="validate"
          />
        </label>
        <div class="flex gap-2">
          <Btn variant="primary" size="lg" @click="validate">Valider</Btn>
          <Btn variant="secondary" size="lg" @click="code = ''">Effacer</Btn>
        </div>
      </div>

      <transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0 translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1"
      >
        <div
          v-if="last"
          class="mt-6 rounded-2xl border p-6 flex items-center gap-4"
          :class="last.ok ? 'border-success/40 bg-success/10 text-success' : 'border-danger/40 bg-danger/10 text-danger'"
        >
          <div class="h-12 w-12 rounded-2xl grid place-items-center font-black text-2xl"
            :class="last.ok ? 'bg-success/20' : 'bg-danger/20'">
            {{ last.ok ? '✓' : '✕' }}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-[11px] font-black uppercase tracking-[0.3em]">{{ last.ok ? 'Bienvenue' : 'Refus' }}</div>
            <div class="mt-1 text-xl font-black tracking-tight">{{ last.message }}</div>
          </div>
          <div class="text-[11px] font-black uppercase tracking-[0.3em] opacity-70 tabular-nums">
            {{ last.at.toLocaleTimeString('fr-FR') }}
          </div>
        </div>
      </transition>
    </Card>

    <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card class="p-6 lg:col-span-2">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Historique</div>
            <div class="mt-1 text-2xl font-black tracking-tight text-txt">Derniers scans</div>
          </div>
          <Btn variant="secondary" size="sm" @click="history = []">Vider</Btn>
        </div>
        <ul v-if="history.length" class="mt-5 space-y-2">
          <li
            v-for="(h, i) in history"
            :key="i"
            class="rounded-xl border px-4 py-3 flex items-center gap-3 text-sm"
            :class="h.ok ? 'border-success/30 bg-success/5' : 'border-danger/30 bg-danger/5'"
          >
            <span class="h-2 w-2 rounded-full" :class="h.ok ? 'bg-success' : 'bg-danger'"></span>
            <span class="font-black tabular-nums" :class="h.ok ? 'text-success' : 'text-danger'">{{ h.code }}</span>
            <span class="text-txt truncate">{{ h.message }}</span>
            <span class="ml-auto text-xs text-txt-2 tabular-nums">{{ h.at.toLocaleTimeString('fr-FR') }}</span>
          </li>
        </ul>
        <div v-else class="mt-5 rounded-xl border border-dashed border-border bg-surface-2 p-8 text-center text-sm text-txt-2">
          Aucun scan pour le moment. Utilise un ID participant (ex: <span class="text-txt font-black">P-001</span>) pour tester.
        </div>
      </Card>

      <Card class="p-6">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Scanners</div>
        <div class="mt-1 text-2xl font-black tracking-tight text-txt">État en direct</div>
        <ul class="mt-4 space-y-2">
          <li v-for="s in scanners" :key="s.name" class="rounded-xl border border-border bg-surface-2 px-3 py-2.5 flex items-center justify-between">
            <div class="min-w-0">
              <div class="text-sm font-black text-txt truncate">{{ s.name }}</div>
              <div class="text-[11px] text-txt-2">{{ s.scans }} scans</div>
            </div>
            <span
              class="text-[10px] font-black uppercase tracking-[0.3em] px-2 py-1 rounded-full"
              :class="s.status === 'Active' ? 'bg-success/10 text-success border border-success/30' : 'bg-danger/10 text-danger border border-danger/30'"
            >{{ s.status }}</span>
          </li>
        </ul>
      </Card>
    </section>

    <transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="fullscreen" class="fixed inset-0 z-50 bg-bg flex flex-col">
        <div class="flex items-center justify-between p-6 border-b border-border">
          <div>
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Check-in · plein écran</div>
            <div class="mt-1 text-xl font-black tracking-tight text-txt">
              {{ eventFilter === 'all' ? 'Tous événements' : events.find((e) => e.id === eventFilter)?.title }}
            </div>
          </div>
          <Btn variant="secondary" @click="toggleFullscreen">Quitter</Btn>
        </div>
        <div class="flex-1 grid place-items-center p-6">
          <div class="w-full max-w-[720px]">
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-txt-2 text-center">Saisis ou scanne</div>
            <input
              v-model="code"
              class="mt-4 h-32 w-full rounded-3xl border border-border bg-surface px-8 text-5xl font-black tracking-[0.3em] text-txt text-center outline-none focus:border-accent"
              placeholder="P-000000"
              autofocus
              @keydown.enter.prevent="validate"
            />
            <div class="mt-6 flex justify-center gap-3">
              <Btn variant="primary" size="lg" @click="validate">Valider</Btn>
              <Btn variant="secondary" size="lg" @click="code = ''">Effacer</Btn>
            </div>
            <transition
              enter-active-class="transition duration-200"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-150"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <div
                v-if="last"
                class="mt-10 rounded-3xl border p-8 text-center"
                :class="last.ok ? 'border-success/40 bg-success/10 text-success' : 'border-danger/40 bg-danger/10 text-danger'"
              >
                <div class="text-7xl font-black">{{ last.ok ? '✓' : '✕' }}</div>
                <div class="mt-4 text-2xl font-black tracking-tight">{{ last.message }}</div>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
