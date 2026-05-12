<template>
  <AppShell>
    <PageHeader title="心愿清单" subtitle="一起完成的愿望" back-to="/" />
    <ProgressRing :value="progress" class="wishes__ring" />
    <div class="wishes-list">
      <WishItem
        v-for="w in items"
        :key="w.id"
        :wish="w"
        @toggle="toggle(w.id)"
      />
    </div>
    <Celebration :show="allDone" />
    <template #nav>
      <AppNav />
    </template>
  </AppShell>
</template>

<script>
import AppShell from '@/components/layout/AppShell.vue'
import AppNav from '@/components/common/AppNav.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import WishItem from '@/components/wishes/WishItem.vue'
import ProgressRing from '@/components/wishes/ProgressRing.vue'
import Celebration from '@/components/wishes/Celebration.vue'

export default {
  name: 'WishesView',
  components: { AppShell, AppNav, PageHeader, WishItem, ProgressRing, Celebration },
  computed: {
    items() { return this.$store.state.wishes.items },
    progress() { return this.$store.getters['wishes/progress'] },
    allDone() { return this.$store.getters['wishes/completed'] === this.$store.getters['wishes/total'] && this.$store.getters['wishes/total'] > 0 },
  },
  methods: {
    toggle(id) { this.$store.commit('wishes/toggle', id) },
  },
}
</script>

<style lang="less" scoped>
.wishes {
  &__ring {
    padding: @sp-6 0 @sp-4;
  }
}

.wishes-list {
  display: flex;
  flex-direction: column;
  gap: @sp-3;
  padding: 0 @sp-5 @sp-6;
}
</style>
