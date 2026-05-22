<script>
  import { onMount } from 'svelte';
  import Card from '$lib/components/Card.svelte';
  import { usersService } from '$lib/services/users.service.js';
  import { attendanceService } from '$lib/services/attendance.service.js';
  import {
    Users,
    Utensils,
    ClipboardCheck,
    UserCheck,
    Search,
    ScanLine,
    Upload,
    Settings,
    ClipboardList,
  } from 'lucide-svelte';

  let members = $state([]);
  let loadingMembers = $state(true);
  let searchQuery = $state('');
  let roleFilter = $state('');
  let statusFilter = $state('');
  let currentPage = $state(1);
  const pageSize = 5;
  let stats = $state({
    totalUsers: 0,
    activeUsers: 0,
    servedToday: 0,
    checkinsWeek: 0
  });

  onMount(async () => {
    try {
      const [users, logs] = await Promise.all([
        usersService.getAll(),
        attendanceService.getHistory()
      ]);
      members = users;
      const today = new Date().toISOString().split('T')[0];
      stats = {
        totalUsers: users.length,
        activeUsers: users.filter((u) => u.status === 'Active').length,
        servedToday: logs.filter((l) => l.date === today).length,
        checkinsWeek: logs.length
      };
    } catch {
      /* keep zeros */
    } finally {
      loadingMembers = false;
    }
  });

  const cards = $derived([
    { name: 'Total members', value: stats.totalUsers, icon: Users },
    { name: 'Active plans', value: stats.activeUsers, icon: UserCheck },
    { name: 'Check-ins today', value: stats.servedToday, icon: ClipboardCheck },
    { name: 'Recent records', value: stats.checkinsWeek, icon: Utensils }
  ]);

  const filteredMembers = $derived(
    members
      .filter((user) => {
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !query ||
          [user.name, user.email, user.plan, user.role].some((value) =>
            String(value || '').toLowerCase().includes(query)
          );
        const matchesRole = !roleFilter || String(user.role).toLowerCase() === roleFilter;
        const matchesStatus = !statusFilter || String(user.status).toLowerCase() === statusFilter;
        return matchesSearch && matchesRole && matchesStatus;
      })
      .sort((a, b) => {
        const statusOrder = (user) => (user.status === 'Active' ? 0 : 1);
        return statusOrder(a) - statusOrder(b) || a.name.localeCompare(b.name);
      })
  );

  const totalPages = $derived(Math.max(1, Math.ceil(filteredMembers.length / pageSize)));

  const paginatedMembers = $derived(
    filteredMembers.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  );

  const pageStart = $derived(filteredMembers.length === 0 ? 0 : (currentPage - 1) * pageSize + 1);
  const pageEnd = $derived(Math.min(currentPage * pageSize, filteredMembers.length));

  $effect(() => {
    if (currentPage > totalPages) {
      currentPage = totalPages;
    }
    if (currentPage < 1) {
      currentPage = 1;
    }
  });

  function previousPage() {
    currentPage = Math.max(1, currentPage - 1);
  }

  function nextPage() {
    currentPage = Math.min(totalPages, currentPage + 1);
  }

</script>

<svelte:head>
  <title>Overview — Admin</title>
</svelte:head>

<div class="admin-content fade-in">
  <header class="page-header">
    <h1>Overview</h1>
    <p>System activity at a glance.</p>
  </header>

  <div class="admin-stats-grid">
    {#each cards as stat}
      {@const Icon = stat.icon}
      <Card>
        <div class="stat-card">
          <div class="icon-wrap">
            <Icon size={22} />
          </div>
          <div class="meta">
            <span class="label">{stat.name}</span>
            <span class="value">{stat.value}</span>
          </div>
        </div>
      </Card>
    {/each}
  </div>

  <div class="overview-grid">
    <Card title="Members overview">
      <div class="data-toolbar overview-toolbar">
        <div class="toolbar-row">
          <div class="search-field">
            <Search size={18} />
            <input type="search" placeholder="Search name, email, role, or plan…" bind:value={searchQuery} />
          </div>
          <div class="toolbar-filters">
            <select class="input input-sm" bind:value={roleFilter}>
              <option value="">All roles</option>
              <option value="admin">Admin</option>
              <option value="scanner">Scanner</option>
              <option value="user">User</option>
            </select>
            <select class="input input-sm" bind:value={statusFilter}>
              <option value="">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <span class="toolbar-meta">{filteredMembers.length} members</span>
        </div>
      </div>

      {#if loadingMembers}
        <p class="data-empty">Loading members…</p>
      {:else if !filteredMembers.length}
        <p class="data-empty">No members match the current filters.</p>
      {:else}
        <ul class="data-cards">
          {#each paginatedMembers as member}
            <li class="data-card overview-member-card">
              <div class="data-card-head">
                <div>
                  <p class="data-card-title">{member.name}</p>
                  <p class="data-card-sub">{member.email}</p>
                </div>
                <span class="plan-chip">{member.plan || 'None'}</span>
              </div>
              <div class="member-meta">
                <span class="member-pill">{member.role}</span>
                <span class="member-pill status-{member.status.toLowerCase()}">{member.status}</span>
              </div>
            </li>
          {/each}
        </ul>

        <div class="data-table-wrap">
          <table class="data-table overview-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th>Status</th>
                <th>Plan</th>
              </tr>
            </thead>
            <tbody>
              {#each paginatedMembers as member}
                <tr>
                  <td>
                    <p class="cell-title">{member.name}</p>
                    <p class="cell-sub">{member.email}</p>
                  </td>
                  <td><span class="member-pill">{member.role}</span></td>
                  <td><span class="member-pill status-{member.status.toLowerCase()}">{member.status}</span></td>
                  <td><span class="plan-chip">{member.plan || 'None'}</span></td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>

        <div class="overview-pagination">
          <p class="pagination-info">
            Showing {pageStart}–{pageEnd} of {filteredMembers.length}
          </p>
          <div class="pagination-links">
            <button
              type="button"
              class="pagination-link"
              disabled={currentPage <= 1}
              onclick={previousPage}
            >
              Previous
            </button>
            <span class="page-indicator">Page {currentPage} of {totalPages}</span>
            <button
              type="button"
              class="pagination-link"
              disabled={currentPage >= totalPages}
              onclick={nextPage}
            >
              Next
            </button>
          </div>
        </div>
      {/if}
    </Card>

  </div>

</div>

<style>
  .overview-grid {
    display: block;
  }

  .stat-card {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .icon-wrap {
    width: 44px;
    height: 44px;
    border-radius: var(--radius-md);
    background: var(--color-accent-muted);
    color: var(--color-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .meta .label {
    display: block;
    font-size: 0.8125rem;
    color: var(--color-text-muted);
    margin-bottom: 0.125rem;
  }

  .meta .value {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-heading);
  }

  .overview-toolbar {
    margin-bottom: 1.25rem;
  }

  .overview-toolbar {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .toolbar-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
    flex: 1;
  }

  .toolbar-search-row {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    width: 100%;
    margin-bottom: 0.75rem;
  }

  .toolbar-filter-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    width: 100%;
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

  .search-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    flex: 1 1 17rem;
    padding: 0 0.875rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    min-width: 0;
  }

  .search-field input {
    flex: 1;
    min-width: 0;
    border: none;
    padding: 0.625rem 0;
    font-size: 0.875rem;
    background: transparent;
  }

  .search-field input:focus {
    outline: none;
  }

  .cell-title {
    font-weight: 600;
    color: var(--color-heading);
  }

  .cell-sub {
    font-size: 0.8125rem;
    color: var(--color-text-muted);
  }

  .overview-table {
    width: 100%;
    min-width: 0;
    table-layout: auto;
  }

  .member-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .member-pill,
  .plan-chip {
    display: inline-flex;
    align-items: center;
    padding: 0.25rem 0.625rem;
    border-radius: var(--radius-full);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: capitalize;
  }

  .member-pill.status-active {
    background: rgba(22, 163, 74, 0.1);
    color: var(--color-success);
    border-color: rgba(22, 163, 74, 0.15);
  }

  .member-pill.status-inactive {
    background: rgba(220, 38, 38, 0.1);
    color: var(--color-error);
    border-color: rgba(220, 38, 38, 0.15);
  }

  .overview-pagination {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--color-border);
  }

  .pagination-info {
    color: var(--color-text-muted);
    font-size: 0.875rem;
  }

  .pagination-links {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .pagination-link {
    border: none;
    background: transparent;
    color: var(--color-accent);
    font-weight: 700;
    font-size: 0.875rem;
    padding: 0.25rem 0;
    cursor: pointer;
  }

  .pagination-link:disabled {
    color: var(--color-text-muted);
    cursor: not-allowed;
  }

  .page-indicator {
    color: var(--color-text-muted);
    font-size: 0.8125rem;
    font-weight: 600;
    white-space: nowrap;
  }
</style>
