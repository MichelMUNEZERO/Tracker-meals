import { useState } from 'react'
import Pagination from '../src/components/common/Pagination'
import { getAdminProfile, getProfileInitials } from '../src/services/adminProfile'
import WorkspaceMobileMenu from '../src/components/layout/WorkspaceMobileMenu'
import usePagination from '../src/hooks/usePagination'

function ScannerIcon({ name, size = 20 }) {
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
    chevron: <path d="m9 18 6-6-6-6" />,
  }

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      {paths[name]}
    </svg>
  )
}

function Brand() {
  return (
    <a aria-label="MyTrack home" className="inline-flex items-center gap-2.5 text-[21px] font-bold tracking-[-1px] text-ink no-underline" href="/">
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><ScannerIcon name="meal" size={20} /></span>
      mytrack<span className="text-peach">.</span>
    </a>
  )
}

const recentScans = [
  { initials: 'AN', name: 'Amara Niyonzima', id: 'MT-2048', meal: 'Lunch', location: 'Kigali Centre', time: '12:42 PM', color: 'bg-[#e9f2e8] text-[#3d7650]' },
  { initials: 'JM', name: 'Jean Claude Mugenzi', id: 'MT-1932', meal: 'Lunch', location: 'Kigali Centre', time: '12:36 PM', color: 'bg-[#f8ece3] text-[#aa704e]' },
  { initials: 'AU', name: 'Aline Uwase', id: 'MT-2175', meal: 'Lunch', location: 'Nyamirambo Hub', time: '12:21 PM', color: 'bg-[#e9edf7] text-[#586c9a]' },
]

function ScannerDashboard() {
  const [profile] = useState(getAdminProfile)
  const pagination = usePagination(recentScans)

  return (
    <div className="min-h-screen bg-[#f7f8f5] text-ink">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#e9ede8] bg-white px-5 py-6 lg:flex">
        <Brand />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#a0a9a2]">WORKSPACE</div>
        <nav aria-label="Admin navigation" className="space-y-1">
          {[
            { label: 'Overview', icon: 'overview', href: '/admin' },
            { label: 'Scanner', icon: 'scanner', href: '/scanner', selected: true },
            { label: 'Meal activity', icon: 'activity', href: '/activity' },
            { label: 'Members', icon: 'members', href: '/members' },
            { label: 'Users', icon: 'members', href: '/users' },
            { label: 'Import members', icon: 'bulkImport', href: '/imports' },
            { label: 'Programs', icon: 'programs', href: '/programs' },
            { label: 'Reports', icon: 'reports', href: '/reports' },
            { label: 'Notifications', icon: 'notifications', href: '/notifications' },
            { label: 'Settings', icon: 'settings', href: '/settings' },
          ].map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#eaf2e9] text-forest' : 'text-[#68766d] hover:bg-[#f5f7f3] hover:text-forest'}`} href={item.href}>
              <ScannerIcon name={item.icon} size={18} />{item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-lg bg-[#f5f7f2] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-forest">SCANNER PREVIEW</span>
          <p className="mb-0 mt-2 text-[11px] leading-[1.6] text-[#718078]">Live camera scanning can be connected when the scanner service is ready.</p>
        </div>
        <a className="mt-5 flex items-center gap-3 border-t border-[#edf0eb] pt-5 text-left no-underline" href="/settings">
          {profile.avatar ? <img alt="" className="size-9 rounded-full object-cover" src={profile.avatar} /> : <span className="grid size-9 place-items-center rounded-full bg-[#e8f0e7] text-[10px] font-bold text-forest">{getProfileInitials(profile.displayName)}</span>}
          <span><strong className="block text-[11px] font-semibold text-ink">{profile.displayName}</strong><small className="mt-1 block text-[9px] text-[#87928a]">@{profile.username}</small></span>
        </a>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#e9ede8] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#87928a] lg:flex">
            <a className="text-[#87928a] no-underline hover:text-forest" href="/admin">Workspace</a>
            <ScannerIcon name="chevron" size={14} /><span className="font-semibold text-[#35443a]">Scanner</span>
          </div>
          <span className="ml-auto hidden text-[10px] text-[#89948c] sm:inline">Sunday, 29 November 2026</span>
          <a aria-label="Profile settings" className="ml-3 grid size-8 place-items-center rounded-full bg-[#e8f0e7] text-[10px] font-bold text-forest lg:hidden" href="/settings">
            {profile.avatar ? <img alt="" className="size-8 rounded-full object-cover" src={profile.avatar} /> : getProfileInitials(profile.displayName)}
          </a>
        </header>

        <main className="mx-auto max-w-[1370px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[9px] font-bold tracking-[1.5px] text-forest">MEAL SERVICE TOOLS</span>
              <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Meal scanner</h1>
              <p className="m-0 text-[12px] text-[#78847c]">A dedicated workspace for meal-pass check-ins.</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f1dfca] bg-[#fff8ef] px-3 py-2 text-[10px] font-medium text-[#996b39]"><span className="size-1.5 rounded-full bg-[#d49a51]" />Camera scanner not connected</span>
          </div>

          <section className="mt-7 grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.8fr)]">
            <article className="rounded-lg border border-[#e9ede8] bg-white p-4 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <div><h2 className="m-0 text-[14px] font-semibold">Scan a meal pass</h2><p className="mb-0 mt-1.5 text-[10px] text-[#8a958d]">Verify a member’s access at the serving point</p></div>
                <span className="grid size-9 place-items-center rounded-md bg-[#e8f2e9] text-forest"><ScannerIcon name="scanner" size={19} /></span>
              </div>
              <div className="mt-5 grid min-h-[280px] place-items-center rounded-lg border border-dashed border-[#dce5dc] bg-[#fafbf9] p-6 text-center">
                <div className="max-w-[360px]">
                  <span className="mx-auto grid size-[62px] place-items-center rounded-2xl bg-[#e8f2e9] text-forest"><ScannerIcon name="scanner" size={30} /></span>
                  <h3 className="mb-2 mt-4 text-[15px] font-semibold">Your scanner workspace is ready</h3>
                  <p className="mb-0 text-[11px] leading-[1.7] text-[#78847c]">Live QR-code scanning isn’t configured in this preview. Connect a camera scanner to verify member meal passes here.</p>
                  <a className="mt-5 inline-flex h-9 items-center gap-2 rounded-md border border-[#d5e2d7] bg-white px-3 text-[10px] font-semibold text-forest no-underline transition hover:bg-[#f3f7f1]" href="/admin">
                    <ScannerIcon name="overview" size={14} /> Back to overview
                  </a>
                </div>
              </div>
            </article>

            <article className="rounded-lg border border-[#e9ede8] bg-white p-4 md:p-5">
              <h2 className="m-0 text-[14px] font-semibold">Today’s check-ins</h2>
              <p className="mb-0 mt-1.5 text-[10px] text-[#8a958d]">Across all meal locations</p>
              <div className="mt-5 rounded-lg bg-[#f5f8f3] p-4">
                <span className="text-[10px] text-[#748078]">Meals verified today</span>
                <strong className="mt-1 block text-[30px] font-semibold tracking-[-1.5px]">1,284</strong>
                <span className="mt-1 inline-flex items-center gap-1 text-[9px] font-medium text-[#438357]">↑ 12.8% <span className="font-normal text-[#89948c]">compared with yesterday</span></span>
              </div>
              <div className="mt-4 divide-y divide-[#edf0eb]">
                <div className="flex items-center justify-between py-3 text-[10px]"><span className="text-[#748078]">Kigali Centre</span><strong className="font-semibold">624 scans</strong></div>
                <div className="flex items-center justify-between py-3 text-[10px]"><span className="text-[#748078]">Nyamirambo Hub</span><strong className="font-semibold">398 scans</strong></div>
                <div className="flex items-center justify-between py-3 text-[10px]"><span className="text-[#748078]">Remera Kitchen</span><strong className="font-semibold">262 scans</strong></div>
              </div>
            </article>
          </section>

          <section className="mt-5 rounded-lg border border-[#e9ede8] bg-white">
            <div className="border-b border-[#edf0eb] px-4 py-4 md:px-5">
              <h2 className="m-0 text-[14px] font-semibold">Recent verified passes</h2>
              <p className="mb-0 mt-1 text-[10px] text-[#8a958d]">Latest meal check-ins from your locations</p>
            </div>
            <div className="overflow-x-auto">
              <table className="responsive-table w-full min-w-[620px] border-collapse text-left">
                <thead><tr className="bg-[#fafbf9] text-[9px] font-semibold text-[#89948c]"><th className="px-5 py-3 font-medium">MEMBER</th><th className="px-4 py-3 font-medium">MEAL</th><th className="px-4 py-3 font-medium">LOCATION</th><th className="px-4 py-3 font-medium">TIME</th><th className="px-4 py-3 font-medium">RESULT</th></tr></thead>
                <tbody>
                  {pagination.pageItems.map((scan) => (
                    <tr className="border-t border-[#f0f2ef] text-[10px]" key={scan.id}>
                      <td className="px-5 py-3.5" data-label="Member"><div className="flex items-center gap-2.5"><span className={`grid size-8 place-items-center rounded-full text-[9px] font-semibold ${scan.color}`}>{scan.initials}</span><span><strong className="block font-semibold text-[#35443a]">{scan.name}</strong><small className="mt-1 block text-[9px] text-[#98a29b]">{scan.id}</small></span></div></td>
                      <td className="px-4 py-3.5 text-[#5f6d63]" data-label="Meal">{scan.meal}</td>
                      <td className="px-4 py-3.5 text-[#5f6d63]" data-label="Location">{scan.location}</td>
                      <td className="px-4 py-3.5 text-[#758178]" data-label="Time">{scan.time}</td>
                      <td className="px-4 py-3.5" data-label="Result"><span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf3e9] px-2 py-1 text-[9px] font-medium text-[#39764d]"><span className="size-1.5 rounded-full bg-[#5c9b6b]" />Verified</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
            <div className="border-t border-[#edf0eb] px-5 py-3 text-[9px] text-[#89948c]">Live scan data isn’t connected</div>
          </section>
          <footer className="py-5 text-[9px] text-[#9aa39c]">© 2026 MyTrack · Scanner workspace</footer>
        </main>
      </div>
    </div>
  )
}

export default ScannerDashboard