<template>
  <AppShell :hide-nav="false">
    <div class="timeline">
      <div class="timeline__rail">
        <TogetherCounter :start-at="couple.startAt" class="timeline__counter" />
        <TimelineRail
          :memories="sortedMemories"
          :active="activeId"
          @select="onSelect"
        />
      </div>
      <div class="timeline__map">
        <TimelineMap
          :memories="sortedMemories"
          :active="activeId"
          @marker-click="onSelect"
        />
      </div>
    </div>
    <MemoryDrawer
      v-if="drawerMemory"
      :memory="drawerMemory"
      @close="drawerMemory = null"
    />
    <template #nav>
      <AppNav />
    </template>
  </AppShell>
</template>

<script>
import AppShell from '@/components/layout/AppShell.vue'
import TogetherCounter from '@/components/common/TogetherCounter.vue'
import AppNav from '@/components/common/AppNav.vue'
import TimelineRail from '@/components/timeline/TimelineRail.vue'
import TimelineMap from '@/components/timeline/TimelineMap.vue'
import MemoryDrawer from '@/components/timeline/MemoryDrawer.vue'
import couple from '@/data/couple.js'
import { sortedMemories } from '@/data/memories.js'

export default {
  name: 'TimelineView',
  components: { AppShell, TogetherCounter, AppNav, TimelineRail, TimelineMap, MemoryDrawer },
  data() {
    return {
      couple,
      sortedMemories,
      activeId: null,
      drawerMemory: null,
    }
  },
  methods: {
    onSelect(mem) {
      this.activeId = mem.id
      this.drawerMemory = mem
    },
  },
}
</script>

<style lang="less" scoped>
.timeline {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto 50vh;
  height: calc(100vh - 60px);
  gap: 0;

  &__rail {
    overflow-y: auto;
  }

  &__counter {
    padding: @sp-4 @sp-5 @sp-2;
  }

  &__map {
    position: sticky;
    bottom: 0;
    height: 50vh;
  }
}

@media (min-width: @bp-lg) {
  .timeline {
    grid-template-columns: minmax(320px, 40%) 1fr;
    grid-template-rows: 1fr;
    height: calc(100vh - 80px);

    &__rail {
      overflow-y: auto;
      border-right: 1px solid @color-line;
    }

    &__map {
      position: relative;
      height: 100%;
    }
  }
}
</style>
