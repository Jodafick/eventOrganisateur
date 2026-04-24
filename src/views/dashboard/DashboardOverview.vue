<script setup>
import { computed } from 'vue'
import Card from '../../components/ui/Card.vue'
import Btn from '../../components/ui/Btn.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import StatTile from '../../components/dashboard/StatTile.vue'
import Sparkline from '../../components/dashboard/Sparkline.vue'
import StatusPill from '../../components/dashboard/StatusPill.vue'
import { ORGANIZER, fmtCurrency, fmtNumber } from '../../data/organizer'
import { useEvents } from '../../stores/events'
import { useAuth } from '../../stores/auth'

const { events, passes, participants, orders } = useEvents()
const { user } = useAuth()

const totalTickets = computed(() => passes.value.reduce((s, p) => s + p.sold, 0))
const totalCapacity = computed(() => events.value.reduce((s, e) => s + (e.capacity || 0), 0))
const totalRevenue = computed(() => passes.value.reduce((s, p) => s + p.sold * p.price, 0))
const totalCheckins = computed(() => participants.value.filter((p) => p.checkedIn).length)
const capacityPct = computed(() => (totalCapacity.value > 0 ? Math.round((totalTickets.value / totalCapacity.value) * 100) : 0))

const recentOrders = computed(() => orders.value.slice(0, 5))

const upcoming = computed(() =>
  events.value
    .filter((e) => e.status === 'Publié' && e.date)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3),
)

function formatDate(iso) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
  } catch {
    return iso
  }
}

const firstName = computed(() => user.value?.name?.split(' ')[0] || 'équipe')
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Dashboard"
      :title="`Bonjour ${firstName} 👋`"
      desc="Ventes, check-in, santé opérationnelle et actions rapides pour piloter tes éditions."
    >
      <template #actions>
        <Btn as="a" href="/evenements/nouveau" variant="primary">+ Nouvel événement</Btn>
        <Btn as="a" href="/check-in" variant="secondary">Check-in</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Ventes" :value="fmtNumber(totalTickets)" :sub="`sur ${fmtNumber(totalCapacity)} places`" trend="Live" tone="success" />
      <StatTile label="Check-in" :value="fmtNumber(totalCheckins)" sub="entrées validées" trend="+48" tone="success" />
      <StatTile label="Revenu" :value="fmtCurrency(totalRevenue)" sub="brut, simulation" trend="+8%" tone="success" />
      <StatTile label="Événements" :value="events.length" :sub="`${events.filter((e) => e.status === 'Publié').length} publiés`" />
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card class="p-6 lg:col-span-2">
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Tendances</div>
            <div class="mt-2 text-2xl font-black tracking-tight text-txt">Ventes & check-in</div>
            <p class="mt-2 text-sm text-txt-2">15 derniers jours — simulation.</p>
          </div>
          <Btn as="a" href="/analytics" variant="secondary" size="sm">Détails</Btn>
        </div>
        <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="rounded-2xl border border-border bg-surface-2 p-4">
            <div class="flex items-center justify-between">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Ventes cumulées</div>
              <div class="text-xs font-semibold text-success">+12%</div>
            </div>
            <div class="mt-2 text-2xl font-black tracking-tight text-txt">{{ fmtNumber(totalTickets) }}</div>
            <Sparkline :points="ORGANIZER.sparkTickets" :height="56" />
          </div>
          <div class="rounded-2xl border border-border bg-surface-2 p-4">
            <div class="flex items-center justify-between">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Check-ins</div>
              <div class="text-xs font-semibold text-success">en cours</div>
            </div>
            <div class="mt-2 text-2xl font-black tracking-tight text-txt">{{ fmtNumber(totalCheckins) }}</div>
            <Sparkline :points="ORGANIZER.sparkCheckins" :height="56" stroke="rgb(var(--accent-2))" fill="rgba(var(--accent-2), 0.12)" />
          </div>
        </div>

        <div class="mt-6 rounded-2xl border border-border bg-surface-2 p-4">
          <div class="flex items-center justify-between">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Capacité globale</div>
            <div class="text-sm font-black text-txt">{{ capacityPct }}%</div>
          </div>
          <div class="mt-3 h-2 rounded-full bg-surface overflow-hidden border border-border">
            <div class="h-full rounded-full bg-accent transition-all" :style="{ width: `${capacityPct}%` }" />
          </div>
          <div class="mt-2 flex items-center justify-between text-xs text-txt-2">
            <span>{{ fmtNumber(totalTickets) }} billets</span>
            <span>{{ fmtNumber(totalCapacity) }} places</span>
          </div>
        </div>
      </Card>

      <Card class="p-6">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Alertes</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">À surveiller</div>
        <ul class="mt-5 space-y-3">
          <li
            v-for="a in ORGANIZER.alerts"
            :key="a.title"
            class="rounded-2xl border p-4"
            :class="a.level === 'danger' ? 'border-danger/40 bg-danger/10' : a.level === 'warn' ? 'border-warn/40 bg-warn/10' : 'border-border bg-surface-2'"
          >
            <div class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full" :class="a.level === 'danger' ? 'bg-danger' : a.level === 'warn' ? 'bg-warn' : 'bg-accent'"></span>
              <div class="text-sm font-black text-txt">{{ a.title }}</div>
            </div>
            <div class="mt-1 text-xs text-txt-2">{{ a.desc }}</div>
          </li>
        </ul>
      </Card>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card class="p-6 lg:col-span-2">
        <div class="flex items-center justify-between gap-4">
          <div>
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Prochains événements</div>
            <div class="mt-2 text-2xl font-black tracking-tight text-txt">À venir</div>
          </div>
          <Btn as="a" href="/evenements" variant="secondary" size="sm">Tous</Btn>
        </div>
        <div class="mt-5 space-y-3">
          <a
            v-for="e in upcoming"
            :key="e.id"
            :href="`/evenements/${e.id}`"
            class="flex items-center gap-4 rounded-2xl border border-border bg-surface-2 p-4 hover:border-accent/50 transition"
          >
            <div class="h-14 w-20 rounded-xl overflow-hidden border border-border shrink-0">
              <img v-if="e.image" :src="e.image" :alt="e.title" class="h-full w-full object-cover" />
              <div v-else class="h-full w-full bg-surface grid place-items-center text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">—</div>
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">{{ e.category }}</div>
                <StatusPill :value="e.status" />
              </div>
              <div class="mt-1 text-sm font-black text-txt truncate">{{ e.title }}</div>
              <div class="text-[11px] text-txt-2">{{ e.venue }} · {{ e.city }} · {{ formatDate(e.date) }}</div>
            </div>
          </a>
          <div v-if="upcoming.length === 0" class="rounded-2xl border border-dashed border-border bg-surface-2 p-8 text-center">
            <div class="text-sm text-txt-2">Aucun événement publié.</div>
            <Btn as="a" href="/evenements/nouveau" variant="primary" class="mt-3">+ Nouvel événement</Btn>
          </div>
        </div>
      </Card>

      <Card class="p-6">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Activité</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">Fil temps réel</div>
        <ul class="mt-5 space-y-4">
          <li v-for="a in ORGANIZER.activity" :key="a.when + a.who" class="flex gap-3">
            <span
              class="mt-1 h-2 w-2 rounded-full shrink-0"
              :class="a.tone === 'success' ? 'bg-success' : a.tone === 'warn' ? 'bg-warn' : 'bg-accent'"
            />
            <div class="min-w-0">
              <div class="text-sm text-txt"><span class="font-black">{{ a.who }}</span> {{ a.what }}</div>
              <div class="text-[11px] text-txt-2">{{ a.when }}</div>
            </div>
          </li>
        </ul>
      </Card>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card class="p-6">
        <div class="flex items-center justify-between gap-4">
          <div>
            <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Commandes récentes</div>
            <div class="mt-2 text-2xl font-black tracking-tight text-txt">Dernières transactions</div>
          </div>
          <Btn as="a" href="/billets" variant="secondary" size="sm">Tout voir</Btn>
        </div>
        <div class="mt-5 overflow-hidden rounded-2xl border border-border">
          <table class="w-full text-sm">
            <thead class="bg-surface-2 text-[11px] font-black uppercase tracking-[0.2em] text-txt-2">
              <tr>
                <th class="text-left px-4 py-3">N°</th>
                <th class="text-left px-4 py-3">Acheteur</th>
                <th class="text-right px-4 py-3">Total</th>
                <th class="text-right px-4 py-3">Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="o in recentOrders" :key="o.id" class="border-t border-border bg-surface">
                <td class="px-4 py-3 text-txt font-black tabular-nums">{{ o.id }}</td>
                <td class="px-4 py-3">
                  <div class="text-txt font-semibold truncate max-w-[160px]">{{ o.buyer }}</div>
                  <div class="text-xs text-txt-2">{{ o.pass }}</div>
                </td>
                <td class="px-4 py-3 text-right text-txt tabular-nums">{{ fmtCurrency(o.total) }}</td>
                <td class="px-4 py-3 text-right"><StatusPill :value="o.status" /></td>
              </tr>
              <tr v-if="recentOrders.length === 0">
                <td colspan="4" class="px-4 py-6 text-center text-txt-2">Aucune commande.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card class="p-6">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Raccourcis</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">Opérations</div>
        <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Btn as="a" href="/evenements/nouveau" variant="primary">+ Créer un événement</Btn>
          <Btn as="a" href="/billets" variant="secondary">+ Créer un pass</Btn>
          <Btn as="a" href="/participants" variant="secondary">Ajouter un invité</Btn>
          <Btn as="a" href="/check-in" variant="secondary">Démarrer check-in</Btn>
          <Btn as="a" href="/staff" variant="pill">Inviter un membre</Btn>
          <Btn as="a" href="/sponsors" variant="pill">Ajouter un sponsor</Btn>
        </div>
      </Card>
    </section>
  </div>
</template>
