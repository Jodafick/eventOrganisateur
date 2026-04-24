<script setup>
import { computed, ref } from 'vue'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import StatusPill from '../../components/dashboard/StatusPill.vue'
import { ORGANIZER, fmtCurrency } from '../../data/organizer'

const tier = ref('Tous')
const q = ref('')

const filtered = computed(() => {
  const needle = q.value.trim().toLowerCase()
  return ORGANIZER.sponsors.filter((s) => {
    const okT = tier.value === 'Tous' ? true : s.tier === tier.value
    const okQ = !needle ? true : `${s.name} ${s.contact}`.toLowerCase().includes(needle)
    return okT && okQ
  })
})

const totals = computed(() => ({
  count: ORGANIZER.sponsors.length,
  signed: ORGANIZER.sponsors.filter((s) => s.status === 'Signé').length,
  pipeline: ORGANIZER.sponsors.reduce((s, x) => s + x.amount, 0),
  nego: ORGANIZER.sponsors.filter((s) => s.status === 'En négo').length,
}))

const tierAccent = (t) => {
  if (t === 'Platinum') return 'text-accent'
  if (t === 'Gold') return 'text-warn'
  if (t === 'Silver') return 'text-txt-2'
  return 'text-accent-2'
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Sponsors"
      title="Pipeline partenaires"
      desc="Suivi des tiers, statuts de signature et valeurs contractuelles. Gardes un œil sur le pipeline en négociation."
    >
      <template #actions>
        <Btn variant="primary">+ Ajouter un sponsor</Btn>
        <Btn variant="secondary">Exporter deck</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Sponsors" :value="totals.count" sub="au total" />
      <StatTile label="Signés" :value="totals.signed" sub="contrats fermés" tone="success" trend="Live" />
      <StatTile label="En négo" :value="totals.nego" sub="à relancer" tone="warn" />
      <StatTile label="Pipeline" :value="fmtCurrency(totals.pipeline)" sub="valeur cumulée" />
    </section>

    <section class="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="t in ORGANIZER.sponsorTiers"
          :key="t"
          class="h-10 px-4 rounded-full border text-sm font-semibold transition"
          :class="t === tier ? 'bg-accent text-white border-accent' : 'bg-surface-2 text-txt border-border hover:border-accent/50'"
          @click="tier = t"
        >{{ t }}</button>
      </div>
      <input
        v-model="q"
        class="h-11 w-full lg:w-[320px] rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60"
        placeholder="Rechercher (nom, contact)…"
      />
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <Card v-for="s in filtered" :key="s.id" class="p-5 transition hover:border-accent/50">
        <div class="flex items-center justify-between">
          <div class="text-[11px] font-black uppercase tracking-[0.3em]" :class="tierAccent(s.tier)">{{ s.tier }}</div>
          <StatusPill :value="s.status" />
        </div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">{{ s.name }}</div>
        <div class="mt-1 text-sm text-txt-2 truncate">{{ s.contact }}</div>
        <div class="mt-4 rounded-xl border border-border bg-surface-2 px-3 py-2 flex items-center justify-between">
          <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Valeur</div>
          <div class="text-sm font-black text-txt tabular-nums">{{ fmtCurrency(s.amount) }}</div>
        </div>
        <div class="mt-4 flex gap-2">
          <Btn variant="secondary" size="sm" class="flex-1">Fiche</Btn>
          <Btn variant="pill" size="sm" :as="'a'" :href="`mailto:${s.contact}`">Contact</Btn>
        </div>
      </Card>

      <Card v-if="filtered.length === 0" class="p-8 text-center md:col-span-2 xl:col-span-3">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Aucun sponsor</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">Essaie un autre tier.</div>
      </Card>
    </section>
  </div>
</template>
