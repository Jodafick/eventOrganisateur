<script setup>
import { useRouter } from 'vue-router'
import PageHeader from '../../components/dashboard/PageHeader.vue'
import EventForm from '../../components/dashboard/EventForm.vue'
import Btn from '../../components/ui/Btn.vue'
import { useAuth } from '../../stores/auth'
import { createEvent } from '../../stores/events'
import { useToasts } from '../../stores/toasts'

const router = useRouter()
const { user } = useAuth()
const toasts = useToasts()

function onSubmit(payload) {
  const created = createEvent(payload, user.value?.id)
  toasts.success(`"${created.title}" enregistré.`, { title: 'Événement créé' })
  router.push(`/evenements/${created.id}`)
}

function onCancel() {
  router.push('/evenements')
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Nouvel événement"
      title="Crée une nouvelle édition"
      desc="Tous les champs nécessaires pour produire, publier et vendre: identité, dates, lieu, capacité, visuel, tags, line-up."
    >
      <template #actions>
        <Btn as="a" href="/evenements" variant="secondary">Retour à la liste</Btn>
      </template>
    </PageHeader>

    <EventForm submit-label="Créer l’événement" @submit="onSubmit" @cancel="onCancel" />
  </div>
</template>
