<template>
  <div class="letter-envelope" :class="{ 'letter-envelope--locked': !unlocked }" @click="$emit('click')">
    <div class="letter-envelope__seal">
      <IconHeart :size="20" />
    </div>
    <div class="letter-envelope__body">
      <h3 class="letter-envelope__title" :class="{ 'letter-envelope__title--blur': !unlocked }">
        {{ letter.title }}
      </h3>
      <div class="letter-envelope__meta">
        <span class="letter-envelope__date">{{ formattedDate }}</span>
        <span v-if="unlocked" class="letter-envelope__badge letter-envelope__badge--ok">已解锁</span>
        <span v-else class="letter-envelope__badge letter-envelope__badge--locked">
          <IconLock :size="12" /> {{ countdownText }}
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import IconHeart from '@/components/icons/IconHeart.vue'
import IconLock from '@/components/icons/IconLock.vue'

export default {
  components: { IconHeart, IconLock },
  props: {
    letter: { type: Object, required: true },
    unlocked: { type: Boolean, default: false },
  },
  emits: ['click'],
  computed: {
    formattedDate() {
      const [y, m, d] = this.letter.date.split('-')
      return `${parseInt(y)}年${parseInt(m)}月${parseInt(d)}日`
    },
    countdownText() {
      const diff = new Date(this.letter.unlockAt).getTime() - Date.now()
      if (diff <= 0) return '已解锁'
      const days = Math.floor(diff / 86400000)
      if (days > 0) return `还有 ${days} 天`
      const hours = Math.floor(diff / 3600000)
      if (hours > 0) return `还有 ${hours} 小时`
      return `还有 ${Math.floor(diff / 60000)} 分钟`
    },
  },
}
</script>

<style lang="less" scoped>
.letter-envelope {
  background: @color-bg-elev-1;
  border: 1px solid @color-line;
  border-radius: @radius-lg;
  padding: @sp-5;
  cursor: pointer;
  transition: transform 200ms @ease-out, box-shadow 200ms @ease-out;

  &:hover {
    transform: translateY(-2px);
    box-shadow: @shadow-card;
  }

  &--locked {
    opacity: 0.75;
  }

  &__seal {
    width: 40px;
    height: 40px;
    background: @grad-rose-aurora;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    margin-bottom: @sp-4;
  }

  &__title {
    font-family: 'Caveat', cursive;
    font-size: @fs-h2;
    color: @color-accent-rose-2;
    margin: 0 0 @sp-3;
    font-weight: 700;

    &--blur {
      filter: blur(4px);
      user-select: none;
    }
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: @sp-3;
    flex-wrap: wrap;
  }

  &__date {
    font-size: @fs-small;
    color: @color-text-muted;
  }

  &__badge {
    font-size: @fs-tiny;
    padding: 2px 8px;
    border-radius: @radius-pill;
    display: flex;
    align-items: center;
    gap: 4px;

    &--ok {
      background: rgba(255,122,162,.2);
      color: @color-accent-rose;
    }

    &--locked {
      background: rgba(255,255,255,.08);
      color: @color-text-secondary;
    }
  }
}
</style>
