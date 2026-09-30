<script>
  import { authStore } from '$lib/stores/auth.js';
  import { feedbackService } from '$lib/services/feedback.service.js';
  import { toastStore } from '$lib/stores/toast.js';
  import Card from '$lib/components/Card.svelte';
  import { Star, Send, Heart, ShieldAlert } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  let rating = $state(5);
  let hoverRating = $state(0);
  let category = $state('Scanning App');
  let comment = $state('');
  let submitting = $state(false);
  let submitted = $state(false);
  const tr = (key) => translate($localeStore, key);

  const categories = [
    'Scanning App',
    'Hardware/Camera',
    'Internet/Connection',
    'Service Logistics',
    'Other'
  ];

  const ratingLabels = {
    1: 'Very Dissatisfied',
    2: 'Dissatisfied',
    3: 'Neutral',
    4: 'Satisfied',
    5: 'Very Satisfied'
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
        userName: user?.name || 'Scanner Agent',
        userEmail: user?.email || 'scanner@trackers.com',
        role: user?.role || 'scanner',
        category,
        rating,
        comment
      });
      
      toastStore.success(tr('Scanner feedback submitted!'));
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
  <title>{tr('App Feedback')} — Scanner Panel</title>
</svelte:head>

<div class="feedback-page fade-in">
  <header class="page-header">
    <h1>{tr('App & Service Feedback')}</h1>
    <p>{tr('Report any technical issues, scanner latency, or feedback about the meal check-in process.')}</p>
  </header>

  <div class="feedback-container">
    {#if submitted}
      <Card class="success-card">
        <div class="success-content">
          <div class="success-icon-wrapper">
            <Heart size={44} class="heart-icon animate-pulse" />
          </div>
          <h2>{tr('Feedback Received!')}</h2>
          <p>{tr('Thank you for your report. Your feedback has been sent directly to the administration dashboard in real time.')}</p>
          <button type="button" class="btn btn-primary mt-4" onclick={handleReset}>
            {tr('Submit another report')}
          </button>
        </div>
      </Card>
    {:else}
      <Card title={tr('Submit Scanner Report')}>
        <form onsubmit={handleSubmit} class="feedback-form">
          <!-- Scanner Info -->
          <div class="scanner-info-banner">
            <ShieldAlert size={18} />
            <span>{tr('Reporting as:')} <strong>{$authStore.user?.name || tr('Scanner Agent')}</strong> ({$authStore.user?.role || 'scanner'})</span>
          </div>

          <!-- Category Selection -->
          <div class="form-group">
            <span class="label">{tr('Report Category')}</span>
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
            <span class="label">{tr('How is the app performing today?')}</span>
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
                      fill={(hoverRating || rating) >= starValue ? 'var(--color-success)' : 'transparent'}
                      color={(hoverRating || rating) >= starValue ? 'var(--color-success)' : 'var(--color-border)'}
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
            <label for="comment" class="label">{tr('Report Details / Comments')}</label>
            <textarea
              id="comment"
              class="input text-area"
              placeholder={tr('Describe what happened, any errors, scanner latency, or feedback about the catering line...')}
              bind:value={comment}
              rows="5"
              required
            ></textarea>
          </div>

          <!-- Submit Button -->
          <div class="form-actions">
            <button
              type="submit"
              class="btn btn-success submit-btn"
              disabled={submitting || !comment.trim()}
            >
              {#if submitting}
                {tr('Sending...')}
              {:else}
                <Send size={16} />
                {tr('Send to Admin')}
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
    border-top: 5px solid var(--color-success);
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
    background: rgba(22, 163, 74, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-success);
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

  .scanner-info-banner {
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

  .scanner-info-banner strong {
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
    border-color: var(--color-success);
    color: var(--color-success);
    background: rgba(22, 163, 74, 0.08);
  }

  .category-chip.selected {
    background: var(--color-success);
    border-color: var(--color-success);
    color: var(--color-on-brand);
    box-shadow: 0 4px 10px rgba(22, 163, 74, 0.15);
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
    color: var(--color-success);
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

  /* Custom success button matching scanner green styling */
  .btn-success {
    background-color: var(--color-success);
    color: var(--color-on-brand);
  }
  .btn-success:hover:not(:disabled) {
    background-color: #15803d;
  }

  @media (min-width: 480px) {
    .submit-btn {
      width: auto;
      min-width: 160px;
    }
  }
</style>
