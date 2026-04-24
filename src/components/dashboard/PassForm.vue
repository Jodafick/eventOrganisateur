<script setup>
import { reactive, ref } from 'vue'
import Btn from '../ui/Btn.vue'

const props = defineProps({
  initial: { type: Object, default: null },
  eventId: { type: String, default: '' },
  submitLabel: { type: String, default: 'Enregistrer' },
})
const emit = defineEmits(['submit', 'cancel'])

function defaults() {
  return {
    name: '',
    description: '',
    price: 0,
    quota: 100,
    status: 'Brouillon',
    highlight: false,
    perks: [],
    saleStart: '',
    saleEnd: '',
  }
}

const form = reactive({ ...defaults(), ...(props.initial || {}) })
const perkInput = ref('')
const errors = reactive({})

function addPerk() {
  const v = perkInput.value.trim()
  if (!v) return
  form.perks.push(v)
  perkInput.value = ''
}
function removePerk(i) {
  form.perks.splice(i, 1)
}

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.name.trim()) errors.name = 'Nom requis.'
  const p = Number(form.price)
  if (!Number.isFinite(p) || p < 0) errors.price = 'Prix invalide.'
  const q = Number(form.quota)
  if (!Number.isFinite(q) || q <= 0) errors.quota = 'Quota > 0.'
  if (form.saleEnd && form.saleStart && form.saleEnd < form.saleStart) errors.saleEnd = 'Fin antérieure au début.'
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) return
  emit('submit', {
    ...form,
    name: form.name.trim(),
    description: form.description.trim(),
    price: Number(form.price),
    quota: Number(form.quota),
    eventId: props.eventId || form.eventId,
  })
}
</script>

<template>
  <form class="space-y-4" @submit.prevent="submit">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <label class="block sm:col-span-2">
        <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Nom du pass</div>
        <input
          v-model="form.name"
          required
          class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          placeholder="Pro, VIP, Étudiant…"
        />
        <div v-if="errors.name" class="mt-1 text-xs text-danger">{{ errors.name }}</div>
      </label>

      <label class="block sm:col-span-2">
        <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Description courte</div>
        <input
          v-model="form.description"
          class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
          placeholder="Accès complet 3 jours + networking."
        />
      </label>

      <label class="block">
        <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Prix (XOF)</div>
        <input
          v-model.number="form.price"
          type="number"
          min="0"
          step="1000"
          class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60 tabular-nums"
        />
        <div v-if="errors.price" class="mt-1 text-xs text-danger">{{ errors.price }}</div>
        <div class="mt-1 text-[11px] text-txt-2">0 = gratuit / invitation</div>
      </label>
      <label class="block">
        <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Quota (places)</div>
        <input
          v-model.number="form.quota"
          type="number"
          min="1"
          required
          class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60 tabular-nums"
        />
        <div v-if="errors.quota" class="mt-1 text-xs text-danger">{{ errors.quota }}</div>
      </label>

      <label class="block">
        <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Ouverture vente</div>
        <input
          v-model="form.saleStart"
          type="date"
          class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
        />
      </label>
      <label class="block">
        <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Fermeture vente</div>
        <input
          v-model="form.saleEnd"
          type="date"
          class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
        />
        <div v-if="errors.saleEnd" class="mt-1 text-xs text-danger">{{ errors.saleEnd }}</div>
      </label>

      <label class="block">
        <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Statut</div>
        <select
          v-model="form.status"
          class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
        >
          <option>Brouillon</option>
          <option>En vente</option>
          <option>Invité</option>
          <option>Épuisé</option>
        </select>
      </label>
      <label class="flex items-center gap-2 mt-7">
        <input v-model="form.highlight" type="checkbox" class="h-4 w-4 accent-accent" />
        <span class="text-xs text-txt-2">Mettre en avant (recommandé)</span>
      </label>

      <div class="sm:col-span-2">
        <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Avantages inclus</div>
        <div class="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-2 p-2">
          <span v-for="(p, i) in form.perks" :key="i" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-surface text-xs font-semibold text-txt">
            {{ p }}
            <button type="button" class="text-txt-2 hover:text-danger" @click="removePerk(i)">×</button>
          </span>
          <input
            v-model="perkInput"
            class="flex-1 min-w-[140px] bg-transparent text-sm text-txt outline-none py-1 px-2"
            placeholder="Ajouter un avantage et Entrée"
            @keydown.enter.prevent="addPerk"
            @keydown.comma.prevent="addPerk"
          />
        </div>
      </div>
    </div>

    <div class="flex justify-end gap-2 pt-2">
      <Btn variant="secondary" type="button" @click="emit('cancel')">Annuler</Btn>
      <Btn variant="primary" type="submit">{{ submitLabel }}</Btn>
    </div>
  </form>
</template>
