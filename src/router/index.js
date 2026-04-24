import { createRouter, createWebHistory } from 'vue-router'

import LoginPage from '../views/auth/LoginPage.vue'
import SignupPage from '../views/auth/SignupPage.vue'

import DashboardLayout from '../views/dashboard/DashboardLayout.vue'
import DashboardOverview from '../views/dashboard/DashboardOverview.vue'
import DashboardEvents from '../views/dashboard/DashboardEvents.vue'
import DashboardEventNew from '../views/dashboard/DashboardEventNew.vue'
import DashboardEventEdit from '../views/dashboard/DashboardEventEdit.vue'
import DashboardEventDetail from '../views/dashboard/DashboardEventDetail.vue'
import DashboardTickets from '../views/dashboard/DashboardTickets.vue'
import DashboardParticipants from '../views/dashboard/DashboardParticipants.vue'
import DashboardCheckIn from '../views/dashboard/DashboardCheckIn.vue'
import DashboardStaff from '../views/dashboard/DashboardStaff.vue'
import DashboardSponsors from '../views/dashboard/DashboardSponsors.vue'
import DashboardContent from '../views/dashboard/DashboardContent.vue'
import DashboardAnalytics from '../views/dashboard/DashboardAnalytics.vue'
import DashboardSettings from '../views/dashboard/DashboardSettings.vue'
import DashboardNotFound from '../views/dashboard/DashboardNotFound.vue'

import { hasSessionSync } from '../stores/auth'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/connexion', name: 'login', component: LoginPage, meta: { guestOnly: true } },
    { path: '/inscription', name: 'signup', component: SignupPage, meta: { guestOnly: true } },
    {
      path: '/',
      component: DashboardLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'dashboard', component: DashboardOverview, meta: { label: 'Dashboard' } },
        { path: 'evenements', name: 'events', component: DashboardEvents, meta: { label: 'Événements' } },
        { path: 'evenements/nouveau', name: 'event-new', component: DashboardEventNew, meta: { label: 'Nouvel événement', parent: 'events' } },
        { path: 'evenements/:id', name: 'event-detail', component: DashboardEventDetail, props: true, meta: { label: 'Détail événement', parent: 'events' } },
        { path: 'evenements/:id/editer', name: 'event-edit', component: DashboardEventEdit, props: true, meta: { label: 'Éditer l’événement', parent: 'events' } },
        { path: 'billets', name: 'tickets', component: DashboardTickets, meta: { label: 'Billets' } },
        { path: 'participants', name: 'participants', component: DashboardParticipants, meta: { label: 'Participants' } },
        { path: 'check-in', name: 'checkin', component: DashboardCheckIn, meta: { label: 'Check-in' } },
        { path: 'staff', name: 'staff', component: DashboardStaff, meta: { label: 'Staff' } },
        { path: 'sponsors', name: 'sponsors', component: DashboardSponsors, meta: { label: 'Sponsors' } },
        { path: 'contenu', name: 'content', component: DashboardContent, meta: { label: 'Contenu' } },
        { path: 'analytics', name: 'analytics', component: DashboardAnalytics, meta: { label: 'Analytics' } },
        { path: 'parametres', name: 'settings', component: DashboardSettings, meta: { label: 'Paramètres' } },
        { path: ':pathMatch(.*)*', name: 'not-found', component: DashboardNotFound, meta: { label: 'Introuvable' } },
      ],
    },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

router.beforeEach((to) => {
  const authed = hasSessionSync()
  if (to.meta?.requiresAuth && !authed) {
    return { path: '/connexion', query: { redirect: to.fullPath } }
  }
  if (to.meta?.guestOnly && authed) {
    return { path: '/' }
  }
  return true
})
