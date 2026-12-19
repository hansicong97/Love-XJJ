<template>
  <AppShell>
    <PageHeader title="给未来的信" subtitle="时间胶囊" back-to="/" />

    <div class="capsule-list">
      <!-- 未到期胶囊 -->
      <div
        v-for="c in lockedCapsules"
        :key="c.id"
        class="capsule-card capsule-card--locked"
      >
        <div class="capsule-card__icon">🔒</div>
        <div class="capsule-card__teaser">{{ c.teaser }}</div>
        <div class="capsule-card__meta">
          <span>📅 {{ formattedDate(c.openAt) }}</span>
          <span class="capsule-card__countdown">{{ countdownText(c.openAt) }}</span>
        </div>
        <div class="capsule-card__note">尚未到达开启时间</div>
      </div>

      <!-- 已到期未开启 — 可摇晃 -->
      <div
        v-for="c in unlockedCapsules"
        :key="c.id"
        class="capsule-card capsule-card--shake"
        :class="{ 'capsule-card--opened': openedIds[c.id] }"
        @click="openCapsule(c)"
      >
        <div class="capsule-card__icon">{{ openedIds[c.id] ? '💌' : '📩' }}</div>
        <div class="capsule-card__teaser">{{ c.teaser }}</div>
        <div class="capsule-card__meta">
          <span>📅 {{ formattedDate(c.createdAt) }}</span>
          <span class="capsule-card__badge">可开启</span>
        </div>
        <div v-if="!openedIds[c.id]" class="capsule-card__hint">点击拆开</div>
      </div>

      <!-- 已开启胶囊 -->
      <div
        v-for="c in openedCapsules"
        :key="c.id"
        class="capsule-card capsule-card--opened"
      >
        <div class="capsule-card__icon">💌</div>
        <div class="capsule-card__teaser">{{ c.teaser }}</div>
        <div class="capsule-card__body">{{ c.body }}</div>
        <div class="capsule-card__meta">
          <span>📅 {{ formattedDate(c.createdAt) }}</span>
          <span class="capsule-card__badge capsule-card__badge--done">已开启</span>
        </div>
      </div>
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
import { capsules } from '@/data/capsule.js'
import { storage } from '@/utils/storage.js'

export default {
  name: 'CapsuleView',
  components: { AppShell, AppNav, PageHeader },
  data() {
    return {
      capsules,
      tick: Date.now(),
      timer: null,
      openedIds: {},
    }
  },
  computed: {
    now() { return this.tick },
    lockedCapsules() {
      return this.capsules.filter(c => new Date(c.openAt).getTime() > this.now)
    },
    unlockedCapsules() {
      return this.capsules.filter(c => new Date(c.openAt).getTime() <= this.now)
    },
    openedCapsules() {
      return this.capsules.filter(c => this.openedIds[c.id])
    },
  },
  mounted() {
    this.openedIds = storage.get('capsule.opened') || {}
    this.timer = setInterval(() => { this.tick = Date.now() }, 60000)
  },
  beforeUnmount() {
    clearInterval(this.timer)
  },
  methods: {
    formattedDate(iso) {
      const [y, m, d] = iso.split('T')[0].split('-')
      return `${parseInt(y)}年${parseInt(m)}月${parseInt(d)}日`
    },
    countdownText(openAt) {
      const diff = new Date(openAt).getTime() - this.now
      if (diff <= 0) return '已到期'
      const days = Math.floor(diff / 86400000)
      const hours = Math.floor((diff % 86400000) / 3600000)
      if (days > 0) return `还有 ${days} 天`
      if (hours > 0) return `还有 ${hours} 小时`
      const mins = Math.floor(diff / 60000)
      return `还有 ${mins} 分钟`
    },
    openCapsule(c) {
      if (this.openedIds[c.id]) return
      const all = { ...this.openedIds, [c.id]: true }
      storage.set('capsule.opened', all)
      this.openedIds = all
    },
  },
}
</script>

<style lang="less" scoped>
.capsule-list {
  display: flex;
  flex-direction: column;
  gap: @sp-4;
  padding: @sp-4 @sp-5 @sp-8;
}

.capsule-card {
  background: @color-bg-elev-1;
  border: 1px solid @color-line;
  border-radius: @radius-lg;
  padding: @sp-5;
  transition: transform 200ms @ease-out, box-shadow 200ms @ease-out;

  &--locked {
    opacity: 0.6;
  }

  &--shake:not(&--opened) {
    cursor: pointer;
    animation: shake 2s ease infinite;
    &:hover {
      transform: translateY(-2px);
      box-shadow: @shadow-card;
    }
  }

  &--opened {
    border-color: @color-accent-rose;
    box-shadow: 0 0 0 1px rgba(255,122,162,.2);
  }

  &__icon {
    font-size: 36px;
    margin-bottom: @sp-3;
  }

  &__teaser {
    font-family: 'Caveat', cursive;
    font-size: @fs-h2;
    color: @color-accent-rose-2;
    margin-bottom: @sp-3;
    font-weight: 700;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: @sp-3;
    font-size: @fs-small;
    color: @color-text-secondary;
    flex-wrap: wrap;
  }

  &__countdown {
    font-family: 'Caveat', cursive;
    color: @color-accent-gold;
    font-size: @fs-body;
  }

  &__note {
    margin-top: @sp-3;
    font-size: @fs-tiny;
    color: @color-text-muted;
    font-style: italic;
  }

  &__hint {
    margin-top: @sp-3;
    font-size: @fs-small;
    color: @color-accent-rose;
    animation: pulse 2s ease infinite;
  }

  &__body {
    margin: @sp-4 0;
    font-size: @fs-body;
    color: @color-text-primary;
    line-height: 1.8;
    white-space: pre-wrap;
  }

  &__badge {
    font-size: @fs-tiny;
    padding: 2px 8px;
    border-radius: @radius-pill;
    background: rgba(255,122,162,.2);
    color: @color-accent-rose;

    &--done {
      background: rgba(122,223,255,.2);
      color: @color-accent-aqua;
    }
  }
}

@keyframes shake {
  0%, 100% { transform: rotate(0deg); }
  10%, 30%, 50%, 70%, 90% { transform: rotate(-2deg); }
  20%, 40%, 60%, 80% { transform: rotate(2deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>
