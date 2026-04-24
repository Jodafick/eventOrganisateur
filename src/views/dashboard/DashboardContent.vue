<script setup>
import { computed, reactive, ref } from 'vue'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import StatusPill from '../../components/dashboard/StatusPill.vue'
import { ORGANIZER } from '../../data/organizer'

const contents = reactive([...ORGANIZER.contents])

const status = ref('Tous')
const type = ref('Tous')
const q = ref('')
const types = ['Tous', 'Article', 'Page', 'Média']

const filtered = computed(() => {
  const needle = q.value.trim().toLowerCase()
  return contents.filter((c) => {
    const okS = status.value === 'Tous' ? true : c.status === status.value
    const okT = type.value === 'Tous' ? true : c.type === type.value
    const okQ = !needle ? true : `${c.title} ${c.author}`.toLowerCase().includes(needle)
    return okS && okT && okQ
  })
})

const totals = computed(() => ({
  total: contents.length,
  published: contents.filter((c) => c.status === 'Publié').length,
  drafts: contents.filter((c) => c.status === 'Brouillon').length,
  review: contents.filter((c) => c.status === 'En revue').length,
}))

const createOpen = ref(false)
const draft = reactive({ title: '', type: 'Article', author: 'Rachel K.' })

function create() {
  if (!draft.title.trim()) return
  contents.unshift({
    id: `c-${Date.now()}`,
    title: draft.title,
    type: draft.type,
    author: draft.author,
    status: 'Brouillon',
    updated: new Date().toISOString().slice(0, 10),
  })
  draft.title = ''
  createOpen.value = false
}

function togglePublish(id) {
  const c = contents.find((x) => x.id === id)
  if (!c) return
  c.status = c.status === 'Publié' ? 'Brouillon' : 'Publié'
  c.updated = new Date().toISOString().slice(0, 10)
}

function typeIcon(t) {
  if (t === 'Article') return '📝'
  if (t === 'Page') return '📄'
  return '🎞️'
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Contenu"
      title="Pages, articles & médias"
      desc="Écris, publie et archive le contenu éditorial qui alimente la vitrine."
    >
      <template #actions>
        <Btn variant="primary" @click="createOpen = true">+ Nouveau contenu</Btn>
        <Btn variant="secondary">Médiathèque</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Total" :value="totals.total" sub="éléments" />
      <StatTile label="Publiés" :value="totals.published" sub="visibles" tone="success" />
      <StatTile label="Brouillons" :value="totals.drafts" sub="non publiés" tone="warn" />
      <StatTile label="En revue" :value="totals.review" sub="attente validation" />
    </section>

    <section class="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="s in ORGANIZER.contentStatuses"
          :key="s"
          class="h-10 px-4 rounded-full border text-sm font-semibold transition"
          :class="s === status ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
          @click="status = s"
        >{{ s }}</button>
      </div>
      <div class="flex gap-2">
        <select v-model="type" class="h-11 rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
          <option v-for="t in types" :key="t" :value="t">{{ t }}</option>
        </select>
        <input
          v-model="q"
          class="h-11 w-full lg:w-[280px] rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          placeholder="Rechercher (titre, auteur)…"
        />
      </div>
    </section>

    <Card class="overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-surface-2 text-[11px] font-black uppercase tracking-[0.2em] text-txt-2">
            <tr>
              <th class="text-left px-4 py-3">Titre</th>
              <th class="text-left px-4 py-3 hidden sm:table-cell">Type</th>
              <th class="text-left px-4 py-3 hidden md:table-cell">Auteur</th>
              <th class="text-left px-4 py-3 hidden md:table-cell">MAJ</th>
              <th class="text-left px-4 py-3">Statut</th>
              <th class="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in filtered" :key="c.id" class="border-t border-border">
              <td class="px-4 py-3">
                <div class="flex items-center gap-2">
                  <span class="text-lg">{{ typeIcon(c.type) }}</span>
                  <span class="font-black text-txt">{{ c.title }}</span>
                </div>
              </td>
              <td class="px-4 py-3 hidden sm:table-cell text-txt">{{ c.type }}</td>
              <td class="px-4 py-3 hidden md:table-cell text-txt-2">{{ c.author }}</td>
              <td class="px-4 py-3 hidden md:table-cell text-txt-2 tabular-nums">{{ c.updated }}</td>
              <td class="px-4 py-3"><StatusPill :value="c.status" /></td>
              <td class="px-4 py-3 text-right">
                <div class="inline-flex gap-1.5">
                  <Btn variant="secondary" size="sm" @click="togglePublish(c.id)">
                    {{ c.status === 'Publié' ? 'Dépublier' : 'Publier' }}
                  </Btn>
                  <Btn variant="pill" size="sm">Éditer</Btn>
                </div>
              </td>
            </tr>
            <tr v-if="filtered.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-txt-2">Aucun contenu ne correspond aux filtres.</td>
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
      <div v-if="createOpen" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto scrollbar-thin">
          <div class="min-h-dvh w-full flex items-start sm:items-center justify-center p-4">
            <Card class="w-full max-w-[520px] p-6 relative">
          <button class="absolute top-4 right-4 h-9 w-9 rounded-xl border border-border bg-surface-2 text-txt" @click="createOpen = false">✕</button>
          <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Créer</div>
          <div class="mt-2 text-2xl font-black tracking-tight text-txt">Nouveau contenu</div>
          <form class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3" @submit.prevent="create">
            <label class="block sm:col-span-2">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Titre</div>
              <input v-model="draft.title" required class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" />
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Type</div>
              <select v-model="draft.type" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60">
                <option v-for="t in types.filter((x) => x !== 'Tous')" :key="t" :value="t">{{ t }}</option>
              </select>
            </label>
            <label class="block">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Auteur</div>
              <input v-model="draft.author" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" />
            </label>
            <div class="sm:col-span-2 flex justify-end gap-2">
              <Btn variant="secondary" type="button" @click="createOpen = false">Annuler</Btn>
              <Btn variant="primary" type="submit">Créer le brouillon</Btn>
            </div>
          </form>
        </Card>
        </div>
      </div>
    </transition>
    </Teleport>
  </div>
</template>
