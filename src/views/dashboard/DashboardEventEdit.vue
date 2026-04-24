<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import EventForm from '../../components/dashboard/EventForm.vue'
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
import { useEvents, updateEvent } from '../../stores/events'
import { useToasts } from '../../stores/toasts'

const props = defineProps({ id: { type: String, default: '' } })
const route = useRoute()
const router = useRouter()
const { getEvent } = useEvents()
const toasts = useToasts()

const eventId = computed(() => props.id || String(route.params.id || ''))
const event = computed(() => getEvent(eventId.value))

function onSubmit(payload) {
  updateEvent(eventId.value, payload)
  toasts.success('Modifications enregistrées.')
  router.push(`/evenements/${eventId.value}`)
}
function onCancel() {
  router.push(`/evenements/${eventId.value}`)
}
</script>

<template>
  <div v-if="event" class="space-y-6">
    <PageHeader
      eyebrow="Édition"
      :title="`Modifier : ${event.title}`"
      desc="Mets à jour les informations de cette édition. Les changements sont persistés instantanément."
    >
      <template #actions>
        <Btn :as="'a'" :href="`/evenements/${event.id}`" variant="secondary">Annuler</Btn>
      </template>
    </PageHeader>

    <EventForm :initial="event" submit-label="Enregistrer les modifications" @submit="onSubmit" @cancel="onCancel" />
  </div>

  <div v-else class="space-y-6">
    <PageHeader eyebrow="404" title="Événement introuvable" :desc="`L'événement «${eventId}» n'existe pas.`">
      <template #actions>
        <Btn as="a" href="/evenements" variant="primary">Retour</Btn>
      </template>
    </PageHeader>
  </div>
</template>
