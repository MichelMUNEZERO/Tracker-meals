<script>
  import { themeStore } from '$lib/stores/theme.js';
  import { localeStore } from '$lib/stores/locale.js';
  import { Monitor, Sun, Moon } from 'lucide-svelte';

  let { compact = false, class: className = '' } = $props();

  const labels = {
    system: 'Use system theme',
    light: 'Light mode',
    dark: 'Dark mode'
  };
</script>

<button
  type="button"
  class="theme-toggle {className}"
  class:compact
  onclick={() => themeStore.cyclePreference()}
  aria-label={localeStore.t(labels[$themeStore.preference])}
  title={localeStore.t(labels[$themeStore.preference])}
>
  {#if $themeStore.preference === 'system'}
    <Monitor size={compact ? 18 : 20} aria-hidden="true" />
  {:else if $themeStore.preference === 'light'}
    <Sun size={compact ? 18 : 20} aria-hidden="true" />
  {:else}
    <Moon size={compact ? 18 : 20} aria-hidden="true" />
  {/if}
  {#if !compact}
    <span class="theme-toggle-label">{localeStore.t(labels[$themeStore.preference])}</span>
  {/if}
</button>

<style>
  .theme-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 0.8125rem;
    font-weight: 500;
  }

  .theme-toggle:hover {
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .theme-toggle.compact {
    padding: 0.5rem;
    border: none;
    background: transparent;
    color: var(--color-text-muted);
  }

  .theme-toggle.compact:hover {
    background: var(--color-bg);
    color: var(--color-accent);
  }

  .theme-toggle-label {
    white-space: nowrap;
  }

  /* Theme changes on mobile are only available in Settings */
  @media (max-width: 1024px) {
    .theme-toggle {
      display: none !important;
    }
  }
</style>
