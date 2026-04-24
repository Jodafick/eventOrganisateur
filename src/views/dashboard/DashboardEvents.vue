<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import StatusPill from '../../components/dashboard/StatusPill.vue'
import { useEvents, deleteEvent, duplicateEvent, updateEvent } from '../../stores/events'
import { useToasts } from '../../stores/toasts'
import { EVENTFLOW } from '../../data/event'
import { fmtNumber } from '../../data/organizer'

const router = useRouter()
const { events, passesByEvent, participantsByEvent } = useEvents()
const toasts = useToasts()

const query = ref('')
const category = ref('Tous')
const status = ref('Tous')
const categories = ['Tous', ...EVENTFLOW.categories.filter((c) => c !== 'Tous')]
const statuses = ['Tous', 'Publié', 'Brouillon']

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return events.value
    .filter((e) => {
      const okCat = category.value === 'Tous' ? true : e.category === category.value
      const okStatus = status.value === 'Tous' ? true : e.status === status.value
      const okQ = !q ? true : `${e.title} ${e.venue} ${e.city}`.toLowerCase().includes(q)
      return okCat && okStatus && okQ
    })
    .slice()
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
})

const totals = computed(() => ({
  count: events.value.length,
  published: events.value.filter((e) => e.status === 'Publié').length,
  tickets: events.value.reduce((s, e) => {
    return s + passesByEvent(e.id).reduce((x, p) => x + p.sold, 0)
  }, 0),
  capacity: events.value.reduce((s, e) => s + (e.capacity || 0), 0),
}))

function soldFor(eventId) {
  return passesByEvent(eventId).reduce((s, p) => s + p.sold, 0)
}
function participantsCount(eventId) {
  return participantsByEvent(eventId).length
}

function openDetail(id) {
  router.push(`/evenements/${id}`)
}
function edit(id) {
  router.push(`/evenements/${id}/editer`)
}
function duplicate(id) {
  const clone = duplicateEvent(id)
  if (clone) toasts.info(`Copie créée: ${clone.title}`, { title: 'Événement dupliqué' })
}
function togglePublish(e) {
  const next = e.status === 'Publié' ? 'Brouillon' : 'Publié'
  updateEvent(e.id, { status: next })
  toasts.success(next === 'Publié' ? 'Événement publié.' : 'Événement dépublié.')
}

const confirmDelete = ref(null)
function requestDelete(id) {
  confirmDelete.value = id
}
function doDelete() {
  if (confirmDelete.value) {
    const ev = events.value.find((e) => e.id === confirmDelete.value)
    deleteEvent(confirmDelete.value)
    toasts.success(`"${ev?.title || 'Événement'}" supprimé.`)
  }
  confirmDelete.value = null
}

function formatDate(iso) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
  } catch {
    return iso
  }
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Événements"
      title="Liste & KPIs"
      desc="Crée, édite, publie ou archive tes éditions. Tous les champs éditables depuis la fiche détail."
    >
      <template #actions>
        <Btn as="a" href="/evenements/nouveau" variant="primary">+ Nouvel événement</Btn>
        <Btn as="a" href="/evenements" variant="secondary">Vitrine publique</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Total" :value="totals.count" sub="événements" />
      <StatTile label="Publiés" :value="totals.published" sub="visibles vitrine" tone="success" trend="Live" />
      <StatTile label="Billets vendus" :value="fmtNumber(totals.tickets)" sub="cumul saison" />
      <StatTile label="Capacité" :value="fmtNumber(totals.capacity)" sub="places ouvertes" />
    </section>

    <section class="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="c in categories"
          :key="c"
          class="h-10 px-4 rounded-full border text-sm font-semibold transition"
          :class="c === category ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
          @click="category = c"
        >{{ c }}</button>
      </div>
      <div class="flex gap-2">
        <select
          v-model="status"
          class="h-11 rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
        >
          <option v-for="s in statuses" :key="s" :value="s">{{ s }}</option>
        </select>
        <input
          v-model="query"
          type="text"
          class="h-11 w-full lg:w-[320px] rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          placeholder="Rechercher (titre, lieu, ville)…"
        />
      </div>
    </section>

    <section class="grid grid-cols-1 xl:grid-cols-2 gap-4">
      <Card v-for="e in filtered" :key="e.id" class="p-5 transition hover:border-accent/50">
        <div class="flex gap-4">
          <div class="h-24 w-36 rounded-xl overflow-hidden border border-border shrink-0 hidden sm:block">
            <img v-if="e.image" :src="e.image" :alt="e.title" class="h-full w-full object-cover" />
            <div v-else class="h-full w-full bg-surface-2 grid place-items-center text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Sans image</div>
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">{{ e.category }}</div>
                  <StatusPill :value="e.status" />
                  <span v-if="e.featured" class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">★ Featured</span>
                </div>
                <button type="button" class="mt-1.5 text-left text-xl font-black tracking-tight text-txt hover:text-accent truncate block w-full" @click="openDetail(e.id)">
                  {{ e.title || '(Sans titre)' }}
                </button>
                <div class="mt-1 text-sm text-txt-2">{{ e.venue || '—' }} · {{ e.city }} · {{ formatDate(e.date) }}</div>
              </div>
            </div>

            <div class="mt-4 grid grid-cols-3 gap-2">
              <div class="rounded-xl border border-border bg-surface-2 px-3 py-2">
                <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Billets</div>
                <div class="text-sm font-black text-txt tabular-nums">{{ fmtNumber(soldFor(e.id)) }}</div>
              </div>
              <div class="rounded-xl border border-border bg-surface-2 px-3 py-2">
                <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Inscrits</div>
                <div class="text-sm font-black text-txt tabular-nums">{{ fmtNumber(participantsCount(e.id)) }}</div>
              </div>
              <div class="rounded-xl border border-border bg-surface-2 px-3 py-2">
                <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Capacité</div>
                <div class="text-sm font-black text-txt tabular-nums">{{ fmtNumber(e.capacity) }}</div>
              </div>
            </div>

            <div class="mt-3 flex flex-wrap gap-2">
              <span v-for="t in e.tags" :key="t" class="px-2.5 py-1 rounded-full border border-border bg-surface text-[11px] font-semibold text-txt">{{ t }}</span>
            </div>

            <div class="mt-4 flex flex-wrap gap-2">
              <Btn variant="primary" size="sm" @click="openDetail(e.id)">Ouvrir</Btn>
              <Btn variant="secondary" size="sm" @click="edit(e.id)">Modifier</Btn>
              <Btn variant="pill" size="sm" @click="togglePublish(e)">{{ e.status === 'Publié' ? 'Dépublier' : 'Publier' }}</Btn>
              <Btn variant="pill" size="sm" @click="duplicate(e.id)">Dupliquer</Btn>
              <Btn variant="pill" size="sm" @click="requestDelete(e.id)">Supprimer</Btn>
            </div>
          </div>
        </div>
      </Card>

      <Card v-if="filtered.length === 0" class="p-8 text-center xl:col-span-2">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Aucun résultat</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">Crée ta première édition.</div>
        <Btn as="a" href="/evenements/nouveau" variant="primary" class="mt-5">+ Nouvel événement</Btn>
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
      <div v-if="confirmDelete" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto scrollbar-thin">
          <div class="min-h-dvh w-full flex items-start sm:items-center justify-center p-4">
            <Card class="w-full max-w-[480px] p-6">
          <div class="text-[12px] font-black uppercase tracking-[0.3em] text-danger">Suppression</div>
          <div class="mt-2 text-2xl font-black tracking-tight text-txt">Confirmer la suppression</div>
          <p class="mt-2 text-sm text-txt-2">
            Cette action supprime définitivement l’événement, ses passes, ses participants et ses commandes. Non réversible.
          </p>
          <div class="mt-6 flex justify-end gap-2">
            <Btn variant="secondary" @click="confirmDelete = null">Annuler</Btn>
            <Btn variant="primary" class="bg-danger hover:brightness-110" @click="doDelete">Supprimer définitivement</Btn>
          </div>
        </Card>
        </div>
      </div>
    </transition>
    </Teleport>
  </div>
</template>
