<script>
  import { onMount } from 'svelte';
  import { attendanceService } from '$lib/services/attendance.service.js';
  import Card from '$lib/components/Card.svelte';
  import Pagination from '$lib/components/Pagination.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import { Search, Download, Calendar, Clock } from 'lucide-svelte';
  import { paginate } from '$lib/utils/helpers.js';
  import { exportRowsToExcel } from '$lib/utils/spreadsheet.js';
  import { localeStore } from '$lib/stores/locale.js';
  import { normalizeDisplayValue, translate } from '$lib/i18n.js';

  let logs = $state([]);
  let loading = $state(true);
  let searchQuery = $state('');
  let page = $state(1);
  const pageSize = 5;
  const tr = (key) => translate($localeStore, key);

  onMount(async () => {
    try {
      logs = await attendanceService.getHistory();
    } catch (err) {
      console.error(err);
    } finally {
      loading = false;
    }
  });

  const filteredLogs = $derived(
    logs.filter(
      (log) =>
        log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.date.includes(searchQuery)
    )
  );

  const pagedLogs = $derived(paginate(filteredLogs, page, pageSize));

  $effect(() => {
    if (page > pagedLogs.totalPages) {
      page = pagedLogs.totalPages;
    }
    if (page < 1) {
      page = 1;
    }
  });

  async function exportToExcel() {
    const date = new Date().toISOString().split('T')[0];
    await exportRowsToExcel(filteredLogs, 'Attendance', `Attendance_Report_${date}.xlsx`);
  }
</script>

<svelte:head>
  <title>{tr('Attendance')} — Admin</title>
</svelte:head>

<div class="admin-content fade-in">
  <header class="page-header page-header-row">
    <div>
      <h1>{tr('Attendance logs')}</h1>
      <p>{tr('View and export all meal attendance records.')}</p>
    </div>
    <div class="page-actions">
      <button
        type="button"
        class="btn btn-primary"
        onclick={exportToExcel}
        disabled={filteredLogs.length === 0}
      >
        <Download size={18} />
        {tr('Export to Excel')}
      </button>
    </div>
  </header>

  <Card>
    <div class="data-toolbar">
      <div class="search-field">
        <Search size={18} />
        <input
          type="search"
          placeholder={tr('Search name, meal, or date…')}
          bind:value={searchQuery}
          oninput={() => (page = 1)}
        />
      </div>
      <span class="toolbar-meta">{filteredLogs.length} {tr('records')}</span>
    </div>

    {#if loading}
      <p class="data-empty">{tr('Loading records…')}</p>
    {:else if !filteredLogs.length}
      <p class="data-empty">{tr('No records found.')}</p>
    {:else}
      <ul class="data-cards">
        {#each pagedLogs.items as log}
          <li class="data-card">
            <div class="data-card-head">
              <div>
                <p class="data-card-title">{log.userName}</p>
                <p class="data-card-sub">{normalizeDisplayValue(log.type, $localeStore)}</p>
              </div>
              <StatusBadge status={log.status} />
            </div>
            <div class="data-card-row">
              <Calendar size={14} />
              <span>{log.date}</span>
            </div>
            <div class="data-card-row">
              <Clock size={14} />
              <span>{log.time}</span>
            </div>
          </li>
        {/each}
      </ul>

      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>{tr('Attendee')}</th>
              <th>{tr('Date')}</th>
              <th>{tr('Meal')}</th>
              <th>{tr('Time')}</th>
              <th>{tr('Status')}</th>
            </tr>
          </thead>
          <tbody>
            {#each pagedLogs.items as log}
              <tr>
                <td class="cell-title">{log.userName}</td>
                <td>{log.date}</td>
                <td>{normalizeDisplayValue(log.type, $localeStore)}</td>
                <td>{log.time}</td>
                <td><StatusBadge status={log.status} /></td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <Pagination
        bind:page
        totalPages={pagedLogs.totalPages}
        total={pagedLogs.total}
        start={pagedLogs.start}
        end={pagedLogs.end}
      />
    {/if}
  </Card>
</div>

<style>
  .cell-title {
    font-weight: 600;
  }
</style>
