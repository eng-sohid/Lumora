const TOP_LINK = '#top'
const HERO_COPY = {
  headlineFirst: 'Where research',
  headlineSecond: 'starts to bloom.',
  description: "Turn scattered data into clear answers. Track companies, compare markets and spot what's next, all in one place.",
  action: 'See how it works',
} as const
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[3px]'

export default function Hero() {
  return (
    <section id="top" className="relative z-10 flex min-h-[100svh] w-full flex-col overflow-hidden">
      <div className="relative z-10 flex flex-1 items-center justify-center px-5 pb-28 pt-24 text-center">
        <div className="w-full max-w-4xl -translate-y-2">
          <h1
            className="animate-enter font-hand text-[2.6rem] leading-[1.12] tracking-wide xs:text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] 3xl:text-[6.5rem] motion-reduce:!animate-none motion-reduce:!opacity-100"
            style={{ opacity: 0, animationDelay: '0.15s', textShadow: '0 4px 24px rgba(6,48,95,.55)' }}
          >
            {HERO_COPY.headlineFirst}<br />{HERO_COPY.headlineSecond}
          </h1>
          <p
            className="animate-enter mx-auto mt-5 max-w-[19rem] text-[13px] text-white/90 sm:max-w-md sm:text-[15px] lg:max-w-xl lg:text-base motion-reduce:!animate-none motion-reduce:!opacity-100"
            style={{ opacity: 0, animationDelay: '0.4s', textShadow: '0 1px 12px rgba(6,48,95,.5)' }}
          >
            {HERO_COPY.description}
          </p>
          <a
            href={TOP_LINK}
            className={`group animate-enter mt-7 inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-[13px] font-medium text-slate-800 shadow-xl shadow-black/15 transition-transform duration-300 hover:scale-[1.03] active:scale-[.98] sm:mt-8 sm:text-sm motion-reduce:!animate-none motion-reduce:!opacity-100 motion-reduce:transition-none ${FOCUS}`}
            style={{ opacity: 0, animationDelay: '0.6s' }}
          >
            <span>{HERO_COPY.action}</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-900 transition-transform duration-300 group-hover:rotate-45">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3.5 10.5l7-7M4.5 3.5h6v6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
