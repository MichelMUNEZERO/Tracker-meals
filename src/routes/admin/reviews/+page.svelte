<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { toastStore } from '$lib/stores/toast.js';
  import Card from '$lib/components/Card.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import {
    Star,
    Check,
    Ban,
    Trash2,
    Search,
    MessageSquare,
    Clock,
    ThumbsUp,
    StarHalf
  } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  const REVIEWS_STORAGE_KEY = 'michel_reviews_v1';

  let reviews = $state([]);
  let searchQuery = $state('');
  let statusFilter = $state('all'); // 'all', 'pending', 'approved', 'rejected'
  let reviewsSaveHandle;
  let pendingReviewsSnapshot = '';
  const tr = (key) => translate($localeStore, key);

  function sampleReviews() {
    return [
      { id: 1, name: 'Alice', rating: 5, comment: 'Excellent catering — great flavours and timely service.', date: Date.now() - 1000 * 60 * 60 * 24 * 7, status: 'approved' },
      { id: 2, name: 'James', rating: 4, comment: 'Very good overall. A little late but food was delicious.', date: Date.now() - 1000 * 60 * 60 * 24 * 3, status: 'approved' },
      { id: 3, name: 'Robert Chen', rating: 5, comment: 'Outstanding dessert presentation. Everyone at the corporate event was impressed!', date: Date.now() - 1000 * 60 * 60 * 2, status: 'pending' },
      { id: 4, name: 'Sarah Connor', rating: 2, comment: 'The delivery was late by 30 minutes, but the head chef was polite and apologised.', date: Date.now() - 1000 * 60 * 60 * 5, status: 'pending' }
    ];
  }

  function loadReviews() {
    if (!browser) return;
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Standardise review items to ensure they have a status field
        reviews = parsed.map(r => ({
          status: r.status || 'approved',
          ...r
        }));
      } else {
        reviews = sampleReviews();
        saveReviews();
      }
    } catch {
      reviews = sampleReviews();
    }
  }

  function saveReviews(nextReviews = reviews) {
    if (!browser) return;
    pendingReviewsSnapshot = JSON.stringify(nextReviews);
    if (reviewsSaveHandle !== undefined) return;

    const flush = () => {
      reviewsSaveHandle = undefined;

      try {
        localStorage.setItem(REVIEWS_STORAGE_KEY, pendingReviewsSnapshot);
      } catch (err) {
        toastStore.error(tr('Failed to save reviews'));
      }

      pendingReviewsSnapshot = '';
    };

    if (window.requestIdleCallback) {
      reviewsSaveHandle = window.requestIdleCallback(flush);
      return;
    }

    reviewsSaveHandle = window.setTimeout(flush, 0);
  }

  onMount(loadReviews);

  // Stats derivations
  const totalCount = $derived(reviews.length);
  const pendingCount = $derived(reviews.filter(r => r.status === 'pending').length);
  const approvedCount = $derived(reviews.filter(r => r.status === 'approved').length);
  const rejectedCount = $derived(reviews.filter(r => r.status === 'rejected').length);
  const averageRating = $derived.by(() => {
    const approved = reviews.filter(r => r.status === 'approved');
    if (!approved.length) return 0;
    return approved.reduce((acc, r) => acc + r.rating, 0) / approved.length;
  });

  // Filtered reviews derivation
  const filteredReviews = $derived.by(() => {
    return reviews.filter(r => {
      const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
      const matchesSearch =
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.comment.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  });

  // Actions
  function approveReview(id) {
    const updatedReviews = reviews.map(r => r.id === id ? { ...r, status: 'approved' } : r);
    reviews = updatedReviews;
    saveReviews(updatedReviews);
    toastStore.success(tr('Review approved successfully'));
  }

  function rejectReview(id) {
    const updatedReviews = reviews.map(r => r.id === id ? { ...r, status: 'rejected' } : r);
    reviews = updatedReviews;
    saveReviews(updatedReviews);
    toastStore.success(tr('Review rejected'));
  }

  function deleteReview(id) {
    if (confirm(tr('Confirm delete review'))) {
      const updatedReviews = reviews.filter(r => r.id !== id);
      reviews = updatedReviews;
      saveReviews(updatedReviews);
      toastStore.success(tr('Review deleted permanently'));
    }
  }

  function formatReviewDate(ts) {
    try {
      const locale = $localeStore === 'fr' ? 'fr-FR' : $localeStore === 'rw' ? 'rw-RW' : 'en-US';
      return new Date(ts).toLocaleDateString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return '';
    }
  }
</script>

<svelte:head>
  <title>{tr('Reviews')} — Admin</title>
</svelte:head>

<div class="admin-content fade-in">
  <header class="page-header">
    <h1>{tr('Review management')}</h1>
    <p>{tr('Approve, reject, or delete customer reviews and feedback before they are published.')}</p>
  </header>

  <!-- Statistics widgets grid -->
  <div class="admin-stats-grid">
    <Card class="stat-card">
      <div class="stat-icon-wrapper blue">
        <MessageSquare size={20} />
      </div>
      <div class="stat-content">
        <span class="stat-value">{totalCount}</span>
        <span class="stat-label">{tr('Total Reviews')}</span>
      </div>
    </Card>

    <Card class="stat-card">
      <div class="stat-icon-wrapper amber">
        <Clock size={20} />
      </div>
      <div class="stat-content">
        <span class="stat-value">{pendingCount}</span>
        <span class="stat-label">{tr('Pending Moderation')}</span>
      </div>
    </Card>

    <Card class="stat-card">
      <div class="stat-icon-wrapper green">
        <ThumbsUp size={20} />
      </div>
      <div class="stat-content">
        <span class="stat-value">{approvedCount}</span>
        <span class="stat-label">{tr('Approved Reviews')}</span>
      </div>
    </Card>

    <Card class="stat-card">
      <div class="stat-icon-wrapper yellow">
        <Star size={20} />
      </div>
      <div class="stat-content">
        <span class="stat-value">{averageRating.toFixed(1)}</span>
        <span class="stat-label">{tr('Avg Rating (Approved)')}</span>
      </div>
    </Card>
  </div>

  <Card>
    <!-- Filter Toolbar -->
    <div class="reviews-toolbar">
      <div class="filter-tabs">
        <button
          type="button"
          class="tab-btn"
          class:active={statusFilter === 'all'}
          onclick={() => statusFilter = 'all'}
        >
          {tr('All')} <span class="tab-badge">{totalCount}</span>
        </button>
        <button
          type="button"
          class="tab-btn"
          class:active={statusFilter === 'pending'}
          onclick={() => statusFilter = 'pending'}
        >
          {tr('Pending')} <span class="tab-badge warning-badge">{pendingCount}</span>
        </button>
        <button
          type="button"
          class="tab-btn"
          class:active={statusFilter === 'approved'}
          onclick={() => statusFilter = 'approved'}
        >
          {tr('Approved')} <span class="tab-badge success-badge">{approvedCount}</span>
        </button>
        <button
          type="button"
          class="tab-btn"
          class:active={statusFilter === 'rejected'}
          onclick={() => statusFilter = 'rejected'}
        >
          {tr('Rejected')} <span class="tab-badge error-badge">{rejectedCount}</span>
        </button>
      </div>

      <div class="search-field">
        <Search size={16} />
        <input
          type="search"
          placeholder={tr('Search reviews or names...')}
          bind:value={searchQuery}
        />
      </div>
    </div>

    <!-- Data List -->
    {#if !filteredReviews.length}
      <div class="data-empty">
        <MessageSquare size={36} class="empty-icon" />
        <p>{tr('No reviews match your filter criteria.')}</p>
      </div>
    {:else}
      <!-- Desktop View Table -->
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 20%;">{tr('Reviewer')}</th>
              <th style="width: 15%;">{tr('Rating')}</th>
              <th style="width: 40%;">{tr('Comment')}</th>
              <th style="width: 12%;">{tr('Date')}</th>
              <th style="width: 13%;">{tr('Status')}</th>
              <th style="width: 10%; text-align: right;">{tr('Actions')}</th>
            </tr>
          </thead>
          <tbody>
            {#each filteredReviews as r (r.id)}
              <tr class="review-row">
                <td>
                  <span class="reviewer-name-cell">{r.name}</span>
                </td>
                <td>
                  <div class="rating-stars-cell">
                    {#each Array(5) as _, i}
                      <Star
                        size={14}
                        class={i < r.rating ? 'star-gold-filled' : 'star-muted-empty'}
                      />
                    {/each}
                  </div>
                </td>
                <td>
                  <p class="comment-text-cell">{r.comment}</p>
                </td>
                <td>
                  <span class="date-cell">{formatReviewDate(r.date)}</span>
                </td>
                <td>
                  <StatusBadge
                    status={r.status}
                    variant={r.status === 'approved' ? 'success' : r.status === 'rejected' ? 'error' : 'warning'}
                  />
                </td>
                <td>
                  <div class="actions-cell">
                    {#if r.status !== 'approved'}
                      <button
                        type="button"
                        class="action-btn approve-btn"
                        onclick={() => approveReview(r.id)}
                        title={tr('Approve Review')}
                      >
                        <Check size={16} />
                      </button>
                    {/if}
                    {#if r.status !== 'rejected'}
                      <button
                        type="button"
                        class="action-btn reject-btn"
                        onclick={() => rejectReview(r.id)}
                        title={tr('Reject Review')}
                      >
                        <Ban size={16} />
                      </button>
                    {/if}
                    <button
                      type="button"
                      class="action-btn delete-btn"
                      onclick={() => deleteReview(r.id)}
                      title={tr('Delete Review')}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <!-- Mobile View Cards -->
      <ul class="data-cards">
        {#each filteredReviews as r (r.id)}
          <li class="data-card mobile-review-card">
            <div class="card-header-row">
              <span class="reviewer-name">{r.name}</span>
              <StatusBadge
                status={r.status}
                variant={r.status === 'approved' ? 'success' : r.status === 'rejected' ? 'error' : 'warning'}
              />
            </div>
            <div class="card-rating-row">
              <div class="rating-stars-cell">
                {#each Array(5) as _, i}
                  <Star
                    size={14}
                    class={i < r.rating ? 'star-gold-filled' : 'star-muted-empty'}
                  />
                {/each}
              </div>
              <span class="card-date">{formatReviewDate(r.date)}</span>
            </div>
            <p class="card-comment">{r.comment}</p>
            <div class="card-actions-row">
              {#if r.status !== 'approved'}
                <button
                  type="button"
                  class="btn btn-sm btn-success-light"
                  onclick={() => approveReview(r.id)}
                >
                  <Check size={16} />
                  {tr('Approve')}
                </button>
              {/if}
              {#if r.status !== 'rejected'}
                <button
                  type="button"
                  class="btn btn-sm btn-error-light"
                  onclick={() => rejectReview(r.id)}
                >
                  <Ban size={16} />
                  {tr('Reject')}
                </button>
              {/if}
              <button
                type="button"
                class="btn btn-sm btn-outline-danger"
                onclick={() => deleteReview(r.id)}
              >
                <Trash2 size={16} />
                {tr('Delete')}
              </button>
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </Card>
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

  .stat-icon-wrapper.amber {
    background: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
  }

  .stat-icon-wrapper.green {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
  }

  .stat-icon-wrapper.yellow {
    background: rgba(234, 179, 8, 0.1);
    color: #eab308;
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

  /* Toolbar */
  .reviews-toolbar {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 1.5rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--color-border);
  }

  @media (min-width: 768px) {
    .reviews-toolbar {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }

  .filter-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tab-btn {
    background: transparent;
    border: 1px solid var(--color-border);
    padding: 0.5rem 0.875rem;
    border-radius: var(--radius-md);
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text-muted);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.375rem;
    transition: all 0.2s ease;
  }

  .tab-btn:hover {
    color: var(--color-text);
    border-color: var(--color-text-muted);
  }

  .tab-btn.active {
    background: var(--color-bg);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .tab-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.125rem 0.375rem;
    border-radius: var(--radius-full);
    font-size: 0.75rem;
    background: rgba(0, 0, 0, 0.06);
    color: var(--color-text-muted);
  }

  :global([data-theme='dark']) .tab-badge {
    background: rgba(255, 255, 255, 0.08);
  }

  .tab-btn.active .tab-badge {
    background: rgba(var(--color-accent-rgb), 0.1);
    color: var(--color-accent);
  }

  .warning-badge {
    background: rgba(245, 158, 11, 0.1);
    color: #d97706;
  }

  .success-badge {
    background: rgba(16, 185, 129, 0.1);
    color: #059669;
  }

  .error-badge {
    background: rgba(239, 68, 68, 0.1);
    color: #dc2626;
  }

  .reviews-toolbar .search-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0 0.875rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    width: 100%;
    max-width: 320px;
  }

  .reviews-toolbar .search-field input {
    border: none;
    background: transparent;
    padding: 0.5rem 0;
    font-size: 0.875rem;
    color: var(--color-text);
    width: 100%;
  }

  .reviews-toolbar .search-field input:focus {
    outline: none;
  }

  /* Table Custom styling */
  .review-row {
    transition: background 0.15s ease;
  }

  .review-row:hover {
    background: rgba(0, 0, 0, 0.015);
  }

  :global([data-theme='dark']) .review-row:hover {
    background: rgba(255, 255, 255, 0.01);
  }

  .reviewer-name-cell {
    font-weight: 600;
    color: var(--color-heading);
  }

  .rating-stars-cell {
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

  .comment-text-cell {
    color: var(--color-text);
    line-height: 1.5;
    word-break: break-word;
  }

  .date-cell {
    color: var(--color-text-muted);
    font-size: 0.8125rem;
  }

  .actions-cell {
    display: flex;
    justify-content: flex-end;
    gap: 0.375rem;
  }

  .action-btn {
    width: 32px;
    height: 32px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text-muted);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .action-btn:hover {
    transform: translateY(-1px);
  }

  .approve-btn:hover {
    border-color: #10b981;
    background: rgba(16, 185, 129, 0.08);
    color: #10b981;
  }

  .reject-btn:hover {
    border-color: #f59e0b;
    background: rgba(245, 158, 11, 0.08);
    color: #f59e0b;
  }

  .delete-btn:hover {
    border-color: #ef4444;
    background: rgba(239, 68, 68, 0.08);
    color: #ef4444;
  }

  :global(.empty-icon) {
    color: var(--color-border);
    margin-bottom: 0.75rem;
  }

  /* Mobile layout styling adjustments */
  .mobile-review-card {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
  }

  .card-header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .card-header-row .reviewer-name {
    font-weight: 700;
    color: var(--color-heading);
  }

  .card-rating-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .card-date {
    font-size: 0.75rem;
    color: var(--color-text-muted);
  }

  .card-comment {
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--color-text);
  }

  .card-actions-row {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.5rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--color-border);
  }

  /* Custom mini buttons for mobile card moderation */
  .btn-success-light {
    background: rgba(16, 185, 129, 0.08);
    color: #059669;
    border: 1px solid rgba(16, 185, 129, 0.2);
  }
  .btn-success-light:hover {
    background: rgba(16, 185, 129, 0.15);
  }

  .btn-error-light {
    background: rgba(245, 158, 11, 0.08);
    color: #d97706;
    border: 1px solid rgba(245, 158, 11, 0.2);
  }
  .btn-error-light:hover {
    background: rgba(245, 158, 11, 0.15);
  }

  .btn-outline-danger {
    background: transparent;
    color: #dc2626;
    border: 1px solid rgba(239, 68, 68, 0.3);
  }
  .btn-outline-danger:hover {
    background: rgba(239, 68, 68, 0.05);
  }
</style>
