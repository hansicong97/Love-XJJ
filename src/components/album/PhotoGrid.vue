<template>
  <div class="photo-grid">
    <PhotoCard
      v-for="item in items"
      :key="item.src"
      :item="item"
      @select="$emit('select', item)"
    />
  </div>
</template>

<script>
import PhotoCard from './PhotoCard.vue'

export default {
  components: { PhotoCard },
  props: {
    items: { type: Array, required: true },
  },
  emits: ['select'],
}
</script>

<style lang="less" scoped>
.photo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: @sp-3;
  padding: @sp-4 @sp-5;

  @media (min-width: @bp-md) {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }
}
</style>
