<script setup>
import { reactive, ref } from 'vue'
import Btn from '../ui/Btn.vue'
import Card from '../ui/Card.vue'
import { EVENTFLOW } from '../../data/event'

const props = defineProps({
  initial: { type: Object, default: null },
  submitLabel: { type: String, default: 'Enregistrer' },
})
const emit = defineEmits(['submit', 'cancel'])

const categories = EVENTFLOW.categories.filter((c) => c !== 'Tous')

function defaults() {
  return {
    title: '',
    category: 'Tech',
    status: 'Brouillon',
    summary: '',
    description: '',
    date: '',
    endDate: '',
    startTime: '09:00',
    endTime: '23:00',
    venue: '',
    city: 'Abidjan',
    address: '',
    capacity: 500,
    image: '',
    tags: [],
    lineup: [],
    featured: false,
  }
}

const form = reactive({ ...defaults(), ...(props.initial || {}) })

const tagInput = ref('')
const lineupInput = ref('')
const errors = reactive({})
const submitting = ref(false)

function addTag() {
  const v = tagInput.value.trim()
  if (!v) return
  if (!form.tags.includes(v)) form.tags.push(v)
  tagInput.value = ''
}
function removeTag(t) {
  form.tags = form.tags.filter((x) => x !== t)
}

function addArtist() {
  const v = lineupInput.value.trim()
  if (!v) return
  if (!form.lineup.includes(v)) form.lineup.push(v)
  lineupInput.value = ''
}
function removeArtist(a) {
  form.lineup = form.lineup.filter((x) => x !== a)
}

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.title.trim()) errors.title = 'Titre requis.'
  if (!form.date) errors.date = 'Date requise.'
  if (form.endDate && form.endDate < form.date) errors.endDate = 'Date de fin antérieure au début.'
  if (!form.venue.trim()) errors.venue = 'Lieu requis.'
  if (!form.city.trim()) errors.city = 'Ville requise.'
  const cap = Number(form.capacity)
  if (!Number.isFinite(cap) || cap <= 0) errors.capacity = 'Capacité > 0.'
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) {
    const first = Object.keys(errors)[0]
    if (first) {
      const el = document.getElementById(`field-${first}`)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    return
  }
  submitting.value = true
  const payload = {
    ...form,
    title: form.title.trim(),
    summary: form.summary.trim(),
    description: form.description.trim(),
    venue: form.venue.trim(),
    city: form.city.trim(),
    address: form.address.trim(),
    image: form.image.trim(),
    capacity: Number(form.capacity),
    endDate: form.endDate || form.date,
  }
  emit('submit', payload)
  submitting.value = false
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="submit">
    <Card class="p-6 lg:p-8">
      <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Identité</div>
      <div class="mt-2 text-2xl font-black tracking-tight text-txt">Titre, catégorie, statut</div>

      <div class="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <label id="field-title" class="block lg:col-span-2">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Titre de l’événement</div>
          <input
            v-model="form.title"
            required
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
            placeholder="EventFlow Abidjan 2026"
          />
          <div v-if="errors.title" class="mt-1 text-xs text-danger">{{ errors.title }}</div>
        </label>
        <label class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Catégorie</div>
          <select
            v-model="form.category"
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          >
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
        </label>

        <label class="block lg:col-span-2">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Résumé (affiché sur la vitrine)</div>
          <input
            v-model="form.summary"
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
            placeholder="1 phrase accrocheuse pour les cards"
            maxlength="160"
          />
          <div class="mt-1 text-[11px] text-txt-2 text-right">{{ form.summary.length }}/160</div>
        </label>
        <label class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Statut</div>
          <select
            v-model="form.status"
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          >
            <option value="Brouillon">Brouillon</option>
            <option value="Publié">Publié</option>
          </select>
          <label class="mt-3 flex items-center gap-2">
            <input v-model="form.featured" type="checkbox" class="h-4 w-4 accent-accent" />
            <span class="text-xs text-txt-2">Mettre en avant (Featured)</span>
          </label>
        </label>

        <label class="block lg:col-span-3">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Description détaillée</div>
          <textarea
            v-model="form.description"
            rows="5"
            class="mt-2 w-full rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm text-txt outline-none focus:border-accent/60"
            placeholder="Raconte l’édition: pourquoi y aller, qui vient, ce qu’on y vit."
          ></textarea>
        </label>
      </div>
    </Card>

    <Card class="p-6 lg:p-8">
      <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Calendrier</div>
      <div class="mt-2 text-2xl font-black tracking-tight text-txt">Dates & horaires</div>
      <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label id="field-date" class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Date de début</div>
          <input
            v-model="form.date"
            type="date"
            required
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          />
          <div v-if="errors.date" class="mt-1 text-xs text-danger">{{ errors.date }}</div>
        </label>
        <label id="field-endDate" class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Date de fin</div>
          <input
            v-model="form.endDate"
            type="date"
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          />
          <div v-if="errors.endDate" class="mt-1 text-xs text-danger">{{ errors.endDate }}</div>
        </label>
        <label class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Heure d’ouverture</div>
          <input
            v-model="form.startTime"
            type="time"
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          />
        </label>
        <label class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Heure de fin</div>
          <input
            v-model="form.endTime"
            type="time"
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          />
        </label>
      </div>
    </Card>

    <Card class="p-6 lg:p-8">
      <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Lieu & capacité</div>
      <div class="mt-2 text-2xl font-black tracking-tight text-txt">Où & pour combien</div>
      <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label id="field-venue" class="block lg:col-span-2">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Lieu</div>
          <input
            v-model="form.venue"
            required
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
            placeholder="Sofitel Hôtel Ivoire"
          />
          <div v-if="errors.venue" class="mt-1 text-xs text-danger">{{ errors.venue }}</div>
        </label>
        <label id="field-city" class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Ville</div>
          <input
            v-model="form.city"
            required
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          />
          <div v-if="errors.city" class="mt-1 text-xs text-danger">{{ errors.city }}</div>
        </label>
        <label id="field-capacity" class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Capacité (places)</div>
          <input
            v-model.number="form.capacity"
            type="number"
            min="1"
            required
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60 tabular-nums"
          />
          <div v-if="errors.capacity" class="mt-1 text-xs text-danger">{{ errors.capacity }}</div>
        </label>
        <label class="block lg:col-span-4">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Adresse précise (optionnelle)</div>
          <input
            v-model="form.address"
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
            placeholder="Boulevard Lagunaire, Cocody"
          />
        </label>
      </div>
    </Card>

    <Card class="p-6 lg:p-8">
      <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Visuel & tags</div>
      <div class="mt-2 text-2xl font-black tracking-tight text-txt">Identité visuelle</div>
      <div class="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 items-start">
        <label class="block">
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">URL de l’image de couverture</div>
          <input
            v-model="form.image"
            type="url"
            class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
            placeholder="https://…/cover.jpg"
          />
          <div class="mt-1 text-[11px] text-txt-2">Formats recommandés : 1600×1000, &lt; 500 kB.</div>
        </label>
        <div class="h-28 w-48 rounded-2xl border border-border bg-surface-2 overflow-hidden shrink-0">
          <img v-if="form.image" :src="form.image" alt="Aperçu" class="h-full w-full object-cover" />
          <div v-else class="h-full w-full grid place-items-center text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Aperçu</div>
        </div>
      </div>

      <div class="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Tags</div>
          <div class="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-2 p-2">
            <span v-for="t in form.tags" :key="t" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-surface text-xs font-semibold text-txt">
              {{ t }}
              <button type="button" class="text-txt-2 hover:text-danger" @click="removeTag(t)">×</button>
            </span>
            <input
              v-model="tagInput"
              class="flex-1 min-w-[120px] bg-transparent text-sm text-txt outline-none py-1 px-2"
              placeholder="Ajouter un tag et Entrée"
              @keydown.enter.prevent="addTag"
              @keydown.comma.prevent="addTag"
            />
          </div>
        </div>
        <div>
          <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Line-up (artistes / speakers)</div>
          <div class="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-2 p-2">
            <span v-for="a in form.lineup" :key="a" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-surface text-xs font-semibold text-txt">
              {{ a }}
              <button type="button" class="text-txt-2 hover:text-danger" @click="removeArtist(a)">×</button>
            </span>
            <input
              v-model="lineupInput"
              class="flex-1 min-w-[140px] bg-transparent text-sm text-txt outline-none py-1 px-2"
              placeholder="Ajouter un nom et Entrée"
              @keydown.enter.prevent="addArtist"
              @keydown.comma.prevent="addArtist"
            />
          </div>
        </div>
      </div>
    </Card>

    <div class="flex flex-wrap justify-end gap-2 sticky bottom-4 z-10 bg-bg/80 backdrop-blur-sm border border-border rounded-2xl p-3">
      <Btn variant="secondary" type="button" @click="emit('cancel')">Annuler</Btn>
      <Btn variant="primary" type="submit" :disabled="submitting">{{ submitLabel }}</Btn>
    </div>
  </form>
</template>
