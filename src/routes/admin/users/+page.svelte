<script>
  import { onMount } from 'svelte';
  import { usersService } from '$lib/services/users.service.js';
  import { mealsService } from '$lib/services/meals.service.js';
  import { toastStore } from '$lib/stores/toast.js';
  import Card from '$lib/components/Card.svelte';
  import Modal from '$lib/components/Modal.svelte';
  import Pagination from '$lib/components/Pagination.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import { Search, UserPlus, Edit2, KeyRound, Loader2, Utensils, UsersRound } from 'lucide-svelte';
  import { paginate } from '$lib/utils/helpers.js';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  const tr = (key) => translate($localeStore, key);

  let users = $state([]);
  let loading = $state(true);
  let searchQuery = $state('');
  let roleFilter = $state('');
  let statusFilter = $state('');
  let activeGroup = $state('customers');
  let page = $state(1);
  const pageSize = 5;
  let createOpen = $state(false);
  let createType = $state('choice');
  let createUser = $state(defaultCreateUser());
  let creating = $state(false);
  let editOpen = $state(false);
  let editUser = $state(null);
  let saving = $state(false);
  let resetLoading = $state(null);
  let planOpen = $state(false);
  let planUser = $state(null);
  let plan = $state(null);
  let planLoading = $state(false);
  let planSaving = $state(false);

  function defaultCreateUser() {
    return {
      name: '',
      email: '',
      password: '',
      phone: '',
      registration_number: '',
      year_of_study: '',
      event_name: '',
      role: 'user',
      status: 'Active'
    };
  }

  async function loadUsers() {
    loading = true;
    try {
      users = await usersService.getAll({
        role: roleFilter || undefined,
        status: statusFilter || undefined
      });
    } catch (err) {
      toastStore.error(err.message || tr('Failed to load users'));
    } finally {
      loading = false;
    }
  }

  onMount(loadUsers);

  const groupUsers = $derived(
    users.filter((user) => {
      const isCustomer = user.userType === 'customer' || user.role === 'user';
      return activeGroup === 'customers' ? isCustomer : !isCustomer;
    })
  );

  const filteredUsers = $derived(
    groupUsers.filter(
      (u) => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return true;
        return [u.name, u.email, u.registration_number, u.registrationNumber, u.phone]
          .some((value) => String(value ?? '').toLowerCase().includes(query));
      }
    )
  );

  const pagedUsers = $derived(paginate(filteredUsers, page, pageSize));

  $effect(() => {
    if (page > pagedUsers.totalPages) {
      page = pagedUsers.totalPages;
    }
    if (page < 1) {
      page = 1;
    }
  });

  function openEdit(user) {
    editUser = { ...user };
    editOpen = true;
  }

  async function openPlan(user) {
    planUser = user;
    planOpen = true;
    planLoading = true;
    try {
      plan = await mealsService.getPlanForUser(user.id);
    } catch (err) {
      planOpen = false;
      toastStore.error(err.message || tr('Could not load meal plan'));
    } finally {
      planLoading = false;
    }
  }

  async function savePlan() {
    if (!planUser || !plan) return;
    planSaving = true;
    try {
      plan = await mealsService.updatePlanForUser(planUser.id, plan);
      users = users.map((user) =>
        user.id === planUser.id
          ? { ...user, plan: `${plan.daysRemaining}/${plan.totalDays} days`, mealPlan: plan }
          : user
      );
      toastStore.success(tr('Meal plan updated'));
    } catch (err) {
      toastStore.error(err.message || tr('Could not update meal plan'));
    } finally {
      planSaving = false;
    }
  }

  async function saveEdit() {
    if (!editUser) return;
    saving = true;
    try {
      const updated = await usersService.update(editUser.id, {
        name: editUser.name,
        email: editUser.email,
        status: editUser.status,
        role: editUser.role
      });
      users = users.map((u) => (u.id === updated.id ? { ...u, ...updated } : u));
      toastStore.success(tr('User updated'));
      editOpen = false;
    } catch (err) {
      toastStore.error(err.message || tr('Could not update user'));
    } finally {
      saving = false;
    }
  }

  async function sendPasswordReset(user) {
    resetLoading = user.id;
    try {
      const result = await usersService.adminSendPasswordReset(user.id);
      toastStore.success(`${tr('Reset email sent to')} ${result.email || user.email}`);
    } catch (err) {
      toastStore.error(err.message || tr('Could not send reset email'));
    } finally {
      resetLoading = null;
    }
  }

  function openCreate() {
    createType = 'choice';
    createUser = defaultCreateUser();
    createOpen = true;
  }

  function selectCreateType(type) {
    createType = type;
    createUser = {
      ...defaultCreateUser(),
      role: type === 'system' ? 'scanner' : 'user'
    };
  }

  async function saveCreate() {
    creating = true;
    try {
      const created = await usersService.createUser(createUser);
      users = [created, ...users];
      toastStore.success(tr('User created'));
      createOpen = false;
      createType = 'choice';
      createUser = defaultCreateUser();
    } catch (err) {
      toastStore.error(err.message || tr('Could not create user'));
    } finally {
      creating = false;
    }
  }

  async function applyFilters() {
    page = 1;
    await loadUsers();
  }
</script>

<svelte:head>
  <title>{tr('Users')} — {tr('Admin')}</title>
</svelte:head>

<div class="admin-content fade-in">
  <header class="page-header page-header-row">
    <div>
      <h1>{tr('User management')}</h1>
      <p>{tr('Manage members, status, and password resets.')}</p>
    </div>
    <div class="page-actions">
      <button type="button" class="btn btn-primary" onclick={openCreate}>
        <UserPlus size={18} />
        {tr('Add user')}
      </button>
    </div>
  </header>

  <Card>
    <div class="user-groups" role="tablist" aria-label="User type">
      <button
        type="button"
        class:active={activeGroup === 'customers'}
        role="tab"
        aria-selected={activeGroup === 'customers'}
        onclick={() => { activeGroup = 'customers'; page = 1; }}
      >
        <Utensils size={16} />
        {tr('Customers')}
        <span>{users.filter((user) => user.userType === 'customer' || user.role === 'user').length}</span>
      </button>
      <button
        type="button"
        class:active={activeGroup === 'staff'}
        role="tab"
        aria-selected={activeGroup === 'staff'}
        onclick={() => { activeGroup = 'staff'; page = 1; }}
      >
        <UsersRound size={16} />
        {tr('Staff')}
        <span>{users.filter((user) => user.userType !== 'customer' && user.role !== 'user').length}</span>
      </button>
    </div>

    <div class="data-toolbar">
      <div class="toolbar-search-row">
        <div class="search-field">
          <Search size={18} />
          <input
            type="search"
            placeholder={tr('Search name or email…')}
            bind:value={searchQuery}
            oninput={() => (page = 1)}
          />
        </div>
      </div>
      <div class="toolbar-filter-row">
        <div class="toolbar-filters">
          <select
            class="input input-sm"
            bind:value={roleFilter}
            onchange={() => {
              page = 1;
              applyFilters();
            }}
          >
            <option value="">{tr('All roles')}</option>
            <option value="admin">{tr('Admin')}</option>
            <option value="scanner">{tr('Scanner')}</option>
            <option value="user">{tr('Customer')}</option>
          </select>
          <select
            class="input input-sm"
            bind:value={statusFilter}
            onchange={() => {
              page = 1;
              applyFilters();
            }}
          >
            <option value="">{tr('All statuses')}</option>
            <option value="Active">{tr('Active')}</option>
            <option value="Inactive">{tr('Inactive')}</option>
          </select>
        </div>
        <span class="toolbar-meta">{filteredUsers.length} {tr('users')}</span>
      </div>
    </div>

    {#if loading}
      <p class="data-empty">{tr('Loading users…')}</p>
    {:else if !filteredUsers.length}
      <p class="data-empty">{tr('No users match your search.')}</p>
    {:else}
      <!-- Mobile: stacked cards -->
      <ul class="data-cards">
        {#each pagedUsers.items as user}
          <li class="data-card">
            <div class="data-card-head">
              <div>
                <p class="data-card-title">{user.name}</p>
                <p class="data-card-sub">{user.email}</p>
              </div>
              <StatusBadge status={user.status} />
            </div>
            <div class="data-card-row">
              {#if activeGroup === 'customers'}
                <span>{tr('Plan')}: <strong>{user.plan || tr('No plan')}</strong></span>
              {:else}
                <span>{tr('Access')}: <strong>{tr('Staff account')}</strong></span>
              {/if}
            </div>
            <div class="data-card-actions">
              <button type="button" class="btn btn-outline btn-sm" onclick={() => openEdit(user)}>
                <Edit2 size={16} />
                {tr('User details')}
              </button>
              {#if activeGroup === 'customers'}
                <button type="button" class="btn btn-primary btn-sm" onclick={() => openPlan(user)}>
                  <Utensils size={16} />
                  {tr('Meal plan')}
                </button>
              {/if}
              <button
                type="button"
                class="btn btn-primary btn-sm"
                onclick={() => sendPasswordReset(user)}
                disabled={resetLoading === user.id}
              >
                {#if resetLoading === user.id}
                  <Loader2 size={16} class="spin" />
                {:else}
                  <KeyRound size={16} />
                {/if}
                {tr('Reset password')}
              </button>
            </div>
          </li>
        {/each}
      </ul>

      <!-- Desktop: table -->
      <div class="data-table-wrap">
        <table class="data-table users-table">
          <thead>
            <tr>
              <th>{tr('Member')}</th>
              <th>{tr('Status')}</th>
              <th>{activeGroup === 'customers' ? tr('Meal plan') : tr('Account type')}</th>
              <th>{tr('Actions')}</th>
            </tr>
          </thead>
          <tbody>
            {#each pagedUsers.items as user}
              <tr>
                <td>
                  <p class="cell-title">{user.name}</p>
                  <p class="cell-sub">{user.email}</p>
                </td>
                <td><StatusBadge status={user.status} /></td>
                <td>
                  {#if activeGroup === 'customers'}
                    <span class="plan-tag">{user.plan || tr('No plan')}</span>
                  {:else}
                    <span class="staff-tag">{tr('Staff account')}</span>
                  {/if}
                </td>
                <td>
                  <div class="table-actions">
                    <button type="button" class="btn btn-ghost btn-sm" onclick={() => openEdit(user)} aria-label={tr('Edit')}>
                      <Edit2 size={16} />
                    </button>
                    {#if activeGroup === 'customers'}
                      <button type="button" class="btn btn-outline btn-sm" onclick={() => openPlan(user)}>
                        <Utensils size={16} />
                        {tr('Plan')}
                      </button>
                    {/if}
                    <button
                      type="button"
                      class="btn btn-outline btn-sm"
                      onclick={() => sendPasswordReset(user)}
                      disabled={resetLoading === user.id}
                    >
                      {#if resetLoading === user.id}
                        <Loader2 size={16} class="spin" />
                      {:else}
                        <KeyRound size={16} />
                      {/if}
                      {tr('Reset')}
                    </button>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <Pagination
        bind:page
        totalPages={pagedUsers.totalPages}
        total={pagedUsers.total}
        start={pagedUsers.start}
        end={pagedUsers.end}
      />
    {/if}
  </Card>
</div>

<Modal bind:open={planOpen} title={tr('Customer meal plan')} onclose={() => (planUser = null)}>
  {#if planUser}
    <div class="plan-modal-heading">
      <div>
        <p class="form-kicker">{planUser.name}</p>
        <p class="form-help">{tr("Manage this customer's meal access and remaining days.")}</p>
      </div>
      <span class="customer-label">{tr('Customer')}</span>
    </div>
    {#if planLoading}
      <p class="data-empty">{tr('Loading meal plan…')}</p>
    {:else if plan}
      <form class="edit-form" onsubmit={(e) => { e.preventDefault(); savePlan(); }}>
        <div class="meal-access-grid">
          <label class="meal-access-option">
            <input type="checkbox" bind:checked={plan.breakfast} disabled={planSaving} />
            <span>{tr('Breakfast')}</span>
          </label>
          <label class="meal-access-option">
            <input type="checkbox" bind:checked={plan.lunch} disabled={planSaving} />
            <span>{tr('Lunch')}</span>
          </label>
          <label class="meal-access-option">
            <input type="checkbox" bind:checked={plan.dinner} disabled={planSaving} />
            <span>{tr('Dinner')}</span>
          </label>
        </div>
        <div class="plan-fields">
          <div class="field">
            <label class="label" for="plan-days">{tr('Days remaining')}</label>
            <input id="plan-days" type="number" min="0" class="input" bind:value={plan.daysRemaining} disabled={planSaving} />
          </div>
          <div class="field">
            <label class="label" for="plan-total">{tr('Total days')}</label>
            <input id="plan-total" type="number" min="0" class="input" bind:value={plan.totalDays} disabled={planSaving} />
          </div>
        </div>
        <div class="field">
          <label class="label" for="plan-valid-until">{tr('Valid until')}</label>
          <input id="plan-valid-until" type="date" class="input" bind:value={plan.validUntil} disabled={planSaving} />
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" onclick={() => (planOpen = false)}>{tr('Cancel')}</button>
          <button type="submit" class="btn btn-primary" disabled={planSaving}>
            {#if planSaving}<Loader2 size={16} class="spin" />{:else}{tr('Save plan')}{/if}
          </button>
        </div>
      </form>
    {/if}
  {/if}
</Modal>

<Modal bind:open={editOpen} title={tr('Edit member')} onclose={() => (editUser = null)}>
  {#if editUser}
    <form class="edit-form" onsubmit={(e) => { e.preventDefault(); saveEdit(); }}>
      <div class="field">
        <label class="label" for="name">Name</label>
        <input id="name" class="input" bind:value={editUser.name} required />
      </div>
      <div class="field">
        <label class="label" for="email">Email</label>
        <input id="email" type="email" class="input" bind:value={editUser.email} required />
      </div>
      <div class="field">
        <label class="label" for="status">{tr('Status')}</label>
        <select id="status" class="input" bind:value={editUser.status}>
          <option value="Active">{tr('Active')}</option>
          <option value="Inactive">{tr('Inactive')}</option>
        </select>
      </div>
      <div class="field">
        <label class="label" for="role">{tr('Role')}</label>
        <select id="role" class="input" bind:value={editUser.role}>
          <option value="user">{tr('User')}</option>
          <option value="scanner">{tr('Scanner')}</option>
          <option value="admin">{tr('Admin')}</option>
        </select>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-outline" onclick={() => (editOpen = false)}>{tr('Cancel')}</button>
        <button type="submit" class="btn btn-primary" disabled={saving}>
          {#if saving}<Loader2 size={16} class="spin" />{:else}{tr('Save')}{/if}
        </button>
      </div>
    </form>
  {/if}
</Modal>

<Modal bind:open={createOpen} title={tr('Add user')} onclose={() => (createUser = defaultCreateUser())}>
  {#if createType === 'choice'}
    <div class="create-choice">
      <p class="form-help">{tr('Choose the type of user you want to add.')}</p>
      <button type="button" class="create-choice-btn" onclick={() => selectCreateType('student')}>
        <strong>{tr('Add Student')}</strong>
        <span>{tr('Registration, study year, and event details')}</span>
      </button>
      <button type="button" class="create-choice-btn" onclick={() => selectCreateType('participant')}>
        <strong>{tr('Add Event Participant')}</strong>
        <span>{tr('Contact and event details')}</span>
      </button>
      <button type="button" class="create-choice-btn" onclick={() => selectCreateType('system')}>
        <strong>{tr('Add System User')}</strong>
        <span>{tr('Create an Admin or Scanner account')}</span>
      </button>
    </div>
  {:else}
  <form class="edit-form" autocomplete="off" onsubmit={(e) => { e.preventDefault(); saveCreate(); }}>
    <div class="form-heading">
      <div>
        <p class="form-kicker">{createType === 'system' ? tr('System user') : createType === 'participant' ? tr('Event participant') : tr('Student')}</p>
        <p class="form-help">{tr('Enter the details for this user.')}</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm" onclick={() => (createType = 'choice')}>{tr('Change type')}</button>
    </div>
    <div class="field">
      <label class="label" for="create-name">{tr('Name')}</label>
      <input id="create-name" class="input" bind:value={createUser.name} required />
    </div>
    {#if createType === 'student'}
      <div class="field">
        <label class="label" for="create-reg">{tr('Registration number')}</label>
        <input id="create-reg" class="input" bind:value={createUser.registration_number} required />
      </div>
      <div class="field">
        <label class="label" for="create-year">{tr('Year of study')}</label>
        <input id="create-year" class="input" bind:value={createUser.year_of_study} required />
      </div>
    {/if}
    {#if createType !== 'system'}
      <div class="field">
        <label class="label" for="create-phone">{tr('Telephone number')}</label>
        <input id="create-phone" type="tel" class="input" bind:value={createUser.phone} required />
      </div>
      <div class="field">
        <label class="label" for="create-email">{tr('Email address')}</label>
        <input id="create-email" type="email" class="input" bind:value={createUser.email} required />
      </div>
    {/if}
    {#if createType === 'system'}
      <div class="field">
        <label class="label" for="create-email">Email address</label>
        <input
          id="create-email"
          name="new-user-email"
          type="email"
          class="input"
          autocomplete="off"
          bind:value={createUser.email}
          required
        />
      </div>
      <div class="field">
        <label class="label" for="create-password">{tr('Password')}</label>
        <input
          id="create-password"
          name="new-user-password"
          type="password"
          class="input"
          autocomplete="new-password"
          bind:value={createUser.password}
          required
          minlength={8}
        />
      </div>
      <div class="field">
        <label class="label" for="create-phone">Telephone number</label>
        <input id="create-phone" type="tel" class="input" bind:value={createUser.phone} />
      </div>
      <div class="field">
        <label class="label" for="create-role">{tr('Role')}</label>
        <select id="create-role" class="input" bind:value={createUser.role}>
          <option value="scanner">Scanner</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    {/if}
    {#if createType !== 'system'}
      <div class="field">
        <label class="label" for="create-event">{tr('Name of event')}</label>
        <input id="create-event" class="input" bind:value={createUser.event_name} required />
      </div>
    {/if}
    <div class="modal-actions">
      <button type="button" class="btn btn-outline" onclick={() => (createOpen = false)}>{tr('Cancel')}</button>
      <button type="submit" class="btn btn-primary" disabled={creating}>
        {#if creating}<Loader2 size={16} class="spin" />{:else}{tr('Create')}{/if}
      </button>
    </div>
  </form>
  {/if}
</Modal>

<style>
  .cell-title {
    font-weight: 600;
    color: var(--color-heading);
  }

  .cell-sub {
    font-size: 0.8125rem;
    color: var(--color-text-muted);
  }

  .toolbar-search-row,
  .toolbar-filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
  }

  .toolbar-search-row {
    margin-bottom: 0.75rem;
  }

  .toolbar-filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
    justify-content: space-between;
  }

  .toolbar-filters {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    gap: 0.625rem;
    width: auto;
    min-width: 0;
  }

  .toolbar-filters .input {
    width: auto;
    min-width: 8.5rem;
  }

  .plan-tag {
    font-weight: 600;
    font-size: 0.875rem;
  }

  .staff-tag,
  .customer-label {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    padding: 0.25rem 0.5rem;
    border-radius: 999px;
    background: var(--color-bg);
    color: var(--color-text-muted);
    font-size: 0.75rem;
    font-weight: 700;
  }

  .user-groups {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
    border-bottom: 1px solid var(--color-border);
  }

  .user-groups button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.625rem 0.75rem;
    border: 0;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--color-text-muted);
    font: inherit;
    font-size: 0.875rem;
    font-weight: 700;
    cursor: pointer;
  }

  .user-groups button span {
    color: var(--color-text-muted);
    font-size: 0.75rem;
  }

  .user-groups button.active {
    border-bottom-color: var(--color-accent);
    color: var(--color-accent);
  }

  .plan-modal-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.25rem;
  }

  .meal-access-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.625rem;
  }

  .meal-access-option {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    color: var(--color-heading);
    font-size: 0.8125rem;
    font-weight: 600;
  }

  .meal-access-option input {
    accent-color: var(--color-primary);
  }

  .plan-fields {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  .users-table {
    width: 100%;
    min-width: 0;
    table-layout: auto;
  }

  .users-table th:nth-child(1),
  .users-table td:nth-child(1) {
    width: 46%;
  }

  .users-table th:nth-child(2),
  .users-table td:nth-child(2) {
    width: 18%;
  }

  .users-table th:nth-child(3),
  .users-table td:nth-child(3) {
    width: 16%;
  }

  .users-table th:nth-child(4),
  .users-table td:nth-child(4) {
    width: 20%;
  }

  .table-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
  }

  .edit-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .create-choice {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .create-choice-btn {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
    padding: 1rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    color: var(--color-heading);
    text-align: left;
    cursor: pointer;
  }

  .create-choice-btn:hover {
    border-color: var(--color-primary);
    background: var(--color-bg);
  }

  .create-choice-btn span,
  .form-help {
    color: var(--color-text-muted);
    font-size: 0.875rem;
  }

  .form-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .form-kicker {
    font-weight: 600;
    color: var(--color-heading);
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

  @media (max-width: 640px) {
    .meal-access-grid,
    .plan-fields {
      grid-template-columns: 1fr;
    }
  }
</style>
