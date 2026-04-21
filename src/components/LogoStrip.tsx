export default function LogoStrip() {
  const logoClass = 'font-bold text-stone-600 text-[22px] tracking-tight font-sans flex items-center gap-2'
  return (
    <section className="max-w-page mx-auto px-5 pt-2 pb-10 lg:px-8 lg:pb-14">
      <div className="text-center text-xs font-semibold text-fg-subtle tracking-[0.12em] uppercase mb-7">
        Học viên SonDoIT đang đi làm tại
      </div>
      <div className="flex items-center justify-center lg:justify-between gap-5 lg:gap-8 flex-wrap opacity-70">
        <div className={logoClass}>
          <span className="w-2 h-2 rounded-full bg-stone-500" />
          VNG
        </div>
        <div className={`${logoClass} font-mono text-[18px]`}>&lt;tiki /&gt;</div>
        <div className={logoClass}>
          MoMo<span className="text-brand-500">.</span>
        </div>
        <div className={logoClass}>
          shopee<span className="text-brand-500">●</span>
        </div>
        <div className={logoClass}>FPT Software</div>
        <div className={`${logoClass} italic`}>Zalo</div>
        <div className={logoClass}>Techcombank</div>
      </div>
    </section>
  )
}
