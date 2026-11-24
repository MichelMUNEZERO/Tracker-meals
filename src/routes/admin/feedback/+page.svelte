<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { feedbackService } from '$lib/services/feedback.service.js';
  import { toastStore } from '$lib/stores/toast.js';
  import Card from '$lib/components/Card.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import {
    Star,
    MessageSquare,
    Users,
    Activity,
    Search,
    Volume2,
    VolumeX,
    Filter,
    Shield,
    User,
    Clock,
    Trash2
  } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  let feedbacks = $state([]);
  let loading = $state(true);
  let searchQuery = $state('');
  let roleFilter = $state('all'); // 'all', 'user', 'scanner'
  let ratingFilter = $state('all'); // 'all', '1', '2', '3', '4', '5'
  let categoryFilter = $state('all'); // 'all', categories...
  let audioEnabled = $state(true);
  let highlightedIds = $state(new Set());
  let feedbackSaveHandle;
  let pendingFeedbackSnapshot = '';
  const tr = (key) => translate($localeStore, key);

  // Web Audio API notification chime
  function playNotificationChime() {
    if (!audioEnabled || !browser) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      const now = ctx.currentTime;
      // Soft chime build-up
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      
      // Sweet notification dual frequency note
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      
      osc.start(now);
      osc.stop(now + 0.5);
    } catch (err) {
      console.warn('Audio chime failed:', err);
    }
  }

  // Handle incoming updates
  function handleIncomingFeedbacks(updatedFeedbacks) {
    if (!feedbacks.length) {
      feedbacks = updatedFeedbacks;
      return;
    }

    // Identify if there are new items
    const existingIds = new Set(feedbacks.map(f => f.id));
    const newItems = updatedFeedbacks.filter(f => !existingIds.has(f.id));
    
    if (newItems.length > 0) {
      playNotificationChime();
      toastStore.success(`${tr('New feedback received from')} ${newItems[0].userName}!`);
      
      // Add new IDs to the highlighted set
      newItems.forEach(item => {
        highlightedIds.add(item.id);
        // Remove highlight after 5 seconds
        setTimeout(() => {
          highlightedIds.delete(item.id);
          highlightedIds = new Set(highlightedIds); // Trigger reactivity
        }, 5000);
      });
      
      highlightedIds = new Set(highlightedIds); // Trigger reactivity
    }

    feedbacks = updatedFeedbacks;
  }

  // Load feedbacks
  async function loadFeedbacks() {
    try {
      const data = await feedbackService.getAll();
      feedbacks = data;
    } catch (err) {
      toastStore.error(tr('Failed to load feedback'));
    } finally {
      loading = false;
    }
  }

  // Delete local feedback item for testing convenience
  function deleteFeedback(id) {
    if (confirm(tr('Confirm delete feedback'))) {
      const updated = feedbacks.filter(f => f.id !== id);
      feedbacks = updated;
      pendingFeedbackSnapshot = JSON.stringify(updated);

      if (feedbackSaveHandle === undefined) {
        const flush = () => {
          feedbackSaveHandle = undefined;

          try {
            localStorage.setItem('michel_service_feedback_v1', pendingFeedbackSnapshot);
            toastStore.success(tr('Feedback item removed'));
          } catch {
            toastStore.error(tr('Failed to delete'));
          }

          pendingFeedbackSnapshot = '';
        };

        if (window.requestIdleCallback) {
          feedbackSaveHandle = window.requestIdleCallback(flush);
        } else {
          feedbackSaveHandle = window.setTimeout(flush, 0);
        }
      }
    }
  }

  onMount(() => {
    loadFeedbacks();

    // Listen to updates from other tabs (via localStorage storage events)
    const handleStorageChange = (e) => {
      if (e.key === 'michel_service_feedback_v1' && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          handleIncomingFeedbacks(parsed);
        } catch {
          /* ignore errors */
        }
      }
    };

    // Listen to updates in the same tab (via custom feedback-updated events)
    const handleCustomEvent = (e) => {
      if (e.detail) {
        handleIncomingFeedbacks(e.detail);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('feedback-updated', handleCustomEvent);

    // Regular polling fallback if USE_MOCK is false (polling every 5s)
    const interval = setInterval(async () => {
      // Check import.meta.env to see if mock is disabled
      const isMock = import.meta.env.VITE_USE_MOCK !== 'false';
      if (!isMock) {
        try {
          const remoteData = await feedbackService.getAll();
          handleIncomingFeedbacks(remoteData);
        } catch {
          /* ignore background refresh errors */
        }
      }
    }, 5000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('feedback-updated', handleCustomEvent);
      clearInterval(interval);
    };
  });

  // Unique categories list helper
  const availableCategories = $derived.by(() => {
    const cats = new Set(feedbacks.map(f => f.category));
    return Array.from(cats);
  });

  // Statistics derivations
  const totalCount = $derived(feedbacks.length);
  const avgRating = $derived.by(() => {
    if (!feedbacks.length) return 0;
    return feedbacks.reduce((acc, f) => acc + f.rating, 0) / feedbacks.length;
  });
  const scannerFeedbacks = $derived(feedbacks.filter(f => f.role === 'scanner').length);
  const userFeedbacks = $derived(feedbacks.filter(f => f.role === 'user').length);

  // Filtered feedbacks derivation
  const filteredFeedbacks = $derived.by(() => {
    return feedbacks.filter(f => {
      const matchesRole = roleFilter === 'all' || f.role === roleFilter;
      const matchesRating = ratingFilter === 'all' || String(f.rating) === ratingFilter;
      const matchesCategory = categoryFilter === 'all' || f.category === categoryFilter;
      
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = !query ||
        String(f.userName).toLowerCase().includes(query) ||
        String(f.userEmail).toLowerCase().includes(query) ||
        String(f.comment).toLowerCase().includes(query) ||
        String(f.category).toLowerCase().includes(query);

      return matchesRole && matchesRating && matchesCategory && matchesSearch;
    });
  });

  function formatTime(ts) {
    try {
      return new Date(ts).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '';
    }
  }
</script>

<svelte:head>
  <title>{tr('Service Feedback')} — Admin Panel</title>
</svelte:head>

<div class="admin-content fade-in">
  <header class="page-header feedback-header-row">
    <div>
      <h1>{tr('Service Feedback')}</h1>
      <p>{tr('Monitor real-time feedback submissions from scanners and dining members.')}</p>
    </div>
    <!-- Sound Toggle -->
    <button
      type="button"
      class="btn btn-outline sound-toggle-btn"
      onclick={() => audioEnabled = !audioEnabled}
      title={audioEnabled ? tr('Mute Alert Sounds') : tr('Unmute Alert Sounds')}
    >
      {#if audioEnabled}
        <Volume2 size={18} />
        <span>{tr('Sounds On')}</span>
      {:else}
        <VolumeX size={18} />
        <span>{tr('Muted')}</span>
      {/if}
    </button>
  </header>

  <!-- Stats Grid -->
  <div class="admin-stats-grid">
    <Card class="stat-card">
      <div class="stat-icon-wrapper blue">
        <MessageSquare size={20} />
      </div>
      <div class="stat-content">
        <span class="stat-value">{totalCount}</span>
        <span class="stat-label">{tr('Total Feedbacks')}</span>
      </div>
    </Card>

    <Card class="stat-card">
      <div class="stat-icon-wrapper yellow">
        <Star size={20} class="star-gold-filled" />
      </div>
      <div class="stat-content">
        <span class="stat-value">{avgRating.toFixed(1)}</span>
        <span class="stat-label">{tr('Average Rating')}</span>
      </div>
    </Card>

    <Card class="stat-card">
      <div class="stat-icon-wrapper green">
        <Shield size={20} />
      </div>
      <div class="stat-content">
        <span class="stat-value">{scannerFeedbacks}</span>
        <span class="stat-label">{tr('Scanner Reports')}</span>
      </div>
    </Card>

    <Card class="stat-card">
      <div class="stat-icon-wrapper purple">
        <Users size={20} />
      </div>
      <div class="stat-content">
        <span class="stat-value">{userFeedbacks}</span>
        <span class="stat-label">{tr('Member Feedback')}</span>
      </div>
    </Card>
  </div>

  <Card>
    <!-- Toolbar / Filters -->
    <div class="feedback-toolbar">
      <div class="toolbar-row search-row">
        <div class="search-field">
          <Search size={16} />
          <input
            type="search"
            placeholder={tr('Search submitter name, email, or content...')}
            bind:value={searchQuery}
          />
        </div>
      </div>

      <div class="toolbar-row filter-row">
        <div class="toolbar-filters">
          <!-- Role Filter -->
          <div class="filter-select-wrapper">
            <Filter size={14} class="select-icon" />
            <select class="input input-sm" bind:value={roleFilter}>
              <option value="all">{tr('All Submitter Roles')}</option>
              <option value="user">{tr('Members Only')}</option>
              <option value="scanner">{tr('Scanners Only')}</option>
            </select>
          </div>

          <!-- Rating Filter -->
          <div class="filter-select-wrapper">
            <Star size={14} class="select-icon" />
            <select class="input input-sm" bind:value={ratingFilter}>
              <option value="all">{tr('All Ratings')}</option>
              <option value="5">5 {tr('Stars')}</option>
              <option value="4">4 {tr('Stars')}</option>
              <option value="3">3 {tr('Stars')}</option>
              <option value="2">2 {tr('Stars')}</option>
              <option value="1">1 {tr('Star')}</option>
            </select>
          </div>

          <!-- Category Filter -->
          <div class="filter-select-wrapper">
            <Activity size={14} class="select-icon" />
            <select class="input input-sm" bind:value={categoryFilter}>
              <option value="all">{tr('All Categories')}</option>
              {#each availableCategories as cat}
                <option value={cat}>{cat}</option>
              {/each}
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Feedback List / Table -->
    {#if loading}
      <div class="data-empty">
        <p>{tr('Loading service feedbacks...')}</p>
      </div>
    {:else if !filteredFeedbacks.length}
      <div class="data-empty">
        <MessageSquare size={36} class="empty-icon" />
        <p>{tr('No feedback matching current filters.')}</p>
      </div>
    {:else}
      <!-- Desktop View Table -->
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 20%;">{tr('Submitter')}</th>
              <th style="width: 12%;">Role</th>
              <th style="width: 15%;">{tr('Category')}</th>
              <th style="width: 13%;">Rating</th>
              <th style="width: 25%;">{tr('Comments')}</th>
              <th style="width: 10%;">Time</th>
              <th style="width: 5%; text-align: right;">{tr('Delete')}</th>
            </tr>
          </thead>
          <tbody>
            {#each filteredFeedbacks as fb (fb.id)}
              <tr 
                class="feedback-row" 
                class:new-feedback-pulse={highlightedIds.has(fb.id)}
              >
                <td>
                  <span class="submitter-name">{fb.userName}</span>
                  <span class="submitter-email">{fb.userEmail}</span>
                </td>
                <td>
                  <span class="role-badge role-{fb.role}">
                    {#if fb.role === 'scanner'}
                      <Shield size={10} />
                      {tr('Scanner')}
                    {:else}
                      <User size={10} />
                      {tr('Member')}
                    {/if}
                  </span>
                </td>
                <td>
                  <span class="category-pill">{fb.category}</span>
                </td>
                <td>
                  <div class="rating-stars">
                    {#each Array(5) as _, i}
                      <Star
                        size={12}
                        class={i < fb.rating ? 'star-gold-filled' : 'star-muted-empty'}
                      />
                    {/each}
                  </div>
                </td>
                <td>
                  <p class="feedback-comment">{fb.comment}</p>
                </td>
                <td>
                  <span class="feedback-time">
                    <Clock size={10} />
                    {formatTime(fb.timestamp)}
                  </span>
                </td>
                <td style="text-align: right;">
                  <button
                    type="button"
                    class="action-btn delete-btn"
                    onclick={() => deleteFeedback(fb.id)}
                    title={tr('Remove feedback log')}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <!-- Mobile View Cards -->
      <ul class="data-cards">
        {#each filteredFeedbacks as fb (fb.id)}
          <li 
            class="data-card mobile-feedback-card"
            class:new-feedback-pulse={highlightedIds.has(fb.id)}
          >
            <div class="card-header-row">
              <div>
                <span class="submitter-name">{fb.userName}</span>
                <span class="submitter-email">{fb.userEmail}</span>
              </div>
              <span class="role-badge role-{fb.role}">
                {#if fb.role === 'scanner'}
                  {tr('Scanner')}
                {:else}
                  {tr('Member')}
                {/if}
              </span>
            </div>
            
            <div class="card-meta-row">
              <span class="category-pill">{fb.category}</span>
              <div class="rating-stars">
                {#each Array(5) as _, i}
                  <Star
                    size={12}
                    class={i < fb.rating ? 'star-gold-filled' : 'star-muted-empty'}
                  />
                {/each}
              </div>
            </div>

            <p class="feedback-comment-mobile">{fb.comment}</p>
            
            <div class="card-footer-row">
              <span class="feedback-time">
                <Clock size={10} />
                {formatTime(fb.timestamp)}
              </span>
              <button
                type="button"
                class="btn btn-sm btn-outline-danger"
                onclick={() => deleteFeedback(fb.id)}
              >
                <Trash2 size={12} />
                {tr('Remove')}
              </button>
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </Card>
</div>

<style>
  .feedback-header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .sound-toggle-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    font-size: 0.8125rem;
  }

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

  .stat-icon-wrapper.yellow {
    background: rgba(243, 156, 18, 0.1);
    color: #f39c12;
  }

  .stat-icon-wrapper.green {
    background: rgba(22, 163, 74, 0.1);
    color: var(--color-success);
  }

  .stat-icon-wrapper.purple {
    background: rgba(139, 92, 246, 0.1);
    color: #8b5cf6;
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

  /* Toolbar & Filtering */
  .feedback-toolbar {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 1.25rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--color-border);
  }

  .toolbar-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
    width: 100%;
  }

  .search-row {
    align-items: stretch;
  }

  .filter-row {
    justify-content: flex-start;
  }

  .search-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    flex: 1 1 17rem;
    padding: 0 0.875rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    min-width: 0;
  }

  .search-field input {
    flex: 1;
    min-width: 0;
    border: none;
    padding: 0.625rem 0;
    font-size: 0.875rem;
    color: var(--color-text);
    background: transparent;
  }

  .search-field input:focus {
    outline: none;
  }

  .toolbar-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.625rem;
    width: 100%;
    min-width: 0;
  }

  .toolbar-filters .input {
    width: auto;
    min-width: 14rem;
  }

  .filter-select-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    min-width: 14rem;
    flex: 0 0 14rem;
  }

  .select-icon {
    position: absolute;
    left: 0.875rem;
    color: var(--color-text-muted);
    pointer-events: none;
  }

  .filter-select-wrapper select {
    padding-left: 2.25rem;
    height: 38px;
    font-size: 0.8125rem;
    font-weight: 600;
    width: 100%;
  }

  /* Responsive: allow filters to wrap / fill on narrow screens */
  @media (max-width: 720px) {
    .filter-select-wrapper {
      flex: 1 1 100%;
      min-width: 0;
    }
    .toolbar-filters .input {
      min-width: 0;
    }
    .search-field {
      flex-basis: 100%;
    }
  }

  /* Table styling */
  .feedback-row {
    transition: background-color 0.35s ease;
  }

  .feedback-row:hover {
    background-color: rgba(0, 0, 0, 0.015);
  }

  :global([data-theme='dark']) .feedback-row:hover {
    background-color: rgba(255, 255, 255, 0.015);
  }

  .submitter-name {
    display: block;
    font-weight: 600;
    color: var(--color-heading);
    font-size: 0.875rem;
  }

  .submitter-email {
    display: block;
    font-size: 0.75rem;
    color: var(--color-text-muted);
  }

  .role-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.25rem 0.625rem;
    border-radius: var(--radius-full);
    font-size: 0.75rem;
    font-weight: 600;
  }

  .role-badge.role-scanner {
    background: rgba(22, 163, 74, 0.1);
    color: var(--color-success);
    border: 1px solid rgba(22, 163, 74, 0.15);
  }

  .role-badge.role-user {
    background: rgba(139, 92, 246, 0.1);
    color: #8b5cf6;
    border: 1px solid rgba(139, 92, 246, 0.15);
  }

  .category-pill {
    display: inline-block;
    padding: 0.25rem 0.5rem;
    border-radius: var(--radius-sm);
    font-size: 0.75rem;
    font-weight: 600;
    background: var(--color-bg);
    border: 1px solid var(--color-border);
    color: var(--color-text-muted);
  }

  .rating-stars {
    display: flex;
    gap: 0.125rem;
  }

  :global(.star-gold-filled) {
    fill: #eab308;
    color: #eab308;
  }

  :global(.star-muted-empty) {
    color: var(--color-border);
    fill: transparent;
  }

  .feedback-comment {
    color: var(--color-text);
    font-size: 0.875rem;
    line-height: 1.5;
    word-break: break-word;
    white-space: pre-wrap;
  }

  .feedback-time {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    color: var(--color-text-muted);
    font-size: 0.75rem;
  }

  .action-btn {
    width: 30px;
    height: 30px;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text-muted);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .delete-btn:hover {
    border-color: var(--color-error);
    background: rgba(220, 38, 38, 0.08);
    color: var(--color-error);
    transform: translateY(-1px);
  }

  /* Real-time pulse highlight animation for newly added feedback items */
  @keyframes pulseHighlight {
    0% {
      background-color: rgba(22, 163, 74, 0.25);
    }
    100% {
      background-color: transparent;
    }
  }

  .new-feedback-pulse {
    animation: pulseHighlight 5s ease-out forwards;
    border-left: 3px solid var(--color-success) !important;
  }

  .data-empty {
    padding-top: 1.5rem;
    padding-bottom: 1.5rem;
  }

  /* Mobile card styles */
  .mobile-feedback-card {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    border: 1px solid var(--color-border);
  }

  .card-meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .feedback-comment-mobile {
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--color-text);
    word-break: break-word;
  }

  .card-footer-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.5rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--color-border);
  }

  .btn-outline-danger {
    background: transparent;
    color: var(--color-error);
    border: 1px solid rgba(220, 38, 38, 0.25);
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
  }

  .btn-outline-danger:hover {
    background: rgba(220, 38, 38, 0.08);
    border-color: var(--color-error);
  }

  :global(.empty-icon) {
    color: var(--color-border);
    margin-bottom: 0.75rem;
  }
</style>
