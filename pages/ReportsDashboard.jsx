import { useMemo, useState } from 'react'
import Pagination from '../src/components/common/Pagination'
import { getAdminProfile, getProfileInitials } from '../src/services/adminProfile'
import WorkspaceMobileMenu from '../src/components/layout/WorkspaceMobileMenu'
import SidebarCollapseToggle from '../src/components/layout/SidebarCollapseToggle'
import usePagination from '../src/hooks/usePagination'

const weeklyReport = [
  { label: 'Mon', meals: 590, verified: 542 },
  { label: 'Tue', meals: 720, verified: 674 },
  { label: 'Wed', meals: 650, verified: 612 },
  { label: 'Thu', meals: 850, verified: 802 },
  { label: 'Fri', meals: 760, verified: 711 },
  { label: 'Sat', meals: 930, verified: 887 },
  { label: 'Sun', meals: 810, verified: 776 },
]

const monthlyReport = [
  { label: '1–5', meals: 2140, verified: 2011 },
  { label: '6–10', meals: 2680, verified: 2490 },
  { label: '11–15', meals: 2390, verified: 2218 },
  { label: '16–20', meals: 3010, verified: 2816 },
  { label: '21–25', meals: 2840, verified: 2650 },
  { label: '26–30', meals: 3160, verified: 2957 },
]

const locationReports = [
  { name: 'Kigali Centre', meals: 8246, percent: 100 },
  { name: 'Nyamirambo Hub', meals: 5682, percent: 69 },
  { name: 'Remera Kitchen', meals: 3430, percent: 42 },
]

const programReports = [
  { id: 'PR-001', name: 'Community Lunch', allocated: 12000, served: 8460, status: 'Active' },
  { id: 'PR-002', name: 'Family Support', allocated: 6800, served: 4620, status: 'Active' },
  { id: 'PR-003', name: 'School Meals', allocated: 4800, served: 3420, status: 'Ending soon' },
  { id: 'PR-004', name: 'Emergency Meal Support', allocated: 2400, served: 858, status: 'Paused' },
]

const registerMealTypes = ['Breakfast', 'Lunch', 'Dinner']
const attendanceRegisterBeneficiaries = []
const attendanceRegisterRecords = []

function getRegisterDates(startDate, endDate) {
  const dates = []
  const currentDate = new Date(`${startDate}T00:00:00`)
  const finalDate = new Date(`${endDate}T00:00:00`)

  while (currentDate <= finalDate) {
    const offset = currentDate.getTimezoneOffset()
    dates.push(new Date(currentDate.getTime() - offset * 60_000).toISOString().slice(0, 10))
    currentDate.setDate(currentDate.getDate() + 1)
  }

  return dates
}

function formatRegisterDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function getRegisterDateGroups(dates, datesPerPage = 4) {
  const groups = []
  for (let index = 0; index < dates.length; index += datesPerPage) {
    groups.push(dates.slice(index, index + datesPerPage))
  }
  return groups
}

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    scanner: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    members: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    bulkImport: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></>,
    programs: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h6M7 16h3" /></>,
    reports: <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 6-7" /></>,
    notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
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

function ReportChart({ period, data }) {
  const maxMeals = Math.max(...data.map((item) => item.meals))
  const chartHeight = 145
  const baseline = 180
  const step = period === '7 days' ? 82 : 94
  const start = period === '7 days' ? 48 : 65

  return (
    <div className="mt-5">
      <svg aria-label={`${period} meal and verified check-in report`} className="h-[225px] w-full" preserveAspectRatio="none" role="img" viewBox="0 0 640 220">
        {[35, 83, 131, 180].map((y) => <line key={y} stroke="#dee2e6" strokeDasharray="3 5" x1="20" x2="625" y1={y} y2={y} />)}
        {data.map((item, index) => {
          const x = start + index * step
          const mealsHeight = (item.meals / maxMeals) * chartHeight
          const verifiedHeight = (item.verified / maxMeals) * chartHeight
          return (
            <g key={item.label}>
              <rect fill="#dee2e6" height={mealsHeight} rx="4" width="22" x={x} y={baseline - mealsHeight} />
              <rect fill="#2c3e50" height={verifiedHeight} rx="4" width="22" x={x + 26} y={baseline - verifiedHeight} />
              <text fill="#666666" fontSize="10" textAnchor="middle" x={x + 24} y="203">{item.label}</text>
            </g>
          )
        })}
      </svg>
      <div className="flex flex-wrap items-center gap-4 text-[10px] text-[#666666]">
        <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-[#f8f9fa]" />Meals served</span>
        <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-forest" />Verified check-ins</span>
        <span className="ml-auto text-[#666666]">Sample report data</span>
      </div>
    </div>
  )
}

function ReportsDashboard() {
  const [profile] = useState(getAdminProfile)
  const [period, setPeriod] = useState('7 days')
  const [registerProgramId, setRegisterProgramId] = useState('')
  const [registerStartDate, setRegisterStartDate] = useState('')
  const [registerEndDate, setRegisterEndDate] = useState('')
  const [generatedRegister, setGeneratedRegister] = useState(null)
  const reportData = period === '7 days' ? weeklyReport : monthlyReport

  const selectedRegisterProgram = programReports.find((program) => program.id === generatedRegister?.programId)
  const registerBeneficiaries = useMemo(() => (
    selectedRegisterProgram
      ? attendanceRegisterBeneficiaries.filter((beneficiary) => beneficiary.programId === selectedRegisterProgram.id)
      : []
  ), [selectedRegisterProgram])
  const attendancePagination = usePagination(registerBeneficiaries, 10)
  const programPagination = usePagination(programReports)
  const registerAttendanceRecords = selectedRegisterProgram
    ? attendanceRegisterRecords.filter((record) => (
      record.programId === selectedRegisterProgram.id
      && record.date >= generatedRegister.startDate
      && record.date <= generatedRegister.endDate
    ))
    : []
  const registerDates = generatedRegister ? getRegisterDates(generatedRegister.startDate, generatedRegister.endDate) : []
  const registerDateGroups = getRegisterDateGroups(registerDates)
  const hasRegisterAttendance = registerBeneficiaries.length > 0

  function getAttendanceMark(beneficiaryId, date, mealType) {
    return registerAttendanceRecords.find((record) => (
      record.beneficiaryId === beneficiaryId && record.date === date && record.mealType === mealType
    ))?.mark ?? ''
  }

  function generateAttendanceRegister(event) {
    event.preventDefault()
    setGeneratedRegister({
      programId: registerProgramId,
      startDate: registerStartDate,
      endDate: registerEndDate,
    })
  }

  function printAttendanceRegister() {
    if (hasRegisterAttendance) window.print()
  }

  function exportReport() {
    const header = ['Program ID', 'Program', 'Meals allocated', 'Meals served', 'Progress', 'Status']
    const rows = programReports.map((program) => [
      program.id,
      program.name,
      program.allocated,
      program.served,
      `${Math.round((program.served / program.allocated) * 100)}%`,
      program.status,
    ])
    const csv = [header, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'mytrack-program-performance.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-ink">
      <aside className="workspace-sidebar fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#dee2e6] bg-white px-5 py-6 lg:flex">
        <Brand />
        <SidebarCollapseToggle />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#666666]">WORKSPACE</div>
        <nav aria-label="Admin navigation" className="space-y-1">
          {[
            { label: 'Overview', icon: 'overview', href: '/admin' },
            { label: 'Scanner', icon: 'scanner', href: '/scanner' },
            { label: 'Meal activity', icon: 'activity', href: '/activity' },
            { label: 'Members', icon: 'members', href: '/members' },
            { label: 'Users', icon: 'members', href: '/users' },
            { label: 'Import members', icon: 'bulkImport', href: '/imports' },
            { label: 'Programs', icon: 'programs', href: '/programs' },
            { label: 'Reports', icon: 'reports', href: '/reports', selected: true },
            { label: 'Notifications', icon: 'notifications', href: '/notifications' },
            { label: 'Settings', icon: 'settings', href: '/settings' },
          ].map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} title={item.label} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#f8f9fa] text-forest' : 'text-[#666666] hover:bg-[#f8f9fa] hover:text-forest'}`} href={item.href}>
              <Icon name={item.icon} size={18} />{item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-lg bg-[#f8f9fa] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-forest">PROGRAM REPORTS</span>
          <p className="mb-0 mt-2 text-[11px] leading-[1.6] text-[#666666]">Review meal service trends and download program summaries.</p>
        </div>
        <a className="mt-5 flex items-center gap-3 border-t border-[#dee2e6] pt-5 text-left no-underline" href="/settings">
          {profile.avatar ? <img alt="" className="size-9 rounded-full object-cover" src={profile.avatar} /> : <span className="grid size-9 place-items-center rounded-full bg-[#f8f9fa] text-[10px] font-bold text-forest">{getProfileInitials(profile.displayName)}</span>}
          <span><strong className="block text-[11px] font-semibold text-ink">{profile.displayName}</strong><small className="mt-1 block text-[9px] text-[#666666]">@{profile.username}</small></span>
        </a>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#dee2e6] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#666666] lg:flex">
            <a className="text-[#666666] no-underline hover:text-forest" href="/admin">Workspace</a>
            <span aria-hidden="true">›</span><span className="font-semibold text-[#333333]">Reports</span>
          </div>
          <span className="ml-auto hidden text-[10px] text-[#666666] sm:inline">Sunday, 29 November 2026</span>
        </header>

        <main className="mx-auto max-w-[1370px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <style>{`
            @media print {
              @page { size: landscape; margin: 10mm; }
              body * { visibility: hidden; }
              #attendance-register-print,
              #attendance-register-print * { visibility: visible; }
              #attendance-register-print { position: absolute; left: 0; top: 0; width: 100%; }
              .attendance-register-print-sheet { break-after: page; page-break-after: always; }
              .attendance-register-print-sheet:last-child { break-after: auto; page-break-after: auto; }
              .attendance-register-desktop { display: block !important; }
              .attendance-register-mobile { display: none !important; }
              .attendance-register-table { width: 100%; table-layout: fixed; border-collapse: collapse; }
              .attendance-register-table thead { display: table-header-group; }
              .attendance-register-table tr { break-inside: avoid; page-break-inside: avoid; }
              .attendance-register-table th,
              .attendance-register-table td { border: 1px solid #dee2e6; padding: 5px 3px; font-size: 8pt; text-align: center; }
              .attendance-register-table .beneficiary-name { text-align: left; }
              .attendance-register-message { display: none; }
            }
          `}</style>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[9px] font-bold tracking-[1.5px] text-forest">MEAL SERVICE INSIGHTS</span>
              <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Reports</h1>
              <p className="m-0 text-[12px] text-[#666666]">Understand meal activity and program performance at a glance.</p>
            </div>
            <button className="inline-flex h-9 items-center gap-2 rounded-md bg-forest px-3 text-[10px] font-semibold text-white transition hover:bg-forest-dark" onClick={exportReport} type="button"><Icon name="download" size={14} /> Export report</button>
          </div>

          <section aria-labelledby="attendance-register-heading" className="mt-5 rounded-lg border border-[#dee2e6] bg-white p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#dee2e6] pb-4">
              <div>
                <h2 className="m-0 text-[14px] font-semibold" id="attendance-register-heading">Meal service attendance register</h2>
                <p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Prepare a per-program register grouped by date and meal service.</p>
              </div>
              <button className="inline-flex h-9 items-center gap-2 rounded-md bg-forest px-3 text-[10px] font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!hasRegisterAttendance} onClick={printAttendanceRegister} type="button">
                <Icon name="download" size={14} /> Print / Save as PDF
              </button>
            </div>

            <form className="grid gap-3 py-4 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1.3fr)_minmax(160px,1fr)_minmax(160px,1fr)_auto]" onSubmit={generateAttendanceRegister}>
              <label className="block text-[10px] font-semibold text-[#2c3e50]">
                Program or event
                <select className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => { setRegisterProgramId(event.target.value); setGeneratedRegister(null) }} required value={registerProgramId}>
                  <option disabled value="">Select a program or event</option>
                  {programReports.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}
                </select>
              </label>
              <label className="block text-[10px] font-semibold text-[#2c3e50]">
                Start date
                <input className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => { setRegisterStartDate(event.target.value); setGeneratedRegister(null) }} required type="date" value={registerStartDate} />
              </label>
              <label className="block text-[10px] font-semibold text-[#2c3e50]">
                End date
                <input className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest" min={registerStartDate || undefined} onChange={(event) => { setRegisterEndDate(event.target.value); setGeneratedRegister(null) }} required type="date" value={registerEndDate} />
              </label>
              <button className="mt-auto inline-flex h-10 items-center justify-center rounded-md border border-[#dee2e6] px-4 text-[10px] font-semibold text-forest transition hover:bg-[#f8f9fa] sm:col-span-2 xl:col-span-1" type="submit">Generate register</button>
            </form>

            <p className="attendance-register-message mb-0 rounded-md border border-[#f5c6cb] bg-[#fdecea] px-3.5 py-3 text-[10px] leading-[1.7] text-[#b42318]" role="note">
              Attendance and beneficiary records are not connected to a backend yet. No sample attendance is used; PDF output will be enabled when actual records are available.
            </p>

            {generatedRegister && selectedRegisterProgram && (
              <section aria-label="Attendance register preview" className="mt-4 border-t border-[#dee2e6] pt-4">
                <div id="attendance-register-print">
                  <header className="mb-4 text-center">
                    <h2 className="m-0 text-[15px] font-bold tracking-wide text-[#333333]">{selectedRegisterProgram.name.toUpperCase()}</h2>
                    <p className="mb-0 mt-1 text-[12px] font-semibold text-[#333333]">Meal Service Attendance Register</p>
                    <p className="mb-0 mt-1 text-[10px] text-[#666666]">Reporting period: {formatRegisterDate(generatedRegister.startDate)} – {formatRegisterDate(generatedRegister.endDate)}</p>
                  </header>
                  <div className="attendance-register-desktop">
                    {registerDateGroups.map((dateGroup) => (
                      <div aria-label={`Attendance table for ${formatRegisterDate(dateGroup[0])}`} className="attendance-register-print-sheet mb-4 min-w-0 max-w-full overflow-x-auto overscroll-x-contain" key={dateGroup[0]} role="region" tabIndex={0}>
                        <table className="attendance-register-table w-full min-w-[760px] border-collapse text-center text-[9px]">
                          <thead>
                            <tr className="bg-[#f8f9fa] text-[#333333]">
                              <th className="border border-[#dee2e6] px-2 py-2" rowSpan="2">No.</th>
                              <th className="beneficiary-name min-w-[170px] border border-[#dee2e6] px-2 py-2 text-left" rowSpan="2">Beneficiary Name</th>
                              {dateGroup.map((date) => <th className="border border-[#dee2e6] px-1 py-2" colSpan="3" key={date}>{formatRegisterDate(date)}</th>)}
                            </tr>
                            <tr className="bg-[#f8f9fa] text-[#2c3e50]">
                              {dateGroup.flatMap((date) => registerMealTypes.map((mealType) => <th className="border border-[#dee2e6] px-1 py-2" key={`${date}-${mealType}`}>{mealType}</th>))}
                            </tr>
                          </thead>
                          <tbody>
                            {attendancePagination.pageItems.map((beneficiary, index) => (
                              <tr className="text-[#333333]" key={beneficiary.id}>
                                <td className="border border-[#dee2e6] px-2 py-3">{(attendancePagination.currentPage - 1) * attendancePagination.pageSize + index + 1}</td>
                                <td className="beneficiary-name border border-[#dee2e6] px-2 py-3 text-left">{beneficiary.name}</td>
                                {dateGroup.flatMap((date) => registerMealTypes.map((mealType) => <td className="h-10 border border-[#dee2e6] px-1 py-2" key={`${beneficiary.id}-${date}-${mealType}`}>{getAttendanceMark(beneficiary.id, date, mealType)}</td>))}
                              </tr>
                            ))}
                            {registerBeneficiaries.length === 0 && (
                              <tr><td className="attendance-register-message border border-[#dee2e6] px-3 py-5 text-center text-[#b42318]" colSpan={2 + dateGroup.length * registerMealTypes.length}>No beneficiary or attendance data is available until the backend is connected.</td></tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                  <div className="attendance-register-mobile mt-4">
                    {registerDates.map((date) => (
                      <section aria-label={`Attendance for ${formatRegisterDate(date)}`} className="min-w-0 overflow-hidden rounded-md border border-[#dee2e6]" key={date}>
                        <h3 className="m-0 bg-[#f8f9fa] px-3 py-2 text-[10px] font-semibold text-[#333333]">{formatRegisterDate(date)}</h3>
                        <div aria-label={`Attendance table for ${formatRegisterDate(date)}`} className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
                          <table className="attendance-register-mobile-table text-center text-[#333333]">
                            <thead><tr className="bg-[#f8f9fa] text-[#2c3e50]">
                              <th scope="col">No.</th><th className="text-left" scope="col">Beneficiary</th>
                              {registerMealTypes.map((mealType) => <th key={mealType} scope="col">{mealType}</th>)}
                            </tr></thead>
                            <tbody>
                              {attendancePagination.pageItems.map((beneficiary, index) => (
                                <tr key={beneficiary.id}>
                                  <td>{(attendancePagination.currentPage - 1) * attendancePagination.pageSize + index + 1}</td><td className="text-left">{beneficiary.name}</td>
                                  {registerMealTypes.map((mealType) => <td key={`${beneficiary.id}-${date}-${mealType}`}>{getAttendanceMark(beneficiary.id, date, mealType)}</td>)}
                                </tr>
                              ))}
                              {registerBeneficiaries.length === 0 && <tr><td className="text-[#b42318]" colSpan={2 + registerMealTypes.length}>No beneficiary or attendance data is available until the backend is connected.</td></tr>}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    ))}
                  </div>
                </div>
                <Pagination currentPage={attendancePagination.currentPage} onPageChange={attendancePagination.setCurrentPage} pageSize={attendancePagination.pageSize} totalItems={attendancePagination.totalItems} />
              </section>
            )}
          </section>

          <section aria-label="Report summary" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: 'Meals served this month', value: '17,358', detail: '66.8% of monthly allocation', color: 'bg-[#f8f9fa] text-forest', icon: 'meal' },
              { label: 'Active members', value: '2,408', detail: 'Across all meal programs', color: 'bg-[#fdecea] text-[#b42318]', icon: 'members' },
              { label: 'Verified check-ins', value: '96.7%', detail: '1,242 verified today', color: 'bg-[#f8f9fa] text-[#2c3e50]', icon: 'activity' },
              { label: 'Active programs', value: '9', detail: '2 ending in 30 days', color: 'bg-[#f8f9fa] text-[#2c3e50]', icon: 'programs' },
            ].map((stat) => (
              <article className="rounded-lg border border-[#dee2e6] bg-white p-4 md:p-[18px]" key={stat.label}>
                <div className="flex items-center justify-between"><span className="text-[10px] font-medium text-[#666666]">{stat.label}</span><span className={`grid size-8 place-items-center rounded-md ${stat.color}`}><Icon name={stat.icon} size={17} /></span></div>
                <strong className="mt-3 block text-[25px] font-semibold tracking-[-1px]">{stat.value}</strong>
                <span className="mt-1.5 block text-[9px] text-[#666666]">{stat.detail}</span>
              </article>
            ))}
          </section>

          <section className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
            <article className="rounded-lg border border-[#dee2e6] bg-white p-4 md:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><h2 className="m-0 text-[14px] font-semibold">Meals served</h2><p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Meal totals and completed check-ins</p></div>
                <div aria-label="Report period" className="flex rounded-md border border-[#dee2e6] bg-[#f8f9fa] p-[3px]">
                  {['7 days', '30 days'].map((option) => <button key={option} aria-pressed={period === option} className={`rounded px-2.5 py-1.5 text-[9px] font-medium transition ${period === option ? 'bg-white text-forest shadow-sm' : 'text-[#666666] hover:text-forest'}`} onClick={() => setPeriod(option)} type="button">{option}</button>)}
                </div>
              </div>
              <ReportChart data={reportData} period={period} />
            </article>

            <article className="rounded-lg border border-[#dee2e6] bg-white p-4 md:p-5">
              <h2 className="m-0 text-[14px] font-semibold">Meals by location</h2>
              <p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Served so far this month</p>
              <div className="mt-6 space-y-5">
                {locationReports.map((location) => (
                  <div key={location.name}>
                    <div className="mb-2 flex justify-between gap-2 text-[10px]"><span className="font-medium text-[#666666]">{location.name}</span><strong className="font-semibold">{location.meals.toLocaleString()}</strong></div>
                    <div aria-label={`${location.percent}% of the most active location`} className="h-1.5 overflow-hidden rounded-full bg-[#f8f9fa]"><div className="h-full rounded-full bg-forest" style={{ width: `${location.percent}%` }} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-[#dee2e6] pt-4 text-[9px] text-[#666666]">Total meals across locations <strong className="float-right text-[#333333]">17,358</strong></div>
            </article>
          </section>

          <section className="mt-5 rounded-lg border border-[#dee2e6] bg-white">
            <div className="border-b border-[#dee2e6] px-4 py-4 md:px-5">
              <h2 className="m-0 text-[14px] font-semibold">Program performance</h2>
              <p className="mb-0 mt-1 text-[10px] text-[#666666]">Meal allocation compared with meals served this month</p>
            </div>
            <div aria-label="Program performance table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead><tr className="bg-[#f8f9fa] text-[9px] font-semibold text-[#666666]"><th className="px-5 py-3 font-medium">PROGRAM</th><th className="px-4 py-3 font-medium">MEALS SERVED</th><th className="px-4 py-3 font-medium">PROGRESS</th><th className="px-4 py-3 font-medium">STATUS</th></tr></thead>
                <tbody>
                  {programPagination.pageItems.map((program) => {
                    const progress = Math.round((program.served / program.allocated) * 100)
                    return <tr className="border-t border-[#dee2e6] text-[10px]" key={program.id}>
                      <td className="px-5 py-3.5" data-label="Program"><strong className="block font-semibold text-[#333333]">{program.name}</strong><small className="mt-1 block text-[9px] text-[#666666]">{program.id}</small></td>
                      <td className="px-4 py-3.5 text-[#666666]" data-label="Meals served">{program.served.toLocaleString()} / {program.allocated.toLocaleString()}</td>
                      <td className="px-4 py-3.5" data-label="Progress"><div className="flex min-w-[120px] items-center gap-2"><div aria-label={`${progress}% of program allocation served`} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f8f9fa]"><div className="h-full rounded-full bg-forest" style={{ width: `${progress}%` }} /></div><span className="text-[9px] text-[#666666]">{progress}%</span></div></td>
                      <td className="px-4 py-3.5" data-label="Status"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-medium ${program.status === 'Active' ? 'bg-[#f8f9fa] text-[#2c3e50]' : program.status === 'Ending soon' ? 'bg-[#fdecea] text-[#b42318]' : 'bg-[#f8f9fa] text-[#666666]'}`}><span className={`size-1.5 rounded-full ${program.status === 'Active' ? 'bg-[#2c3e50]' : program.status === 'Ending soon' ? 'bg-[#c0392b]' : 'bg-[#dee2e6]'}`} />{program.status}</span></td>
                    </tr>
                  })}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={programPagination.currentPage} onPageChange={programPagination.setCurrentPage} pageSize={programPagination.pageSize} totalItems={programPagination.totalItems} />
            <div className="border-t border-[#dee2e6] px-5 py-3 text-[9px] text-[#666666]">Report values are sample data and are not connected to a live meal-service database.</div>
          </section>
          <footer className="py-5 text-[9px] text-[#666666]">© 2026 MyTrack · Reports</footer>
        </main>
      </div>
    </div>
  )
}

export default ReportsDashboard
