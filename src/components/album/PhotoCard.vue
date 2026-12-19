<template>
  <div class="photo-card" @click="$emit('select')">
    <div class="photo-card__img-wrap">
      <img
        v-if="!error"
        :src="item.src"
        :alt="item.title"
        class="photo-card__img"
        loading="lazy"
        @error="error = true"
      />
      <div v-else class="photo-card__fallback">
        <span>🖼️</span>
        <span>这张照片暂时不见了</span>
      </div>
      <div class="photo-card__overlay">
        <span class="photo-card__title">{{ item.title }}</span>
        <span class="photo-card__date">{{ formattedDate }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    item: { type: Object, required: true },
  },
  emits: ['select'],
  data() {
    return { error: false }
  },
  computed: {
    formattedDate() {
      const [y, m, d] = this.item.date.split('-')
      return `${parseInt(y)}年${parseInt(m)}月${parseInt(d)}日`
    },
  },
  watch: {
    'item.src'() { this.error = false },
  },
}
</script>

<style lang="less" scoped>
.photo-card {
  cursor: pointer;
  border-radius: @radius-md;
  overflow: hidden;
  background: @color-bg-elev-1;

  &__img-wrap {
    position: relative;
    aspect-ratio: 1;
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 350ms @ease-out;
    display: block;
  }

  &__overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,.7) 0%, transparent 60%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: @sp-3;
    gap: 2px;
    opacity: 0;
    transition: opacity 250ms @ease-out;

    @media (max-width: @bp-md) {
      opacity: 1;
    }
  }

  &__title {
    font-size: @fs-small;
    color: #fff;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__date {
    font-size: @fs-tiny;
    color: rgba(255,255,255,.7);
  }

  &__fallback {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: @sp-2;
    background: @grad-card-soft;
    color: @color-text-muted;
    font-size: @fs-small;
  }

  &:hover .photo-card__overlay {
    opacity: 1;
  }

  &:hover .photo-card__img {
    transform: scale(1.03);
  }
}
</style>
