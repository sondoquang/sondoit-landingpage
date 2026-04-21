import Icon from './Icon'
import HeroCodeCard from './HeroCodeCard'

type HeroProps = {
  headline?: string
  cta?: string
}

const avatars = [
  { bg: '#D97757', ch: 'TH' },
  { bg: '#9F4A30', ch: 'LA' },
  { bg: '#524B3D', ch: 'QV' },
  { bg: '#E3814A', ch: 'MN' },
  { bg: '#2F7D4F', ch: 'DT' },
]

export default function Hero({
  headline = 'làm được việc',
  cta = 'Bắt đầu học miễn phí',
}: HeroProps) {
  return (
    <section className="relative max-w-page mx-auto px-5 pt-12 pb-8 lg:px-8 lg:pt-18 lg:pb-14 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
      <div className="relative z-[2]">
        {/* Eyebrow badge with pulsing dot */}
        <div className="flex items-center gap-2.5 mb-5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-700 bg-brand-50 px-3 py-1.5 rounded-full uppercase tracking-[0.06em] border border-brand-100">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulseRing" />
            Khoá học 2026 · Cập nhật liên tục
          </span>
        </div>

        {/* Headline */}
        <h1 className="m-0 text-[clamp(36px,7vw,56px)] lg:text-[clamp(44px,6vw,72px)] leading-[1.05] tracking-[-0.035em] font-extrabold text-fg">
          Học lập trình<br />
          kiểu{' '}
          <span className="relative inline-block text-brand-600">
            {headline}
            <span className="absolute left-0 right-0 -bottom-1 h-2.5 bg-brand-200 rounded-xs -z-10 opacity-70" />
          </span>
          .
        </h1>

        {/* Lede */}
        <p className="text-[19px] leading-[1.55] text-fg-muted mt-6 max-w-[540px]">
          Từ người đang đi làm, cho người muốn đi làm. Ngắn gọn, thực chiến, có bài tập chấm tự động — không lý thuyết suông, không video dài lê thê.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 mt-9 items-stretch sm:items-center flex-wrap">
          <button
            type="button"
            className="bg-brand-500 text-white border-0 text-[15px] font-semibold px-5 py-3.5 rounded-lg cursor-pointer shadow-brand inline-flex gap-2 items-center justify-center transition hover:bg-brand-600"
          >
            {cta}
            <Icon name="arrow" size={16} />
          </button>
          <button
            type="button"
            className="bg-transparent border border-border-strong text-fg text-[15px] font-semibold px-5 py-3 rounded-lg cursor-pointer inline-flex gap-2 items-center justify-center hover:bg-cream-100 transition"
          >
            <Icon name="play" size={14} />
            Xem demo 90 giây
          </button>
        </div>

        {/* Sub note */}
        <div className="mt-4 flex items-center gap-2.5 text-fg-subtle text-[13px]">
          <Icon name="check" size={14} className="text-success" />
          Không cần thẻ tín dụng · Truy cập ngay bài 1
        </div>

        {/* Proof row */}
        <div className="flex gap-8 mt-11 pt-7 border-t border-dashed border-border-strong flex-wrap">
          <div>
            <div className="flex items-center">
              {avatars.map((a, i) => (
                <div
                  key={i}
                  className="w-[26px] h-[26px] rounded-full border-2 border-bg -ml-2 first:ml-0 font-sans text-[11px] font-bold text-white flex items-center justify-center"
                  style={{ background: a.bg }}
                >
                  {a.ch}
                </div>
              ))}
            </div>
            <div className="text-xs text-fg-subtle mt-2 tracking-[0.1]">12.400+ bạn đang học</div>
          </div>
          <div>
            <div className="text-[26px] font-extrabold tracking-tight text-fg">
              38 <span className="text-sm text-fg-subtle font-medium">khoá</span>
            </div>
            <div className="text-xs text-fg-subtle mt-0.5">Thực chiến, có dự án</div>
          </div>
          <div>
            <div className="text-[26px] font-extrabold tracking-tight text-fg">
              4,8<span className="text-brand-500 ml-1">★</span>
            </div>
            <div className="text-xs text-fg-subtle mt-0.5">Trung bình 1.830 đánh giá</div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[620px] lg:max-w-none">
        <HeroCodeCard />
      </div>
    </section>
  )
}
