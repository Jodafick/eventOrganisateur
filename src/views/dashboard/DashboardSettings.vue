<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import { useAuth } from '../../stores/auth'
import { resetData, useEvents } from '../../stores/events'
import { useTheme } from '../../composables/useTheme'

const { user, logout } = useAuth()
const { events, passes, participants, orders } = useEvents()
const { theme, toggleTheme } = useTheme()
const router = useRouter()

const profile = reactive({
  name: user.value?.name || '',
  email: user.value?.email || '',
})
const saved = ref(false)

function saveProfile() {
  saved.value = true
  setTimeout(() => (saved.value = false), 1800)
}

function confirmReset() {
  if (confirm('Réinitialiser toutes les données de démonstration ? Cela restaure les événements, passes, participants, commandes d’origine.')) {
    resetData()
  }
}

function onLogout() {
  logout()
  router.push('/connexion')
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Paramètres"
      title="Compte & préférences"
      desc="Tes informations, ton apparence et la gestion des données locales (simulation front)."
    >
      <template #actions>
        <Btn variant="secondary" @click="onLogout">Déconnexion</Btn>
      </template>
    </PageHeader>

    <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card class="p-6 lg:col-span-2">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Profil</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">Mon compte</div>
        <form class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3" @submit.prevent="saveProfile">
          <label class="block">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Nom</div>
            <input v-model="profile.name" class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60" />
          </label>
          <label class="block">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Email</div>
            <input v-model="profile.email" type="email" disabled class="mt-2 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt opacity-60 cursor-not-allowed" />
            <div class="mt-1 text-[11px] text-txt-2">L’email est verrouillé dans cette démo.</div>
          </label>
          <div class="sm:col-span-2 flex items-center gap-3">
            <Btn variant="primary" type="submit">Enregistrer</Btn>
            <transition
              enter-active-class="transition duration-200"
              enter-from-class="opacity-0 -translate-y-1"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-150"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-1"
            >
              <span v-if="saved" class="text-sm font-semibold text-success">Enregistré.</span>
            </transition>
          </div>
        </form>
      </Card>

      <Card class="p-6">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Apparence</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">Thème</div>
        <div class="mt-5 rounded-2xl border border-border bg-surface-2 p-4 flex items-center justify-between">
          <div>
            <div class="text-sm font-black text-txt">Mode</div>
            <div class="text-xs text-txt-2">Actuellement: {{ theme === 'dark' ? 'Sombre' : 'Clair' }}</div>
          </div>
          <Btn variant="secondary" size="sm" @click="toggleTheme">Basculer</Btn>
        </div>
      </Card>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card class="p-6">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Stockage local</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">État des données</div>
        <div class="mt-5 grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-border bg-surface-2 p-3">
            <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Événements</div>
            <div class="mt-1 text-xl font-black text-txt tabular-nums">{{ events.length }}</div>
          </div>
          <div class="rounded-xl border border-border bg-surface-2 p-3">
            <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Passes</div>
            <div class="mt-1 text-xl font-black text-txt tabular-nums">{{ passes.length }}</div>
          </div>
          <div class="rounded-xl border border-border bg-surface-2 p-3">
            <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Participants</div>
            <div class="mt-1 text-xl font-black text-txt tabular-nums">{{ participants.length }}</div>
          </div>
          <div class="rounded-xl border border-border bg-surface-2 p-3">
            <div class="text-[10px] font-black uppercase tracking-[0.3em] text-txt-2">Commandes</div>
            <div class="mt-1 text-xl font-black text-txt tabular-nums">{{ orders.length }}</div>
          </div>
        </div>
        <div class="mt-5 flex gap-2">
          <Btn variant="secondary" size="sm" @click="confirmReset">Réinitialiser la démo</Btn>
        </div>
      </Card>

      <Card class="p-6">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-danger">Zone sensible</div>
        <div class="mt-2 text-2xl font-black tracking-tight text-txt">Compte</div>
        <p class="mt-2 text-sm text-txt-2">La déconnexion ne supprime pas ton compte local. Tu peux te reconnecter à tout moment avec le même email / mot de passe.</p>
        <div class="mt-5 flex flex-wrap gap-2">
          <Btn variant="secondary" @click="onLogout">Se déconnecter</Btn>
        </div>
      </Card>
    </section>
  </div>
</template>
