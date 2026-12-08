import { useEffect, useState } from 'react'

const member = {
  id: 'MT-2048',
  name: 'Amara Niyonzima',
  email: 'amara.n@example.org',
  program: 'Community Lunch',
  mealType: 'Lunch',
  mealsRecorded: 18,
  location: 'Kigali Centre',
  lastCheckIn: '12:42 PM',
}

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    pass: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2z" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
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
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><Icon name="meal" /></span>
      mytrack<span className="text-peach">.</span>
    </a>
  )
}

function CustomerDashboard() {
  const [qrImage, setQrImage] = useState('')
  const [qrError, setQrError] = useState('')

  useEffect(() => {
    let active = true

    import('qrcode')
      .then(({ default: QRCode }) => QRCode.toDataURL(member.id, {
        errorCorrectionLevel: 'H',
        margin: 2,
        width: 240,
        color: { dark: '#2c3e50', light: '#ffffff' },
      }))
      .then((image) => {
        if (active) setQrImage(image)
      })
      .catch((error) => {
        console.error('Unable to generate the customer meal pass QR code.', error)
        if (active) setQrError('Your QR pass could not be generated. Please refresh the page and try again.')
      })

    return () => {
      active = false
    }
  }, [])

  function downloadQrCode() {
    if (!qrImage) return

    const link = document.createElement('a')
    link.href = qrImage
    link.download = `mytrack-${member.id}-qr.png`
    link.click()
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-ink">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#dee2e6] bg-white px-5 py-6 lg:flex">
        <Brand />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#666666]">MY ACCOUNT</div>
        <nav aria-label="Customer navigation" className="space-y-1">
          {[
            { label: 'Overview', icon: 'overview', href: '#overview', selected: true },
            { label: 'My meal pass', icon: 'pass', href: '#meal-pass' },
            { label: 'Meal activity', icon: 'activity', href: '#activity' },
            { label: 'My profile', icon: 'profile', href: '#profile' },
          ].map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#f8f9fa] text-forest' : 'text-[#666666] hover:bg-[#f8f9fa] hover:text-forest'}`} href={item.href}>
              <Icon name={item.icon} size={18} />{item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-lg bg-[#f8f9fa] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-forest">NEED A HAND?</span>
          <p className="mb-3 mt-2 text-[11px] leading-[1.6] text-[#666666]">Have a question about your meal access?</p>
          <a className="text-[10px] font-semibold text-forest no-underline hover:text-forest-dark" href="mailto:support@mytrack.example">Contact support →</a>
        </div>
        <a className="mt-5 flex items-center gap-3 border-t border-[#dee2e6] pt-5 text-left no-underline" href="#profile">
          <span className="grid size-9 place-items-center rounded-full bg-[#f8f9fa] text-[10px] font-bold text-forest">AN</span>
          <span><strong className="block text-[11px] font-semibold text-ink">{member.name}</strong><small className="mt-1 block text-[9px] text-[#666666]">{member.id}</small></span>
        </a>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#dee2e6] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="lg:hidden"><Brand /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#666666] lg:flex">
            <a className="text-[#666666] no-underline hover:text-forest" href="/">MyTrack</a>
            <Icon name="chevron" size={14} /><span className="font-semibold text-[#333333]">My dashboard</span>
          </div>
          <a className="ml-auto rounded-md border border-[#dee2e6] px-3 py-2 text-[10px] font-medium text-[#666666] no-underline transition hover:bg-[#f8f9fa] hover:text-forest" href="/login">Sign out</a>
        </header>

        <main className="mx-auto max-w-[1180px] scroll-mt-20 px-5 pb-10 pt-7 md:px-8 md:pt-9" id="overview">
          <nav aria-label="Customer sections" className="mb-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {[
              { label: 'Overview', href: '#overview' },
              { label: 'Meal pass', href: '#meal-pass' },
              { label: 'Activity', href: '#activity' },
              { label: 'Profile', href: '#profile' },
            ].map((item) => (
              <a className="shrink-0 rounded-full border border-[#dee2e6] bg-white px-3 py-2 text-[10px] font-medium text-[#666666] no-underline transition hover:border-[#dee2e6] hover:text-forest" href={item.href} key={item.label}>{item.label}</a>
            ))}
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[9px] font-bold tracking-[1.5px] text-forest">YOUR MEAL ACCESS</span>
              <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Welcome, {member.name.split(' ')[0]}</h1>
              <p className="m-0 text-[12px] text-[#666666]">Your meal pass and activity, together in one place.</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dee2e6] bg-[#f8f9fa] px-3 py-2 text-[10px] font-medium text-[#2c3e50]"><span className="size-1.5 rounded-full bg-[#2c3e50]" />Account active</span>
          </div>

          <div className="mt-5 rounded-md border border-[#f5c6cb] bg-[#fdecea] px-4 py-3 text-[10px] leading-[1.7] text-[#b42318]" role="note">
            Customer dashboard preview — this page uses sample member information. Your pass and activity will come from your account when connected to the meal service.
          </div>

          <section aria-label="Your meal pass" className="mt-5 grid scroll-mt-20 gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)]" id="meal-pass">
            <article className="overflow-hidden rounded-lg border border-[#dee2e6] bg-white">
              <div className="flex items-start justify-between gap-4 border-b border-[#dee2e6] px-5 py-4 md:px-6">
                <div><h2 className="m-0 text-[14px] font-semibold">Your meal pass</h2><p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Show this QR code when you check in for a meal.</p></div>
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#f8f9fa] text-forest"><Icon name="pass" size={19} /></span>
              </div>
              <div className="grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_220px] md:items-center md:px-6 md:py-6">
                <div>
                  <span className="text-[9px] font-bold tracking-[1.1px] text-[#666666]">MEMBER ID</span>
                  <p className="mb-0 mt-1 text-[24px] font-semibold tracking-[-1px] text-forest">{member.id}</p>
                  <p className="mb-0 mt-2 text-[12px] font-medium text-[#333333]">{member.program}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#2c3e50]">{member.mealType} access</span>
                    <span className="rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#666666]">Active</span>
                  </div>
                  <button className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-forest px-4 text-[10px] font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!qrImage} onClick={downloadQrCode} type="button">
                    <Icon name="download" size={15} />Download QR code
                  </button>
                  <p className="mb-0 mt-2 text-[9px] text-[#666666]">Keep a copy on your phone or print it for quick check-ins.</p>
                  {qrError && <p className="mb-0 mt-3 text-[10px] text-[#b42318]" role="alert">{qrError}</p>}
                </div>
                <div className="mx-auto grid min-h-[220px] w-full max-w-[220px] place-items-center rounded-lg border border-[#dee2e6] bg-[#f8f9fa] p-3">
                  {qrImage
                    ? <img alt={`QR code for member ${member.id}`} className="size-[190px]" height="190" src={qrImage} width="190" />
                    : !qrError && <span aria-live="polite" className="text-[10px] text-[#666666]">Preparing your QR pass…</span>}
                </div>
              </div>
            </article>

            <article className="rounded-lg border border-[#dee2e6] bg-white p-5 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <div><h2 className="m-0 text-[14px] font-semibold">Your access</h2><p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Program details assigned to your pass</p></div>
                <span className="grid size-9 place-items-center rounded-md bg-[#fdecea] text-[#b42318]"><Icon name="meal" size={19} /></span>
              </div>
              <dl className="mb-0 mt-5 divide-y divide-[#dee2e6]">
                <div className="flex items-center justify-between gap-3 py-3 text-[10px]"><dt className="text-[#666666]">Program</dt><dd className="m-0 text-right font-semibold text-[#333333]">{member.program}</dd></div>
                <div className="flex items-center justify-between gap-3 py-3 text-[10px]"><dt className="text-[#666666]">Eligible meal</dt><dd className="m-0 font-semibold text-[#333333]">{member.mealType}</dd></div>
                <div className="flex items-center justify-between gap-3 py-3 text-[10px]"><dt className="text-[#666666]">Pass status</dt><dd className="m-0 inline-flex items-center gap-1.5 font-semibold text-[#2c3e50]"><Icon name="check" size={13} />Active</dd></div>
              </dl>
              <a className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold text-forest no-underline hover:text-forest-dark" href="#profile">View profile <Icon name="chevron" size={14} /></a>
            </article>
          </section>

          <section aria-label="Account summary" className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Meals recorded', value: member.mealsRecorded, icon: 'meal', iconClass: 'bg-[#f8f9fa] text-forest' },
              { label: 'Active program', value: '1', icon: 'overview', iconClass: 'bg-[#f8f9fa] text-[#2c3e50]' },
              { label: 'Eligible meal type', value: '1', icon: 'pass', iconClass: 'bg-[#fdecea] text-[#b42318]' },
            ].map((stat) => (
              <article className="flex items-center gap-3 rounded-lg border border-[#dee2e6] bg-white p-4" key={stat.label}>
                <span className={`grid size-10 shrink-0 place-items-center rounded-md ${stat.iconClass}`}><Icon name={stat.icon} size={18} /></span>
                <div><span className="block text-[10px] text-[#666666]">{stat.label}</span><strong className="mt-1 block text-[20px] font-semibold">{stat.value}</strong></div>
              </article>
            ))}
          </section>

          <section className="mt-5 scroll-mt-20 rounded-lg border border-[#dee2e6] bg-white" id="activity">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#dee2e6] px-4 py-4 md:px-5">
              <div><h2 className="m-0 text-[14px] font-semibold">Recent meal activity</h2><p className="mb-0 mt-1.5 text-[10px] text-[#666666]">A record of your latest check-in</p></div>
              <span className="rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#2c3e50]">1 check-in</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-5">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-[#f8f9fa] text-forest"><Icon name="meal" size={17} /></span>
                <div><strong className="block text-[11px] font-semibold text-[#333333]">{member.mealType} · {member.program}</strong><span className="mt-1 block text-[9px] text-[#666666]">{member.location} · Today, {member.lastCheckIn}</span></div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#2c3e50]"><span className="size-1.5 rounded-full bg-[#2c3e50]" />Verified</span>
            </div>
            <div className="border-t border-[#dee2e6] px-5 py-3 text-[9px] text-[#666666]">Activity shown here is sample data and is not synced to a live account.</div>
          </section>

          <section className="mt-5 scroll-mt-20 rounded-lg border border-[#dee2e6] bg-white p-5 md:p-6" id="profile">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[9px] font-bold tracking-[1.2px] text-forest">ACCOUNT DETAILS</span>
                <h2 className="mb-0 mt-2 text-[14px] font-semibold">My profile</h2>
              </div>
              <span className="grid size-11 place-items-center rounded-full bg-[#f8f9fa] text-[12px] font-bold text-forest">AN</span>
            </div>
            <dl className="mb-0 mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <div><dt className="text-[9px] text-[#666666]">Full name</dt><dd className="mb-0 mt-1 text-[11px] font-medium text-[#333333]">{member.name}</dd></div>
              <div><dt className="text-[9px] text-[#666666]">Email address</dt><dd className="mb-0 mt-1 text-[11px] font-medium text-[#333333]">{member.email}</dd></div>
              <div><dt className="text-[9px] text-[#666666]">Member ID</dt><dd className="mb-0 mt-1 text-[11px] font-medium text-[#333333]">{member.id}</dd></div>
              <div><dt className="text-[9px] text-[#666666]">Assigned program</dt><dd className="mb-0 mt-1 text-[11px] font-medium text-[#333333]">{member.program}</dd></div>
            </dl>
          </section>

          <footer className="py-5 text-[9px] text-[#666666]">© 2026 MyTrack · Customer dashboard preview</footer>
        </main>
      </div>
    </div>
  )
}

export default CustomerDashboard
