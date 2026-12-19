<template>
  <div ref="mapEl" class="timeline-map" />
</template>

<script>
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import { typeColorMap } from '@/data/memories.js'

// Fix Leaflet default icon paths in webpack
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png'
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconRetinaUrl: iconRetina, iconUrl, shadowUrl })

function makeIcon(color, active) {
  const size = active ? 22 : 14
  const html = `
    <span class="map-pin" style="
      width:${size}px; height:${size}px;
      background:${color};
      box-shadow:0 0 0 4px rgba(255,255,255,${active ? .25 : .08}),
                 0 0 16px ${color};
      border-radius:50%;
      display:block;
    "></span>`
  return L.divIcon({
    className: 'map-pin-wrap',
    html,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  })
}

export default {
  props: {
    memories: { type: Array, required: true },
    active: { type: String, default: null },
  },
  emits: ['markerClick'],
  data: () => ({
    map: null,
    markerLayer: null,
    routeLayer: null,
    markersById: {},
  }),
  mounted() {
    this.initMap()
  },
  beforeUnmount() {
    this.map && this.map.remove()
  },
  watch: {
    active(id) {
      if (id) this.flyToMemory(id)
    },
    memories: {
      handler() {
        this.renderMarkers()
        this.renderRoutes()
      },
      deep: true,
    },
  },
  methods: {
    initMap() {
      const dark = L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        {
          attribution: '© OpenStreetMap, © CARTO',
          subdomains: 'abcd',
          maxZoom: 19,
        }
      )

      this.map = L.map(this.$refs.mapEl, {
        zoomControl: false,
        attributionControl: true,
        layers: [dark],
      }).setView([35, 105], 4)

      L.control.zoom({ position: 'bottomright' }).addTo(this.map)

      this.markerLayer = L.markerClusterGroup({
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
        maxClusterRadius: 40,
      })
      this.map.addLayer(this.markerLayer)

      this.routeLayer = L.layerGroup().addTo(this.map)

      this.renderMarkers()
      this.renderRoutes()
    },

    renderMarkers() {
      this.markerLayer.clearLayers()
      this.markersById = {}
      this.memories.forEach(m => {
        if (!m.location) return
        const color = m.color || typeColorMap[m.type] || '#ff7aa2'
        const marker = L.marker([m.location.lat, m.location.lng], {
          icon: makeIcon(color, false),
        })
        marker.bindTooltip(m.title, { direction: 'top', offset: [0, -10] })
        marker.on('click', () => this.$emit('markerClick', m))
        this.markersById[m.id] = { marker, color }
        this.markerLayer.addLayer(marker)
      })
    },

    renderRoutes() {
      this.routeLayer.clearLayers()
      this.memories
        .filter(m => m.type === 'travel' && Array.isArray(m.route) && m.route.length > 1)
        .forEach(m => {
          const latlngs = m.route.map(p => [p.lat, p.lng])
          const line = L.polyline(latlngs, {
            color: m.color || '#7adfff',
            weight: 3,
            opacity: 0.8,
            dashArray: '6,8',
            lineCap: 'round',
          })
          m.route.forEach(p => {
            L.circleMarker([p.lat, p.lng], {
              radius: 3,
              color: '#fff',
              weight: 1,
              fillOpacity: 1,
              fillColor: m.color || '#7adfff',
            }).addTo(this.routeLayer)
          })
          line.addTo(this.routeLayer)
        })
    },

    flyToMemory(id) {
      const entry = this.markersById[id]
      if (!entry) return
      const { marker, color } = entry
      Object.values(this.markersById).forEach(e => e.marker.setIcon(makeIcon(e.color, false)))
      marker.setIcon(makeIcon(color, true))
      const ll = marker.getLatLng()
      this.map.flyTo(ll, Math.max(this.map.getZoom(), 10), { duration: 1.2 })
    },
  },
}
</script>

<style lang="less" scoped>
.timeline-map {
  width: 100%;
  height: 100%;
  min-height: 50vh;
}
</style>
