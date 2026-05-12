<template>
  <div class="heart-canvas" :style="{ opacity: opacity }">
    <div id="flow-heart" ref="canvasRef"></div>
  </div>
</template>

<script>
import lettuce from '@/../public/lib/heart/lettuce'

export default {
  name: 'HeartCanvas',
  props: {
    opacity: {
      type: Number,
      default: 0.9,
    },
  },
  mounted() {
    var L = new lettuce.lettuce()

    var canvas = document.createElement('canvas')
    canvas.style.display = 'block'
    document.getElementById('flow-heart').appendChild(canvas)

    var c = canvas
    var a = c.getContext('2d')
    var e = []
    var h = []
    var O = c.width = window.innerWidth
    var Q = c.height = window.innerHeight
    var v = 32
    var M = Math
    var R = M.random
    var C = M.cos
    var Y = 6.3

    for (var i = 0; i < Y; i += 0.2) {
      h.push([
        O / 2 + 180 * M.pow(M.sin(i), 3),
        Q / 2 + 10 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i)),
      ])
    }

    for (var i = 0; i < v;) {
      var x = R() * O
      var y = R() * Q
      var H = 80 * (i / v) + 280
      var S = 40 * R() + 60
      var B = 60 * R() + 20
      var f = []
      for (var k = 0; k < v;) {
        f[k++] = {
          x: x,
          y: y,
          X: 0,
          Y: 0,
          R: 1 - k / v + 1,
          S: R() + 1,
          q: ~~(R() * v),
          D: 2 * (i % 2) - 1,
          F: 0.2 * R() + 0.7,
          f: 'hsla(' + ~~H + ',' + ~~S + '%,' + ~~B + '%,.1)',
        }
      }
      e[i++] = f
    }

    function _(d) {
      a.fillStyle = d.f
      a.beginPath()
      a.arc(d.x, d.y, d.R, 0, Y, 1)
      a.closePath()
      a.fill()
    }

    var timer = setInterval(function () {
      a.fillStyle = 'rgba(0,0,0,.2)'
      a.fillRect(0, 0, O, Q)
      for (var i = v; i--;) {
        var f = e[i]
        var u = f[0]
        var q = h[u.q]
        var D = u.x - q[0]
        var E = u.y - q[1]
        var G = M.sqrt(D * D + E * E)
        10 > G && (0.95 < R() ? u.q = ~~(R() * v) : (0.99 < R() && (u.D *= -1), u.q += u.D, u.q %= v, 0 > u.q && (u.q += v)))
        u.X += -D / G * u.S
        u.Y += -E / G * u.S
        u.x += u.X
        u.y += u.Y
        _(u)
        u.X *= u.F
        u.Y *= u.F
        for (var k = 0; k < v - 1;) {
          var T = f[k]
          var N = f[++k]
          N.x -= 0.7 * (N.x - T.x)
          N.y -= 0.7 * (N.y - T.y)
          _(N)
        }
      }
    }, 25)

    L.FX.fadeIn(document.getElementById('flow-heart'), {
      duration: 3000,
    })
  },
}
</script>

<style lang="less" scoped>
.heart-canvas {
  position: absolute;
  inset: 0;
  pointer-events: none;
  canvas {
    display: block;
  }
}
</style>