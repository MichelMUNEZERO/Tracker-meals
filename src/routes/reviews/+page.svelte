<script>
  import { onMount } from 'svelte';
  import { Star } from 'lucide-svelte';

  const STORAGE_KEY = 'michel_reviews_v1';

  let reviews = [];
  let name = '';
  let rating = 0;
  let comment = '';
  let submitting = false;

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
  <header class="reviews-header">
    <h1>Customer Reviews</h1>
    <div class="reviews-summary">
      <div class="avg">
        <div class="avg-number">{average.toFixed(1)}</div>
          <div class="avg-stars">
          {#each Array(5) as _, i}
            <Star size={16} class={i < Math.round(average) ? 'filled' : ''} />
          {/each}
        </div>
      </div>
      <div class="count">{reviews.length} review{reviews.length === 1 ? '' : 's'}</div>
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
      <form on:submit|preventDefault={submitReview} class="card">
        <h2>Leave a review</h2>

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
                on:click={() => setRating(v)}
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
  .reviews-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    margin: 1.5rem 0;
  }

  .reviews-summary {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .avg {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .avg-number {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--color-heading);
  }

  .avg-stars :global(svg) { color: var(--color-accent); }
  .reviews-grid { display: grid; gap: 1.25rem; }

  .reviews-list { }

  .review-card {
    padding: 1rem;
    border-radius: var(--radius-md);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    box-shadow: var(--shadow-sm);
  }

  .review-card-head { display:flex; justify-content:space-between; align-items:center; gap:1rem; }
  .meta { display:flex; flex-direction:column; }
  .reviewer { font-weight:700; color: var(--color-heading); }
  .review-date { font-size:0.85rem; color: var(--color-text-muted); }
  .review-body { margin-top:0.5rem; color: var(--color-text); }

  .reviews-form .card { padding:1rem; background: var(--color-surface); border:1px solid var(--color-border); }
  .reviews-form h2 { margin:0 0 0.75rem 0; }
  .field { display:flex; flex-direction:column; gap:0.5rem; margin-bottom:0.75rem; }
  .label { font-weight:600; font-size:0.9rem; color:var(--color-heading); }
  input, textarea { width:100%; padding:0.6rem 0.75rem; border-radius:var(--radius-md); border:1px solid var(--color-border); background:var(--color-surface); color:var(--color-text); }

  .star-input { display:flex; gap:0.25rem; }
  .star-btn { background:transparent; border:none; padding:0.15rem; cursor:pointer; }
  .star-btn :global(svg) { color: var(--color-border); }
  .star-btn .filled, :global(.filled) { color: var(--color-accent); }

  .form-actions { margin-top:0.5rem; display:flex; justify-content:flex-end; }

  /* Responsive layout */
  @media (min-width: 768px) {
    .reviews-grid { grid-template-columns: 1fr 320px; align-items:start; }
  }

  @media (max-width: 767px) {
    .reviews-header { flex-direction:column; align-items:flex-start; }
  }
</style>
