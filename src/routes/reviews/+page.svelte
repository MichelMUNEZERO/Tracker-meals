<script>
  import { onMount } from 'svelte';
  import { Star, ArrowLeft } from 'lucide-svelte';

  const STORAGE_KEY = 'michel_reviews_v1';

  let reviews = $state([]);
  let name = $state('');
  let rating = $state(0);
  let comment = $state('');
  let submitting = $state(false);

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      reviews = raw ? JSON.parse(raw) : sampleReviews();
    } catch {
      reviews = sampleReviews();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {}
  }

  function sampleReviews() {
    return [
      { id: 1, name: 'Alice', rating: 5, comment: 'Excellent catering — great flavours and timely service.', date: Date.now() - 1000 * 60 * 60 * 24 * 7 },
      { id: 2, name: 'James', rating: 4, comment: 'Very good overall. A little late but food was delicious.', date: Date.now() - 1000 * 60 * 60 * 24 * 3 }
    ];
  }

  onMount(() => {
    load();
  });

  const average = $derived(reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) : 0);

  function setRating(value) {
    rating = value;
  }

  function submitReview(e) {
    e.preventDefault();
    if (!rating || !comment.trim()) return;
    submitting = true;
    const newReview = {
      id: Date.now(),
      name: name.trim() || 'Anonymous',
      rating,
      comment: comment.trim(),
      date: Date.now()
    };

    reviews = [newReview, ...reviews];
    save();

    // reset
    name = '';
    rating = 0;
    comment = '';
    submitting = false;
  }

  function formatDate(ts) {
    try {
      return new Date(ts).toLocaleDateString();
    } catch {
      return '';
    }
  }
</script>

<svelte:head>
  <title>Reviews - Michel Events</title>
  <meta name="description" content="Read and submit reviews for Michel Events catering services." />
</svelte:head>

<div class="reviews-page container">
  <div class="back-navigation">
    <a href="/" class="back-link">
      <ArrowLeft size={16} />
      <span>Back to Home</span>
    </a>
  </div>

  <header class="reviews-header">
    <div class="header-copy">
      <p class="eyebrow">Feedback</p>
      <h1>Customer Reviews</h1>
      <p class="intro">
        See what other customers say about Michel Events and share your own experience.
      </p>
    </div>

    <div class="reviews-summary" aria-label="Review summary">
      <div class="avg">
        <div class="avg-number">{average.toFixed(1)}</div>
        <div class="avg-meta">
          <div class="avg-stars" aria-hidden="true">
            {#each Array(5) as _, i}
              <Star size={16} class={i < Math.round(average) ? 'filled' : ''} />
            {/each}
          </div>
          <div class="count">{reviews.length} review{reviews.length === 1 ? '' : 's'}</div>
        </div>
      </div>
    </div>
  </header>

  <div class="reviews-grid">
    <section class="reviews-list">
      {#if reviews.length === 0}
        <p class="empty">No reviews yet — be the first to leave feedback.</p>
      {/if}

      {#each reviews as r}
        <article class="review-card">
          <header class="review-card-head">
            <div class="meta">
              <strong class="reviewer">{r.name}</strong>
              <time class="review-date" datetime={new Date(r.date).toISOString()}>{formatDate(r.date)}</time>
            </div>
            <div class="review-stars">
              {#each Array(5) as _, i}
                <Star size={14} class={i < r.rating ? 'filled' : ''} />
              {/each}
            </div>
          </header>
          <p class="review-body">{r.comment}</p>
        </article>
      {/each}
    </section>

    <aside class="reviews-form">
      <form onsubmit={submitReview} class="card review-form-card">
        <h2>Leave a review</h2>
        <p class="form-subtitle">Choose a rating and explain what stood out.</p>

        <label class="field">
          <span class="label">Your name (optional)</span>
          <input type="text" bind:value={name} placeholder="Jane Doe" />
        </label>

        <div class="field">
          <span class="label">Your rating</span>
          <div class="star-input" role="radiogroup" aria-label="Star rating">
            {#each [1,2,3,4,5] as v}
              <button
                type="button"
                class="star-btn"
                aria-pressed={rating === v}
                onclick={() => setRating(v)}
                aria-label={`${v} star${v>1?'s':''}`}
              >
                <Star size={20} class={v <= rating ? 'filled' : ''} />
              </button>
            {/each}
          </div>
        </div>

        <label class="field">
          <span class="label">Comment</span>
          <textarea rows="5" bind:value={comment} placeholder="Tell us about your experience"></textarea>
        </label>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" disabled={submitting || !rating || !comment.trim()}>
            Submit review
          </button>
        </div>
      </form>
    </aside>
  </div>
</div>

<style>
  .back-navigation {
    margin-bottom: 1.5rem;
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-text-muted) !important;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 0.5rem 0.85rem;
    border-radius: var(--radius-md);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    transition: all 0.2s ease;
    box-shadow: var(--shadow-sm);
    width: fit-content;
  }

  .back-link:hover {
    color: var(--color-accent) !important;
    border-color: var(--color-accent);
    box-shadow: var(--shadow-md);
  }

  .back-link :global(svg) {
    transition: transform 0.2s ease;
  }

  .back-link:hover :global(svg) {
    transform: translateX(-4px);
  }

  .reviews-page {
    padding-top: 1.25rem;
    padding-bottom: 2rem;
  }

  .reviews-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.5rem;
    margin: 0 0 1.5rem;
  }

  .header-copy {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    max-width: 42rem;
  }

  .eyebrow {
    margin: 0;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-accent);
  }

  .reviews-header h1 {
    margin: 0;
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.05;
  }

  .intro {
    margin: 0;
    max-width: 34rem;
    color: var(--color-text-muted);
  }

  .reviews-summary {
    padding: 1rem 1.1rem;
    border-radius: var(--radius-lg);
    background: linear-gradient(135deg, var(--color-surface), color-mix(in srgb, var(--color-surface) 74%, var(--color-accent) 26%));
    border: 1px solid var(--color-border);
    box-shadow: var(--shadow-sm);
  }

  .reviews-summary {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .avg {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .avg-number {
    font-size: 2rem;
    font-weight: 800;
    color: var(--color-heading);
    line-height: 1;
  }

  .avg-meta {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .avg-stars {
    display: flex;
    gap: 0.15rem;
  }

  .avg-stars :global(svg) { color: var(--color-border); }
  .reviews-grid {
    display: grid;
    gap: 1rem;
  }

  .reviews-list {
    display: grid;
    gap: 0.85rem;
  }

  .review-card {
    padding: 1.05rem 1.1rem;
    border-radius: var(--radius-md);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    box-shadow: var(--shadow-sm);
  }

  .review-card-head {
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    gap:1rem;
  }

  .meta { display:flex; flex-direction:column; gap:0.2rem; }
  .reviewer { font-weight:700; color: var(--color-heading); }
  .review-date { font-size:0.85rem; color: var(--color-text-muted); }
  .review-body { margin-top:0.65rem; color: var(--color-text); }

  .reviews-form .card,
  .review-form-card {
    padding: 1.15rem;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    box-shadow: var(--shadow-sm);
  }

  .reviews-form h2 { margin:0; }
  .form-subtitle {
    margin: 0.35rem 0 1rem;
    color: var(--color-text-muted);
    font-size: 0.92rem;
  }

  .field { display:flex; flex-direction:column; gap:0.45rem; margin-bottom:0.9rem; }
  .label { font-weight:600; font-size:0.9rem; color:var(--color-heading); }
  input, textarea {
    width:100%;
    padding:0.72rem 0.85rem;
    border-radius:var(--radius-md);
    border:1px solid var(--color-border);
    background:var(--color-surface);
    color:var(--color-text);
  }

  .star-input { display:flex; gap:0.35rem; }
  .star-btn { background:transparent; border:none; padding:0.1rem; cursor:pointer; }
  .star-btn :global(svg) { color: var(--color-border); }
  .star-btn :global(svg.filled),
  .avg-stars :global(svg.filled),
  .review-stars :global(svg.filled) { color: var(--color-accent); }

  .form-actions { margin-top:0.25rem; display:flex; justify-content:flex-end; }

  .empty {
    margin: 0;
    padding: 1rem;
    border-radius: var(--radius-md);
    background: var(--color-surface);
    border: 1px dashed var(--color-border);
    color: var(--color-text-muted);
  }

  /* Responsive layout */
  @media (min-width: 768px) {
    .reviews-grid { grid-template-columns: minmax(0, 1fr) 340px; align-items:start; }
  }

  @media (max-width: 767px) {
    .reviews-page {
      padding-top: 0.75rem;
    }

    .reviews-header {
      flex-direction:column;
      align-items:flex-start;
      margin-bottom: 1rem;
    }

    .reviews-summary {
      width: 100%;
    }

    .review-card-head {
      align-items:flex-start;
      flex-direction:column;
    }

    .form-actions {
      justify-content: stretch;
    }

    .form-actions :global(.btn) {
      width: 100%;
    }
  }
</style>
