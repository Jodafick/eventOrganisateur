<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import StatusPill from '../../components/dashboard/StatusPill.vue'
import PassForm from '../../components/dashboard/PassForm.vue'
import {
  useEvents,
  deleteEvent,
  updateEvent,
  createPass,
  updatePass,
  deletePass,
} from '../../stores/events'
import { useToasts } from '../../stores/toasts'
import { EVENTFLOW } from '../../data/event'
import { fmtCurrency, fmtNumber } from '../../data/organizer'

const props = defineProps({ id: { type: String, default: '' } })
const route = useRoute()
const router = useRouter()
const { getEvent, passesByEvent, participantsByEvent } = useEvents()
const toasts = useToasts()

const eventId = computed(() => props.id || String(route.params.id || ''))
const event = computed(() => getEvent(eventId.value))
const passes = computed(() => passesByEvent(eventId.value))
const participants = computed(() => participantsByEvent(eventId.value))

const tabs = [
  { key: 'infos', label: 'Infos' },
  { key: 'billetterie', label: 'Billetterie' },
  { key: 'programme', label: 'Programme' },
  { key: 'participants', label: 'Participants' },
]
const active = ref('infos')

// Pass CRUD
const passModal = ref({ open: false, mode: 'create', pass: null })
function openCreatePass() {
  passModal.value = { open: true, mode: 'create', pass: null }
}
function openEditPass(p) {
  passModal.value = { open: true, mode: 'edit', pass: p }
}
function closePassModal() {
  passModal.value = { open: false, mode: 'create', pass: null }
}
function onPassSubmit(payload) {
  if (passModal.value.mode === 'edit') {
    updatePass(passModal.value.pass.id, payload)
    toasts.success(`Pass "${payload.name}" mis à jour.`)
  } else {
    const created = createPass({ ...payload, eventId: eventId.value })
    toasts.success(`Pass "${created.name}" créé.`)
  }
  closePassModal()
}
function onPassDelete(id) {
  const p = passes.value.find((x) => x.id === id)
  if (!p) return
  if (confirm(`Supprimer le pass "${p.name}" ?`)) {
    deletePass(id)
    toasts.success('Pass supprimé.')
  }
}

const confirmDelete = ref(false)
function doDelete() {
  const title = event.value?.title
  deleteEvent(eventId.value)
  toasts.success(`"${title || 'Événement'}" supprimé.`)
  router.push('/evenements')
}
function togglePublish() {
  if (!event.value) return
  const next = event.value.status === 'Publié' ? 'Brouillon' : 'Publié'
  updateEvent(eventId.value, { status: next })
  toasts.success(next === 'Publié' ? 'Événement publié.' : 'Événement dépublié.')
}

function formatDate(iso) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })
  } catch {
    return iso
  }
}

const soldTotal = computed(() => passes.value.reduce((s, p) => s + p.sold, 0))
const revenueTotal = computed(() => passes.value.reduce((s, p) => s + p.sold * p.price, 0))
const quotaTotal = computed(() => passes.value.reduce((s, p) => s + p.quota, 0))
</script>

<template>
  <div v-if="event" class="space-y-6">
    <PageHeader
      :eyebrow="`${event.category} · ${formatDate(event.date)}${event.endDate && event.endDate !== event.date ? ' → ' + formatDate(event.endDate) : ''}`"
      :title="event.title || '(Sans titre)'"
      :desc="event.summary"
    >
      <template #actions>
        <Btn :as="'a'" :href="`/evenements/${event.id}`" variant="secondary">Voir vitrine</Btn>
        <Btn :as="'a'" :href="`/evenements/${event.id}/editer`" variant="primary">Modifier</Btn>
      </template>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="t in tabs"
            :key="t.key"
            class="h-10 px-4 rounded-full border text-sm font-semibold transition"
            :class="t.key === active ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
            @click="active = t.key"
          >{{ t.label }}</button>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <StatusPill :value="event.status" />
          <Btn variant="pill" size="sm" @click="togglePublish">{{ event.status === 'Publié' ? 'Dépublier' : 'Publier' }}</Btn>
          <Btn variant="pill" size="sm" class="text-danger hover:border-danger/50" @click="confirmDelete = true">Supprimer</Btn>
        </div>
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
      <div :key="active" class="space-y-6">
        <!-- INFOS -->
        <div v-if="active === 'infos'" class="space-y-6">
          <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatTile label="Capacité" :value="fmtNumber(event.capacity)" sub="places" />
            <StatTile label="Billets vendus" :value="fmtNumber(soldTotal)" sub="cumul passes" tone="success" />
            <StatTile label="Inscrits" :value="participants.length" sub="participants" />
            <StatTile label="Check-in" :value="participants.filter((p) => p.checkedIn).length" sub="validés" tone="success" />
          </section>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card class="p-6 lg:col-span-2">
              <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Informations pratiques</div>
              <div class="mt-2 text-2xl font-black tracking-tight text-txt">Détails de l’édition</div>
              <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="rounded-xl border border-border bg-surface-2 p-4">
                  <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Lieu</div>
                  <div class="mt-1 text-sm font-semibold text-txt">{{ event.venue || '—' }}</div>
                  <div class="text-xs text-txt-2">{{ event.city }}<span v-if="event.address"> · {{ event.address }}</span></div>
                </div>
                <div class="rounded-xl border border-border bg-surface-2 p-4">
                  <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Calendrier</div>
                  <div class="mt-1 text-sm font-semibold text-txt">{{ formatDate(event.date) }}<span v-if="event.endDate && event.endDate !== event.date"> → {{ formatDate(event.endDate) }}</span></div>
                  <div class="text-xs text-txt-2">{{ event.startTime }} – {{ event.endTime }}</div>
                </div>
                <div class="rounded-xl border border-border bg-surface-2 p-4 sm:col-span-2">
                  <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Description</div>
                  <p class="mt-1 text-sm text-txt-2 leading-relaxed whitespace-pre-wrap">{{ event.description || 'Aucune description.' }}</p>
                </div>
                <div class="rounded-xl border border-border bg-surface-2 p-4">
                  <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Tags</div>
                  <div class="mt-2 flex flex-wrap gap-2">
                    <span v-for="t in event.tags" :key="t" class="px-2.5 py-1 rounded-full border border-border bg-surface text-[11px] font-semibold text-txt">{{ t }}</span>
                    <span v-if="!event.tags?.length" class="text-xs text-txt-2">Aucun tag.</span>
                  </div>
                </div>
                <div class="rounded-xl border border-border bg-surface-2 p-4">
                  <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Line-up</div>
                  <div class="mt-2 flex flex-wrap gap-2">
                    <span v-for="a in event.lineup" :key="a" class="px-2.5 py-1 rounded-full border border-border bg-surface text-[11px] font-semibold text-txt">{{ a }}</span>
                    <span v-if="!event.lineup?.length" class="text-xs text-txt-2">Aucun artiste.</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card class="p-6">
              <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Aperçu</div>
              <div class="mt-2 text-2xl font-black tracking-tight text-txt">Visuel</div>
              <div class="mt-4 aspect-[16/10] rounded-2xl border border-border bg-surface-2 overflow-hidden">
                <img v-if="event.image" :src="event.image" alt="" class="h-full w-full object-cover" />
                <div v-else class="h-full w-full grid place-items-center text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Sans image</div>
              </div>
              <Btn :as="'a'" :href="`/evenements/${event.id}/editer`" variant="secondary" size="sm" class="mt-4 w-full">Modifier la fiche</Btn>
            </Card>
          </div>
        </div>

        <!-- BILLETTERIE -->
        <div v-else-if="active === 'billetterie'" class="space-y-6">
          <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatTile label="Pass actifs" :value="passes.length" sub="formules" />
            <StatTile label="Vendus" :value="fmtNumber(soldTotal)" sub="tous pass" tone="success" />
            <StatTile label="Quota total" :value="fmtNumber(quotaTotal)" sub="plafond" />
            <StatTile label="CA simulé" :value="fmtCurrency(revenueTotal)" sub="brut" />
          </section>

          <Card class="overflow-hidden">
            <div class="p-6 flex items-center justify-between gap-3">
              <div>
                <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Passes</div>
                <div class="mt-1 text-2xl font-black tracking-tight text-txt">Formules & quotas</div>
              </div>
              <Btn variant="primary" size="sm" @click="openCreatePass">+ Créer un pass</Btn>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-sm">
                <thead class="bg-surface-2 text-[11px] font-black uppercase tracking-[0.2em] text-txt-2">
                  <tr>
                    <th class="text-left px-4 py-3">Pass</th>
                    <th class="text-right px-4 py-3">Prix</th>
                    <th class="text-right px-4 py-3">Vendus / Quota</th>
                    <th class="text-left px-4 py-3 hidden md:table-cell">Progression</th>
                    <th class="text-left px-4 py-3 hidden lg:table-cell">Dates vente</th>
                    <th class="text-right px-4 py-3">Statut</th>
                    <th class="text-right px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="t in passes" :key="t.id" class="border-t border-border">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-2">
                        <span class="font-black text-txt">{{ t.name }}</span>
                        <span v-if="t.highlight" class="text-[10px] font-black uppercase tracking-[0.3em] text-accent">★</span>
                      </div>
                      <div v-if="t.description" class="text-[11px] text-txt-2 truncate max-w-[260px]">{{ t.description }}</div>
                    </td>
                    <td class="px-4 py-3 text-right text-txt tabular-nums">{{ fmtCurrency(t.price) }}</td>
                    <td class="px-4 py-3 text-right text-txt tabular-nums">{{ fmtNumber(t.sold) }} / {{ fmtNumber(t.quota) }}</td>
                    <td class="px-4 py-3 hidden md:table-cell">
                      <div class="h-2 w-32 rounded-full bg-surface-2 overflow-hidden border border-border">
                        <div class="h-full rounded-full bg-accent" :style="{ width: `${Math.min(100, Math.round((t.sold / t.quota) * 100))}%` }" />
                      </div>
                    </td>
                    <td class="px-4 py-3 hidden lg:table-cell text-[11px] text-txt-2 tabular-nums">
                      {{ t.saleStart || '—' }} → {{ t.saleEnd || '—' }}
                    </td>
                    <td class="px-4 py-3 text-right"><StatusPill :value="t.status" /></td>
                    <td class="px-4 py-3 text-right">
                      <div class="inline-flex gap-1.5">
                        <Btn variant="secondary" size="sm" @click="openEditPass(t)">Éditer</Btn>
                        <Btn variant="pill" size="sm" class="text-danger" @click="onPassDelete(t.id)">Suppr.</Btn>
                      </div>
                    </td>
                  </tr>
                  <tr v-if="passes.length === 0">
                    <td colspan="7" class="px-4 py-10 text-center">
                      <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Aucun pass</div>
                      <div class="mt-1 text-lg font-black tracking-tight text-txt">Crée le premier pass</div>
                      <Btn variant="primary" class="mt-4" @click="openCreatePass">+ Créer un pass</Btn>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <!-- PROGRAMME -->
        <div v-else-if="active === 'programme'" class="space-y-6">
          <Card class="p-6">
            <div class="flex items-start justify-between">
              <div>
                <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Programme</div>
                <div class="mt-1 text-2xl font-black tracking-tight text-txt">Planning par jour</div>
                <p class="mt-1 text-sm text-txt-2">Aperçu de la trame de programmation (éditable dans une future version).</p>
              </div>
              <Btn as="a" href="/programme" variant="secondary" size="sm">Vue publique</Btn>
            </div>
          </Card>
          <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card v-for="d in EVENTFLOW.program" :key="d.day" class="p-6">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-[11px] font-black uppercase tracking-[0.3em] text-accent">{{ d.day }} · {{ d.date }}</div>
                  <div class="mt-1 text-lg font-black tracking-tight text-txt">{{ d.theme }}</div>
                </div>
                <div class="text-xs text-txt-2">{{ d.items.length }} items</div>
              </div>
              <ul class="mt-4 space-y-2">
                <li v-for="it in d.items" :key="it.time + it.title" class="rounded-xl border border-border bg-surface-2 px-3 py-2.5">
                  <div class="flex items-center gap-2">
                    <div class="text-xs font-black text-accent tabular-nums w-12">{{ it.time }}</div>
                    <div class="text-sm font-black text-txt truncate">{{ it.title }}</div>
                  </div>
                  <div class="mt-0.5 pl-14 text-xs text-txt-2">{{ it.speaker }} · {{ it.stage }}</div>
                </li>
              </ul>
            </Card>
          </section>
        </div>

        <!-- PARTICIPANTS -->
        <div v-else class="space-y-6">
          <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatTile label="Inscrits" :value="participants.length" sub="tous pass" />
            <StatTile label="Check-in" :value="participants.filter((p) => p.checkedIn).length" sub="validés" tone="success" />
            <StatTile label="En attente" :value="participants.filter((p) => !p.checkedIn).length" sub="à valider" tone="warn" />
            <StatTile label="VIP" :value="participants.filter((p) => p.pass === 'VIP').length" sub="pass VIP" />
          </section>

          <Card class="p-6">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Extrait</div>
                <div class="mt-1 text-2xl font-black tracking-tight text-txt">Derniers inscrits</div>
              </div>
              <Btn as="a" href="/participants" variant="secondary" size="sm">Table complète</Btn>
            </div>
            <div class="mt-5 overflow-x-auto rounded-xl border border-border">
              <table class="w-full text-sm">
                <thead class="bg-surface-2 text-[11px] font-black uppercase tracking-[0.2em] text-txt-2">
                  <tr>
                    <th class="text-left px-4 py-3">ID</th>
                    <th class="text-left px-4 py-3">Nom</th>
                    <th class="text-left px-4 py-3 hidden sm:table-cell">Email</th>
                    <th class="text-left px-4 py-3">Pass</th>
                    <th class="text-right px-4 py-3">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="p in participants" :key="p.id" class="border-t border-border">
                    <td class="px-4 py-3 font-black text-txt tabular-nums">{{ p.id }}</td>
                    <td class="px-4 py-3 text-txt">{{ p.name }}</td>
                    <td class="px-4 py-3 hidden sm:table-cell text-txt-2">{{ p.email }}</td>
                    <td class="px-4 py-3 text-txt">{{ p.pass }}</td>
                    <td class="px-4 py-3 text-right"><StatusPill :value="p.status" /></td>
                  </tr>
                  <tr v-if="participants.length === 0">
                    <td colspan="5" class="px-4 py-8 text-center text-txt-2">Aucun participant pour l’instant.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </transition>

    <!-- Pass modal -->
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
          <button class="absolute top-4 right-4 h-9 w-9 rounded-xl border border-border bg-surface-2 text-txt" @click="closePassModal">✕</button>
          <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">{{ passModal.mode === 'edit' ? 'Éditer' : 'Nouveau' }}</div>
          <div class="mt-2 text-2xl font-black tracking-tight text-txt">
            {{ passModal.mode === 'edit' ? 'Modifier le pass' : 'Créer un pass' }}
          </div>
          <div class="mt-5">
            <PassForm
              :initial="passModal.pass"
              :event-id="eventId"
              :submit-label="passModal.mode === 'edit' ? 'Enregistrer' : 'Créer le pass'"
              @submit="onPassSubmit"
              @cancel="closePassModal"
            />
          </div>
        </Card>
        </div>
      </div>
    </transition>
    </Teleport>

    <!-- Delete confirm -->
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
          <div class="mt-2 text-2xl font-black tracking-tight text-txt">Supprimer « {{ event.title }} » ?</div>
          <p class="mt-2 text-sm text-txt-2">Cette action supprime l’événement, ses {{ passes.length }} pass, ses {{ participants.length }} participants et ses commandes. Non réversible.</p>
          <div class="mt-6 flex justify-end gap-2">
            <Btn variant="secondary" @click="confirmDelete = false">Annuler</Btn>
            <Btn variant="primary" class="bg-danger hover:brightness-110" @click="doDelete">Supprimer définitivement</Btn>
          </div>
        </Card>
        </div>
      </div>
    </transition>
    </Teleport>
  </div>

  <div v-else class="space-y-6">
    <PageHeader eyebrow="404" title="Événement introuvable" :desc="`L'événement «${eventId}» n'existe pas.`">
      <template #actions>
        <Btn as="a" href="/evenements" variant="primary">Retour</Btn>
      </template>
    </PageHeader>
  </div>
</template>
