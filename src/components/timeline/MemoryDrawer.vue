<template>
  <transition name="slide-up">
    <div class="drawer" v-if="memory" @keydown.esc="$emit('close')">
      <div class="drawer__overlay" @click="$emit('close')" />
      <div class="drawer__panel">
        <div class="drawer__header">
          <div class="drawer__close" @click="$emit('close')">
            <IconClose :size="20" />
          </div>
          <div class="drawer__badge" :style="{ background: dotColor }">{{ typeLabel }}</div>
        </div>

        <div class="drawer__body">
          <div class="drawer__info">
            <h2 class="drawer__title">{{ memory.title }}</h2>
            <div class="drawer__meta">
              <span class="drawer__date">{{ formattedDate }}</span>
              <span class="drawer__day">第 {{ dayNum }} 天</span>
            </div>
          </div>

          <div class="drawer__location" v-if="memory.location">
            <IconMap :size="14" />
            <span>{{ memory.location.name }}</span>
            <span class="drawer__coords">({{ memory.location.lat.toFixed(4) }}, {{ memory.location.lng.toFixed(4) }})</span>
          </div>

          <div class="drawer__desc" v-html="html" />

          <div class="drawer__photos" v-if="photos.length">
            <div class="drawer__photo-track" ref="photoTrack">
              <img
                v-for="(photo, i) in photos"
                :key="i"
                :src="photo"
                class="drawer__photo"
                :class="{ 'drawer__photo--active': i === photoIndex }"
                alt=""
                @click="photoIndex = i"
              />
            </div>
            <div class="drawer__photo-nav" v-if="photos.length > 1">
              <button @click="photoIndex = (photoIndex - 1 + photos.length) % photos.length">‹</button>
              <span>{{ photoIndex + 1 }} / {{ photos.length }}</span>
              <button @click="photoIndex = (photoIndex + 1) % photos.length">›</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import IconClose from '@/components/icons/IconClose.vue'
import IconMap from '@/components/icons/IconMap.vue'
import { typeColorMap } from '@/data/memories.js'
import couple from '@/data/couple.js'

export default {
  components: { IconClose, IconMap },
  props: {
    memory: { type: Object, default: null },
  },
  emits: ['close'],
  data() {
    return { photoIndex: 0 }
  },
  computed: {
    dotColor() {
      return this.memory?.color || typeColorMap[this.memory?.type] || '#ff7aa2'
    },
    typeLabel() {
      const map = { milestone: '里程碑', travel: '旅行', daily: '日常', anniversary: '纪念日' }
      return map[this.memory?.type] || this.memory?.type
    },
    formattedDate() {
      if (!this.memory?.date) return ''
      const [y, m, d] = this.memory.date.split('-')
      return `${parseInt(y)}年${parseInt(m)}月${parseInt(d)}日`
    },
    dayNum() {
      const start = new Date(couple.startAt)
      const mem = new Date(this.memory.date + 'T00:00:00+08:00')
      return Math.floor((mem - start) / 86400000) + 1
    },
    html() {
      return this.memory?.description
        ? DOMPurify.sanitize(marked.parse(this.memory.description))
        : ''
    },
    photos() {
      return this.memory?.photos || []
    },
  },
  watch: {
    memory() { this.photoIndex = 0 },
  },
  mounted() {
    document.addEventListener('keydown', this.onKey)
  },
  beforeUnmount() {
    document.removeEventListener('keydown', this.onKey)
  },
  methods: {
    onKey(e) {
      if (e.key === 'Escape') this.$emit('close')
    },
  },
}
</script>

<style lang="less" scoped>
.drawer {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-end;

  &__overlay {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,.5);
  }

  &__panel {
    position: relative;
    background: @color-bg-elev-1;
    border-radius: @radius-lg @radius-lg 0 0;
    width: 100%;
    max-height: 85vh;
    overflow-y: auto;
    box-shadow: @shadow-pop;
    padding: @sp-5;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: @sp-5;
  }

  &__close {
    cursor: pointer;
    color: @color-text-secondary;
    padding: @sp-2;
    &:hover { color: @color-text-primary; }
  }

  &__badge {
    font-size: @fs-tiny;
    color: #fff;
    padding: 3px 10px;
    border-radius: @radius-pill;
    font-weight: 500;
  }

  &__title {
    font-size: @fs-h2;
    color: @color-text-primary;
    margin: 0 0 @sp-3;
  }

  &__meta {
    display: flex;
    gap: @sp-4;
    margin-bottom: @sp-4;
  }

  &__date {
    font-size: @fs-small;
    color: @color-text-secondary;
  }

  &__day {
    font-size: @fs-small;
    color: @color-accent-gold;
    font-family: 'Caveat', cursive;
  }

  &__location {
    display: flex;
    align-items: center;
    gap: @sp-2;
    font-size: @fs-small;
    color: @color-accent-aqua;
    margin-bottom: @sp-5;
  }

  &__coords {
    font-family: ui-monospace, Consolas, monospace;
    font-size: @fs-tiny;
    color: @color-text-muted;
  }

  &__desc {
    font-size: @fs-body;
    color: @color-text-primary;
    line-height: 1.8;
    margin-bottom: @sp-6;
    /deep/ p { margin: 0 0 @sp-4; }
    /deep/ strong { color: @color-accent-rose-2; }
  }

  &__photos {
    margin-top: @sp-5;
  }

  &__photo-track {
    display: flex;
    gap: @sp-3;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-bottom: @sp-3;
  }

  &__photo {
    width: 120px;
    height: 90px;
    object-fit: cover;
    border-radius: @radius-md;
    scroll-snap-align: start;
    opacity: 0.5;
    transition: opacity 200ms;
    cursor: pointer;
    flex-shrink: 0;

    &--active {
      opacity: 1;
      box-shadow: 0 0 0 2px @color-accent-rose;
    }
  }

  &__photo-nav {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: @sp-4;
    margin-top: @sp-3;
    font-size: @fs-small;
    color: @color-text-secondary;

    button {
      background: none;
      border: none;
      color: @color-accent-rose;
      font-size: 20px;
      cursor: pointer;
      padding: 0 @sp-3;
    }
  }
}
</style>
