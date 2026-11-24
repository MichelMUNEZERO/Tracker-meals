<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { toastStore } from '$lib/stores/toast.js';
  import Card from '$lib/components/Card.svelte';
  import {
    Image,
    Plus,
    Trash2,
    Link2,
    FileImage,
    Loader2
  } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  const GALLERY_STORAGE_KEY = 'michel_gallery_v1';

  let galleryItems = $state([]);
  let newTitle = $state('');
  let newImageURL = $state('');
  let uploadMethod = $state('url'); // 'url' or 'file'
  let isSubmitting = $state(false);
  let gallerySaveHandle;
  let pendingGallerySnapshot = '';
  const tr = (key) => translate($localeStore, key);

  function defaultGallery() {
    return [
      {
        title: 'Corporate Lunch Setup',
        image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Wedding Table Service',
        image: 'https://images.unsplash.com/photo-1529543544282-51f2b7b8a5c2?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Event Buffet',
        image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Chef Presentation',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Dessert Service',
        image: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Serving Team',
        image: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.28_f9dc515c.jpg"
      }
    ];
  }

  function loadGallery() {
    if (!browser) return;
    try {
      const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
      galleryItems = raw ? JSON.parse(raw) : defaultGallery();
    } catch {
      galleryItems = defaultGallery();
    }
  }

  function saveGallery(nextGalleryItems = galleryItems) {
    if (!browser) return;
    pendingGallerySnapshot = JSON.stringify(nextGalleryItems);

    if (gallerySaveHandle !== undefined) return;

    const flush = () => {
      gallerySaveHandle = undefined;

      try {
        localStorage.setItem(GALLERY_STORAGE_KEY, pendingGallerySnapshot);
      } catch (err) {
        toastStore.error(tr('Failed to save gallery changes'));
      }

      pendingGallerySnapshot = '';
    };

    if (window.requestIdleCallback) {
      gallerySaveHandle = window.requestIdleCallback(flush);
      return;
    }

    gallerySaveHandle = window.setTimeout(flush, 0);
  }

  onMount(loadGallery);

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toastStore.error(tr('Please select a valid image file'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      newImageURL = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  function addImage(e) {
    e.preventDefault();
    if (!newTitle.trim()) {
      toastStore.error(tr('Please enter an image title'));
      return;
    }
    if (!newImageURL.trim()) {
      toastStore.error(tr('Please provide an image URL or upload a file'));
      return;
    }

    isSubmitting = true;
    const newItem = {
      title: newTitle.trim(),
      image: newImageURL.trim()
    };

    const updatedGalleryItems = [newItem, ...galleryItems];
    galleryItems = updatedGalleryItems;
    saveGallery(updatedGalleryItems);

    // Reset form
    newTitle = '';
    newImageURL = '';
    const fileInput = document.getElementById('gallery-file-input');
    if (fileInput) fileInput.value = '';

    toastStore.success(tr('Image successfully added to gallery'));
    isSubmitting = false;
  }

  function deleteImage(index) {
    if (confirm(tr('Confirm delete gallery image'))) {
      const updatedGalleryItems = galleryItems.filter((_, i) => i !== index);
      galleryItems = updatedGalleryItems;
      saveGallery(updatedGalleryItems);
      toastStore.success(tr('Image removed from gallery'));
    }
  }
</script>

<svelte:head>
  <title>{tr('Gallery management')} — Admin</title>
</svelte:head>

<div class="admin-content fade-in">
  <header class="page-header">
    <h1>{tr('Gallery management')}</h1>
    <p>{tr('Upload new images or delete existing ones from the landing page gallery.')}</p>
  </header>

  <!-- Statistics Panel -->
  <div class="admin-stats-grid">
    <Card class="stat-card">
      <div class="stat-icon-wrapper blue">
        <Image size={20} />
      </div>
      <div class="stat-content">
        <span class="stat-value">{galleryItems.length}</span>
        <span class="stat-label">{tr('Total Gallery Images')}</span>
      </div>
    </Card>
  </div>

  <div class="gallery-dashboard-grid">
    <!-- Add New Image Section -->
    <Card class="upload-card">
      <div class="card-header">
        <h2>{tr('Add New Image')}</h2>
        <p>{tr('Choose upload method and specify title for the new gallery item.')}</p>
      </div>

      <form onsubmit={addImage} class="upload-form">
        <div class="field">
          <label class="label" for="title">{tr('Image Title')}</label>
          <input
            id="title"
            class="input"
            type="text"
            placeholder={tr('e.g. Wedding buffet service')}
            bind:value={newTitle}
            required
          />
        </div>

        <div class="field">
          <span class="label">{tr('Upload Method')}</span>
          <div class="method-selector">
            <button
              type="button"
              class="method-btn"
              class:active={uploadMethod === 'url'}
              onclick={() => { uploadMethod = 'url'; newImageURL = ''; }}
            >
              <Link2 size={16} />
              {tr('Paste URL')}
            </button>
            <button
              type="button"
              class="method-btn"
              class:active={uploadMethod === 'file'}
              onclick={() => { uploadMethod = 'file'; newImageURL = ''; }}
            >
              <FileImage size={16} />
              {tr('Local File')}
            </button>
          </div>
        </div>

        {#if uploadMethod === 'url'}
          <div class="field fade-in">
            <label class="label" for="image-url">{tr('Image URL')}</label>
            <input
              id="image-url"
              class="input"
              type="url"
              placeholder="https://images.unsplash.com/..."
              bind:value={newImageURL}
              required
            />
          </div>
        {:else}
          <div class="field file-field fade-in">
            <label class="label" for="gallery-file-input">{tr('Select Local Image')}</label>
            <div class="file-drop-zone">
              <input
                id="gallery-file-input"
                class="file-input-hidden"
                type="file"
                accept="image/*"
                onchange={handleFileChange}
                required
              />
              <FileImage size={24} class="zone-icon" />
              <span>{tr('Click to select an image')}</span>
              <span class="zone-sub">{tr('Supports PNG, JPG, GIF, WebP')}</span>
            </div>
          </div>
        {/if}

        {#if newImageURL}
          <div class="field image-preview-field fade-in">
            <span class="label">{tr('Image Preview')}</span>
            <div class="preview-box">
              <img src={newImageURL} alt={tr('Preview')} />
            </div>
          </div>
        {/if}

        <button type="submit" class="btn btn-primary submit-btn" disabled={isSubmitting || !newTitle.trim() || !newImageURL.trim()}>
          {#if isSubmitting}
            <Loader2 size={18} class="spin" />
            {tr('Adding')}
          {:else}
            <Plus size={18} />
            {tr('Add to Gallery')}
          {/if}
        </button>
      </form>
    </Card>

    <!-- Gallery Grid List -->
    <Card class="list-card">
      <div class="card-header">
        <h2>{tr('Current Gallery Images')}</h2>
        <p>{tr('Hover and click the delete button to remove any image from the public gallery.')}</p>
      </div>

      {#if !galleryItems.length}
        <div class="data-empty">
          <Image size={36} class="empty-icon" />
          <p>{tr('The landing page gallery is empty.')}</p>
        </div>
      {:else}
        <div class="admin-gallery-grid">
          {#each galleryItems as item, index (item.title)}
            <div class="gallery-admin-item">
              <img src={item.image} alt={item.title} />
              <div class="item-overlay">
                <span class="item-title">{item.title}</span>
                <button
                  type="button"
                  class="delete-btn"
                  onclick={() => deleteImage(index)}
                  title={tr('Delete image')}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </Card>
  </div>
</div>

<style>
  :global(.stat-card) {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 1.25rem;
  }

  .stat-icon-wrapper {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .stat-icon-wrapper.blue {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
  }

  .stat-content {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
  }

  .stat-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-heading);
    line-height: 1.2;
  }

  .stat-label {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  /* Grid details */
  .gallery-dashboard-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    align-items: start;
  }

  @media (min-width: 1024px) {
    .gallery-dashboard-grid {
      grid-template-columns: 360px 1fr;
    }
  }

  .card-header {
    margin-bottom: 1.25rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--color-border);
  }

  .card-header h2 {
    font-size: 1.125rem;
    font-weight: 700;
    margin: 0 0 0.25rem 0;
    color: var(--color-heading);
  }

  .card-header p {
    font-size: 0.8125rem;
    color: var(--color-text-muted);
    margin: 0;
    line-height: 1.4;
  }

  .upload-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

  .method-selector {
    display: flex;
    gap: 0.5rem;
  }

  .method-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    padding: 0.5rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text-muted);
    font-size: 0.8125rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .method-btn:hover {
    color: var(--color-text);
  }

  .method-btn.active {
    background: var(--color-bg);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  /* File upload drop zone */
  .file-drop-zone {
    position: relative;
    border: 2px dashed var(--color-border);
    border-radius: var(--radius-md);
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--color-surface);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .file-drop-zone:hover {
    border-color: var(--color-accent);
    background: rgba(var(--color-accent-rgb), 0.02);
  }

  .file-input-hidden {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }

  :global(.zone-icon) {
    color: var(--color-text-muted);
    margin-bottom: 0.5rem;
  }

  .file-drop-zone span {
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--color-text);
  }

  .zone-sub {
    font-size: 0.6875rem;
    color: var(--color-text-muted) !important;
    margin-top: 0.125rem;
  }

  /* Image Preview */
  .preview-box {
    width: 100%;
    height: 160px;
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--color-border);
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .preview-box img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .submit-btn {
    width: 100%;
    padding: 0.75rem;
    font-weight: 700;
  }

  /* Admin Gallery Grid */
  .admin-gallery-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 1.25rem;
  }

  .gallery-admin-item {
    position: relative;
    aspect-ratio: 4 / 3;
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--color-border);
    background: var(--color-bg);
  }

  .gallery-admin-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .gallery-admin-item:hover img {
    transform: scale(1.05);
  }

  .item-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.1) 100%);
    opacity: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 0.875rem;
    transition: opacity 0.25s ease;
  }

  .gallery-admin-item:hover .item-overlay {
    opacity: 1;
  }

  .item-title {
    color: white;
    font-size: 0.8125rem;
    font-weight: 600;
    line-height: 1.3;
    margin-bottom: 0.5rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .delete-btn {
    width: 32px;
    height: 32px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: #ef4444;
    color: white;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
    align-self: flex-start;
  }

  .delete-btn:hover {
    background: #dc2626;
    transform: scale(1.05);
  }

  :global(.empty-icon) {
    color: var(--color-border);
    margin-bottom: 0.75rem;
  }
</style>
