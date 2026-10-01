<script>
  import { themeStore } from '$lib/stores/theme.js';
  import Card from '$lib/components/Card.svelte';
  import { Monitor, Sun, Moon } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  const options = [
    { value: 'system', label: 'System', description: 'Match your device or browser setting', icon: Monitor },
    { value: 'light', label: 'Light', description: 'Always use light mode', icon: Sun },
    { value: 'dark', label: 'Dark', description: 'Always use dark mode', icon: Moon }
  ];
  const tr = (key) => translate($localeStore, key);
</script>

<Card title={tr('Appearance')}>
  <p class="appearance-hint">
    {tr('Choose how Michel Events looks.')} <strong>{tr('System')}</strong> {tr('theme follows your device settings')} (<code>prefers-color-scheme</code>)
    {tr('and updates automatically when you change it.')}
  </p>
  <div class="theme-options" role="radiogroup" aria-label={tr('Color theme')}>
    {#each options as option}
      {@const Icon = option.icon}
      <label class="theme-option" class:selected={$themeStore.preference === option.value}>
        <input
          type="radio"
          name="theme-preference"
          value={option.value}
          checked={$themeStore.preference === option.value}
          onchange={() => themeStore.setPreference(/** @type {import('$lib/theme.js').ThemePreference} */ (option.value))}
        />
        <span class="theme-option-icon" aria-hidden="true">
          <Icon size={20} />
        </span>
        <span class="theme-option-text">
          <span class="theme-option-label">{tr(option.label)}</span>
          <span class="theme-option-desc">{tr(option.description)}</span>
        </span>
      </label>
    {/each}
  </div>
  <p class="active-theme">
    {tr('Active now:')}
    <strong>{$themeStore.resolved === 'dark' ? tr('Dark') : tr('Light')}</strong>
    {#if $themeStore.preference === 'system'}
      ({tr('from system')})
    {/if}
  </p>
</Card>

<style>
  .appearance-hint {
    font-size: 0.875rem;
    color: var(--color-text-muted);
    line-height: 1.55;
    margin-bottom: 1rem;
  }

  .appearance-hint code {
    font-size: 0.8125rem;
    background: var(--color-bg);
    padding: 0.125rem 0.375rem;
    border-radius: var(--radius-sm);
  }

  .theme-options {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .theme-option {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.875rem 1rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
  }

  .theme-option:hover {
    border-color: var(--color-accent);
  }

  .theme-option.selected {
    border-color: var(--color-accent);
    background: var(--color-accent-muted);
  }

  .theme-option input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .theme-option-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    background: var(--color-bg);
    border-radius: var(--radius-md);
    color: var(--color-accent);
  }

  .theme-option-icon :global(svg) {
    color: var(--color-accent);
  }

  .theme-option.selected .theme-option-icon {
    background: var(--color-surface);
  }

  .theme-option-text {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    min-width: 0;
  }

  .theme-option-label {
    font-weight: 600;
    font-size: 0.9375rem;
    color: var(--color-text);
  }

  .theme-option-desc {
    font-size: 0.8125rem;
    color: var(--color-text-muted);
    line-height: 1.4;
  }

  .active-theme {
    margin-top: 1rem;
    font-size: 0.8125rem;
    color: var(--color-text-muted);
  }

  .active-theme strong {
    color: var(--color-text);
  }
</style>
