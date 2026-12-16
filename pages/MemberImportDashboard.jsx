import { useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import { readSheet } from 'read-excel-file/browser'
import Pagination from '../src/components/common/Pagination'
import usePagination from '../src/hooks/usePagination'

const nameHeaders = new Set(['name', 'fullname', 'membername'])
const emailHeaders = new Set(['email', 'emailaddress', 'memberemail'])
const mealTypes = ['Breakfast', 'Lunch', 'Dinner']

function normalizeHeader(value) {
  return String(value ?? '').trim().toLowerCase().replace(/[^a-z0-9]/g, '')
}

function getDurationEndDate(startDate, duration) {
  if (!startDate || duration === 'custom') return ''
  const date = new Date(`${startDate}T00:00:00`)
  date.setDate(date.getDate() + Number(duration) - 1)
  const offset = date.getTimezoneOffset()
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10)
}

function formatDate(dateString) {
  if (!dateString) return 'Select an end date'
  return new Date(`${dateString}T00:00:00`).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

function MemberImportDashboard() {
  const [programName, setProgramName] = useState('')
  const [selectedMealTypes, setSelectedMealTypes] = useState(mealTypes)
  const [startDate, setStartDate] = useState(() => {
    const now = new Date()
    const offset = now.getTimezoneOffset()
    return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10)
  })
  const [duration, setDuration] = useState('30')
  const [customEndDate, setCustomEndDate] = useState('')
  const [fileName, setFileName] = useState('')
  const [members, setMembers] = useState([])
  const [isReading, setIsReading] = useState(false)
  const [importError, setImportError] = useState('')
  const [createdAccounts, setCreatedAccounts] = useState(null)
  const memberPagination = usePagination(members, 10)
  const accountPagination = usePagination(createdAccounts?.accounts ?? [], 10)

  const endDate = duration === 'custom' ? customEndDate : getDurationEndDate(startDate, duration)
  const validEventDates = Boolean(startDate && endDate && endDate >= startDate)
  const readyMembers = useMemo(() => members.filter((member) => member.status === 'Ready'), [members])
  const invalidCount = members.length - readyMembers.length

  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setFileName(file.name)
    setMembers([])
    setCreatedAccounts(null)
    setImportError('')

    if (!file.name.toLowerCase().endsWith('.xlsx')) {
      setImportError('Please choose an .xlsx Excel file. Other formats are not supported in this preview.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setImportError('The selected file is larger than 5 MB. Choose a smaller spreadsheet.')
      return
    }

    setIsReading(true)
    try {
      const sheetRows = await readSheet(file)
      if (!sheetRows.length || !sheetRows[0]?.length) {
        setImportError('The first worksheet is empty. Add a header row and member records, then try again.')
        return
      }

      const headers = sheetRows[0].map(normalizeHeader)
      const nameIndex = headers.findIndex((header) => nameHeaders.has(header))
      const emailIndex = headers.findIndex((header) => emailHeaders.has(header))
      if (nameIndex === -1 || emailIndex === -1) {
        setImportError('The first row must include a Name and Email column. Accepted headers include Full Name and Email Address.')
        return
      }

      const importedMembers = sheetRows.slice(1).map((row, index) => {
        const name = String(row[nameIndex] ?? '').trim()
        const email = String(row[emailIndex] ?? '').trim()
        if (!name && !email) return null

        const errors = []
        if (!name) errors.push('Name is missing')
        if (!email) errors.push('Email is missing')
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Email is invalid')

        return { row: index + 2, name, email, errors, status: errors.length ? 'Invalid' : 'Ready' }
      }).filter(Boolean)

      if (!importedMembers.length) {
        setImportError('No member rows were found beneath the header row.')
        return
      }

      const emailCounts = new Map()
      importedMembers.forEach((member) => {
        if (member.email) {
          const normalizedEmail = member.email.toLowerCase()
          emailCounts.set(normalizedEmail, (emailCounts.get(normalizedEmail) ?? 0) + 1)
        }
      })

      const validatedMembers = importedMembers.map((member) => {
        const duplicateEmail = member.email && emailCounts.get(member.email.toLowerCase()) > 1
        const errors = duplicateEmail ? [...member.errors, 'Email is duplicated in this file'] : member.errors
        return { ...member, errors, status: errors.length ? 'Invalid' : 'Ready' }
      })

      setMembers(validatedMembers)
    } catch {
      setImportError('The spreadsheet could not be read. Check that it is a valid .xlsx file and try again.')
    } finally {
      setIsReading(false)
    }
  }

  function createPreviewAccounts() {
    if (!programName.trim() || !selectedMealTypes.length || !validEventDates || !readyMembers.length) return

    setCreatedAccounts({
      count: readyMembers.length,
      accounts: readyMembers.map((member, index) => ({
        ...member,
        accountId: `DEMO-${String(index + 1).padStart(4, '0')}`,
        username: member.email.split('@')[0],
      })),
      programName: programName.trim(),
      mealTypes: selectedMealTypes,
      startDate,
      endDate,
    })
  }

  return (
    <AdminLayout title="Import members" note={{ title: 'FRONTEND PREVIEW', text: 'Spreadsheet files are read locally. No real accounts or emails are created.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">MEMBER ONBOARDING</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Import members</h1>
          <p className="m-0 text-[12px] text-muted">Upload an Excel list, choose the event duration, and preview member accounts.</p>
        </div>

        <div className="mt-6 rounded-lg border border-danger-border bg-danger-soft px-4 py-3 text-xs leading-[1.7] text-danger" role="note">
          Frontend demo only. Spreadsheet data stays in this browser session; creating accounts here does not save to a server, set passwords, or send invitations.
        </div>

        <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <section className="self-start rounded-lg border border-border bg-white p-4 md:p-5">
            <div className="border-b border-border pb-4">
              <span className="text-xs font-bold tracking-[1.2px] text-forest">STEP 1</span>
              <h2 className="mb-0 mt-1.5 text-[14px] font-semibold">Event details</h2>
              <p className="mb-0 mt-1 text-xs text-muted">Set which event the imported members will join.</p>
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="event-name">Event or program name</label>
              <input className="h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="event-name" onChange={(event) => { setProgramName(event.target.value); setCreatedAccounts(null) }} placeholder="e.g. Community Meal Program" required value={programName} />
            </div>
            <div className="mt-4">
              <fieldset className="border-0 p-0">
                <legend className="mb-2 text-xs font-semibold text-primary">Meal types</legend>
                <div className="flex flex-wrap gap-3">
                  {mealTypes.map((mealType) => (
                    <label className="inline-flex items-center gap-1.5 text-xs text-primary" key={mealType}>
                      <input checked={selectedMealTypes.includes(mealType)} className="accent-forest" onChange={() => {
                        setSelectedMealTypes((current) => current.includes(mealType)
                          ? current.filter((selected) => selected !== mealType)
                          : [...current, mealType])
                        setCreatedAccounts(null)
                      }} type="checkbox" />
                      {mealType}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="event-start">Start date</label>
              <input className="h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="event-start" onChange={(event) => { setStartDate(event.target.value); setCreatedAccounts(null) }} required type="date" value={startDate} />
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="event-duration">How long will the event last?</label>
              <select className="h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="event-duration" onChange={(event) => { setDuration(event.target.value); setCreatedAccounts(null) }} value={duration}>
                <option value="7">1 week</option><option value="14">2 weeks</option><option value="30">1 month</option><option value="90">3 months</option><option value="custom">Choose end date</option>
              </select>
            </div>
            {duration === 'custom' && (
              <div className="mt-4">
                <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="event-end">End date</label>
                <input className="h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="event-end" min={startDate} onChange={(event) => { setCustomEndDate(event.target.value); setCreatedAccounts(null) }} required type="date" value={customEndDate} />
              </div>
            )}
            <p className="mb-0 mt-4 rounded-md bg-background px-3 py-2.5 text-xs text-muted">
              Meal types: <strong className="font-semibold text-ink">{selectedMealTypes.join(', ') || 'Select at least one'}</strong> · Member access: <strong className="font-semibold text-ink">{formatDate(startDate)}</strong> to <strong className="font-semibold text-ink">{formatDate(endDate)}</strong>
            </p>
          </section>

          <section className="flex flex-col rounded-lg border border-border bg-white p-4 md:p-5">
            <div className="border-b border-border pb-4">
              <span className="text-xs font-bold tracking-[1.2px] text-forest">STEP 2</span>
              <h2 className="mb-0 mt-1.5 text-[14px] font-semibold">Upload Excel file</h2>
              <p className="mb-0 mt-1 text-xs text-muted">Use an .xlsx file with Name and Email columns in the first worksheet.</p>
            </div>
            <label className="mt-4 flex min-h-[145px] flex-1 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background px-5 py-6 text-center transition hover:border-border hover:bg-background">
              <span className="grid size-11 place-items-center rounded-xl bg-background text-forest"><Icon name="import" size={21} /></span>
              <strong className="mt-3 text-[13px] font-semibold text-ink">{fileName || 'Choose a spreadsheet to upload'}</strong>
              <span className="mt-1.5 text-xs text-muted">{isReading ? 'Reading spreadsheet locally…' : 'Excel .xlsx · Maximum file size 5 MB'}</span>
              <input accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" className="sr-only" disabled={isReading} onChange={handleFileChange} type="file" />
            </label>
            <div className="mt-3 rounded-md bg-background px-3 py-2.5 text-xs leading-[1.7] text-muted">
              Required columns: <strong className="font-semibold text-primary">Name</strong> and <strong className="font-semibold text-primary">Email</strong>. “Full Name” and “Email Address” are also recognized. Each member needs a valid, unique email address.
            </div>
            {importError && <p className="mb-0 mt-3 rounded-md border border-danger-border bg-danger-soft px-3 py-2.5 text-xs text-danger" role="alert">{importError}</p>}
            {members.length > 0 && <div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-background px-2.5 py-1 font-medium text-primary">{readyMembers.length} ready</span><span className="rounded-full bg-danger-soft px-2.5 py-1 font-medium text-danger">{invalidCount} need review</span><span className="self-center text-muted">Rows are validated before account creation.</span></div>}
          </section>
        </div>

        {members.length > 0 && (
          <section className="mt-5 rounded-lg border border-border bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
              <div><h2 className="m-0 text-[14px] font-semibold">Member preview</h2><p className="mb-0 mt-1 text-xs text-muted">{members.length} spreadsheet rows found · {readyMembers.length} eligible for demo creation</p></div>
              <button className="inline-flex h-9 items-center gap-2 rounded-md bg-forest px-3.5 text-xs font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!readyMembers.length || !programName.trim() || !selectedMealTypes.length || !validEventDates || isReading} onClick={createPreviewAccounts} type="button">
                Create {readyMembers.length} demo accounts
              </button>
            </div>
            <div aria-label="Member preview table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead><tr className="bg-background text-xs font-semibold text-muted"><th className="px-5 py-3 font-medium">ROW</th><th className="px-4 py-3 font-medium">FULL NAME</th><th className="px-4 py-3 font-medium">EMAIL</th><th className="px-4 py-3 font-medium">VALIDATION</th></tr></thead>
                <tbody>
                  {memberPagination.pageItems.map((member) => (
                    <tr className="border-t border-border text-xs" key={`${member.row}-${member.email}`}>
                      <td className="px-5 py-3.5 text-muted" data-label="Row">{member.row}</td>
                      <td className="px-4 py-3.5 font-medium text-ink" data-label="Full name">{member.name || '—'}</td>
                      <td className="px-4 py-3.5 text-muted" data-label="Email">{member.email || '—'}</td>
                      <td className="px-4 py-3.5" data-label="Validation"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${member.status === 'Ready' ? 'bg-background text-primary' : 'bg-danger-soft text-danger'}`}><span className={`size-1.5 rounded-full ${member.status === 'Ready' ? 'bg-primary' : 'bg-accent-dark'}`} />{member.status === 'Ready' ? 'Ready' : member.errors.join(', ')}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={memberPagination.currentPage} onPageChange={memberPagination.setCurrentPage} pageSize={memberPagination.pageSize} totalItems={memberPagination.totalItems} />
            <p className="mb-0 border-t border-border px-5 py-3 text-xs text-muted">All valid rows are included in the demo account count.</p>
          </section>
        )}

        {createdAccounts && (
          <section className="mt-5 rounded-lg border border-border bg-background p-4 md:p-5" role="status">
            <h2 className="m-0 text-[13px] font-semibold text-primary">Demo accounts prepared</h2>
            <p className="mb-0 mt-2 text-xs leading-[1.7] text-primary">
              {createdAccounts.count} accounts are ready for <strong>{createdAccounts.programName}</strong> ({createdAccounts.mealTypes.join(', ')}), from {formatDate(createdAccounts.startDate)} through {formatDate(createdAccounts.endDate)}. This preview does not save accounts to a server or send login details.
            </p>
            <div className="mt-4 rounded-md border border-border bg-white">
              <div aria-label="Demo account preview table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead><tr className="bg-background text-xs font-semibold text-muted"><th className="px-4 py-2.5 font-medium">DEMO ACCOUNT</th><th className="px-4 py-2.5 font-medium">EMAIL</th><th className="px-4 py-2.5 font-medium">PREVIEW USERNAME</th><th className="px-4 py-2.5 font-medium">ACCESS THROUGH</th></tr></thead>
                  <tbody>{accountPagination.pageItems.map((account) => <tr className="border-t border-border text-xs" key={account.accountId}><td className="px-4 py-2.5 font-medium text-ink" data-label="Demo account">{account.accountId} · {account.name}</td><td className="px-4 py-2.5 text-muted" data-label="Email">{account.email}</td><td className="px-4 py-2.5 text-muted" data-label="Preview username">{account.username}</td><td className="px-4 py-2.5 text-muted" data-label="Access through">{formatDate(createdAccounts.endDate)}</td></tr>)}</tbody>
                </table>
              </div>
              <Pagination currentPage={accountPagination.currentPage} onPageChange={accountPagination.setCurrentPage} pageSize={accountPagination.pageSize} totalItems={accountPagination.totalItems} />
            </div>
          </section>
        )}

        <footer className="py-5 text-xs text-muted">© 2026 Kamuta Ltd · Member import preview</footer>
      </main>
    </AdminLayout>
  )
}

export default MemberImportDashboard