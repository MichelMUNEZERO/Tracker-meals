import { useEffect, useRef, useState } from 'react'
import Icon from '../common/Icon'

const sameCodeCooldownMs = 3000

function cameraErrorMessage(error) {
  if (!window.isSecureContext) return 'The camera only works on a secure (https) page.'
  if (error?.name === 'NotAllowedError') return 'Camera access was blocked. Allow the camera in your browser settings, then try again.'
  if (error?.name === 'NotFoundError' || error?.name === 'OverconstrainedError') return 'No camera was found on this device.'
  if (error?.name === 'NotReadableError') return 'The camera is being used by another app. Close it and try again.'
  return 'The camera could not be started. You can still type the member ID below.'
}

// Reads QR codes from the device camera and calls `onScan` with each code's text.
// The same code is ignored for a few seconds so one pass is not scanned twice.
function QRScanner({ onScan }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)
  const frameRef = useRef(0)
  const lastCodeRef = useRef({ text: '', at: 0 })
  const onScanRef = useRef(onScan)
  // Counts camera starts. Stopping (or leaving the page) bumps it, so a start
  // that finishes afterwards knows it was cancelled and turns its camera off.
  const startIdRef = useRef(0)
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    onScanRef.current = onScan
  }, [onScan])

  function stopCamera() {
    startIdRef.current += 1
    cancelAnimationFrame(frameRef.current)
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }

  useEffect(() => stopCamera, [])

  async function startCamera() {
    setError('')
    if (!navigator.mediaDevices?.getUserMedia) {
      setError(cameraErrorMessage(null))
      setState('error')
      return
    }

    setState('starting')
    const startId = startIdRef.current + 1
    startIdRef.current = startId
    const isCancelled = () => startIdRef.current !== startId
    try {
      const [{ default: jsQR }, stream] = await Promise.all([
        import('jsqr'),
        navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }),
      ])
      if (isCancelled()) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }
      streamRef.current = stream
      const video = videoRef.current
      video.srcObject = stream
      await video.play()
      if (isCancelled()) return
      setState('running')

      const canvas = canvasRef.current
      const context = canvas.getContext('2d', { willReadFrequently: true })
      const readFrame = () => {
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          const scale = Math.min(1, 640 / video.videoWidth)
          canvas.width = Math.round(video.videoWidth * scale)
          canvas.height = Math.round(video.videoHeight * scale)
          context.drawImage(video, 0, 0, canvas.width, canvas.height)
          const image = context.getImageData(0, 0, canvas.width, canvas.height)
          const code = jsQR(image.data, image.width, image.height, { inversionAttempts: 'dontInvert' })
          const now = Date.now()
          if (code?.data && (code.data !== lastCodeRef.current.text || now - lastCodeRef.current.at > sameCodeCooldownMs)) {
            lastCodeRef.current = { text: code.data, at: now }
            onScanRef.current(code.data)
          }
        }
        frameRef.current = requestAnimationFrame(readFrame)
      }
      frameRef.current = requestAnimationFrame(readFrame)
    } catch (cameraError) {
      if (isCancelled()) return
      stopCamera()
      setError(cameraErrorMessage(cameraError))
      setState('error')
    }
  }

  function handleStop() {
    stopCamera()
    setState('idle')
  }

  const isActive = state === 'running' || state === 'starting'

  return (
    <div>
      <div className="relative grid aspect-[4/3] max-h-[420px] w-full place-items-center overflow-hidden rounded-lg bg-[#17212b] text-white">
        <video aria-label="Camera preview" className={`size-full object-cover ${isActive ? '' : 'hidden'}`} muted playsInline ref={videoRef} />
        <canvas className="hidden" ref={canvasRef} />
        {state === 'running' && <span aria-hidden="true" className="pointer-events-none absolute inset-[18%] rounded-xl border-2 border-white/80 shadow-[0_0_0_9999px_rgb(0_0_0/35%)]" />}
        {state === 'starting' && <span className="absolute text-sm" role="status">Starting camera…</span>}
        {!isActive && (
          <div className="max-w-[320px] p-6 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-white/10"><Icon name="scanner" size={28} /></span>
            <p className="mb-0 mt-3 text-sm text-white/80">{state === 'error' ? 'Camera unavailable' : 'Point the camera at a member’s QR meal pass.'}</p>
          </div>
        )}
      </div>
      {error && <p className="mb-0 mt-3 rounded-md border border-danger-border bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">{error}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {isActive
          ? <button className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-white px-4 text-sm font-semibold text-forest transition hover:bg-background" onClick={handleStop} type="button">Stop camera</button>
          : <button className="inline-flex h-11 items-center gap-2 rounded-md bg-forest px-4 text-sm font-semibold text-white transition hover:bg-forest-dark" onClick={startCamera} type="button"><Icon name="scanner" size={17} />{state === 'error' ? 'Try camera again' : 'Start camera'}</button>}
      </div>
    </div>
  )
}

export default QRScanner
