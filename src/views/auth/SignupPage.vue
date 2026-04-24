<script setup>
import { computed, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import Btn from '../../components/ui/Btn.vue'
import { useAuth } from '../../stores/auth'
import { useToasts } from '../../stores/toasts'

const router = useRouter()
const { signup } = useAuth()
const toasts = useToasts()

const name = ref('')
const email = ref('')
const password = ref('')
const confirm = ref('')
const accepted = ref(false)
const error = ref('')
const loading = ref(false)
const showPw = ref(false)

const strength = computed(() => {
  const p = password.value
  let score = 0
  if (p.length >= 6) score++
  if (/[A-Z]/.test(p)) score++
  if (/[0-9]/.test(p)) score++
  if (/[^A-Za-z0-9]/.test(p)) score++
  return score
})
const strengthLabel = computed(() => ['Trop court', 'Faible', 'Moyen', 'Bon', 'Fort'][strength.value] || 'Trop court')
const strengthTone = computed(() => (strength.value >= 3 ? 'success' : strength.value === 2 ? 'warn' : 'danger'))

async function submit() {
  error.value = ''
  if (password.value !== confirm.value) {
    error.value = 'Les mots de passe ne correspondent pas.'
    return
  }
  if (!accepted.value) {
    error.value = 'Merci d’accepter les conditions pour continuer.'
    return
  }
  loading.value = true
  const r = signup({ name: name.value, email: email.value, password: password.value })
  loading.value = false
  if (!r.ok) {
    error.value = r.error
    return
  }
  toasts.success('Compte créé. Bienvenue !', { title: 'Inscription réussie' })
  router.push('/')
}
</script>

<template>
  <div class="min-h-dvh bg-bg flex">
    <!-- Left: form -->
    <div class="flex-1 flex items-center justify-center p-6 lg:p-10 order-2 lg:order-1">
      <div class="w-full max-w-[480px]">
        <div class="lg:hidden mb-8 flex items-center gap-2">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white font-black">E</span>
          <span class="text-base font-black tracking-tight brand-text">EventFlow · Studio</span>
        </div>

        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Inscription</div>
        <h2 class="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-txt">Crée ton espace organisateur.</h2>
        <p class="mt-2 text-sm text-txt-2">Gratuit, sans engagement. 30 secondes pour démarrer.</p>

        <form class="mt-8 space-y-3" @submit.prevent="submit">
          <label class="block">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Nom complet</div>
            <input
              v-model="name"
              required
              autocomplete="name"
              class="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-txt outline-none focus:border-accent/60 focus:ring-accent-soft transition"
              placeholder="Ton nom"
            />
          </label>
          <label class="block">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Email professionnel</div>
            <input
              v-model="email"
              type="email"
              required
              autocomplete="email"
              class="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-txt outline-none focus:border-accent/60 focus:ring-accent-soft transition"
              placeholder="toi@entreprise.com"
            />
          </label>
          <label class="block">
            <div class="flex items-center justify-between">
              <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Mot de passe</div>
              <button type="button" class="text-[11px] font-semibold text-txt-2 hover:text-accent" @click="showPw = !showPw">
                {{ showPw ? 'Masquer' : 'Afficher' }}
              </button>
            </div>
            <input
              v-model="password"
              :type="showPw ? 'text' : 'password'"
              required
              autocomplete="new-password"
              class="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-txt outline-none focus:border-accent/60 focus:ring-accent-soft transition"
              placeholder="6 caractères minimum"
            />
            <div v-if="password" class="mt-2 flex items-center gap-2">
              <div class="h-1.5 flex-1 rounded-full bg-surface-2 overflow-hidden border border-border">
                <div
                  class="h-full rounded-full transition-all"
                  :class="strengthTone === 'success' ? 'bg-success' : strengthTone === 'warn' ? 'bg-warn' : 'bg-danger'"
                  :style="{ width: `${(strength / 4) * 100}%` }"
                />
              </div>
              <div class="text-[11px] font-black uppercase tracking-[0.2em]" :class="strengthTone === 'success' ? 'text-success' : strengthTone === 'warn' ? 'text-warn' : 'text-danger'">
                {{ strengthLabel }}
              </div>
            </div>
          </label>
          <label class="block">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Confirmation</div>
            <input
              v-model="confirm"
              :type="showPw ? 'text' : 'password'"
              required
              class="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-txt outline-none focus:border-accent/60 focus:ring-accent-soft transition"
              placeholder="Retape le mot de passe"
            />
          </label>

          <label class="flex items-start gap-2">
            <input v-model="accepted" type="checkbox" class="mt-1 h-4 w-4 accent-accent" />
            <span class="text-xs text-txt-2">
              J’accepte les <a href="#" class="text-accent font-semibold">CGV</a>
              et la <a href="#" class="text-accent font-semibold">politique de confidentialité</a>.
            </span>
          </label>

          <transition
            enter-active-class="transition duration-200"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-150"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1"
          >
            <div v-if="error" class="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm font-semibold text-danger">
              {{ error }}
            </div>
          </transition>

          <Btn variant="primary" type="submit" size="lg" class="w-full" :disabled="loading">
            {{ loading ? 'Création…' : 'Créer mon espace' }}
          </Btn>
        </form>

        <div class="mt-6 text-sm text-txt-2 text-center">
          Déjà un compte ?
          <RouterLink to="/connexion" class="text-accent font-semibold">Se connecter</RouterLink>
        </div>
      </div>
    </div>

    <!-- Right: brand panel -->
    <div class="hidden lg:flex w-[46%] relative overflow-hidden border-l border-border order-1 lg:order-2">
      <div
        class="absolute inset-0"
        style="background: radial-gradient(900px 500px at 75% 25%, rgba(242,78,139,0.32), transparent 60%), radial-gradient(700px 400px at 25% 75%, rgba(255,118,168,0.22), transparent 60%);"
      />
      <div class="relative z-10 flex flex-col justify-between p-10 w-full">
        <div class="flex justify-end">
          <RouterLink to="/connexion" class="inline-flex items-center gap-2">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white font-black">E</span>
            <span class="text-base font-black tracking-tight brand-text">EventFlow · Studio</span>
          </RouterLink>
        </div>

        <div class="max-w-[460px] ml-auto text-right">
          <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Dashboard</div>
          <h1 class="mt-3 text-4xl xl:text-5xl font-black tracking-tight text-txt leading-[1.05]">
            Commence à <span class="text-accent">produire</span> en 30 secondes.
          </h1>
          <p class="mt-4 text-txt-2">
            Crée ton premier événement, définis tes pass, invite ton équipe et lance la billetterie. Tout depuis un seul endroit.
          </p>

          <div class="mt-8 space-y-2 text-right">
            <div class="inline-flex items-center gap-2 text-sm text-txt-2 bg-surface/70 border border-border px-3 py-2 rounded-xl backdrop-blur">
              <span class="text-accent">✓</span> Création événements illimitée
            </div>
            <br/>
            <div class="inline-flex items-center gap-2 text-sm text-txt-2 bg-surface/70 border border-border px-3 py-2 rounded-xl backdrop-blur">
              <span class="text-accent">✓</span> Équipe & rôles
            </div>
            <br/>
            <div class="inline-flex items-center gap-2 text-sm text-txt-2 bg-surface/70 border border-border px-3 py-2 rounded-xl backdrop-blur">
              <span class="text-accent">✓</span> Check-in mobile
            </div>
          </div>
        </div>

        <div class="text-[11px] text-txt-2 text-right">
          © {{ new Date().getFullYear() }} EventFlow · Groupe Prestige
        </div>
      </div>
    </div>
  </div>
</template>
