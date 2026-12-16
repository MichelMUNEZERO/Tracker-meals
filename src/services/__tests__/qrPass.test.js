import jsQR from 'jsqr'
import QRCode from 'qrcode'
import { describe, expect, it } from 'vitest'

// Draws a QR code as raw pixels, the way the camera scanner receives them.
function renderPixels(text, scale = 4, margin = 4) {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: 'M' })
  const size = (modules.size + margin * 2) * scale
  const pixels = new Uint8ClampedArray(size * size * 4).fill(255)
  for (let row = 0; row < modules.size; row += 1) {
    for (let col = 0; col < modules.size; col += 1) {
      if (!modules.get(row, col)) continue
      for (let y = 0; y < scale; y += 1) {
        for (let x = 0; x < scale; x += 1) {
          const index = (((row + margin) * scale + y) * size + (col + margin) * scale + x) * 4
          pixels[index] = pixels[index + 1] = pixels[index + 2] = 0
        }
      }
    }
  }
  return { pixels, size }
}

describe('meal pass QR code', () => {
  it('is read back by the scanner as the member ID', () => {
    const { pixels, size } = renderPixels('MT-2048')
    expect(jsQR(pixels, size, size)?.data).toBe('MT-2048')
  })
})
