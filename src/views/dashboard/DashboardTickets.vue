<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import StatusPill from '../../components/dashboard/StatusPill.vue'
import PassForm from '../../components/dashboard/PassForm.vue'
import { useEvents, createPass, updatePass, deletePass } from '../../stores/events'
import { useToasts } from '../../stores/toasts'
import { fmtCurrency, fmtNumber } from '../../data/organizer'

const router = useRouter()
const { events, passes, orders } = useEvents()
const toasts = useToasts()

const tab = ref('passes')

const passEvent = ref('all')
const passStatus = ref('Tous')
const passEvents = computed(() => [{ id: 'all', label: 'Tous les événements' }, ...events.value.map((e) => ({ id: e.id, label: e.title || '(sans titre)' }))])
const passStatuses = ['Tous', 'En vente', 'Brouillon', 'Invité', 'Épuisé']

const filteredPasses = computed(() =>
  passes.value.filter((t) => {
    const okEv = passEvent.value === 'all' ? true : t.eventId === passEvent.value
    const okSt = passStatus.value === 'Tous' ? true : t.status === passStatus.value
    return okEv && okSt
  }),
)

const passTotals = computed(() => ({
  passes: passes.value.length,
  sold: passes.value.reduce((s, t) => s + t.sold, 0),
  revenue: passes.value.reduce((s, t) => s + t.sold * t.price, 0),
  quota: passes.value.reduce((s, t) => s + t.quota, 0),
}))

const orderMethod = ref('Tous')
const orderStatus = ref('Tous')
const orderQuery = ref('')
const methods = ['Tous', 'Carte', 'Orange Money', 'MTN MoMo', 'Wave']
const orderStatuses = ['Tous', 'Payé', 'En attente', 'Remboursé']

const filteredOrders = computed(() => {
  const q = orderQuery.value.trim().toLowerCase()
  return orders.value.filter((o) => {
    const okM = orderMethod.value === 'Tous' ? true : o.method === orderMethod.value
    const okS = orderStatus.value === 'Tous' ? true : o.status === orderStatus.value
    const okQ = !q ? true : `${o.id} ${o.buyer} ${o.email} ${o.event}`.toLowerCase().includes(q)
    return okM && okS && okQ
  })
})

const orderTotals = computed(() => ({
  count: orders.value.length,
  paid: orders.value.filter((o) => o.status === 'Payé').length,
  pending: orders.value.filter((o) => o.status === 'En attente').length,
  refunded: orders.value.filter((o) => o.status === 'Remboursé').length,
}))

const eventName = (id) => events.value.find((e) => e.id === id)?.title || id

// Pass CRUD
const passModal = ref({ open: false, mode: 'create', pass: null, eventId: '' })
function openCreate() {
  const defaultEv = passEvent.value !== 'all' ? passEvent.value : events.value[0]?.id || ''
  if (!defaultEv) {
    toasts.warn('Crée d’abord un événement.', { title: 'Aucun événement' })
    router.push('/evenements/nouveau')
    return
  }
  passModal.value = { open: true, mode: 'create', pass: null, eventId: defaultEv }
}
function openEdit(p) {
  passModal.value = { open: true, mode: 'edit', pass: p, eventId: p.eventId }
}
function close() {
  passModal.value = { open: false, mode: 'create', pass: null, eventId: '' }
}
function onSubmit(payload) {
  if (passModal.value.mode === 'edit') {
    updatePass(passModal.value.pass.id, payload)
    toasts.success(`Pass "${payload.name}" mis à jour.`)
  } else {
    const created = createPass({ ...payload, eventId: passModal.value.eventId })
    toasts.success(`Pass "${created.name}" créé.`)
  }
  close()
}
function onDelete(id) {
  const p = passes.value.find((x) => x.id === id)
  if (!p) return
  if (confirm(`Supprimer le pass "${p.name}" ?`)) {
    deletePass(id)
    toasts.success('Pass supprimé.')
  }
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Billets"
      title="Passes & commandes"
      desc="Crée et gère tous les pass de tes éditions. Suivi temps réel des ventes."
    >
      <template #actions>
        <Btn variant="primary" @click="openCreate">+ Créer un pass</Btn>
        <Btn variant="secondary">Exporter</Btn>
      </template>

      <div class="flex gap-2">
        <button
          class="h-10 px-4 rounded-full border text-sm font-semibold transition"
          :class="tab === 'passes' ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
          @click="tab = 'passes'"
        >Formules</button>
        <button
          class="h-10 px-4 rounded-full border text-sm font-semibold transition"
          :class="tab === 'orders' ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
          @click="tab = 'orders'"
        >Commandes</button>
      </div>
    </PageHeader>

    <transition
      mode="out-in"
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div v-if="tab === 'passes'" :key="'passes'" class="space-y-6">
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatTile label="Formules" :value="passTotals.passes" sub="actives & brouillons" />
          <StatTile label="Billets vendus" :value="fmtNumber(passTotals.sold)" sub="cumul" tone="success" />
          <StatTile label="Quota total" :value="fmtNumber(passTotals.quota)" sub="places" />
          <StatTile label="Revenu simulé" :value="fmtCurrency(passTotals.revenue)" sub="brut" tone="success" />
        </section>

        <section class="flex flex-col sm:flex-row gap-2 sm:items-center">
          <select v-model="passEvent" class="h-11 rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
            <option v-for="e in passEvents" :key="e.id" :value="e.id">{{ e.label }}</option>
          </select>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="s in passStatuses"
              :key="s"
              class="h-10 px-4 rounded-full border text-sm font-semibold transition"
              :class="s === passStatus ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
              @click="passStatus = s"
            >{{ s }}</button>
          </div>
        </section>

        <Card class="overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="bg-surface-2 text-[11px] font-black uppercase tracking-[0.2em] text-txt-2">
                <tr>
                  <th class="text-left px-4 py-3">Pass</th>
                  <th class="text-left px-4 py-3 hidden md:table-cell">Événement</th>
                  <th class="text-right px-4 py-3">Prix</th>
                  <th class="text-right px-4 py-3">Vendus / Quota</th>
                  <th class="text-left px-4 py-3 hidden lg:table-cell">Progression</th>
                  <th class="text-right px-4 py-3">Statut</th>
                  <th class="text-right px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="t in filteredPasses" :key="t.id" class="border-t border-border">
                  <td class="px-4 py-3">
                    <div class="flex items-center gap-2">
                      <span class="font-black text-txt">{{ t.name }}</span>
                      <span v-if="t.highlight" class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">★</span>
                    </div>
                  </td>
                  <td class="px-4 py-3 hidden md:table-cell text-txt-2 truncate max-w-[200px]">{{ eventName(t.eventId) }}</td>
                  <td class="px-4 py-3 text-right text-txt tabular-nums">{{ fmtCurrency(t.price) }}</td>
                  <td class="px-4 py-3 text-right text-txt tabular-nums">{{ fmtNumber(t.sold) }} / {{ fmtNumber(t.quota) }}</td>
                  <td class="px-4 py-3 hidden lg:table-cell">
                    <div class="h-2 w-32 rounded-full bg-surface-2 overflow-hidden border border-border">
                      <div class="h-full rounded-full bg-accent" :style="{ width: `${Math.min(100, Math.round((t.sold / t.quota) * 100))}%` }" />
                    </div>
                  </td>
                  <td class="px-4 py-3 text-right"><StatusPill :value="t.status" /></td>
                  <td class="px-4 py-3 text-right">
                    <div class="inline-flex gap-1.5">
                      <Btn variant="secondary" size="sm" @click="openEdit(t)">Éditer</Btn>
                      <Btn variant="pill" size="sm" class="text-danger" @click="onDelete(t.id)">Suppr.</Btn>
                    </div>
                  </td>
                </tr>
                <tr v-if="filteredPasses.length === 0">
                  <td colspan="7" class="px-4 py-10 text-center">
                    <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Aucun pass</div>
                    <div class="mt-1 text-lg font-black tracking-tight text-txt">Crée le premier pass</div>
                    <Btn variant="primary" class="mt-4" @click="openCreate">+ Créer un pass</Btn>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div v-else :key="'orders'" class="space-y-6">
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatTile label="Total" :value="orderTotals.count" sub="commandes" />
          <StatTile label="Payées" :value="orderTotals.paid" sub="encaissées" tone="success" />
          <StatTile label="En attente" :value="orderTotals.pending" sub="à valider" tone="warn" />
          <StatTile label="Remboursées" :value="orderTotals.refunded" sub="retournées" tone="danger" />
        </section>

        <section class="flex flex-col lg:flex-row gap-2 lg:items-center lg:justify-between">
          <div class="flex flex-wrap gap-2">
            <button
              v-for="s in orderStatuses"
              :key="s"
              class="h-10 px-4 rounded-full border text-sm font-semibold transition"
              :class="s === orderStatus ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
              @click="orderStatus = s"
            >{{ s }}</button>
          </div>
          <div class="flex gap-2">
            <select v-model="orderMethod" class="h-11 rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
              <option v-for="m in methods" :key="m" :value="m">{{ m }}</option>
            </select>
            <input v-model="orderQuery" class="h-11 w-full lg:w-[280px] rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" placeholder="Rechercher (n°, nom, email)…" />
          </div>
        </section>

        <Card class="overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="bg-surface-2 text-[11px] font-black uppercase tracking-[0.2em] text-txt-2">
                <tr>
                  <th class="text-left px-4 py-3">N°</th>
                  <th class="text-left px-4 py-3">Acheteur</th>
                  <th class="text-left px-4 py-3 hidden lg:table-cell">Événement</th>
                  <th class="text-left px-4 py-3 hidden sm:table-cell">Pass</th>
                  <th class="text-left px-4 py-3 hidden md:table-cell">Méthode</th>
                  <th class="text-right px-4 py-3">Total</th>
                  <th class="text-right px-4 py-3">Statut</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="o in filteredOrders" :key="o.id" class="border-t border-border">
                  <td class="px-4 py-3 font-black text-txt tabular-nums">{{ o.id }}</td>
                  <td class="px-4 py-3">
                    <div class="text-txt font-semibold">{{ o.buyer }}</div>
                    <div class="text-[11px] text-txt-2">{{ o.email }}</div>
                  </td>
                  <td class="px-4 py-3 hidden lg:table-cell text-txt-2 truncate max-w-[240px]">{{ o.event }}</td>
                  <td class="px-4 py-3 hidden sm:table-cell text-txt">{{ o.pass }}</td>
                  <td class="px-4 py-3 hidden md:table-cell text-txt-2">{{ o.method }}</td>
                  <td class="px-4 py-3 text-right text-txt tabular-nums">{{ fmtCurrency(o.total) }}</td>
                  <td class="px-4 py-3 text-right"><StatusPill :value="o.status" /></td>
                </tr>
                <tr v-if="filteredOrders.length === 0">
                  <td colspan="7" class="px-4 py-8 text-center text-txt-2">Aucune commande ne correspond aux filtres.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </transition>

    <Teleport to="body">
    <transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="passModal.open" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto scrollbar-thin">
          <div class="min-h-dvh w-full flex items-start sm:items-center justify-center p-4">
            <Card class="w-full max-w-[640px] p-6 relative">
          <button class="absolute top-4 right-4 h-9 w-9 rounded-xl border border-border bg-surface-2 text-txt" @click="close">✕</button>
          <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">{{ passModal.mode === 'edit' ? 'Éditer' : 'Nouveau' }}</div>
          <div class="mt-2 text-2xl font-black tracking-tight text-txt">
            {{ passModal.mode === 'edit' ? 'Modifier le pass' : 'Créer un pass' }}
          </div>
          <div v-if="passModal.mode === 'create'" class="mt-4">
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Événement associé</div>
              <select v-model="passModal.eventId" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
                <option v-for="e in events" :key="e.id" :value="e.id">{{ e.title || '(sans titre)' }}</option>
              </select>
            </label>
          </div>
          <div class="mt-5">
            <PassForm
              :initial="passModal.pass"
              :event-id="passModal.eventId"
              :submit-label="passModal.mode === 'edit' ? 'Enregistrer' : 'Créer le pass'"
              @submit="onSubmit"
              @cancel="close"
            />
          </div>
        </Card>
        </div>
      </div>
    </transition>
    </Teleport>
  </div>
</template>
