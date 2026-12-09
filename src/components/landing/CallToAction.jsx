function MealIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[82px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" />
      <path d="M8.5 12h7" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[18px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  )
}

function CallToAction() {
  return (
    <section className="mx-auto max-w-[1080px] px-5 py-[55px] md:px-8 md:py-[82px]">
      <div className="relative flex min-h-[290px] items-center overflow-hidden rounded-[11px] bg-[#2c3e50] px-[25px] py-[37px] text-white md:min-h-[285px] md:px-[63px] md:py-12">
        <span className="absolute -right-20 -top-[170px] size-[470px] rounded-full bg-white/[0.045]" />
        <span className="absolute -bottom-[260px] right-[240px] size-[380px] rounded-full bg-white/[0.045]" />
        <div className="relative z-10 max-w-[440px]">
          <span className="text-[9px] font-bold tracking-[1.55px] text-[#e9ecef]">A LITTLE MORE CLARITY, EVERY DAY</span>
          <h2 className="mb-2 mt-[13px] text-[34px] font-semibold leading-[1.08] tracking-[-1.9px] md:text-[39px]">Make every meal<br />count for more.</h2>
          <p className="text-[11px] text-[#666666]">Bring your meal service into focus with simple, thoughtful tracking.</p>
          <a className="mt-[21px] inline-flex min-h-[42px] items-center gap-3 rounded-md border border-white bg-white px-[17px] text-[10px] font-semibold text-forest no-underline hover:bg-[#f8f9fa]" href="/login">Get started <ArrowIcon /></a>
        </div>
        <div className="absolute right-[-55px] top-1/2 grid size-[125px] -translate-y-1/2 place-items-center rounded-full border border-white/25 text-[#e9ecef] opacity-55 md:right-[14%] md:size-[150px] md:opacity-100">
          <MealIcon />
          <span className="absolute -inset-[19px] rounded-full border border-white/15" />
          <span className="absolute -inset-[39px] rounded-full border border-white/15" />
        </div>
      </div>
    </section>
  )
}

export default CallToAction
