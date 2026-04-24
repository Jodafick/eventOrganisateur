<script setup>
import { ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import { useAuth } from '../../stores/auth'
import { useToasts } from '../../stores/toasts'

const route = useRoute()
const router = useRouter()
const { login } = useAuth()
const toasts = useToasts()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const showPw = ref(false)
const remember = ref(true)

async function submit() {
  error.value = ''
  loading.value = true
  const r = login(email.value, password.value)
  loading.value = false
  if (!r.ok) {
    error.value = r.error
    return
  }
  toasts.success(`Bienvenue ${email.value.split('@')[0]}`, { title: 'Connexion réussie' })
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
  router.push(redirect)
}

function fillDemo() {
  email.value = 'admin@eventflow.africa'
  password.value = 'admin123'
}
</script>

<template>
  <div class="min-h-dvh bg-bg flex">
    <!-- Left side: brand panel -->
    <div class="hidden lg:flex w-[46%] relative overflow-hidden border-r border-border">
      <div
        class="absolute inset-0"
        style="background: radial-gradient(900px 500px at 25% 25%, rgba(242,78,139,0.32), transparent 60%), radial-gradient(700px 400px at 75% 75%, rgba(255,118,168,0.22), transparent 60%);"
      />
      <div class="relative z-10 flex flex-col justify-between p-10 w-full">
        <RouterLink to="/connexion" class="inline-flex items-center gap-2 w-max">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white font-black">E</span>
          <span class="text-base font-black tracking-tight brand-text">EventFlow · Studio</span>
        </RouterLink>

        <div class="max-w-[460px]">
          <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Dashboard</div>
          <h1 class="mt-3 text-4xl xl:text-5xl font-black tracking-tight text-txt leading-[1.05]">
            Le back-office qui fait tourner
            <span class="text-accent">tes événements</span>.
          </h1>
          <p class="mt-4 text-txt-2 max-w-[42ch]">
            Création d’événements, billetterie, participants, check-in, staff, sponsors, analytics. Tout connecté, tout sous contrôle.
          </p>

          <ul class="mt-8 grid grid-cols-2 gap-3">
            <li v-for="f in ['Événements', 'Billetterie', 'Check-in', 'Participants', 'Sponsors', 'Analytics']" :key="f" class="rounded-xl border border-border bg-surface/70 px-3 py-2 text-sm font-semibold text-txt flex items-center gap-2 backdrop-blur">
              <span class="text-accent">◆</span>{{ f }}
            </li>
          </ul>
        </div>

        <div class="flex items-center justify-between text-[11px] text-txt-2">
          <div>© {{ new Date().getFullYear() }} EventFlow · Groupe Prestige</div>
          <div class="flex gap-4">
            <a href="#" class="hover:text-txt">CGV</a>
            <a href="#" class="hover:text-txt">Confidentialité</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Right side: form -->
    <div class="flex-1 flex items-center justify-center p-6 lg:p-10">
      <div class="w-full max-w-[440px]">
        <div class="lg:hidden mb-8 flex items-center gap-2">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white font-black">E</span>
          <span class="text-base font-black tracking-tight brand-text">EventFlow · Studio</span>
        </div>

        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">Connexion</div>
        <h2 class="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-txt">Ravis de te revoir.</h2>
        <p class="mt-2 text-sm text-txt-2">Accède à ton dashboard organisateur.</p>

        <form class="mt-8 space-y-3" @submit.prevent="submit">
          <label class="block">
            <div class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">Email</div>
            <input
              v-model="email"
              type="email"
              autocomplete="email"
              required
              class="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-txt outline-none focus:border-accent/60 focus:ring-accent-soft transition"
              placeholder="admin@eventflow.africa"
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
              autocomplete="current-password"
              required
              class="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-txt outline-none focus:border-accent/60 focus:ring-accent-soft transition"
              placeholder="••••••••"
            />
          </label>

          <div class="flex items-center justify-between text-xs">
            <label class="flex items-center gap-2">
              <input v-model="remember" type="checkbox" class="h-4 w-4 accent-accent" />
              <span class="text-txt-2">Rester connecté</span>
            </label>
            <a href="#" class="text-txt-2 hover:text-accent font-semibold">Mot de passe oublié ?</a>
          </div>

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
            {{ loading ? 'Connexion…' : 'Se connecter' }}
          </Btn>
        </form>

        <div class="mt-5 rounded-xl border border-dashed border-border bg-surface px-4 py-3 text-xs text-txt-2 flex items-center justify-between gap-3">
          <div>
            <div class="font-black uppercase tracking-[0.2em] text-[10px] text-accent">Compte démo</div>
            <div class="mt-0.5">admin@eventflow.africa · admin123</div>
          </div>
          <button type="button" class="text-accent font-semibold hover:underline" @click="fillDemo">Pré-remplir</button>
        </div>

        <div class="mt-6 text-sm text-txt-2 text-center">
          Nouveau sur EventFlow ?
          <RouterLink to="/inscription" class="text-accent font-semibold">Créer un compte</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
