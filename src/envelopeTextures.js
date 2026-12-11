/**
 * Generates an unsealed copy of the envelope cover image by cleanly patching out
 * the central wax seal using surrounding brown paper texture from the same flap.
 * This lets the left flap carry the intact wax seal while revealing clean brown
 * paper tips on the right, top, and bottom flaps underneath.
 */
export function createUnsealedEnvelopeTexture(srcUrl) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const w = img.naturalWidth
      const h = img.naturalHeight
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')

      if (!ctx) {
        resolve(srcUrl)
        return
      }

      ctx.drawImage(img, 0, 0, w, h)
      const srcData = ctx.getImageData(0, 0, w, h)
      const outData = ctx.getImageData(0, 0, w, h)
      const src = srcData.data
      const out = outData.data

      const cx = 0.501 * w
      const cy = 0.495 * h
      const rx = 0.195 * w
      const ry = 0.112 * h
      const vx = 0.515 * w
      const vy = 0.505 * h

      const minX = Math.max(0, Math.floor(cx - rx))
      const maxX = Math.min(w - 1, Math.ceil(cx + rx))
      const minY = Math.max(0, Math.floor(cy - ry))
      const maxY = Math.min(h - 1, Math.ceil(cy + ry))

      const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v)

      for (let y = minY; y <= maxY; y++) {
        const xTl = 0.022 * w + (vx - 0.022 * w) * (y / vy)
        const xTr = 0.998 * w + (vx - 0.998 * w) * (y / vy)
        const xBl = 0.026 * w + (vx - 0.026 * w) * ((h - y) / (h - vy))
        const xBr = 0.996 * w + (vx - 0.996 * w) * ((h - y) / (h - vy))

        for (let x = minX; x <= maxX; x++) {
          const nx = (x - cx) / rx
          const ny = (y - cy) / ry
          const d = Math.hypot(nx, ny)
          if (d >= 1) continue

          let sx
          let sy
          if (y <= vy && x >= xTl && x <= xTr) {
            sx = Math.round(cx + (x - cx) * 0.5)
            sy = Math.round(clamp(cy - ry - 6 - (y - (cy - ry)) * 0.65, 0, h - 1))
          } else if (y > vy && x >= xBl && x <= xBr) {
            sx = Math.round(cx + (x - cx) * 0.5)
            sy = Math.round(clamp(cy + ry + 6 + (cy + ry - y) * 0.65, 0, h - 1))
          } else {
            sx = Math.round(clamp(cx + rx + 6 + (cx + rx - x) * 0.45, 0, w - 1))
            sy = Math.round(cy + (y - cy) * 0.5)
          }

          let alpha = d < 0.88 ? 1 : (1 - d) / 0.12
          alpha = alpha * alpha * (3 - 2 * alpha)

          const sIdx = (sy * w + sx) * 4
          const oIdx = (y * w + x) * 4

          out[oIdx] = Math.round(src[oIdx] * (1 - alpha) + src[sIdx] * alpha)
          out[oIdx + 1] = Math.round(src[oIdx + 1] * (1 - alpha) + src[sIdx + 1] * alpha)
          out[oIdx + 2] = Math.round(src[oIdx + 2] * (1 - alpha) + src[sIdx + 2] * alpha)
        }
      }

      ctx.putImageData(outData, 0, 0)
      try {
        resolve(canvas.toDataURL('image/jpeg', 0.92))
      } catch {
        resolve(srcUrl)
      }
    }
    img.onerror = () => resolve(srcUrl)
    img.src = srcUrl
  })
}
