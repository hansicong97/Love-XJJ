<template>
  <nav class="app-nav" :class="{ 'app-nav--open': moreOpen }">
    <div class="app-nav__item" v-for="item in mainItems" :key="item.to" @click="navigate(item.to)">
      <component :is="item.icon" :size="22" />
      <span>{{ item.label }}</span>
    </div>
    <div class="app-nav__item app-nav__item--more" @click="moreOpen = !moreOpen">
      <IconHeart :size="22" :color="moreOpen ? '#ff7aa2' : 'currentColor'" />
      <span>更多</span>
    </div>

    <!-- 更多浮层 -->
    <transition name="fade">
      <div class="app-nav__more" v-if="moreOpen" @click.self="moreOpen = false">
        <div class="app-nav__more-items">
          <div class="app-nav__more-item" v-for="item in moreItems" :key="item.to" @click="navigate(item.to); moreOpen = false">
            <component :is="item.icon" :size="18" />
            <span>{{ item.label }}</span>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script>
import IconMap from '@/components/icons/IconMap.vue'
import IconGlobe from '@/components/icons/IconGlobe.vue'
import IconAlbum from '@/components/icons/IconAlbum.vue'
import IconLetter from '@/components/icons/IconLetter.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconStar from '@/components/icons/IconStar.vue'
import IconMusic from '@/components/icons/IconMusic.vue'
import IconHourglass from '@/components/icons/IconHourglass.vue'

export default {
  components: { IconMap, IconGlobe, IconAlbum, IconLetter, IconHeart, IconStar, IconMusic, IconHourglass },
  data() {
    return {
      moreOpen: false,
      mainItems: [
        { to: '/timeline', label: '时间线', icon: 'IconMap' },
        { to: '/globe', label: '足迹', icon: 'IconGlobe' },
        { to: '/album', label: '相册', icon: 'IconAlbum' },
        { to: '/letters', label: '情书', icon: 'IconLetter' },
      ],
      moreItems: [
        { to: '/wishes', label: '心愿清单', icon: 'IconStar' },
        { to: '/song', label: '我们的歌', icon: 'IconMusic' },
        { to: '/capsule', label: '时间胶囊', icon: 'IconHourglass' },
      ],
    }
  },
  methods: {
    navigate(to) {
      this.$router.push(to)
    },
  },
}
</script>

<style lang="less" scoped>
.app-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
  background: @color-bg-elev-1;
  border-top: 1px solid @color-line;
  padding: @sp-2 0 calc(@sp-2 + env(safe-area-inset-bottom));
  z-index: 100;
  backdrop-filter: blur(12px);

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: @sp-2 @sp-3;
    color: @color-text-secondary;
    cursor: pointer;
    transition: color 200ms @ease-out;
    font-size: @fs-tiny;

    span {
      font-family: 'Noto Serif SC', serif;
    }

    &:active {
      color: @color-accent-rose;
    }
  }

  &__more {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.4);
    z-index: 99;
  }

  &__more-items {
    position: absolute;
    bottom: 70px;
    right: 10px;
    background: @color-bg-elev-2;
    border: 1px solid @color-line;
    border-radius: @radius-lg;
    padding: @sp-3;
    display: flex;
    flex-direction: column;
    gap: @sp-1;
    min-width: 140px;
    box-shadow: @shadow-pop;
  }

  &__more-item {
    display: flex;
    align-items: center;
    gap: @sp-3;
    padding: @sp-3 @sp-4;
    color: @color-text-secondary;
    border-radius: @radius-md;
    cursor: pointer;
    font-size: @fs-small;
    transition: background 200ms @ease-out, color 200ms @ease-out;

    &:hover {
      background: rgba(255,122,162,.1);
      color: @color-accent-rose;
    }
  }
}
</style>
