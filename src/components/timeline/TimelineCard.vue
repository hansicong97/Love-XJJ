<template>
  <div class="timeline-card" :class="{ 'timeline-card--active': active }" @click="$emit('click')">
    <div class="timeline-card__dot" :style="{ background: dotColor }" />
    <div class="timeline-card__body">
      <span class="timeline-card__date">{{ formattedDate }}</span>
      <span class="timeline-card__day">第 {{ dayNum }} 天</span>
      <h3 class="timeline-card__title">{{ memory.title }}</h3>
      <div class="timeline-card__meta">
        <span class="timeline-card__type" :style="{ color: dotColor }">{{ typeLabel }}</span>
        <img v-if="firstPhoto" :src="firstPhoto" class="timeline-card__thumb" alt="" />
      </div>
    </div>
  </div>
</template>

<script>
import { typeColorMap } from '@/data/memories.js'
import couple from '@/data/couple.js'

export default {
  props: {
    memory: { type: Object, required: true },
    active: { type: Boolean, default: false },
  },
  computed: {
    dotColor() {
      return this.memory.color || typeColorMap[this.memory.type] || '#ff7aa2'
    },
    typeLabel() {
      const map = { milestone: '里程碑', travel: '旅行', daily: '日常', anniversary: '纪念日' }
      return map[this.memory.type] || this.memory.type
    },
    formattedDate() {
      const [y, m, d] = this.memory.date.split('-')
      return `${parseInt(y)}年${parseInt(m)}月${parseInt(d)}日`
    },
    dayNum() {
      const start = new Date(couple.startAt)
      const mem = new Date(this.memory.date + 'T00:00:00+08:00')
      return Math.floor((mem - start) / 86400000) + 1
    },
    firstPhoto() {
      return this.memory.photos && this.memory.photos[0] || null
    },
  },
}
</script>

<style lang="less" scoped>
.timeline-card {
  display: flex;
  gap: @sp-4;
  padding: @sp-4 0;
  cursor: pointer;
  transition: opacity 200ms @ease-out;

  &--active {
    .timeline-card__body {
      background: @grad-card-soft;
      border-color: @color-accent-rose;
    }
  }

  &__dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 6px;
    box-shadow: 0 0 8px currentColor;
  }

  &__body {
    flex: 1;
    background: @color-bg-elev-1;
    border: 1px solid @color-line;
    border-radius: @radius-md;
    padding: @sp-3 @sp-4;
    transition: border-color 200ms @ease-out, background 200ms @ease-out;
  }

  &__date {
    font-size: @fs-tiny;
    color: @color-text-muted;
    display: block;
  }

  &__day {
    font-size: @fs-tiny;
    color: @color-accent-gold;
    font-family: 'Caveat', cursive;
    margin-left: @sp-2;
  }

  &__title {
    font-size: @fs-body;
    color: @color-text-primary;
    margin: @sp-2 0;
    font-weight: 600;
  }

  &__meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: @sp-2;
  }

  &__type {
    font-size: @fs-tiny;
    font-weight: 500;
  }

  &__thumb {
    width: 36px;
    height: 36px;
    object-fit: cover;
    border-radius: @radius-sm;
  }
}
</style>
