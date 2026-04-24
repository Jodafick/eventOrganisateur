<script setup>
import Btn from '../../components/ui/Btn.vue'
import Card from '../../components/ui/Card.vue'
</script>

<template>
  <Card class="p-10 text-center mt-10 max-w-[640px] mx-auto">
    <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">404</div>
    <div class="mt-3 text-5xl font-black tracking-tight text-txt">Page introuvable</div>
    <p class="mt-3 text-txt-2">Cette URL n’existe pas dans le dashboard.</p>
    <div class="mt-6 flex flex-wrap justify-center gap-3">
      <Btn as="a" href="/" variant="primary">Retour au dashboard</Btn>
      <Btn as="a" href="/evenements" variant="secondary">Voir les événements</Btn>
    </div>
  </Card>
</template>
