<template>
  <AppShell>
    <div class="globe-page">
      <!-- Loading overlay -->
      <transition name="fade">
        <div v-if="loading" class="globe-loading">
          <div class="globe-loading__spinner" />
          <p class="globe-loading__text">正在唤醒地球…</p>
        </div>
      </transition>

      <!-- Degraded / error state -->
      <div v-if="degraded" class="globe-degraded">
        <div class="globe-degraded__icon">🌍</div>
        <h2 class="globe-degraded__title">{{ degradedTitle }}</h2>
        <p class="globe-degraded__desc">{{ degradedDesc }}</p>
        <AppButton @click="$router.push('/timeline')">去看看地图 ›</AppButton>
      </div>

      <!-- Cesium container -->
      <div v-show="!degraded" ref="cesiumEl" class="globe-canvas" />

      <!-- Controls -->
      <div v-if="!degraded" class="globe-controls">
        <AppButton @click="playTour" :disabled="touring">
          ▶ {{ touring ? '播放中…' : '按时间播放' }}
        </AppButton>
        <AppButton variant="secondary" @click="resetView">重置视角</AppButton>
      </div>

      <MemoryDrawer
        v-if="activeMemory"
        :memory="activeMemory"
        @close="activeMemory = null"
      />
    </div>
    <template #nav>
      <AppNav />
    </template>
  </AppShell>
</template>

<script>
import AppShell from '@/components/layout/AppShell.vue'
import AppNav from '@/components/common/AppNav.vue'
import AppButton from '@/components/common/AppButton.vue'
import MemoryDrawer from '@/components/timeline/MemoryDrawer.vue'
import { sortedMemories } from '@/data/memories.js'
import 'cesium/Build/Cesium/Widgets/widgets.css'

export default {
  name: 'GlobeView',
  components: { AppShell, AppNav, AppButton, MemoryDrawer },
  data() {
    return {
      loading: true,
      degraded: false,
      degradedReason: '',
      touring: false,
      activeMemory: null,
      viewer: null,
      rotateHandler: null,
      dragHandler: null,
      memoryMap: {},
    }
  },
  computed: {
    sortedMemories() { return sortedMemories },
    degradedTitle() {
      return this.degradedReason === 'webgl'
        ? '你的设备暂时不支持 3D 地球'
        : '3D 地球加载失败'
    },
    degradedDesc() {
      return this.degradedReason === 'webgl'
        ? '要不要先去看看地图？'
        : '请检查网络连接后刷新重试'
    },
  },
  async mounted() {
    if (!this.supportsWebgl()) {
      this.degraded = true
      this.degradedReason = 'webgl'
      this.loading = false
      return
    }
    try {
      await this.initViewer()
      this.addEntities()
      this.addRouteLine()
      this.startAutoRotate()
      this.setupClickHandler()
      this.loading = false
    } catch (e) {
      console.error('Cesium init failed:', e)
      this.degraded = true
      this.degradedReason = 'init'
      this.loading = false
    }
  },
  beforeUnmount() {
    this.stopAutoRotate()
    if (this.dragHandler) this.dragHandler.destroy()
    if (this.viewer) {
      this.viewer.destroy()
      this.viewer = null
    }
  },
  methods: {
    supportsWebgl() {
      try {
        const canvas = document.createElement('canvas')
        return !!(canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false })
               || canvas.getContext('experimental-webgl', { failIfMajorPerformanceCaveat: false }))
      } catch { return false }
    },

    async initViewer() {
      const Cesium = await import('cesium')
      window.CESIUM_BASE_URL = '/cesium/'

      this.viewer = new Cesium.Viewer(this.$refs.cesiumEl, {
        imageryProvider: new Cesium.UrlTemplateImageryProvider({
          url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
          subdomains: ['a', 'b', 'c', 'd'],
          credit: '© OpenStreetMap, © CARTO',
        }),
        baseLayerPicker: false,
        geocoder: false,
        homeButton: false,
        sceneModePicker: false,
        navigationHelpButton: false,
        animation: false,
        timeline: false,
        fullscreenButton: false,
        selectionIndicator: false,
        infoBox: false,
      })

      // Fly to China overview
      this.viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(105, 35, 4000000),
        orientation: { heading: 0, pitch: Cesium.Math.toRadians(-45) },
        duration: 0,
      })
    },

    addEntities() {
      const Cesium = require('cesium')
      const ds = new Cesium.CustomDataSource('memories')
      this.sortedMemories.forEach(m => {
        if (!m.location) return
        const colorStr = m.color || '#ff7aa2'
        const color = Cesium.Color.fromCssColorString(colorStr).withAlpha(0.85)
        const entity = ds.entities.add({
          id: m.id,
          name: m.title,
          position: Cesium.Cartesian3.fromDegrees(m.location.lng, m.location.lat, 0),
          cylinder: {
            length: 80000,
            topRadius: 4000,
            bottomRadius: 4000,
            material: color,
          },
          label: {
            text: m.title,
            font: '14px Noto Serif SC',
            pixelOffset: new Cesium.Cartesian2(0, -45),
            fillColor: Cesium.Color.WHITE,
            outlineColor: Cesium.Color.BLACK,
            outlineWidth: 2,
            style: Cesium.LabelStyle.FILL_AND_OUTLINE,
            showBackground: true,
            backgroundColor: new Cesium.Color(0, 0, 0, 0.5),
            scaleByDistance: new Cesium.NearFarScalar(1.5e6, 1.0, 1.5e7, 0.0),
          },
        })
        this.memoryMap[m.id] = m
      })
      this.viewer.dataSources.add(ds)
    },

    addRouteLine() {
      const Cesium = require('cesium')
      const positions = []
      this.sortedMemories.forEach(m => {
        if (m.location) {
          positions.push(m.location.lng, m.location.lat, 50000)
        }
      })
      if (positions.length < 3) return
      this.viewer.entities.add({
        polyline: {
          positions: Cesium.Cartesian3.fromDegreesArrayHeights(positions),
          width: 2,
          material: new Cesium.PolylineGlowMaterialProperty({
            glowPower: 0.25,
            color: Cesium.Color.fromCssColorString('#7adfff'),
          }),
          arcType: Cesium.ArcType.GEODESIC,
        },
      })
    },

    startAutoRotate() {
      const Cesium = require('cesium')
      this.rotateHandler = this.viewer.clock.onTick.addEventListener(() => {
        this.viewer.scene.camera.rotateRight(0.0006)
      })
      // Stop on user interaction
      this.dragHandler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas)
      this.dragHandler.setInputAction(() => this.stopAutoRotate(), Cesium.ScreenSpaceEventType.LEFT_DOWN)
    },

    stopAutoRotate() {
      if (this.rotateHandler) {
        this.rotateHandler()
        this.rotateHandler = null
      }
    },

    setupClickHandler() {
      const Cesium = require('cesium')
      const handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas)
      handler.setInputAction(evt => {
        const picked = this.viewer.scene.pick(evt.position)
        if (Cesium.defined(picked) && picked.id && picked.id.id) {
          const m = this.memoryMap[picked.id.id]
          if (m) this.activeMemory = m
        }
      }, Cesium.ScreenSpaceEventType.LEFT_CLICK)
    },

    resetView() {
      const Cesium = require('cesium')
      this.viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(105, 35, 4000000),
        orientation: { heading: 0, pitch: Cesium.Math.toRadians(-45) },
        duration: 1.5,
      })
      this.startAutoRotate()
    },

    async playTour() {
      if (this.touring) return
      this.touring = true
      this.stopAutoRotate()
      const Cesium = require('cesium')
      for (const m of this.sortedMemories) {
        if (!m.location) continue
        await this.flyTo(m)
        this.highlight(m.id)
        await this.wait(2500)
      }
      this.touring = false
    },

    flyTo(m) {
      const Cesium = require('cesium')
      return new Promise(resolve => {
        this.viewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(m.location.lng, m.location.lat, 1500000),
          orientation: { heading: 0, pitch: Cesium.Math.toRadians(-45) },
          duration: 2,
          complete: resolve,
        })
      })
    },

    highlight(id) {
      // Visual feedback by flying to the entity
      const entity = this.viewer.entities.getById(id)
      if (entity) {
        const Cesium = require('cesium')
        this.viewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(
            entity.position._value.longitude,
            entity.position._value.latitude,
            800000
          ),
          duration: 0.5,
        })
      }
    },

    wait(ms) { return new Promise(r => setTimeout(r, ms)) },
  },
}
</script>

<style lang="less" scoped>
.globe-page {
  position: relative;
  height: calc(100vh - 80px);
  overflow: hidden;
}

.globe-loading {
  position: absolute;
  inset: 0;
  background: @grad-night-sky;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: @sp-5;
  z-index: 10;

  &__spinner {
    width: 48px;
    height: 48px;
    border: 3px solid @color-line;
    border-top-color: @color-accent-rose;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  &__text {
    font-size: @fs-body;
    color: @color-text-secondary;
    animation: pulse 2s ease infinite;
  }
}

.globe-degraded {
  position: absolute;
  inset: 0;
  background: @grad-night-sky;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: @sp-5;
  padding: @sp-6;
  text-align: center;

  &__icon {
    font-size: 64px;
  }

  &__title {
    font-size: @fs-h2;
    color: @color-text-primary;
    margin: 0;
  }

  &__desc {
    font-size: @fs-body;
    color: @color-text-secondary;
    margin: 0;
  }
}

.globe-canvas {
  width: 100%;
  height: 100%;
}

.globe-controls {
  position: absolute;
  top: @sp-4;
  right: @sp-4;
  display: flex;
  flex-direction: column;
  gap: @sp-3;
  z-index: 5;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>
