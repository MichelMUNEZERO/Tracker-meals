import CallToAction from '../src/components/landing/CallToAction'

const features = [
  {
    number: '01',
    icon: 'scan',
    title: 'Quick, simple check-ins',
    description:
      'Scan a meal pass in seconds and keep the line moving without paper lists or guesswork.',
  },
  {
    number: '02',
    icon: 'chart',
    title: 'A clearer picture',
    description:
      'See meal activity as it happens and understand what is being served across your program.',
  },
  {
    number: '03',
    icon: 'people',
    title: 'Everyone in sync',
    description:
      'Give coordinators, service teams, and members a shared, up-to-date view of meal access.',
  },
]

const steps = [
  {
    number: '1',
    title: 'Set up your program',
    description: 'Organize your meal service and the people it supports in one place.',
  },
  {
    number: '2',
    title: 'Scan at the serving point',
    description: 'Verify each meal pass with a fast scan from your team’s device.',
  },
  {
    number: '3',
    title: 'Keep track with ease',
    description: 'Review clear records and stay on top of daily meal activity.',
  },
]

function Icon({ name, size = 20 }) {
  const sharedProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'scan') {
    return (
      <svg {...sharedProps}>
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" />
      </svg>
    )
  }

  if (name === 'chart') {
    return (
      <svg {...sharedProps}>
        <path d="M4 19V5m0 14h16" />
        <path d="m7 15 4-4 3 2 6-7" />
        <path d="M16 6h4v4" />
      </svg>
    )
  }

  if (name === 'people') {
    return (
      <svg {...sharedProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1zM16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8v.2h-4" />
      </svg>
    )
  }

  if (name === 'arrow') {
    return (
      <svg {...sharedProps}>
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </svg>
    )
  }

  return (
    <svg {...sharedProps}>
      <path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" />
      <path d="M8.5 12h7" />
    </svg>
  )
}

function Brand({ footer = false }) {
  return (
    <a
      className={`inline-flex items-center gap-2.5 font-bold tracking-[-1.1px] text-ink no-underline ${footer ? 'text-lg' : 'text-[22px]'}`}
      href="/"
      aria-label="MyTrack home"
    >
      <span className={`grid place-items-center rounded-[10px] bg-forest text-white ${footer ? 'size-[29px]' : 'size-[35px]'}`}>
        <Icon name="meal" size={footer ? 18 : 20} />
      </span>
      <span>mytrack<span className="text-peach">.</span></span>
    </a>
  )
}

function MealPassPreview() {
  return (
    <div className="relative grid min-h-[440px] place-items-center max-md:min-h-[390px]" aria-label="Preview of the MyTrack meal dashboard">
      <div className="absolute size-[460px] rounded-full border border-forest/15 max-lg:size-[390px]" />
      <div className="absolute size-[385px] rounded-full border border-forest/15 max-lg:size-[330px]" />
      <div className="relative z-10 w-[min(390px,88%)] rotate-1 rounded-xl border border-ink/10 bg-white p-5 shadow-[0_24px_70px_rgba(34,57,42,0.12)] max-md:p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px] font-bold tracking-tight">
            <span className="grid size-[25px] place-items-center rounded-md bg-forest text-white"><Icon name="meal" size={17} /></span>
            MyTrack
          </div>
          <span className="grid size-[29px] place-items-center rounded-full bg-[#e9eee7] text-[9px] font-bold text-[#526553]">JM</span>
        </div>
        <div className="mb-[15px] mt-[27px] flex items-end justify-between">
          <div>
            <span className="text-[8px] font-bold tracking-[1px] text-[#97a099]">TUESDAY, 12:30 PM</span>
            <h2 className="mb-0 mt-1.5 text-base font-semibold tracking-tight">Good afternoon, James</h2>
          </div>
          <span className="flex items-center gap-1.5 text-[8px] text-[#6f7a72] max-lg:hidden"><span className="size-1.5 rounded-full bg-[#6aa47b]" />Meal service open</span>
        </div>
        <div className="flex min-h-[153px] items-center justify-between rounded-lg bg-[radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.12)_0_2px,transparent_3px),linear-gradient(125deg,#245b41,#1a4936)] bg-[length:18px_18px,auto] p-[18px] text-white">
          <div className="flex flex-col items-start">
            <span className="text-[8px] font-bold tracking-[1px] text-[#b7d1bd]">YOUR MEAL PASS</span>
            <strong className="mt-2.5 text-[19px] font-semibold tracking-tight">Lunch access</strong>
            <span className="mt-1 text-[9px] text-[#d3e2d6]">Ready to scan · Today</span>
            <span className="mt-[19px] text-[8px] tracking-[1px] text-[#b9d1be]">MT-2048-071</span>
          </div>
          <div className="relative size-[79px] shrink-0 overflow-hidden rounded border-[6px] border-white bg-[repeating-conic-gradient(#234e3a_0_25%,#fff_0_50%)] bg-[length:10px_10px]" aria-hidden="true">
            <span className="absolute left-0 top-0 size-[19px] border-4 border-[#234e3a] bg-white after:absolute after:inset-[3px] after:bg-[#234e3a]" />
            <span className="absolute right-0 top-0 size-[19px] border-4 border-[#234e3a] bg-white after:absolute after:inset-[3px] after:bg-[#234e3a]" />
            <span className="absolute bottom-0 left-0 size-[19px] border-4 border-[#234e3a] bg-white after:absolute after:inset-[3px] after:bg-[#234e3a]" />
          </div>
        </div>
        <div className="pt-[17px]">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span>Today at a glance</span>
            <span className="flex items-center gap-1 text-[8px] font-normal text-[#6f7a72]"><span className="size-1.5 rounded-full bg-[#6aa47b]" />Updated just now</span>
          </div>
          <div className="mt-[11px] flex gap-2.5">
            <div className="grid min-h-[66px] flex-1 grid-cols-[25px_1fr] grid-rows-2 items-center gap-x-2 rounded-md bg-[#f7f8f5] p-2">
              <span className="row-span-2 grid size-[25px] place-items-center rounded-md bg-[#e4efe4] text-[#35714e]"><Icon name="people" size={16} /></span>
              <span className="self-end text-[8px] text-[#818a83]">Meals served</span><strong className="mt-[3px] self-start text-[10px]">Today</strong>
            </div>
            <div className="grid min-h-[66px] flex-1 grid-cols-[25px_1fr] grid-rows-2 items-center gap-x-2 rounded-md bg-[#f7f8f5] p-2">
              <span className="row-span-2 grid size-[25px] place-items-center rounded-md bg-[#f8ece3] text-[#bd7953]"><Icon name="scan" size={16} /></span>
              <span className="self-end text-[8px] text-[#818a83]">Fast check-in</span><strong className="mt-[3px] self-start text-[10px]">One scan</strong>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[34px] right-[-3px] z-20 flex items-center gap-2 rounded-lg border border-[#edf0eb] bg-white px-[13px] py-[11px] shadow-[0_12px_30px_rgba(34,57,42,0.1)] max-md:bottom-[17px] max-md:right-0">
        <span className="grid size-[31px] place-items-center rounded-md bg-mint text-forest"><Icon name="scan" size={17} /></span>
        <span><strong className="block text-[10px]">Pass verified</strong><small className="mt-[3px] block text-[8px] text-[#859087]">Check-in complete</small></span>
        <span className="ml-1 grid size-[17px] place-items-center rounded-full bg-[#6fa17a] text-[10px] text-white">✓</span>
      </div>
    </div>
  )
}

function LandingPage() {
  return (
    <main className="overflow-hidden">
      <header className="relative z-20 bg-[#fbfcf9]">
        <nav className="mx-auto flex h-[82px] w-[min(1160px,calc(100%-40px))] items-center justify-between md:w-[min(1160px,calc(100%-64px))]">
          <Brand />
          <div className="ml-[60px] hidden items-center gap-[38px] md:flex">
            <a className="text-[13px] font-medium text-[#53615a] no-underline transition hover:text-forest" href="#features">Why MyTrack</a>
            <a className="text-[13px] font-medium text-[#53615a] no-underline transition hover:text-forest" href="#how-it-works">How it works</a>
          </div>
          <details className="relative md:hidden">
            <summary aria-label="Open site navigation" className="grid size-10 cursor-pointer list-none place-items-center rounded-md border border-[#d5e2d7] text-forest [&::-webkit-details-marker]:hidden">
              <svg aria-hidden="true" fill="none" height="19" viewBox="0 0 24 24" width="19" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 grid w-44 gap-1 rounded-md border border-[#e5eae4] bg-white p-2 shadow-lg">
              <a className="rounded px-3 py-2.5 text-sm text-[#53615a] no-underline hover:bg-[#f5f7f3]" href="#features">Why MyTrack</a>
              <a className="rounded px-3 py-2.5 text-sm text-[#53615a] no-underline hover:bg-[#f5f7f3]" href="#how-it-works">How it works</a>
            </div>
          </details>
          <a className="inline-flex items-center gap-2.5 rounded-md border border-[#d5e2d7] px-3 py-2 text-[11px] text-forest no-underline hover:bg-mint md:px-4 md:py-[11px] md:text-[13px]" href="/login">
            Log in <Icon name="arrow" size={16} />
          </a>
        </nav>
      </header>

      <section className="bg-[radial-gradient(ellipse_at_83%_30%,rgba(226,238,224,0.72),transparent_34%),linear-gradient(180deg,#fbfcf9_0%,#f6f8f3_100%)]" id="home">
        <div className="mx-auto grid min-h-[590px] w-[min(1160px,calc(100%-40px))] grid-cols-1 items-center gap-2 py-[55px] md:w-[min(1160px,calc(100%-64px))] md:grid-cols-2 md:gap-8 md:py-12 lg:py-[66px]">
          <div className="relative z-10 max-w-[525px] pb-3">
            <div className="inline-flex items-center gap-2 rounded border border-[#e1ebe0] bg-[#edf4ec] px-3 py-[9px] text-[10px] font-bold tracking-[1.55px] text-forest"><span className="size-[7px] rounded-full bg-[#6aa47b]" />MEALS, MADE EASIER</div>
            <h1 className="mb-[17px] mt-[23px] text-[clamp(47px,12vw,62px)] font-semibold leading-[1.06] tracking-[-3.4px] text-ink md:text-[clamp(48px,5.2vw,68px)] md:tracking-[-4.5px]">Good meals.<br /><span className="text-forest">Better tracking.</span></h1>
            <p className="max-w-[460px] text-sm leading-[1.8] text-muted md:text-[15px]">A simpler way to manage meal access. MyTrack brings people, meal check-ins, and daily records together—so your team can focus on serving with care.</p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 md:mt-[29px]">
              <a className="inline-flex min-h-[45px] items-center justify-center gap-3 rounded-md border border-forest bg-forest px-[13px] text-[11px] font-semibold text-white no-underline shadow-[0_7px_16px_rgba(32,89,67,0.14)] transition hover:-translate-y-0.5 hover:bg-forest-dark md:min-h-12 md:px-[17px] md:text-xs" href="#how-it-works">See how it works <Icon name="arrow" size={18} /></a>
              <a className="inline-flex min-h-[45px] items-center justify-center rounded-md border border-[#e4e9e3] bg-white px-[13px] text-[11px] font-semibold text-[#4a5750] no-underline transition hover:border-[#b7cdbb] md:min-h-12 md:px-[17px] md:text-xs" href="#features">Explore the platform</a>
            </div>
            <div className="mt-5 flex items-center gap-2.5 text-[11px] text-[#78827c] md:mt-[27px]">
              <span className="grid size-[26px] place-items-center rounded-full bg-[#e7f0e5] text-forest"><Icon name="scan" size={16} /></span>
              Simple for your team. Clear for everyone.
            </div>
          </div>
          <MealPassPreview />
        </div>
        <div className="mx-auto flex h-[47px] w-[min(1160px,calc(100%-40px))] items-center gap-2 text-[7px] tracking-[0.7px] text-[#819087] md:h-[55px] md:w-[min(1160px,calc(100%-64px))] md:gap-[14px] md:text-[9px] md:tracking-[1.15px]">
          <span>BUILT FOR BETTER MEAL EXPERIENCES</span><span className="h-px w-[22px] bg-[#c9d6c9] md:w-[38px]" /><span className="text-[9px] tracking-normal text-[#6e7c72] md:text-[10px]">One thoughtful step at a time</span>
        </div>
      </section>

      <section className="mx-auto max-w-[1080px] px-5 pb-[75px] pt-[72px] md:px-8 md:pb-[102px] md:pt-[98px]" id="features">
        <div className="mx-auto max-w-[550px] text-center">
          <span className="text-[10px] font-bold tracking-[1.55px] text-forest">A BETTER WAY TO SERVE</span>
          <h2 className="mb-3 mt-[15px] text-[34px] font-semibold leading-[1.15] tracking-[-1.7px] text-ink md:text-[40px] md:tracking-[-2px]">Less time managing.<br /><span className="text-forest">More time caring.</span></h2>
          <p className="text-[13px] leading-[1.8] text-muted">Everything you need to make meal access feel effortless—for your team and the people you serve.</p>
        </div>
        <div className="mt-[33px] grid gap-[11px] md:mt-12 md:grid-cols-3 md:gap-[17px]">
          {features.map((feature) => (
            <article className="min-h-[205px] rounded-lg border border-[#e9ede8] bg-[#fbfcfa] p-[18px] transition hover:-translate-y-1 hover:shadow-[0_13px_28px_rgba(34,57,42,0.07)] md:px-[22px] md:pb-[23px] md:pt-[22px]" key={feature.number}>
              <div className="flex items-center justify-between">
                <span className="grid size-[43px] place-items-center rounded-[9px] bg-[#e8f1e7] text-forest"><Icon name={feature.icon} size={22} /></span>
                <span className="text-[10px] tracking-[1px] text-[#a4ada5]">{feature.number}</span>
              </div>
              <h3 className="mb-2 mt-[15px] text-[15px] font-semibold tracking-tight md:mt-5">{feature.title}</h3>
              <p className="max-w-[290px] text-[11px] leading-[1.75] text-muted">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1080px] grid-cols-1 gap-9 bg-[#f5f7f2] px-5 py-[72px] md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-[85px] md:px-8 md:py-[93px]" id="how-it-works">
        <div className="max-w-[380px]">
          <span className="text-[10px] font-bold tracking-[1.55px] text-forest">GETTING STARTED IS EASY</span>
          <h2 className="mb-3 mt-4 text-[34px] font-semibold leading-[1.15] tracking-[-1.7px] md:text-[40px] md:tracking-[-2px]">Three steps.<br /><span className="text-forest">A smoother service.</span></h2>
          <p className="text-[13px] leading-[1.8] text-muted">MyTrack keeps the process straightforward from the first setup to every daily check-in.</p>
          <a className="mt-[23px] inline-flex items-center gap-2.5 text-[11px] font-bold text-forest no-underline hover:text-forest-dark" href="/login">Make meal tracking simpler <Icon name="arrow" size={17} /></a>
        </div>
        <div className="border-t border-[#dce4dc]">
          {steps.map((step) => (
            <article className="grid min-h-[88px] grid-cols-[35px_1fr_18px] items-center gap-2.5 border-b border-[#dce4dc] md:min-h-[94px] md:grid-cols-[38px_1fr_20px] md:gap-[15px]" key={step.number}>
              <span className="grid size-8 place-items-center rounded-full bg-[#e3ede2] text-[11px] font-bold text-forest">{step.number}</span>
              <div><h3 className="text-[13px] font-semibold">{step.title}</h3><p className="mt-1.5 text-[10px] leading-relaxed text-muted">{step.description}</p></div>
              <Icon name="arrow" size={18} />
            </article>
          ))}
        </div>
      </section>

      <CallToAction />

      <footer className="mx-auto flex min-h-[100px] max-w-[1080px] flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#edf0eb] px-5 py-[19px] md:min-h-[78px] md:flex-nowrap md:gap-[25px] md:px-8 md:py-[15px]">
        <Brand footer />
        <p className="order-1 w-full text-[10px] text-[#839087] md:order-none md:w-auto">Thoughtful meal tracking, made simple.</p>
        <address className="order-2 flex w-full flex-col gap-1 text-[10px] not-italic text-[#839087] md:order-none md:w-auto md:flex-row md:gap-3">
          <a className="no-underline hover:text-forest" href="mailto:michelmunezero@gmail.com">michelmunezero@gmail.com</a>
          <a className="no-underline hover:text-forest" href="tel:+275976546789">+275976546789</a>
        </address>
        <span className="ml-auto text-[10px] text-[#839087]">© MyTrack</span>
      </footer>
    </main>
  )
}

export default LandingPage
