<script setup>
import { computed } from 'vue'
import Card from '../../components/ui/Card.vue'
import Btn from '../../components/ui/Btn.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import Sparkline from '../../components/dashboard/Sparkline.vue'
import { ORGANIZER, fmtCurrency, fmtNumber } from '../../data/organizer'

const funnelMax = computed(() => Math.max(...ORGANIZER.funnel.map((f) => f.value)))
const trafficTotal = computed(() => ORGANIZER.traffic.reduce((s, t) => s + t.value, 0))

function funnelPct(v) {
  return Math.max(6, Math.round((v / funnelMax.value) * 100))
}
function dropoff(i) {
  if (i === 0) return null
  const prev = ORGANIZER.funnel[i - 1].value
  const cur = ORGANIZER.funnel[i].value
  return Math.round((cur / prev) * 100)
}

function barColor(i) {
  const colors = ['bg-accent', 'bg-accent/90', 'bg-accent/80', 'bg-accent/70', 'bg-accent/60']
  return colors[i] || 'bg-accent'
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Analytics"
      title="Funnel & sources"
      desc="Compréhension fine de la performance: tendances, funnel de conversion et répartition du trafic."
    >
      <template #actions>
        <Btn variant="primary">Exporter le rapport</Btn>
        <Btn variant="secondary">Période: 30 j</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Visiteurs" :value="fmtNumber(27200)" sub="30 derniers jours" trend="+14%" tone="success" />
      <StatTile label="Sessions" :value="fmtNumber(42150)" sub="cumul" trend="+9%" tone="success" />
      <StatTile label="Conversion" :value="`${ORGANIZER.kpis.conversion}%`" sub="vitrine → achat" trend="+0,4 pt" tone="success" />
      <StatTile label="Panier moyen" :value="fmtCurrency(30800)" sub="hors invitations" />
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card class="p-6">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Ventes cumulées</div>
            <div class="mt-1 text-2xl font-black tracking-tight text-txt">{{ fmtNumber(ORGANIZER.kpis.tickets) }} billets</div>
          </div>
          <div class="text-xs font-semibold text-success">+12%</div>
        </div>
        <div class="mt-4 rounded-xl border border-border bg-surface-2 p-3">
          <Sparkline :points="ORGANIZER.sparkTickets" :height="120" />
        </div>
      </Card>
      <Card class="p-6">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Check-in</div>
            <div class="mt-1 text-2xl font-black tracking-tight text-txt">{{ fmtNumber(ORGANIZER.kpis.checkins) }} validations</div>
          </div>
          <div class="text-xs font-semibold text-accent-2">En cours</div>
        </div>
        <div class="mt-4 rounded-xl border border-border bg-surface-2 p-3">
          <Sparkline :points="ORGANIZER.sparkCheckins" :height="120" stroke="rgb(var(--accent-2))" fill="rgba(var(--accent-2), 0.12)" />
        </div>
      </Card>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card class="p-6 lg:col-span-2">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Funnel de conversion</div>
        <div class="mt-1 text-2xl font-black tracking-tight text-txt">Vitrine → achat</div>
        <div class="mt-6 space-y-3">
          <div v-for="(f, i) in ORGANIZER.funnel" :key="f.label">
            <div class="flex items-center justify-between text-sm">
              <div class="font-black text-txt">{{ f.label }}</div>
              <div class="flex items-center gap-3">
                <span v-if="dropoff(i)" class="text-[11px] font-semibold text-txt-2">{{ dropoff(i) }}%</span>
                <span class="text-txt tabular-nums">{{ fmtNumber(f.value) }}</span>
              </div>
            </div>
            <div class="mt-2 h-3 w-full rounded-full bg-surface-2 border border-border overflow-hidden">
              <div class="h-full rounded-full transition-all" :class="barColor(i)" :style="{ width: `${funnelPct(f.value)}%` }" />
            </div>
          </div>
        </div>
      </Card>

      <Card class="p-6">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Sources de trafic</div>
        <div class="mt-1 text-2xl font-black tracking-tight text-txt">Répartition</div>
        <ul class="mt-5 space-y-3">
          <li v-for="t in ORGANIZER.traffic" :key="t.source">
            <div class="flex items-center justify-between text-sm">
              <div class="font-black text-txt">{{ t.source }}</div>
              <div class="text-txt-2 tabular-nums">{{ t.value }}%</div>
            </div>
            <div class="mt-1.5 h-2 w-full rounded-full bg-surface-2 border border-border overflow-hidden">
              <div class="h-full rounded-full bg-accent-2" :style="{ width: `${Math.round((t.value / trafficTotal) * 100)}%` }" />
            </div>
          </li>
        </ul>
      </Card>
    </section>

    <section>
      <Card class="p-6">
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Insights</div>
            <div class="mt-1 text-2xl font-black tracking-tight text-txt">Ce qui a marché</div>
          </div>
          <Btn variant="secondary" size="sm">Tous les insights</Btn>
        </div>
        <div class="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="rounded-2xl border border-border bg-surface-2 p-4">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-accent">Meilleur canal</div>
            <div class="mt-2 text-xl font-black tracking-tight text-txt">Direct</div>
            <div class="mt-1 text-xs text-txt-2">38% du trafic, conversion au-dessus de la moyenne.</div>
          </div>
          <div class="rounded-2xl border border-border bg-surface-2 p-4">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-accent">Pass plébiscité</div>
            <div class="mt-2 text-xl font-black tracking-tight text-txt">Pro</div>
            <div class="mt-1 text-xs text-txt-2">612 ventes — taux de clic vitrine x 2,4.</div>
          </div>
          <div class="rounded-2xl border border-border bg-surface-2 p-4">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-accent">Pic de ventes</div>
            <div class="mt-2 text-xl font-black tracking-tight text-txt">J-21</div>
            <div class="mt-1 text-xs text-txt-2">Pic post-annonce line-up Jour 1.</div>
          </div>
        </div>
      </Card>
    </section>
  </div>
</template>
