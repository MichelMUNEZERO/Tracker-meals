import { useEffect, useState } from 'react'
import Icon from '../src/components/common/Icon'
import { getCustomerProfile } from '../src/services/customerProfile'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'

const defaultMember = {
  id: 'MT-2048',
  name: 'Amara Niyonzima',
  email: 'amara.n@example.org',
  program: 'Community Lunch',
  mealType: 'Lunch',
  mealsRecorded: 18,
  location: 'Kigali Centre',
  lastCheckIn: '12:42 PM',
}


function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function CustomerDashboard() {
  const [member] = useState(() => ({ ...defaultMember, ...getCustomerProfile() }))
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
  }, [member.id])

  function downloadQrCode() {
    if (!qrImage) return

    const link = document.createElement('a')
    link.href = qrImage
    link.download = `kamuta-ltd-${member.id}-qr.png`
    link.click()
  }

  return (
    <CustomerWorkspace currentPage="Overview">
      <div className="scroll-mt-20" id="overview">

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-[1.5px] text-forest">YOUR MEAL ACCESS</span>
              <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Welcome, {member.name.split(' ')[0]}</h1>
              <p className="m-0 text-[12px] text-muted">Your meal pass and activity, together in one place.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs font-medium text-primary"><span className="size-1.5 rounded-full bg-primary" />Account active</span>
              {member.avatar
                ? <img alt={`${member.name}'s profile`} className="size-11 rounded-full border border-border object-cover" src={member.avatar} />
                : <span aria-label={`${member.name}'s profile`} className="grid size-11 place-items-center rounded-full border border-border bg-white text-forest"><Icon name="profile" size={19} /></span>}
            </div>
          </div>

          <div className="mt-5 rounded-md border border-danger-border bg-danger-soft px-4 py-3 text-xs leading-[1.7] text-danger" role="note">
            Customer dashboard preview — this page uses sample member information. Your pass and activity will come from your account when connected to the meal service.
          </div>

          <section aria-label="Your meal pass" className="mt-5 grid scroll-mt-20 gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)]" id="meal-pass">
            <article className="overflow-hidden rounded-lg border border-border bg-white">
              <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 md:px-6">
                <div><h2 className="m-0 text-[14px] font-semibold">Your meal pass</h2><p className="mb-0 mt-1.5 text-xs text-muted">Show this QR code when you check in for a meal.</p></div>
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-background text-forest"><Icon name="pass" size={19} /></span>
              </div>
              <div className="grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_220px] md:items-center md:px-6 md:py-6">
                <div>
                  <span className="text-xs font-bold tracking-[1.1px] text-muted">MEMBER ID</span>
                  <p className="mb-0 mt-1 text-[24px] font-semibold tracking-[-1px] text-forest">{member.id}</p>
                  <p className="mb-0 mt-2 text-[12px] font-medium text-ink">{member.program}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary">{member.mealType} access</span>
                    <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-muted">Active</span>
                  </div>
                  <button className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-forest px-4 text-xs font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!qrImage} onClick={downloadQrCode} type="button">
                    <Icon name="download" size={15} />Download QR code
                  </button>
                  <p className="mb-0 mt-2 text-xs text-muted">Keep a copy on your phone or print it for quick check-ins.</p>
                  {qrError && <p className="mb-0 mt-3 text-xs text-danger" role="alert">{qrError}</p>}
                </div>
                <div className="mx-auto grid min-h-[220px] w-full max-w-[220px] place-items-center rounded-lg border border-border bg-background p-3">
                  {qrImage
                    ? <img alt={`QR code for member ${member.id}`} className="size-[190px]" height="190" src={qrImage} width="190" />
                    : !qrError && <span aria-live="polite" className="text-xs text-muted">Preparing your QR pass…</span>}
                </div>
              </div>
            </article>

            <article className="rounded-lg border border-border bg-white p-5 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <div><h2 className="m-0 text-[14px] font-semibold">Your access</h2><p className="mb-0 mt-1.5 text-xs text-muted">Program details assigned to your pass</p></div>
                <span className="grid size-9 place-items-center rounded-md bg-danger-soft text-danger"><Icon name="meal" size={19} /></span>
              </div>
              <dl className="mb-0 mt-5 divide-y divide-border">
                <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Program</dt><dd className="m-0 text-right font-semibold text-ink">{member.program}</dd></div>
                <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Eligible meal</dt><dd className="m-0 font-semibold text-ink">{member.mealType}</dd></div>
                <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Pass status</dt><dd className="m-0 inline-flex items-center gap-1.5 font-semibold text-primary"><Icon name="check" size={13} />Active</dd></div>
              </dl>
              <a className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/customer/meal-pass">Open full meal pass <Icon name="chevron" size={14} /></a>
            </article>
          </section>

          <section aria-label="Account summary" className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Meals recorded', value: member.mealsRecorded, icon: 'meal', iconClass: 'bg-background text-forest' },
              { label: 'Last check-in', value: member.lastCheckIn, icon: 'activity', iconClass: 'bg-background text-primary' },
              { label: 'Eligible meal', value: member.mealType, icon: 'pass', iconClass: 'bg-danger-soft text-danger' },
            ].map((stat) => (
              <article className="flex items-center gap-3 rounded-lg border border-border bg-white p-4" key={stat.label}>
                <span className={`grid size-10 shrink-0 place-items-center rounded-md ${stat.iconClass}`}><Icon name={stat.icon} size={18} /></span>
                <div><span className="block text-xs text-muted">{stat.label}</span><strong className="mt-1 block text-[20px] font-semibold">{stat.value}</strong></div>
              </article>
            ))}
          </section>

          <section className="mt-5 scroll-mt-20 rounded-lg border border-border bg-white" id="activity">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
              <div><h2 className="m-0 text-[14px] font-semibold">Recent meal activity</h2><p className="mb-0 mt-1.5 text-xs text-muted">A record of your latest check-in</p></div>
              <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary">1 check-in</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-5">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-background text-forest"><Icon name="meal" size={17} /></span>
                <div><strong className="block text-[13px] font-semibold text-ink">{member.mealType} · {member.program}</strong><span className="mt-1 block text-xs text-muted">{member.location} · Today, {member.lastCheckIn}</span></div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary"><span className="size-1.5 rounded-full bg-primary" />Verified</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3 text-xs text-muted">
              <span>Activity shown here is sample data and is not synced to a live account.</span>
              <a className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/customer/activity">View all activity <Icon name="chevron" size={14} /></a>
            </div>
          </section>

          <section className="mt-5 scroll-mt-20 rounded-lg border border-border bg-white p-5 md:p-6" id="profile">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-[1.2px] text-forest">ACCOUNT DETAILS</span>
                <h2 className="mb-0 mt-2 text-[14px] font-semibold">My profile</h2>
              </div>
              <div className="flex items-center gap-3">
                {member.avatar
                  ? <img alt={`${member.name}'s profile`} className="size-11 rounded-full border border-border object-cover" src={member.avatar} />
                  : <span className="grid size-11 place-items-center rounded-full bg-background text-[12px] font-bold text-forest">{getInitials(member.name)}</span>}
                <a className="text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/customer/settings">Edit profile</a>
              </div>
            </div>
            <dl className="mb-0 mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <div><dt className="text-xs text-muted">Full name</dt><dd className="mb-0 mt-1 text-[13px] font-medium text-ink">{member.name}</dd></div>
              <div><dt className="text-xs text-muted">Email address</dt><dd className="mb-0 mt-1 text-[13px] font-medium text-ink">{member.email}</dd></div>
              <div><dt className="text-xs text-muted">Member ID</dt><dd className="mb-0 mt-1 text-[13px] font-medium text-ink">{member.id}</dd></div>
              <div><dt className="text-xs text-muted">Assigned program</dt><dd className="mb-0 mt-1 text-[13px] font-medium text-ink">{member.program}</dd></div>
            </dl>
          </section>

      </div>
    </CustomerWorkspace>
  )
}

export default CustomerDashboard
