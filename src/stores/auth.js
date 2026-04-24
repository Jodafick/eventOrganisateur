import { reactive, computed, watch } from 'vue'

const UKEY = 'eventflow:users:v1'
const SKEY = 'eventflow:session:v1'

function hash(p) {
  return btoa(unescape(encodeURIComponent(`ef::${p}::org`)))
}

function seedUsers() {
  return [
    {
      id: 'u-admin',
      name: 'Admin Demo',
      email: 'admin@eventflow.africa',
      passwordHash: hash('admin123'),
      role: 'admin',
      createdAt: new Date().toISOString(),
    },
  ]
}

function loadUsers() {
  try {
    const s = localStorage.getItem(UKEY)
    return s ? JSON.parse(s) : null
  } catch {
    return null
  }
}

function loadSession() {
  try {
    const s = localStorage.getItem(SKEY)
    return s ? JSON.parse(s) : null
  } catch {
    return null
  }
}

const users = reactive(loadUsers() ?? seedUsers())
const session = reactive({ user: loadSession() })

watch(users, (v) => {
  try {
    localStorage.setItem(UKEY, JSON.stringify(v))
  } catch {}
}, { deep: true })

watch(
  () => session.user,
  (v) => {
    try {
      if (v) localStorage.setItem(SKEY, JSON.stringify(v))
      else localStorage.removeItem(SKEY)
    } catch {}
  },
)

export function useAuth() {
  function login(email, password) {
    const u = users.find((x) => x.email.toLowerCase() === String(email).trim().toLowerCase())
    if (!u) return { ok: false, error: 'Aucun compte ne correspond à cet email.' }
    if (u.passwordHash !== hash(password)) return { ok: false, error: 'Mot de passe incorrect.' }
    session.user = { id: u.id, name: u.name, email: u.email, role: u.role }
    return { ok: true }
  }

  function signup({ name, email, password }) {
    const cleanEmail = String(email).trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: 'Email invalide.' }
    if (!name || String(name).trim().length < 2) return { ok: false, error: 'Nom trop court.' }
    if (!password || password.length < 6) return { ok: false, error: 'Mot de passe trop court (6 caractères min.).' }
    const existing = users.find((x) => x.email.toLowerCase() === cleanEmail)
    if (existing) return { ok: false, error: 'Un compte existe déjà avec cet email.' }
    const user = {
      id: `u-${Date.now()}`,
      name: String(name).trim(),
      email: cleanEmail,
      passwordHash: hash(password),
      role: 'organizer',
      createdAt: new Date().toISOString(),
    }
    users.push(user)
    session.user = { id: user.id, name: user.name, email: user.email, role: user.role }
    return { ok: true }
  }

  function logout() {
    session.user = null
  }

  return {
    user: computed(() => session.user),
    isAuthed: computed(() => !!session.user),
    usersCount: computed(() => users.length),
    login,
    signup,
    logout,
  }
}

export function hasSessionSync() {
  if (session.user) return true
  return !!loadSession()
}
