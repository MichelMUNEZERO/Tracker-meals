<script>
  import { authStore } from '$lib/stores/auth.js';
  import { feedbackService } from '$lib/services/feedback.service.js';
  import { toastStore } from '$lib/stores/toast.js';
  import Card from '$lib/components/Card.svelte';
  import { Star, Send, Heart, Smile } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  let rating = $state(5);
  let hoverRating = $state(0);
  let category = $state('Food Quality');
  let comment = $state('');
  let submitting = $state(false);
  let submitted = $state(false);
  const tr = (key) => translate($localeStore, key);

  const categories = [
    'Food Quality',
    'Service Speed',
    'App Experience',
    'Catering Staff',
    'Other'
  ];

  const ratingLabels = {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent'
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!comment.trim()) {
      toastStore.error(tr('Please enter a comment'));
      return;
    }

    submitting = true;
    try {
      const user = $authStore.user;
      await feedbackService.submitFeedback({
        userName: user?.name || 'Michel Munezero',
        userEmail: user?.email || 'michel@example.com',
        role: user?.role || 'user',
        category,
        rating,
        comment
      });
      
      toastStore.success(tr('Feedback submitted successfully!'));
      submitted = true;
      comment = '';
      rating = 5;
    } catch (err) {
      toastStore.error(err.message || tr('Failed to submit feedback'));
    } finally {
      submitting = false;
    }
  }

  function handleReset() {
    submitted = false;
  }
</script>

<svelte:head>
  <title>{tr('Service Feedback')} — Michel Events</title>
</svelte:head>

<div class="feedback-page fade-in">
  <header class="page-header">
    <h1>{tr('Service Feedback')}</h1>
    <p>{tr('Your feedback helps us improve the dining and meal management service.')}</p>
  </header>

  <div class="feedback-container">
    {#if submitted}
      <Card class="success-card">
        <div class="success-content">
          <div class="success-icon-wrapper">
            <Heart size={44} class="heart-icon animate-pulse" />
          </div>
          <h2>{tr('Thank You!')}</h2>
          <p>{tr('Your feedback has been sent directly to the administrators in real time. We appreciate your response to help us serve you better.')}</p>
          <button type="button" class="btn btn-primary mt-4" onclick={handleReset}>
            {tr('Submit another feedback')}
          </button>
        </div>
      </Card>
    {:else}
      <Card title={tr('Submit Feedback')}>
        <form onsubmit={handleSubmit} class="feedback-form">
          <!-- User Details Info -->
          <div class="user-info-banner">
            <Smile size={18} />
                <span>{tr('Submitting as:')} <strong>{$authStore.user?.name || tr('Member')}</strong> ({$authStore.user?.email || ''})</span>
          </div>

          <!-- Category Selection -->
          <div class="form-group">
              <span class="label">{tr('Feedback Category')}</span>
            <div class="category-grid">
              {#each categories as cat}
                <button
                  type="button"
                  class="category-chip"
                  class:selected={category === cat}
                  onclick={() => category = cat}
                >
                  {tr(cat)}
                </button>
              {/each}
            </div>
          </div>

          <!-- Rating Stars -->
          <div class="form-group">
            <span class="label">{tr('How would you rate the service?')}</span>
            <div class="rating-wrapper">
              <div class="stars-container">
                {#each Array(5) as _, i}
                  {@const starValue = i + 1}
                  <button
                    type="button"
                    class="star-btn"
                    onclick={() => rating = starValue}
                    onmouseenter={() => hoverRating = starValue}
                    onmouseleave={() => hoverRating = 0}
                    aria-label="Rate {starValue} stars"
                  >
                    <Star
                      size={36}
                      class="star-icon"
                      fill={(hoverRating || rating) >= starValue ? 'var(--color-accent)' : 'transparent'}
                      color={(hoverRating || rating) >= starValue ? 'var(--color-accent)' : 'var(--color-border)'}
                    />
                  </button>
                {/each}
              </div>
              <span class="rating-text">
                {tr(ratingLabels[hoverRating || rating])}
              </span>
            </div>
          </div>

          <!-- Comment textarea -->
          <div class="form-group">
            <label for="comment" class="label">{tr('Tell us more details')}</label>
            <textarea
              id="comment"
              class="input text-area"
              placeholder={tr('Tell us what you liked or how we can improve...')}
              bind:value={comment}
              rows="5"
              required
            ></textarea>
          </div>

          <!-- Submit Button -->
          <div class="form-actions">
            <button
              type="submit"
              class="btn btn-primary submit-btn"
              disabled={submitting || !comment.trim()}
            >
              {#if submitting}
                {tr('Sending...')}
              {:else}
                <Send size={16} />
                {tr('Submit Feedback')}
              {/if}
            </button>
          </div>
        </form>
      </Card>
    {/if}
  </div>
</div>

<style>
  .feedback-container {
    max-width: 600px;
    margin: 0 auto;
  }

  :global(.success-card) {
    border-top: 5px solid var(--color-accent);
  }

  .success-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 2.5rem 1rem;
    gap: 1.25rem;
  }

  .success-icon-wrapper {
    width: 80px;
    height: 80px;
    background: var(--color-accent-muted);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-accent);
  }

  :global(.heart-icon) {
    animation: heartBeat 1.5s infinite;
  }

  @keyframes heartBeat {
    0% { transform: scale(1); }
    14% { transform: scale(1.12); }
    28% { transform: scale(1); }
    42% { transform: scale(1.12); }
    70% { transform: scale(1); }
  }

  .success-content h2 {
    font-size: 1.75rem;
    color: var(--color-heading);
  }

  .success-content p {
    color: var(--color-text-muted);
    max-width: 440px;
    font-size: 0.95rem;
    line-height: 1.6;
  }

  .feedback-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .user-info-banner {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.75rem 1rem;
    background: var(--color-bg);
    border: 1px dashed var(--color-border);
    border-radius: var(--radius-md);
    font-size: 0.8125rem;
    color: var(--color-text-muted);
  }

  .user-info-banner strong {
    color: var(--color-heading);
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .category-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 0.625rem;
  }

  .category-chip {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    padding: 0.5rem 1rem;
    border-radius: var(--radius-full);
    font-size: 0.8125rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .category-chip:hover {
    border-color: var(--color-accent);
    color: var(--color-accent);
    background: var(--color-accent-muted);
  }

  .category-chip.selected {
    background: var(--color-accent);
    border-color: var(--color-accent);
    color: var(--color-on-brand);
    box-shadow: 0 4px 10px var(--color-accent-muted);
  }

  .rating-wrapper {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 0.5rem 0;
  }

  .stars-container {
    display: flex;
    gap: 0.375rem;
  }

  .star-btn {
    background: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    transition: transform 0.15s ease;
  }

  .star-btn:hover {
    transform: scale(1.15);
  }

  :global(.star-icon) {
    transition: fill 0.2s ease, stroke 0.2s ease;
  }

  .rating-text {
    font-weight: 700;
    color: var(--color-accent);
    font-size: 1rem;
  }

  .text-area {
    resize: vertical;
    font-family: inherit;
    line-height: 1.5;
  }

  .form-actions {
    margin-top: 0.5rem;
    display: flex;
    justify-content: flex-end;
  }

  .submit-btn {
    width: 100%;
  }

  @media (min-width: 480px) {
    .submit-btn {
      width: auto;
      min-width: 160px;
    }
  }
</style>
