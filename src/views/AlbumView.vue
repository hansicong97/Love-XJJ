<template>
  <AppShell>
    <PageHeader title="时光相册" subtitle="我们的回忆" back-to="/" />
    <div class="album">
      <template v-for="year in years" :key="year">
        <div class="album__year-label">{{ year }} 年</div>
        <PhotoGrid :items="byYear[year]" @select="openLightbox" />
      </template>
    </div>
    <LightboxOverlay
      v-if="lightboxActive"
      :items="allPhotos"
      :active="lightboxActive"
      :initial-index="lightboxIndex"
      @close="lightboxActive = false"
    />
    <template #nav>
      <AppNav />
    </template>
  </AppShell>
</template>

<script>
import AppShell from '@/components/layout/AppShell.vue'
import AppNav from '@/components/common/AppNav.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import PhotoGrid from '@/components/album/PhotoGrid.vue'
import LightboxOverlay from '@/components/album/LightboxOverlay.vue'
import { sortedMemories } from '@/data/memories.js'

export default {
  name: 'AlbumView',
  components: { AppShell, AppNav, PageHeader, PhotoGrid, LightboxOverlay },
  data() {
    return {
      lightboxActive: false,
      lightboxIndex: 0,
    }
  },
  computed: {
    allPhotos() {
      return sortedMemories
        .filter(m => m.photos && m.photos.length > 0)
        .flatMap(m =>
          m.photos.map((p, idx) => ({
            src: p,
            memoryId: m.id,
            title: m.title,
            date: m.date,
            year: m.date.slice(0, 4),
            description: m.description,
            index: idx,
          }))
        )
    },
    byYear() {
      const map = {}
      this.allPhotos.forEach(item => {
        if (!map[item.year]) map[item.year] = []
        map[item.year].push(item)
      })
      return map
    },
    years() {
      return Object.keys(this.byYear).sort((a, b) => b - a)
    },
  },
  methods: {
    openLightbox(item) {
      this.lightboxIndex = this.allPhotos.findIndex(p => p.src === item.src)
      this.lightboxActive = true
    },
  },
}
</script>

<style lang="less" scoped>
.album {
  padding-bottom: @sp-6;

  &__year-label {
    font-family: 'Caveat', cursive;
    font-size: @fs-h1;
    color: @color-text-muted;
    padding: @sp-5 @sp-5 @sp-3;
    font-weight: 700;
  }
}
</style>
