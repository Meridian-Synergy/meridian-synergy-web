<script setup lang="ts">
// Data binding only, no UI of its own: loads the dossier dataset and hands it to the
// design-system component. Global so that the Markdown block `::cyberattacks-map` resolves.
// The dataset arrives through useAsyncData, so it lands in this page's payload only
// (never in the shared entry chunk) and the table is in the prerendered HTML.
import { defineAsyncComponent } from 'vue'
import type { ConstellationItem } from '@meridian-synergy/ui'

const MsConstellation = defineAsyncComponent(() => import('@meridian-synergy/ui').then(m => m.MsConstellation))

interface Dataset {
  period: { start: string, end: string }
  sectors: Record<string, string>
  items: ConstellationItem[]
}

const { data } = await useAsyncData('cyberattacks-france-2026', async () =>
  (await import('~/public/data/cyberattaques-france-2026.json')).default as unknown as Dataset
)
</script>

<template>
  <div v-if="data" class="cyberattacks-map" data-testid="cyberattacks-map">
    <MsConstellation
      :items="data.items"
      :sectors="data.sectors"
      :start="data.period.start"
      :end="data.period.end"
    />
  </div>
</template>

<style scoped>
.cyberattacks-map { margin: 2em 0; }
</style>
