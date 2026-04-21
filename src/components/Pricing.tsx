import { useState } from 'react'
import Icon from './Icon'

type Tier = {
  feat: boolean
  plan: string
  monthly: number | null
  yearly: number | null
  desc: string
  cta: string
  features: string[]
}

const tiers: Tier[] = [
  {
    feat: false,
    plan: 'Miễn phí',
    monthly: 0,
    yearly: 0,
    desc: 'Thử trước, không cần thẻ.',
    cta: 'Bắt đầu miễn phí',
    features: ['Truy cập 5 khoá cơ bản', 'Bài tập chấm tự động', 'Cộng đồng Discord SonDoIT', 'Không có mentor 1-1'],
  },
  {
    feat: true,
    plan: 'Pro',
    monthly: 299_000,
    yearly: 199_000,
    desc: 'Toàn bộ khoá, toàn bộ lộ trình, mentor hỗ trợ.',
    cta: 'Học Pro',
    features: ['Toàn bộ 38 khoá + khoá mới ra', 'Tất cả lộ trình đi làm', 'Mentor trả lời trong 24h', 'Pair coding 1-1 · 2 buổi/tháng', 'Chứng chỉ hoàn thành', 'Review CV + GitHub'],
  },
  {
    feat: false,
    plan: 'Doanh nghiệp',
    monthly: null,
    yearly: null,
    desc: 'Đào tạo cho team dev của công ty.',
    cta: 'Liên hệ tư vấn',
    features: ['Tài khoản cho ≥ 5 người', 'Lộ trình may đo theo dự án', 'Dashboard theo dõi học viên', 'SLA mentor riêng', 'Workshop on-site tuỳ chọn'],
  },
]

const fmt = (v: number | null) => v == null ? 'Tuỳ' : v === 0 ? '0đ' : (v / 1000).toFixed(0) + 'k'

export default function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="bg-cream-100 border-y border-border">
      <div className="max-w-page mx-auto px-5 py-12 md:px-6 md:py-16 lg:px-8 lg:py-24">
        <div className="text-center mb-10 max-w-[720px] mx-auto">
          <div className="text-xs font-semibold text-brand-600 tracking-caps uppercase">Học phí</div>
          <h2 className="text-[28px] md:text-[32px] lg:text-[44px] leading-[1.1] tracking-[-0.03em] font-bold m-0 mt-3 mb-3">
            Trả 1 lần tháng, học tất cả.
          </h2>
          <p className="text-[17px] text-fg-muted">
            Không bán từng khoá kiểu cũ. Mua Pro → mở khoá mọi thứ, tập trung học thay vì tính toán.
          </p>
          <div className="inline-flex gap-1 bg-white p-1 rounded-md border border-border mt-6">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`border-0 px-4 py-2 rounded-[7px] text-sm font-semibold cursor-pointer inline-flex items-center gap-2 ${!yearly ? 'bg-stone-900 text-white' : 'bg-transparent text-fg-muted hover:text-fg'}`}
            >
              Trả theo tháng
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`border-0 px-4 py-2 rounded-[7px] text-sm font-semibold cursor-pointer inline-flex items-center gap-2 ${yearly ? 'bg-stone-900 text-white' : 'bg-transparent text-fg-muted hover:text-fg'}`}
            >
              Trả năm <span className="bg-success-tint text-success text-[11px] px-1.5 py-px rounded-xs font-bold">-33%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch lg:max-w-none max-w-[520px] mx-auto">
          {tiers.map((t, i) => {
            const isFeat = t.feat
            const v = yearly ? t.yearly : t.monthly
            return (
              <div
                key={i}
                className={[
                  'rounded-[24px] p-8 flex flex-col gap-4 relative border',
                  isFeat ? 'bg-stone-900 text-cream-50 border-stone-900 shadow-lg lg:scale-[1.02]' : 'bg-white border-border',
                ].join(' ')}
              >
                {isFeat && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[11px] font-bold px-3 py-1 rounded-full tracking-caps uppercase shadow-brand">
                    Phổ biến nhất
                  </div>
                )}
                <div className={`text-[13px] font-bold tracking-caps uppercase ${isFeat ? 'text-brand-300' : 'text-brand-600'}`}>
                  {t.plan}
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[44px] font-extrabold tracking-[-0.03em]">{fmt(v)}</span>
                    <span className={`text-sm ${isFeat ? 'text-stone-400' : 'text-fg-muted'}`}>
                      {v == null ? '' : 'đ / tháng'}
                    </span>
                  </div>
                  <div className={`text-[13px] mt-1 ${isFeat ? 'text-stone-400' : 'text-fg-subtle'}`}>
                    {v == null ? 'Báo giá theo quy mô team' : yearly ? 'Trả 1 năm · huỷ bất kỳ lúc nào' : 'Huỷ bất kỳ lúc nào'}
                  </div>
                </div>
                <div className={`text-sm leading-[1.55] ${isFeat ? 'text-cream-100' : 'text-fg-muted'}`}>
                  {t.desc}
                </div>
                <button
                  type="button"
                  className={[
                    'border-0 px-[18px] py-3 rounded-md text-sm font-semibold cursor-pointer inline-flex gap-2 items-center justify-center',
                    isFeat ? 'bg-white text-stone-900' : i === 0 ? 'bg-cream-100 text-fg hover:bg-cream-200' : 'bg-cream-100 text-fg hover:bg-cream-200',
                  ].join(' ')}
                >
                  {t.cta} <Icon name="arrow" size={14} />
                </button>
                <div className={`h-px ${isFeat ? 'bg-white/10' : 'bg-border'} my-1`} />
                <div className="flex flex-col gap-3.5">
                  {t.features.map((f, j) => (
                    <div key={j} className="flex items-start gap-2.5 text-sm leading-[1.45]">
                      <Icon name="check" size={16} className={`flex-shrink-0 mt-0.5 ${isFeat ? 'text-brand-300' : 'text-brand-500'}`} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
