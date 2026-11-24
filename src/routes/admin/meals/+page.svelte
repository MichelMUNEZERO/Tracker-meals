<script>
  import { onMount } from 'svelte';
  import { usersService } from '$lib/services/users.service.js';
  import { mealsService } from '$lib/services/meals.service.js';
  import { toastStore } from '$lib/stores/toast.js';
  import Card from '$lib/components/Card.svelte';
  import { Save, Loader2 } from 'lucide-svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  let users = $state([]);
  let selectedUser = $state(null);
  let plan = $state({
    breakfast: true,
    lunch: true,
    dinner: false,
    daysRemaining: 30,
    totalDays: 30
  });
  let loading = $state(true);
  let saving = $state(false);

  let searchQuery = $state('');
  let dateQuery = $state('');
  const tr = (key) => translate($localeStore, key);

  onMount(async () => {
    try {
      users = await usersService.getAll({ role: 'user' });
    } catch (err) {
      toastStore.error(err.message || tr('Failed to load users'));
    } finally {
      loading = false;
    }
  });

  function getUserDate(user) {
    const dateVal = user.created_at || user.date_joined || user.createdAt;
    if (dateVal) {
      return new Date(dateVal).toISOString().split('T')[0];
    }
    if (user.id && !isNaN(Number(user.id)) && Number(user.id) > 1000000000000) {
      return new Date(Number(user.id)).toISOString().split('T')[0];
    }
    return '';
  }

  function formatUserCreatedAt(user) {
    const dateVal = user.created_at || user.date_joined || user.createdAt;
    if (!dateVal) return '';

    const date = new Date(dateVal);
    return Number.isNaN(date.getTime())
      ? ''
      : new Intl.DateTimeFormat(undefined, {
          dateStyle: 'medium',
          timeStyle: 'short'
        }).format(date);
  }

  function getUserRegistrationNumber(user) {
    return user.registration_number || user.registrationNumber || '';
  }

  const filteredUsers = $derived(
    users.filter((user) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = user.name?.toLowerCase().includes(query);
        const matchesEmail = user.email?.toLowerCase().includes(query);
        const matchesReg = getUserRegistrationNumber(user).toLowerCase().includes(query);
        if (!matchesName && !matchesEmail && !matchesReg) {
          return false;
        }
      }
      if (dateQuery) {
        const userDate = getUserDate(user);
        if (userDate !== dateQuery) {
          return false;
        }
      }
      return true;
    })
  );

  async function selectUser(user) {
    selectedUser = user;
    saving = true;
    try {
      const userPlan = await mealsService.getPlanForUser(user.id);
      plan = { ...userPlan };
    } catch (err) {
      toastStore.error(err.message || tr('Could not load student meal plan'));
    } finally {
      saving = false;
    }
  }

  function clearSelection() {
    selectedUser = null;
    plan = {
      breakfast: true,
      lunch: true,
      dinner: false,
      daysRemaining: 30,
      totalDays: 30
    };
  }

  async function savePlan() {
    const targets = selectedUser ? [selectedUser] : filteredUsers;
    if (!targets.length) {
      toastStore.error(tr('No students selected to update'));
      return;
    }

    saving = true;
    let successCount = 0;
    let failCount = 0;

    try {
      const promises = targets.map(async (user) => {
        try {
          await mealsService.updatePlanForUser(user.id, {
            breakfast: plan.breakfast,
            lunch: plan.lunch,
            dinner: plan.dinner,
            daysRemaining: plan.daysRemaining,
            totalDays: plan.totalDays
          });
          successCount++;
        } catch (err) {
          console.error(`Failed to update plan for user ${user.id}:`, err);
          failCount++;
        }
      });

      await Promise.all(promises);

      if (failCount === 0) {
        if (targets.length === 1) {
          toastStore.success(`${tr('Updated meal package for')} ${targets[0].name}`);
        } else {
          toastStore.success(`${tr('Successfully updated meal packages for')} ${successCount} ${tr('students')}`);
        }
      } else {
        toastStore.warn(`${tr('Updated')} ${successCount} ${tr('students')}; ${failCount} ${tr('updates failed')}.`);
      }

      // Reload users to refresh UI
      users = await usersService.getAll({ role: 'user' });

      // If editing a single user, reload their plan to match
      if (selectedUser) {
        const stillExists = users.some(u => u.id === selectedUser.id);
        if (stillExists) {
          await selectUser(selectedUser);
        } else {
          clearSelection();
        }
      }
    } catch (err) {
      toastStore.error(err.message || tr('Could not update meal packages'));
    } finally {
      saving = false;
    }
  }
</script>

<svelte:head>
  <title>{tr('Meal packages')} — Admin</title>
</svelte:head>

<div class="admin-content fade-in">
  <header class="page-header">
    <h1>{tr('Meal packages')}</h1>
    <p>{tr('Configure and assign meal packages (breakfast, lunch, dinner) to student accounts.')}</p>
  </header>

  {#if loading}
    <Card>
      <p class="data-empty">{tr('Loading student accounts…')}</p>
    </Card>
  {:else}
    <div class="meals-layout">
      <!-- Left Side: Filter and List of Students -->
      <div class="list-section">
        <Card>
          <div class="filters-grid">
            <div class="field">
              <label for="search-query" class="label">{tr('Search Student')}</label>
              <input
                id="search-query"
                type="text"
                class="input"
                placeholder={tr('Search name, email, or reg. number...')}
                bind:value={searchQuery}
              />
            </div>
            <div class="field">
              <label for="search-date" class="label">{tr('Created Date')}</label>
              <input
                id="search-date"
                type="date"
                class="input"
                bind:value={dateQuery}
              />
            </div>
          </div>

          <div class="list-header">
            <h3>{tr('Matching Students')} ({filteredUsers.length})</h3>
            {#if selectedUser}
              <button type="button" class="btn btn-outline btn-sm" onclick={clearSelection}>
                {tr('Clear selection')}
              </button>
            {/if}
          </div>

          {#if filteredUsers.length === 0}
            <p class="data-empty">{tr('No student accounts match the filter criteria.')}</p>
          {:else}
            <div class="table-container">
              <table class="students-table">
                <thead>
                  <tr>
                    <th>{tr('Student')}</th>
                    <th>{tr('Reg. Number')}</th>
                    <th>{tr('Created On')}</th>
                  </tr>
                </thead>
                <tbody>
                  {#each filteredUsers as user}
                    <tr
                      class="student-row {selectedUser?.id === user.id ? 'selected' : ''}"
                      onclick={() => selectUser(user)}
                    >
                      <td>
                        <div class="student-info">
                          <span class="student-name">{user.name}</span>
                          <span class="student-email">{user.email}</span>
                        </div>
                      </td>
                      <td>{getUserRegistrationNumber(user) || 'Not assigned'}</td>
                      <td>{formatUserCreatedAt(user) || 'N/A'}</td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          {/if}
        </Card>
      </div>

      <!-- Right Side: Meal Plan Update Config -->
      <div class="editor-section">
        <Card>
          <div class="editor-header">
            <h3>
              {#if selectedUser}
                {tr('Configure:')} {selectedUser.name}
              {:else}
                {tr('Bulk Update')} ({filteredUsers.length} {tr('Student')})
              {/if}
            </h3>
            {#if !selectedUser && filteredUsers.length > 0}
              <p class="editor-sub">{tr('Configure meal package settings to apply to all filtered students.')}</p>
            {:else if selectedUser}
              <p class="editor-sub">{tr('Editing settings for this specific student.')}</p>
            {:else}
              <p class="editor-sub">{tr('Filter students on the left to perform bulk updates.')}</p>
            {/if}
          </div>

          <div class="checks">
            <label class="check">
              <input type="checkbox" bind:checked={plan.breakfast} disabled={saving} />
              {tr('Breakfast')} (06:00–11:50)
            </label>
            <label class="check">
              <input type="checkbox" bind:checked={plan.lunch} disabled={saving} />
              {tr('Lunch')} (12:00–17:30)
            </label>
            <label class="check">
              <input type="checkbox" bind:checked={plan.dinner} disabled={saving} />
              {tr('Dinner')} (18:00–22:00)
            </label>
          </div>

          <div class="field">
            <label for="days" class="label">{tr('Days remaining')}</label>
            <input
              id="days"
              type="number"
              class="input"
              min="0"
              max={plan.totalDays}
              bind:value={plan.daysRemaining}
              disabled={saving}
            />
          </div>

          <button
            type="button"
            class="btn btn-primary save-btn"
            onclick={savePlan}
            disabled={saving || filteredUsers.length === 0}
          >
            {#if saving}
              <Loader2 size={18} class="spin" />
              {tr('Saving…')}
            {:else}
              <Save size={18} />
              {#if selectedUser}
                {tr('Save Package')}
              {:else}
                {tr('Apply to')} {filteredUsers.length} {tr('Student')}
              {/if}
            {/if}
          </button>
        </Card>
      </div>
    </div>
  {/if}
</div>

<style>
  .meals-layout {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 1.5rem;
    align-items: start;
  }

  @media (max-width: 1024px) {
    .meals-layout {
      grid-template-columns: 1fr;
    }
  }

  .filters-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .list-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    border-top: 1px solid var(--color-border);
    padding-top: 1.5rem;
  }

  .list-header h3 {
    margin: 0;
    font-size: 1.125rem;
  }

  .table-container {
    overflow-x: auto;
  }

  .students-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.875rem;
  }

  .students-table th {
    padding: 0.75rem 1rem;
    background-color: var(--color-bg);
    text-align: left;
    font-weight: 600;
    border-bottom: 2px solid var(--color-border);
  }

  .students-table td {
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--color-border);
  }

  .student-row {
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .student-row:hover {
    background-color: var(--color-bg);
  }

  .student-row.selected {
    background-color: var(--color-accent-muted);
    border-left: 3px solid var(--color-accent);
  }

  .student-info {
    display: flex;
    flex-direction: column;
  }

  .student-name {
    font-weight: 600;
    color: var(--color-heading);
  }

  .student-email {
    font-size: 0.8125rem;
    color: var(--color-text-muted);
  }

  .editor-header {
    margin-bottom: 1.5rem;
  }

  .editor-header h3 {
    margin: 0 0 0.25rem 0;
    font-size: 1.25rem;
  }

  .editor-sub {
    margin: 0;
    font-size: 0.875rem;
    color: var(--color-text-muted);
  }

  .checks {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    padding: 1rem;
    background: var(--color-bg);
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
  }

  .check {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    font-weight: 500;
    cursor: pointer;
    font-size: 0.9375rem;
  }

  .check input {
    width: 1.125rem;
    height: 1.125rem;
    accent-color: var(--color-accent);
  }

  .field {
    margin-bottom: 1.25rem;
  }

  .save-btn {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  :global(.spin) {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>
