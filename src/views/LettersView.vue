<template>
  <AppShell>
    <PageHeader title="专属情书" subtitle="写给你的话" back-to="/" />
    <div class="letters-grid">
      <LetterEnvelope
        v-for="l in lettersSorted"
        :key="l.id"
        :letter="l"
        :unlocked="isUnlocked(l)"
        @click="openLetter(l)"
      />
    </div>
    <template #nav>
      <AppNav />
    </template>
  </AppShell>
</template>

<script>
import AppShell from '@/components/layout/AppShell.vue'
import AppNav from '@/components/common/AppNav.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import LetterEnvelope from '@/components/letters/LetterEnvelope.vue'
import { letters } from '@/data/letters.js'

export default {
  name: 'LettersView',
  components: { AppShell, AppNav, PageHeader, LetterEnvelope },
  data() {
    return {
      letters,
      tick: Date.now(),
      timer: null,
    }
  },
  computed: {
    lettersSorted() {
      return [...letters].sort((a, b) => b.date.localeCompare(a.date))
    },
  },
  mounted() {
    this.timer = setInterval(() => { this.tick = Date.now() }, 10000)
  },
  beforeUnmount() {
    clearInterval(this.timer)
  },
  methods: {
    isUnlocked(l) {
      return new Date(l.unlockAt).getTime() <= this.tick
    },
    openLetter(l) {
      if (!this.isUnlocked(l)) return
      this.$router.push(`/letters/${l.id}`)
    },
  },
}
</script>

<style lang="less" scoped>
.letters-grid {
  display: flex;
  flex-direction: column;
  gap: @sp-4;
  padding: @sp-4 @sp-5;
}
</style>
