import { reactive, computed, watch } from 'vue'
import { EVENTFLOW } from '../data/event'
import { ORGANIZER } from '../data/organizer'

const KEY = 'eventflow:data:v1'

function nowIso() {
  return new Date().toISOString()
}

function seed() {
  const now = nowIso()
  const events = EVENTFLOW.events.map((e) => ({
    id: e.id,
    title: e.title,
    slug: e.id,
    category: e.category,
    status: e.status,
    summary: e.summary || '',
    description: e.summary || '',
    date: e.date,
    endDate: e.endDate || e.date,
    startTime: '09:00',
    endTime: '23:00',
    venue: e.venue,
    city: e.city,
    address: '',
    capacity: e.kpi?.capacity || 500,
    image: e.image || '',
    tags: e.tags || [],
    lineup: e.lineup || [],
    featured: e.id === EVENTFLOW.featuredEventId,
    createdAt: now,
    updatedAt: now,
    createdBy: 'u-admin',
  }))
  const passes = ORGANIZER.tickets.map((t) => ({
    id: t.id,
    eventId: t.eventId,
    name: t.name,
    description: '',
    price: t.price,
    quota: t.quota,
    sold: t.sold,
    status: t.status,
    highlight: t.name === 'Pro',
    perks: [],
    saleStart: '',
    saleEnd: '',
    createdAt: now,
  }))
  const participants = EVENTFLOW.participants.map((p) => ({
    id: p.id,
    eventId: EVENTFLOW.featuredEventId,
    name: p.name,
    email: p.email,
    phone: '',
    pass: p.pass,
    status: p.status,
    checkedIn: p.checkedIn,
    createdAt: now,
  }))
  const orders = ORGANIZER.orders.map((o) => ({ ...o, eventId: EVENTFLOW.featuredEventId, quantity: 1 }))
  return { events, passes, participants, orders }
}

function load() {
  try {
    const s = localStorage.getItem(KEY)
    return s ? JSON.parse(s) : null
  } catch {
    return null
  }
}

export const state = reactive(load() ?? seed())

watch(
  state,
  (v) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(v))
    } catch {}
  },
  { deep: true },
)

function slugify(s) {
  return String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40)
}

export function useEvents() {
  return {
    state,
    events: computed(() => state.events),
    passes: computed(() => state.passes),
    participants: computed(() => state.participants),
    orders: computed(() => state.orders),
    getEvent: (id) => state.events.find((e) => e.id === id || e.slug === id) || null,
    passesByEvent: (id) => state.passes.filter((p) => p.eventId === id),
    participantsByEvent: (id) => state.participants.filter((p) => p.eventId === id),
    ordersByEvent: (id) => state.orders.filter((o) => o.eventId === id),
    createEvent,
    updateEvent,
    deleteEvent,
    duplicateEvent,
    createPass,
    updatePass,
    deletePass,
    createParticipant,
    updateParticipant,
    deleteParticipant,
    resetData,
  }
}

export function createEvent(data, createdBy = 'u-admin') {
  const base = slugify(data.title || 'evenement')
  let id = base
  let n = 2
  while (state.events.some((e) => e.id === id)) {
    id = `${base}-${n++}`
  }
  const now = nowIso()
  const record = {
    id,
    slug: id,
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
    ...data,
    createdAt: now,
    updatedAt: now,
    createdBy,
  }
  state.events.unshift(record)
  return record
}

export function updateEvent(id, patch) {
  const idx = state.events.findIndex((e) => e.id === id)
  if (idx === -1) return null
  state.events[idx] = { ...state.events[idx], ...patch, updatedAt: nowIso() }
  return state.events[idx]
}

export function deleteEvent(id) {
  state.events = state.events.filter((e) => e.id !== id)
  state.passes = state.passes.filter((p) => p.eventId !== id)
  state.participants = state.participants.filter((p) => p.eventId !== id)
  state.orders = state.orders.filter((o) => o.eventId !== id)
}

export function duplicateEvent(id) {
  const source = state.events.find((e) => e.id === id)
  if (!source) return null
  const clone = {
    ...source,
    title: `${source.title} (copie)`,
    status: 'Brouillon',
    featured: false,
  }
  delete clone.id
  delete clone.slug
  delete clone.createdAt
  delete clone.updatedAt
  return createEvent(clone)
}

export function createPass(data) {
  if (!data.eventId) return null
  const id = `pass-${Date.now()}`
  const record = {
    id,
    eventId: '',
    name: '',
    description: '',
    price: 0,
    quota: 100,
    sold: 0,
    status: 'Brouillon',
    highlight: false,
    perks: [],
    saleStart: '',
    saleEnd: '',
    createdAt: nowIso(),
    ...data,
  }
  state.passes.push(record)
  return record
}

export function updatePass(id, patch) {
  const idx = state.passes.findIndex((p) => p.id === id)
  if (idx === -1) return null
  state.passes[idx] = { ...state.passes[idx], ...patch }
  return state.passes[idx]
}

export function deletePass(id) {
  state.passes = state.passes.filter((p) => p.id !== id)
}

export function createParticipant(data) {
  const id = `P-${String(Date.now()).slice(-6)}`
  const record = {
    id,
    eventId: '',
    name: '',
    email: '',
    phone: '',
    pass: 'Starter',
    status: 'Invité',
    checkedIn: false,
    createdAt: nowIso(),
    ...data,
  }
  state.participants.push(record)
  return record
}

export function updateParticipant(id, patch) {
  const idx = state.participants.findIndex((p) => p.id === id)
  if (idx === -1) return null
  state.participants[idx] = { ...state.participants[idx], ...patch }
  return state.participants[idx]
}

export function deleteParticipant(id) {
  state.participants = state.participants.filter((p) => p.id !== id)
}

export function resetData() {
  const s = seed()
  state.events = s.events
  state.passes = s.passes
  state.participants = s.participants
  state.orders = s.orders
}
