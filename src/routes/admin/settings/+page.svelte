<script>
  import { authStore } from '$lib/stores/auth.js';
  import { usersService } from '$lib/services/users.service.js';
  import { toastStore } from '$lib/stores/toast.js';
  import { isStrongPassword } from '$lib/utils/helpers.js';
  import Card from '$lib/components/Card.svelte';
  import ThemePreference from '$lib/components/ThemePreference.svelte';
  import PasswordField from '$lib/components/PasswordField.svelte';
  import { Lock, Mail, User, Loader2 } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  let currentPassword = $state('');
  let newPassword = $state('');
  let confirmPassword = $state('');
  let loading = $state(false);
  const tr = (key) => translate($localeStore, key);

  async function handleChangePassword(e) {
    e.preventDefault();

    if (!isStrongPassword(newPassword)) {
      toastStore.error(tr('New password must be at least 8 characters'));
      return;
    }

    if (newPassword !== confirmPassword) {
      toastStore.error(tr('Passwords do not match'));
      return;
    }

    loading = true;
    try {
      // Backend integration point
      await usersService.changePassword(currentPassword, newPassword);
      toastStore.success(tr('Password updated successfully'));
      currentPassword = '';
      newPassword = '';
      confirmPassword = '';
    } catch (err) {
      toastStore.error(err.message || tr('Could not update password'));
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>{tr('Settings')} — Admin</title>
</svelte:head>

<div class="admin-content fade-in">
  <header class="page-header">
    <h1>{tr('Account settings')}</h1>
    <p>{tr('Update your profile and change your password.')}</p>
  </header>

  <div class="settings-grid">
    <ThemePreference />

    <Card title={tr('Profile')}>
      <div class="profile-row">
        <User size={18} />
        <div>
          <span class="meta-label">{tr('Name')}</span>
          <p>{$authStore.user?.name}</p>
        </div>
      </div>
      <div class="profile-row">
        <Mail size={18} />
        <div>
          <span class="meta-label">{tr('Email')}</span>
          <p>{$authStore.user?.email}</p>
        </div>
      </div>
    </Card>

    <Card title={tr('Change password')}>
      <form class="password-form" onsubmit={handleChangePassword}>
        <PasswordField
          id="admin-current"
          label={tr('Current password')}
          bind:value={currentPassword}
          autocomplete="current-password"
          required
        />
        <PasswordField
          id="admin-new"
          label={tr('New password')}
          bind:value={newPassword}
          autocomplete="new-password"
          required
          minlength={8}
        />
        <PasswordField
          id="admin-confirm"
          label={tr('Confirm new password')}
          bind:value={confirmPassword}
          autocomplete="new-password"
          required
          minlength={8}
        />
        <button type="submit" class="btn btn-primary" disabled={loading}>
          {#if loading}
            <Loader2 size={18} class="spin" />
            {tr('Saving…')}
          {:else}
            <Lock size={18} />
            {tr('Update password')}
          {/if}
        </button>
      </form>
    </Card>
  </div>
</div>

<style>
  .settings-grid {
    display: grid;
    gap: 1.25rem;
  }

  .profile-row {
    display: flex;
    gap: 1rem;
    padding: 0.75rem 0;
    color: var(--color-text-muted);
  }

  .profile-row :global(svg) {
    flex-shrink: 0;
    color: var(--color-accent);
  }

  .profile-row:not(:last-child) {
    border-bottom: 1px solid var(--color-border);
  }

  .profile-row p {
    color: var(--color-text);
    font-weight: 600;
  }

  .meta-label {
    display: block;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    margin-bottom: 0.125rem;
  }

  .password-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>
