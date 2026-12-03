import { useMemo, useState } from 'react'
import { readSheet } from 'read-excel-file/browser'
import Pagination from '../src/components/common/Pagination'
import { getAdminProfile, getProfileInitials } from '../src/services/adminProfile'
import WorkspaceMobileMenu from '../src/components/layout/WorkspaceMobileMenu'
import SidebarCollapseToggle from '../src/components/layout/SidebarCollapseToggle'
import usePagination from '../src/hooks/usePagination'

const nameHeaders = new Set(['name', 'fullname', 'membername'])
const emailHeaders = new Set(['email', 'emailaddress', 'memberemail'])
const mealTypes = ['Breakfast', 'Lunch', 'Dinner']

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    scanner: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    members: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    programs: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h6M7 16h3" /></>,
    reports: <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 6-7" /></>,
    notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    import: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></>,
  }

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      {paths[name]}
    </svg>
  )
}

function Brand() {
  return (
    <a aria-label="MyTrack home" className="hidden items-center gap-2.5 text-[21px] font-bold tracking-[-1px] text-ink no-underline lg:inline-flex" href="/">
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><Icon name="meal" size={20} /></span>
      mytrack<span className="text-peach">.</span>
    </a>
  )
}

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
  const [profile] = useState(getAdminProfile)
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
    <div className="min-h-screen bg-[#f7f8f5] text-ink">
      <aside className="workspace-sidebar fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#e9ede8] bg-white px-5 py-6 lg:flex">
        <Brand />
        <SidebarCollapseToggle />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#a0a9a2]">WORKSPACE</div>
        <nav aria-label="Admin navigation" className="space-y-1">
          {[
            { label: 'Overview', icon: 'overview', href: '/admin' },
            { label: 'Scanner', icon: 'scanner', href: '/scanner' },
            { label: 'Meal activity', icon: 'activity', href: '/activity' },
            { label: 'Members', icon: 'members', href: '/members' },
            { label: 'Users', icon: 'members', href: '/users' },
            { label: 'Import members', icon: 'import', href: '/imports', selected: true },
            { label: 'Programs', icon: 'programs', href: '/programs' },
            { label: 'Reports', icon: 'reports', href: '/reports' },
            { label: 'Notifications', icon: 'notifications', href: '/notifications' },
            { label: 'Settings', icon: 'settings', href: '/settings' },
          ].map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} title={item.label} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#eaf2e9] text-forest' : 'text-[#68766d] hover:bg-[#f5f7f3] hover:text-forest'}`} href={item.href}>
              <Icon name={item.icon} size={18} />{item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-lg bg-[#f5f7f2] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-forest">FRONTEND PREVIEW</span>
          <p className="mb-0 mt-2 text-[11px] leading-[1.6] text-[#718078]">Spreadsheet files are read locally. No real accounts or emails are created.</p>
        </div>
        <a className="mt-5 flex items-center gap-3 border-t border-[#edf0eb] pt-5 text-left no-underline" href="/settings">
          {profile.avatar ? <img alt="" className="size-9 rounded-full object-cover" src={profile.avatar} /> : <span className="grid size-9 place-items-center rounded-full bg-[#e8f0e7] text-[10px] font-bold text-forest">{getProfileInitials(profile.displayName)}</span>}
          <span className="min-w-0"><strong className="block truncate text-[11px] font-semibold text-ink">{profile.displayName}</strong><small className="mt-1 block text-[9px] text-[#87928a]">@{profile.username}</small></span>
        </a>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#e9ede8] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#87928a] lg:flex">
            <a className="text-[#87928a] no-underline hover:text-forest" href="/admin">Workspace</a><span aria-hidden="true">›</span><span className="font-semibold text-[#35443a]">Import members</span>
          </div>
        </header>

        <main className="mx-auto max-w-[1370px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <div>
            <span className="text-[9px] font-bold tracking-[1.5px] text-forest">MEMBER ONBOARDING</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Import members</h1>
            <p className="m-0 text-[12px] text-[#78847c]">Upload an Excel list, choose the event duration, and preview member accounts.</p>
          </div>

          <div className="mt-6 rounded-lg border border-[#f1dfca] bg-[#fff8ef] px-4 py-3 text-[10px] leading-[1.7] text-[#805e35]" role="note">
            Frontend demo only. Spreadsheet data stays in this browser session; creating accounts here does not save to a server, set passwords, or send invitations.
          </div>

          <div className="mt-5 grid items-start gap-4 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <section className="rounded-lg border border-[#e9ede8] bg-white p-4 md:p-5">
              <div className="border-b border-[#edf0eb] pb-4">
                <span className="text-[9px] font-bold tracking-[1.2px] text-forest">STEP 1</span>
                <h2 className="mb-0 mt-1.5 text-[14px] font-semibold">Event details</h2>
                <p className="mb-0 mt-1 text-[10px] text-[#8a958d]">Set which event the imported members will join.</p>
              </div>
              <div className="mt-4">
                <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="event-name">Event or program name</label>
                <input className="h-10 w-full rounded-md border border-[#dce4dc] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="event-name" onChange={(event) => { setProgramName(event.target.value); setCreatedAccounts(null) }} placeholder="e.g. Community Meal Program" required value={programName} />
              </div>
              <div className="mt-4">
                <fieldset className="border-0 p-0">
                  <legend className="mb-2 text-[10px] font-semibold text-[#536158]">Meal types</legend>
                  <div className="flex flex-wrap gap-3">
                    {mealTypes.map((mealType) => (
                      <label className="inline-flex items-center gap-1.5 text-[10px] text-[#536158]" key={mealType}>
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
                <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="event-start">Start date</label>
                <input className="h-10 w-full rounded-md border border-[#dce4dc] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="event-start" onChange={(event) => { setStartDate(event.target.value); setCreatedAccounts(null) }} required type="date" value={startDate} />
              </div>
              <div className="mt-4">
                <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="event-duration">How long will the event last?</label>
                <select className="h-10 w-full rounded-md border border-[#dce4dc] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="event-duration" onChange={(event) => { setDuration(event.target.value); setCreatedAccounts(null) }} value={duration}>
                  <option value="7">1 week</option><option value="14">2 weeks</option><option value="30">1 month</option><option value="90">3 months</option><option value="custom">Choose end date</option>
                </select>
              </div>
              {duration === 'custom' && (
                <div className="mt-4">
                  <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="event-end">End date</label>
                  <input className="h-10 w-full rounded-md border border-[#dce4dc] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="event-end" min={startDate} onChange={(event) => { setCustomEndDate(event.target.value); setCreatedAccounts(null) }} required type="date" value={customEndDate} />
                </div>
              )}
              <p className="mb-0 mt-4 rounded-md bg-[#f5f7f2] px-3 py-2.5 text-[10px] text-[#68766d]">
                Meal types: <strong className="font-semibold text-[#35443a]">{selectedMealTypes.join(', ') || 'Select at least one'}</strong> · Member access: <strong className="font-semibold text-[#35443a]">{formatDate(startDate)}</strong> to <strong className="font-semibold text-[#35443a]">{formatDate(endDate)}</strong>
              </p>
            </section>

            <section className="rounded-lg border border-[#e9ede8] bg-white p-4 md:p-5">
              <div className="border-b border-[#edf0eb] pb-4">
                <span className="text-[9px] font-bold tracking-[1.2px] text-forest">STEP 2</span>
                <h2 className="mb-0 mt-1.5 text-[14px] font-semibold">Upload Excel file</h2>
                <p className="mb-0 mt-1 text-[10px] text-[#8a958d]">Use an .xlsx file with Name and Email columns in the first worksheet.</p>
              </div>
              <label className="mt-4 flex min-h-[145px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#dce5dc] bg-[#fafbf9] px-5 py-6 text-center transition hover:border-[#9db9a2] hover:bg-[#f5f8f3]">
                <span className="grid size-11 place-items-center rounded-xl bg-[#e8f2e9] text-forest"><Icon name="import" size={21} /></span>
                <strong className="mt-3 text-[11px] font-semibold text-[#35443a]">{fileName || 'Choose a spreadsheet to upload'}</strong>
                <span className="mt-1.5 text-[9px] text-[#89948c]">{isReading ? 'Reading spreadsheet locally…' : 'Excel .xlsx · Maximum file size 5 MB'}</span>
                <input accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" className="sr-only" disabled={isReading} onChange={handleFileChange} type="file" />
              </label>
              <div className="mt-3 rounded-md bg-[#f5f7f2] px-3 py-2.5 text-[9px] leading-[1.7] text-[#748078]">
                Required columns: <strong className="font-semibold text-[#536158]">Name</strong> and <strong className="font-semibold text-[#536158]">Email</strong>. “Full Name” and “Email Address” are also recognized. Each member needs a valid, unique email address.
              </div>
              {importError && <p className="mb-0 mt-3 rounded-md border border-[#f1d8c6] bg-[#fff7f0] px-3 py-2.5 text-[10px] text-[#8a5638]" role="alert">{importError}</p>}
              {members.length > 0 && <div className="mt-3 flex flex-wrap gap-2 text-[9px]"><span className="rounded-full bg-[#eaf3e9] px-2.5 py-1 font-medium text-[#39764d]">{readyMembers.length} ready</span><span className="rounded-full bg-[#fbf2e7] px-2.5 py-1 font-medium text-[#a7783c]">{invalidCount} need review</span><span className="self-center text-[#89948c]">Rows are validated before account creation.</span></div>}
            </section>
          </div>

          {members.length > 0 && (
            <section className="mt-5 rounded-lg border border-[#e9ede8] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0eb] px-4 py-4 md:px-5">
                <div><h2 className="m-0 text-[14px] font-semibold">Member preview</h2><p className="mb-0 mt-1 text-[10px] text-[#8a958d]">{members.length} spreadsheet rows found · {readyMembers.length} eligible for demo creation</p></div>
                <button className="inline-flex h-9 items-center gap-2 rounded-md bg-forest px-3.5 text-[10px] font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!readyMembers.length || !programName.trim() || !selectedMealTypes.length || !validEventDates || isReading} onClick={createPreviewAccounts} type="button">
                  Create {readyMembers.length} demo accounts
                </button>
              </div>
              <div aria-label="Member preview table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead><tr className="bg-[#fafbf9] text-[9px] font-semibold text-[#89948c]"><th className="px-5 py-3 font-medium">ROW</th><th className="px-4 py-3 font-medium">FULL NAME</th><th className="px-4 py-3 font-medium">EMAIL</th><th className="px-4 py-3 font-medium">VALIDATION</th></tr></thead>
                  <tbody>
                    {memberPagination.pageItems.map((member) => (
                      <tr className="border-t border-[#f0f2ef] text-[10px]" key={`${member.row}-${member.email}`}>
                        <td className="px-5 py-3.5 text-[#89948c]" data-label="Row">{member.row}</td>
                        <td className="px-4 py-3.5 font-medium text-[#35443a]" data-label="Full name">{member.name || '—'}</td>
                        <td className="px-4 py-3.5 text-[#5f6d63]" data-label="Email">{member.email || '—'}</td>
                        <td className="px-4 py-3.5" data-label="Validation"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-medium ${member.status === 'Ready' ? 'bg-[#eaf3e9] text-[#39764d]' : 'bg-[#fbf2e7] text-[#a7783c]'}`}><span className={`size-1.5 rounded-full ${member.status === 'Ready' ? 'bg-[#5c9b6b]' : 'bg-[#d6a158]'}`} />{member.status === 'Ready' ? 'Ready' : member.errors.join(', ')}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination currentPage={memberPagination.currentPage} onPageChange={memberPagination.setCurrentPage} pageSize={memberPagination.pageSize} totalItems={memberPagination.totalItems} />
              <p className="mb-0 border-t border-[#edf0eb] px-5 py-3 text-[9px] text-[#89948c]">All valid rows are included in the demo account count.</p>
            </section>
          )}

          {createdAccounts && (
            <section className="mt-5 rounded-lg border border-[#cfe2d0] bg-[#f2f8f1] p-4 md:p-5" role="status">
              <h2 className="m-0 text-[13px] font-semibold text-[#286449]">Demo accounts prepared</h2>
              <p className="mb-0 mt-2 text-[10px] leading-[1.7] text-[#4c6854]">
                {createdAccounts.count} accounts are ready for <strong>{createdAccounts.programName}</strong> ({createdAccounts.mealTypes.join(', ')}), from {formatDate(createdAccounts.startDate)} through {formatDate(createdAccounts.endDate)}. This preview does not save accounts to a server or send login details.
              </p>
              <div className="mt-4 rounded-md border border-[#dce9dc] bg-white">
                <div aria-label="Demo account preview table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
                  <table className="w-full min-w-[560px] border-collapse text-left">
                    <thead><tr className="bg-[#f7faf6] text-[9px] font-semibold text-[#89948c]"><th className="px-4 py-2.5 font-medium">DEMO ACCOUNT</th><th className="px-4 py-2.5 font-medium">EMAIL</th><th className="px-4 py-2.5 font-medium">PREVIEW USERNAME</th><th className="px-4 py-2.5 font-medium">ACCESS THROUGH</th></tr></thead>
                    <tbody>{accountPagination.pageItems.map((account) => <tr className="border-t border-[#edf0eb] text-[10px]" key={account.accountId}><td className="px-4 py-2.5 font-medium text-[#35443a]" data-label="Demo account">{account.accountId} · {account.name}</td><td className="px-4 py-2.5 text-[#5f6d63]" data-label="Email">{account.email}</td><td className="px-4 py-2.5 text-[#5f6d63]" data-label="Preview username">{account.username}</td><td className="px-4 py-2.5 text-[#5f6d63]" data-label="Access through">{formatDate(createdAccounts.endDate)}</td></tr>)}</tbody>
                  </table>
                </div>
                <Pagination currentPage={accountPagination.currentPage} onPageChange={accountPagination.setCurrentPage} pageSize={accountPagination.pageSize} totalItems={accountPagination.totalItems} />
              </div>
            </section>
          )}

          <footer className="py-5 text-[9px] text-[#9aa39c]">© 2026 MyTrack · Member import preview</footer>
        </main>
      </div>
    </div>
  )
}

export default MemberImportDashboard