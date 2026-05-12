<template>
  <transition name="fade">
    <div
      v-if="active"
      class="lightbox"
      @click.self="close"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
    >
      <div class="lightbox__close" @click="close">
        <IconClose :size="24" />
      </div>

      <div class="lightbox__stage">
        <img :src="current.src" class="lightbox__img" :key="current.src" alt="" />
      </div>

      <div class="lightbox__controls" v-if="items.length > 1">
        <button class="lightbox__arrow lightbox__arrow--prev" @click="prev" :disabled="index === 0">
          ‹
        </button>
        <button class="lightbox__arrow lightbox__arrow--next" @click="next" :disabled="index === items.length - 1">
          ›
        </button>
      </div>

      <div class="lightbox__info" v-if="current.description">
        <p class="lightbox__desc">{{ plainDescription }}</p>
        <button class="lightbox__story-link" @click="goToMemory">查看完整故事 ›</button>
      </div>
    </div>
  </transition>
</template>

<script>
import IconClose from '@/components/icons/IconClose.vue'

export default {
  components: { IconClose },
  props: {
    items: { type: Array, required: true },
    active: { type: Boolean, default: false },
    initialIndex: { type: Number, default: 0 },
  },
  emits: ['close'],
  data() {
    return {
      index: 0,
      touchStartX: 0,
      touchDeltaX: 0,
    }
  },
  computed: {
    current() { return this.items[this.index] || {} },
    plainDescription() {
      if (!this.current.description) return ''
      return this.current.description.replace(/[#*_`]/g, '').slice(0, 120)
    },
  },
  watch: {
    active(val) {
      if (val) {
        this.index = this.initialIndex
        document.addEventListener('keydown', this.onKey)
      } else {
        document.removeEventListener('keydown', this.onKey)
      }
    },
    initialIndex(val) { this.index = val },
  },
  mounted() {
    if (this.active) document.addEventListener('keydown', this.onKey)
  },
  beforeUnmount() {
    document.removeEventListener('keydown', this.onKey)
  },
  methods: {
    close() { this.$emit('close') },
    next() {
      if (this.index < this.items.length - 1) this.index++
    },
    prev() {
      if (this.index > 0) this.index--
    },
    goToMemory() {
      this.$router.push({ name: 'timeline', query: { id: this.current.memoryId } })
      this.close()
    },
    onKey(e) {
      if (e.key === 'Escape') this.close()
      if (e.key === 'ArrowRight') this.next()
      if (e.key === 'ArrowLeft') this.prev()
    },
    onTouchStart(e) {
      this.touchStartX = e.touches[0].clientX
      this.touchDeltaX = 0
    },
    onTouchMove(e) {
      this.touchDeltaX = e.touches[0].clientX - this.touchStartX
    },
    onTouchEnd() {
      if (Math.abs(this.touchDeltaX) > 50) {
        this.touchDeltaX > 0 ? this.prev() : this.next()
      }
      this.touchDeltaX = 0
    },
    preloadNext() {
      if (this.index < this.items.length - 1) {
        const img = new Image()
        img.src = this.items[this.index + 1].src
      }
    },
  },
}
</script>

<style lang="less" scoped>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 300;
  background: rgba(0,0,0,.92);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  &__close {
    position: absolute;
    top: @sp-4;
    right: @sp-4;
    cursor: pointer;
    color: rgba(255,255,255,.6);
    padding: @sp-2;
    z-index: 1;
    &:hover { color: #fff; }
  }

  &__stage {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: @sp-6;
    min-height: 0;
  }

  &__img {
    max-width: 90vw;
    max-height: 70vh;
    object-fit: contain;
    border-radius: @radius-md;
    box-shadow: 0 20px 60px rgba(0,0,0,.8);
  }

  &__controls {
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    transform: translateY(-50%);
    display: flex;
    justify-content: space-between;
    padding: 0 @sp-3;
    pointer-events: none;
  }

  &__arrow {
    pointer-events: all;
    background: rgba(255,255,255,.1);
    border: none;
    color: #fff;
    font-size: 36px;
    width: 48px;
    height: 80px;
    border-radius: @radius-md;
    cursor: pointer;
    transition: background 200ms;
    line-height: 1;

    &:hover:not(:disabled) { background: rgba(255,255,255,.2); }
    &:disabled { opacity: 0.2; cursor: default; }

    @media (max-width: @bp-md) {
      display: none;
    }
  }

  &__info {
    padding: @sp-4 @sp-6;
    text-align: center;
    max-width: 500px;
  }

  &__desc {
    font-size: @fs-small;
    color: rgba(255,255,255,.7);
    line-height: 1.6;
    max-height: 80px;
    overflow: hidden;
  }

  &__story-link {
    margin-top: @sp-3;
    background: none;
    border: none;
    color: @color-accent-rose;
    font-size: @fs-small;
    cursor: pointer;
    text-decoration: underline;
  }
}
</style>
