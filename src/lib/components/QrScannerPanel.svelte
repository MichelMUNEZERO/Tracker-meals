<script>
  /**
   * Camera QR scanner + manual verify — used by scanner and admin roles.
   */
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { toastStore } from '$lib/stores/toast.js';
  import { scannerSession } from '$lib/stores/scannerSession.js';
  import { attendanceService } from '$lib/services/attendance.service.js';
  import { getCurrentMealWindow } from '$lib/utils/helpers.js';
  import Card from '$lib/components/Card.svelte';
  import { Clock, Loader2, RefreshCw } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  let { compact = false } = $props();

  let scanInput = $state('');
  let processing = $state(false);
  let html5Qrcode = null;
  let cameraError = $state('');
  let startingCamera = $state(false);
  let cameraPermission = $state('unknown');
  let activeMeal = $state(getCurrentMealWindow());
  const readerId = 'qr-reader-' + Math.random().toString(36).slice(2, 9);
  const tr = (key) => translate($localeStore, key);

  onMount(() => {
    const interval = setInterval(() => {
      const nextMeal = getCurrentMealWindow();
      const hadActiveMeal = !!activeMeal;
      activeMeal = nextMeal;

      if (!hadActiveMeal && nextMeal && html5Qrcode && !html5Qrcode.isScanning) {
        startScanner();
      } else if (hadActiveMeal && !nextMeal && html5Qrcode?.isScanning) {
        html5Qrcode.stop().catch(() => {});
      }
    }, 60000);

    if (browser) {
      import('html5-qrcode').then(({ Html5Qrcode }) => {
        html5Qrcode = new Html5Qrcode(readerId);
        startScanner();
      }).catch((err) => {
        console.error('Unable to load QR scanner:', err);
        cameraError = tr('The camera scanner could not be loaded. Use manual entry below.');
      });
    }

    return () => {
      clearInterval(interval);
      if (html5Qrcode?.isScanning) {
        html5Qrcode.stop().catch(() => {});
      }
    };
  });

  async function startScanner() {
    if (!html5Qrcode || !activeMeal || startingCamera || html5Qrcode.isScanning) return;

    startingCamera = true;
    cameraError = '';
    const config = { fps: 10, qrbox: { width: 220, height: 220 } };
    const onScan = (decodedText) => {
      if (!processing && activeMeal) {
        scanInput = decodedText;
        handleScan();
      }
    };

    try {
      await startWithAvailableCamera(config, onScan);
    } catch (err) {
      console.error('Scanner start failed:', err);
      cameraError = getCameraErrorMessage(err);
      toastStore.error(cameraError);
    } finally {
      startingCamera = false;
    }
  }

  async function startWithAvailableCamera(config, onScan) {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Camera access is not supported by this browser.');
    }

    try {
      await html5Qrcode.start({ facingMode: 'environment' }, config, onScan, () => {});
      cameraPermission = 'granted';
      return;
    }

    catch (error) {
      const message = String(error?.message || error || '').toLowerCase();
      if (message.includes('notallowed') || message.includes('permission') || message.includes('denied')) {
        cameraPermission = 'denied';
        throw error;
      }

      const cameras = await html5Qrcode.getCameras();
      if (!cameras.length) throw new Error('No camera was found on this device.');

      const preferred = cameras.find((camera) => /back|rear|environment|world/i.test(camera.label));
      await html5Qrcode.start((preferred || cameras[0]).id, config, onScan, () => {});
      cameraPermission = 'granted';
    }
  }

  function getCameraErrorMessage(error) {
    const message = String(error?.message || error || '').toLowerCase();
    if (cameraPermission === 'denied' || message.includes('permission') || message.includes('denied') || message.includes('notallowed')) {
      return tr('Camera permission is blocked. Allow camera access for this site, then try again.');
    }
    if (message.includes('notreadable') || message.includes('in use') || message.includes('trackstart')) {
      return tr('The camera is already being used by another application. Close it and try again.');
    }
    if (message.includes('notfound') || message.includes('no camera')) {
      return tr('No camera was found on this device.');
    }
    if (!browser || !window.isSecureContext) {
      return tr('Camera access requires HTTPS (or localhost). Use manual entry below.');
    }
    return tr('Could not access a camera. Check that one is connected and try again.');
  }

  async function retryCamera() {
    if (html5Qrcode?.isScanning) return;
    await startScanner();
  }

  function formatMealWindow(meal) {
    if (!meal) return '';
    const sh = String(meal.startHour).padStart(2, '0');
    const sm = String(meal.startMinute ?? 0).padStart(2, '0');
    const eh = String(meal.endHour).padStart(2, '0');
    const em = String(meal.endMinute ?? 0).padStart(2, '0');
    return `${sh}:${sm}–${eh}:${em}`;
  }

  function formatScanTime(recordTime) {
    if (recordTime) return String(recordTime).slice(0, 5);
    return new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date());
  }

  async function handleScan() {
    if (!scanInput || processing) return;
    processing = true;

    try {
      if (!activeMeal) {
        throw new Error(tr('No active meal session at this time.'));
      }

      // Backend integration point
      const verified = await attendanceService.verifyScan(scanInput);
      const result = {
        success: true,
        message: tr('Check-in successful'),
        user: { name: verified.user.name, id: verified.user.id },
        mealType: verified.mealType || activeMeal.type,
        time: formatScanTime(verified.record?.time)
      };
      toastStore.success(`${verified.user.name} — ${result.time} — ${result.mealType}`);
      scannerSession.addScan(result);
    } catch (err) {
      const result = {
        success: false,
        message: err.message || tr('Invalid QR code'),
        user: { name: 'Unknown', id: '—' }
      };
      toastStore.error(result.message);
      scannerSession.addScan(result);
    } finally {
      processing = false;
      scanInput = '';
    }
  }
</script>

<div class="scanner-panel" class:compact>
  <div class="session-banner" class:active={!!activeMeal}>
    <Clock size={18} />
    {#if activeMeal}
      <span>{tr('Active:')} <strong>{tr(activeMeal.type)}</strong> ({formatMealWindow(activeMeal)})</span>
    {:else}
      <span>{tr('No meal window active right now')}</span>
    {/if}
  </div>

  <Card>
    <div class="scan-body">
      <h3>{tr('Scan QR code')}</h3>

      <div class="viewport-wrap">
        {#if processing}
          <div class="processing">
            <span class="spin"><Loader2 size={40} /></span>
            <p>{tr('Verifying…')}</p>
          </div>
        {/if}
        <div id={readerId} class="viewport" class:dim={processing}></div>
        {#if cameraError}
          <div class="camera-error" role="alert">
            <p>{cameraError}</p>
            <button type="button" class="btn btn-secondary" onclick={retryCamera} disabled={startingCamera}>
              <RefreshCw size={16} />
              {startingCamera ? tr('Starting camera…') : tr('Try camera again')}
            </button>
          </div>
        {/if}
      </div>

      <p class="hint">{tr('Or paste a code manually:')}</p>
      <div class="manual-row">
        <input
          type="text"
          class="input"
          placeholder={tr('Paste QR payload…')}
          bind:value={scanInput}
          disabled={processing || !activeMeal}
          onkeydown={(e) => e.key === 'Enter' && handleScan()}
        />
        <button
          type="button"
          class="btn btn-primary"
          onclick={handleScan}
          disabled={processing || !scanInput || !activeMeal}
        >
          {tr('Verify')}
        </button>
      </div>
    </div>
  </Card>
</div>

<style>
  .scanner-panel {
    width: 100%;
  }

  .session-banner {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    margin-bottom: 1rem;
    border-radius: var(--radius-md);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    font-size: 0.875rem;
    color: var(--color-text-muted);
  }

  .session-banner.active {
    border-left: 3px solid var(--color-success);
    color: var(--color-text);
  }

  .scan-body h3 {
    font-size: 1rem;
    margin-bottom: 1rem;
  }

  .viewport-wrap {
    position: relative;
    width: 100%;
    max-width: 320px;
    margin: 0 auto 1rem;
    aspect-ratio: 1;
    background: #0f172a;
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .viewport {
    width: 100%;
    height: 100%;
  }

  .viewport.dim {
    opacity: 0.4;
  }

  .processing {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(15, 23, 42, 0.85);
    color: white;
    z-index: 2;
    gap: 0.5rem;
    font-size: 0.875rem;
  }

  .camera-error {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    padding: 1rem;
    text-align: center;
    background: rgba(15, 23, 42, 0.96);
    color: white;
    z-index: 3;
  }

  .camera-error p {
    max-width: 18rem;
    margin: 0;
    font-size: 0.8125rem;
  }

  :global(.viewport video) {
    object-fit: cover !important;
    width: 100% !important;
    height: 100% !important;
  }

  :global([id^='qr-reader-'] a) {
    display: none !important;
  }

  .hint {
    font-size: 0.8125rem;
    color: var(--color-text-muted);
    margin-bottom: 0.5rem;
  }

  .manual-row {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  @media (min-width: 480px) {
    .manual-row {
      flex-direction: row;
    }

    .manual-row .input {
      flex: 1;
      min-width: 0;
    }
  }

  .spin {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
