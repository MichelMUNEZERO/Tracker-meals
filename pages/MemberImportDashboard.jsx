import { useMemo, useState } from 'react'
import { readSheet } from 'read-excel-file/browser'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import StatusBadge from '../src/components/common/StatusBadge'
import usePagination from '../src/hooks/usePagination'
import { downloadExcel } from '../src/services/excelExport'
import { accessEndDate, formatDate, localDateKey, mealPackages, packageLabel, temporaryPasswordDays } from '../src/services/mealAccess'
import { createAccounts, importFields, parseMemberRows } from '../src/services/memberImport'
import { getMembers, saveMembers } from '../src/services/members'

const inputClassName = 'h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10'
const durationPresets = [7, 14, 30, 60]

function MemberImportDashboard() {
  const [packageId, setPackageId] = useState('breakfastLunch')
  const [accessStart, setAccessStart] = useState(() => localDateKey(new Date()))
  const [accessDays, setAccessDays] = useState('14')
  const [fileName, setFileName] = useState('')
  const [parsed, setParsed] = useState(null)
  const [rowFilter, setRowFilter] = useState('All')
  const [isReading, setIsReading] = useState(false)
  const [importError, setImportError] = useState('')
  const [result, setResult] = useState(null)

  const days = Number(accessDays)
  const validDays = Number.isSafeInteger(days) && days >= 1 && days <= 366
  const accessEnd = validDays ? accessEndDate(accessStart, days) : ''
  const rows = useMemo(() => parsed?.rows ?? [], [parsed])
  const readyRows = useMemo(() => rows.filter((row) => row.status === 'Ready'), [rows])
  const rejectedRows = useMemo(() => rows.filter((row) => row.status === 'Rejected'), [rows])
  const visibleRows = rowFilter === 'Ready' ? readyRows : rowFilter === 'Rejected' ? rejectedRows : rows
  const rowPagination = usePagination(visibleRows, 10, `${fileName}\n${rowFilter}`)
  const accountPagination = usePagination(result?.accounts ?? [], 10)
  const canCreate = readyRows.length > 0 && validDays && Boolean(accessStart) && !isReading

  async function handleFileChange(event) {
    const input = event.currentTarget
    const file = input.files?.[0]
    input.value = ''
    if (!file) return

    setFileName(file.name)
    setParsed(null)
    setResult(null)
    setRowFilter('All')
    setImportError('')

    if (!file.name.toLowerCase().endsWith('.xlsx')) {
      setImportError('Choose an Excel .xlsx file.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setImportError('The file is larger than 5 MB. Choose a smaller spreadsheet.')
      return
    }

    setIsReading(true)
    try {
      const outcome = parseMemberRows(await readSheet(file), getMembers())
      if (outcome.error) setImportError(outcome.error)
      else setParsed(outcome)
    } catch {
      setImportError('The spreadsheet could not be read. Check that it is a valid .xlsx file and try again.')
    } finally {
      setIsReading(false)
    }
  }

  function handleCreateAccounts() {
    if (!canCreate) return
    const existing = getMembers()
    const accounts = createAccounts(readyRows, existing, { packageId, accessStart, accessDays: days })
    try {
      saveMembers([...existing, ...accounts])
    } catch {
      setImportError('The accounts could not be saved in this browser. Check the browser storage and try again.')
      return
    }
    setResult({ accounts, rejected: rejectedRows, packageId, accessStart, accessEnd })
    setParsed(null)
  }

  function downloadRejectedRows() {
    const header = ['Row', 'Full name', 'Email', 'Phone number', 'Registration number', 'ID', 'Reason']
    const data = result.rejected.map((row) => [row.row, row.name, row.email, row.phone, row.regNumber, row.externalId, row.errors.join('; ')])
    downloadExcel('rejected-members.xlsx', [{ sheet: 'Rejected rows', data: [header, ...data], columns: [{ width: 6 }, { width: 26 }, { width: 30 }, { width: 18 }, { width: 20 }, { width: 12 }, { width: 50 }] }])
  }

  function startAgain() {
    setResult(null)
    setFileName('')
    setImportError('')
  }

  return (
    <AdminLayout title="Import members" note={{ title: 'FRONTEND PREVIEW', text: 'Accounts are saved in this browser. Login emails are sent once the backend is connected.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">MEMBER REGISTRATION</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Import members</h1>
          <p className="m-0 text-[12px] text-muted">Choose a meal package and access period, upload an Excel list, and create an account for every valid row.</p>
        </div>

        {!result && (
          <div className="mt-6 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <section className="self-start rounded-lg border border-border bg-white p-4 md:p-5">
              <div className="border-b border-border pb-4">
                <span className="text-xs font-bold tracking-[1.2px] text-forest">STEP 1</span>
                <h2 className="mb-0 mt-1.5 text-[14px] font-semibold">Meal package and access period</h2>
                <p className="mb-0 mt-1 text-xs text-muted">Every account created from this file gets the same package and dates. You can change a member later.</p>
              </div>
              <fieldset className="mt-4 border-0 p-0">
                <legend className="mb-2 text-xs font-semibold text-primary">Meal package</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {Object.entries(mealPackages).map(([id, item]) => (
                    <label className={`flex cursor-pointer items-start gap-2.5 rounded-md border p-3 text-xs transition ${packageId === id ? 'border-forest bg-background' : 'border-border hover:bg-background'}`} key={id}>
                      <input checked={packageId === id} className="mt-0.5 accent-forest" name="meal-package" onChange={() => setPackageId(id)} type="radio" value={id} />
                      <span><strong className="block font-semibold text-ink">{item.label}</strong><span className="mt-0.5 block text-muted">{item.meals.length} {item.meals.length === 1 ? 'meal' : 'meals'} a day</span></span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-primary">Access starts
                  <input className={`${inputClassName} mt-2`} onChange={(event) => setAccessStart(event.target.value)} required type="date" value={accessStart} />
                </label>
                <label className="block text-xs font-semibold text-primary">Number of days
                  <input className={`${inputClassName} mt-2`} max="366" min="1" onChange={(event) => setAccessDays(event.target.value)} required step="1" type="number" value={accessDays} />
                </label>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {durationPresets.map((preset) => (
                  <button aria-pressed={days === preset} className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${days === preset ? 'border-forest bg-forest text-white' : 'border-border text-muted hover:text-forest'}`} key={preset} onClick={() => setAccessDays(String(preset))} type="button">{preset} days</button>
                ))}
              </div>
              <p className="mb-0 mt-4 rounded-md bg-background px-3 py-2.5 text-xs leading-[1.7] text-muted">
                {validDays && accessStart
                  ? <><strong className="font-semibold text-ink">{packageLabel(packageId)}</strong> for <strong className="font-semibold text-ink">{days} {days === 1 ? 'day' : 'days'}</strong>: from {formatDate(accessStart)} to <strong className="font-semibold text-ink">{formatDate(accessEnd)}</strong> (calculated).</>
                  : <span className="text-danger">Enter a start date and between 1 and 366 days.</span>}
              </p>
            </section>

            <section className="flex flex-col rounded-lg border border-border bg-white p-4 md:p-5">
              <div className="border-b border-border pb-4">
                <span className="text-xs font-bold tracking-[1.2px] text-forest">STEP 2</span>
                <h2 className="mb-0 mt-1.5 text-[14px] font-semibold">Upload Excel file</h2>
                <p className="mb-0 mt-1 text-xs text-muted">The first worksheet is read. Columns can be in any order.</p>
              </div>
              <label className="mt-4 flex min-h-[145px] flex-1 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background px-5 py-6 text-center transition hover:border-forest/40">
                <span className="grid size-11 place-items-center rounded-xl bg-white text-forest"><Icon name="import" size={21} /></span>
                <strong className="mt-3 text-[13px] font-semibold text-ink">{fileName || 'Choose a spreadsheet to upload'}</strong>
                <span className="mt-1.5 text-xs text-muted">{isReading ? 'Reading the spreadsheet…' : 'Excel .xlsx · up to 5 MB'}</span>
                <input accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" className="sr-only" disabled={isReading} onChange={handleFileChange} type="file" />
              </label>
              <div className="mt-3 rounded-md bg-background px-3 py-2.5 text-xs leading-[1.7] text-muted">
                <strong className="font-semibold text-primary">Required:</strong> Full name and Email. <strong className="font-semibold text-primary">Also read:</strong> Phone number, Registration number and ID. Different names are recognised, for example “Email Address” or “E-mail”, “Tel” or “Mobile”, “Reg No”.
              </div>
              {parsed && (
                <ul aria-label="Columns found" className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
                  {Object.entries(importFields).map(([field, { label }]) => {
                    const foundColumn = parsed.columns[field] !== undefined
                    return <li key={field}><StatusBadge label={`${label}${foundColumn ? '' : ' · not in file'}`} tone={foundColumn ? 'success' : 'neutral'} /></li>
                  })}
                </ul>
              )}
              {importError && <p className="mb-0 mt-3 rounded-md border border-danger-border bg-danger-soft px-3 py-2.5 text-xs text-danger" role="alert">{importError}</p>}
            </section>
          </div>
        )}

        {parsed && (
          <section className="mt-5 rounded-lg border border-border bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
              <div>
                <h2 className="m-0 text-[14px] font-semibold">Check the rows</h2>
                <p className="mb-0 mt-1 text-xs text-muted">{rows.length} rows read · <span className="text-success">{readyRows.length} ready</span> · <span className="text-danger">{rejectedRows.length} rejected</span>. Empty rows were skipped. Rejected rows are not imported.</p>
              </div>
              <button className="inline-flex h-9 items-center gap-2 rounded-md bg-forest px-3.5 text-xs font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!canCreate} onClick={handleCreateAccounts} type="button">
                Create {readyRows.length} {readyRows.length === 1 ? 'account' : 'accounts'}
              </button>
            </div>
            <div aria-label="Show rows" className="flex gap-1.5 px-4 py-3 md:px-5" role="group">
              {['All', 'Ready', 'Rejected'].map((option) => (
                <button aria-pressed={rowFilter === option} className={`rounded-full border px-3 py-1 text-xs font-medium transition ${rowFilter === option ? 'border-forest bg-forest text-white' : 'border-border text-muted hover:text-forest'}`} key={option} onClick={() => setRowFilter(option)} type="button">{option}</button>
              ))}
            </div>
            <div aria-label="Spreadsheet rows" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
              <table className="responsive-table w-full min-w-[820px] border-collapse text-left">
                <thead><tr className="bg-background text-xs font-semibold text-muted"><th className="px-5 py-3 font-medium">ROW</th><th className="px-4 py-3 font-medium">FULL NAME</th><th className="px-4 py-3 font-medium">EMAIL</th><th className="px-4 py-3 font-medium">PHONE</th><th className="px-4 py-3 font-medium">REG. NUMBER</th><th className="px-4 py-3 font-medium">RESULT</th></tr></thead>
                <tbody>
                  {rowPagination.pageItems.map((row) => (
                    <tr className="border-t border-border text-xs" key={row.row}>
                      <td className="px-5 py-3.5 text-muted" data-label="Row">{row.row}</td>
                      <td className="px-4 py-3.5 font-medium text-ink" data-label="Full name">{row.name || '—'}</td>
                      <td className="px-4 py-3.5 text-muted" data-label="Email">{row.email || '—'}</td>
                      <td className="px-4 py-3.5 text-muted" data-label="Phone">{row.phone || '—'}</td>
                      <td className="px-4 py-3.5 text-muted" data-label="Reg. number">{row.regNumber || '—'}</td>
                      <td className="px-4 py-3.5" data-label="Result">{row.status === 'Ready' ? <StatusBadge label="Ready" tone="success" /> : <span className="text-danger">{row.errors.join(' · ')}</span>}</td>
                    </tr>
                  ))}
                  {visibleRows.length === 0 && <tr><td className="px-5 py-8 text-center text-[13px] text-muted" colSpan="6">No {rowFilter.toLowerCase()} rows.</td></tr>}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={rowPagination.currentPage} onPageChange={rowPagination.setCurrentPage} pageSize={rowPagination.pageSize} totalItems={rowPagination.totalItems} />
          </section>
        )}

        {result && (
          <>
            <section aria-label="Import summary" className="mt-6 grid gap-3 sm:grid-cols-3" role="status">
              <article className="rounded-lg border border-border bg-white p-4"><span className="text-xs font-medium text-muted">Accounts created</span><strong className="mt-2 block text-[26px] font-semibold text-success">{result.accounts.length}</strong></article>
              <article className="rounded-lg border border-border bg-white p-4"><span className="text-xs font-medium text-muted">Rows rejected</span><strong className="mt-2 block text-[26px] font-semibold text-danger">{result.rejected.length}</strong></article>
              <article className="rounded-lg border border-border bg-white p-4"><span className="text-xs font-medium text-muted">Access</span><strong className="mt-2 block text-[15px] font-semibold text-ink">{packageLabel(result.packageId)}</strong><span className="mt-1 block text-xs text-muted">{formatDate(result.accessStart)} – {formatDate(result.accessEnd)}</span></article>
            </section>

            <div className="mt-4 rounded-lg border border-warning-soft bg-warning-soft px-4 py-3 text-xs leading-[1.7] text-warning" role="note">
              Each new member gets an email with the login link, their email address as username, and a temporary password valid for {temporaryPasswordDays} days. <strong>Frontend preview:</strong> the emails are sent once the backend is connected, so these accounts show “Waiting for server”.
            </div>

            <section className="mt-5 rounded-lg border border-border bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
                <div><h2 className="m-0 text-[14px] font-semibold">New accounts</h2><p className="mb-0 mt-1 text-xs text-muted">Each account has its own member ID and QR pass. Members must set a new password at their first sign-in.</p></div>
                <div className="flex flex-wrap gap-2">
                  {result.rejected.length > 0 && <button className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-semibold text-primary transition hover:bg-background" onClick={downloadRejectedRows} type="button"><Icon name="download" size={14} />Rejected rows (.xlsx)</button>}
                  <a className="inline-flex h-9 items-center rounded-md border border-border px-3 text-xs font-semibold text-forest no-underline transition hover:bg-background" href="/members">Open members</a>
                  <button className="inline-flex h-9 items-center rounded-md bg-forest px-3 text-xs font-semibold text-white transition hover:bg-forest-dark" onClick={startAgain} type="button">Import another file</button>
                </div>
              </div>
              <div aria-label="New accounts" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
                <table className="responsive-table w-full min-w-[760px] border-collapse text-left">
                  <thead><tr className="bg-background text-xs font-semibold text-muted"><th className="px-5 py-3 font-medium">MEMBER ID</th><th className="px-4 py-3 font-medium">NAME</th><th className="px-4 py-3 font-medium">USERNAME</th><th className="px-4 py-3 font-medium">TEMP. PASSWORD EXPIRES</th><th className="px-4 py-3 font-medium">LOGIN EMAIL</th></tr></thead>
                  <tbody>
                    {accountPagination.pageItems.map((account) => (
                      <tr className="border-t border-border text-xs" key={account.id}>
                        <td className="px-5 py-3 font-semibold text-forest" data-label="Member ID">{account.id}</td>
                        <td className="px-4 py-3 text-ink" data-label="Name">{account.name}</td>
                        <td className="px-4 py-3 text-muted" data-label="Username">{account.email}</td>
                        <td className="px-4 py-3 text-muted" data-label="Temp. password expires">{formatDate(account.temporaryPasswordExpires.slice(0, 10))}</td>
                        <td className="px-4 py-3" data-label="Login email"><StatusBadge label={account.invitation} tone="warning" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination currentPage={accountPagination.currentPage} onPageChange={accountPagination.setCurrentPage} pageSize={accountPagination.pageSize} totalItems={accountPagination.totalItems} />
            </section>

            {result.rejected.length > 0 && (
              <section className="mt-5 rounded-lg border border-border bg-white">
                <div className="border-b border-border px-4 py-4 md:px-5"><h2 className="m-0 text-[14px] font-semibold">Rejected rows</h2><p className="mb-0 mt-1 text-xs text-muted">Fix these in the spreadsheet and import them again.</p></div>
                <ul className="m-0 list-none divide-y divide-border p-0">
                  {result.rejected.map((row) => (
                    <li className="flex flex-wrap justify-between gap-2 px-5 py-3 text-xs" key={row.row}>
                      <span><strong className="font-semibold text-ink">Row {row.row}</strong> <span className="text-muted">· {row.name || 'No name'} · {row.email || 'No email'}</span></span>
                      <span className="text-danger">{row.errors.join(' · ')}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}

        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Member import</footer>
      </main>
    </AdminLayout>
  )
}

export default MemberImportDashboard
