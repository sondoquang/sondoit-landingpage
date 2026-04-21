import { useState } from 'react'
import Icon from './Icon'

type TabId = 'all' | 'web' | 'mobile' | 'data' | 'fund'
type CourseTag = 'free' | 'hot' | 'new' | null

type Course = {
  cat: Exclude<TabId, 'all'>
  level: string
  title: string
  desc: string
  price: string
  old: string | null
  lessons: number
  hours: number
  tag: CourseTag
  mark: string
  grad: [string, string]
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'all',    label: 'Tất cả' },
  { id: 'web',    label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'data',   label: 'Data & AI' },
  { id: 'fund',   label: 'Nền tảng' },
]

const all: Course[] = [
  { cat: 'fund',   level: 'Cơ bản',    title: 'JavaScript từ đầu',              desc: 'Cú pháp, logic, DOM — 42 bài, 3 dự án nhỏ.',                  price: 'Miễn phí',    old: null,           lessons: 42, hours: 18, tag: 'free', mark: '{ }', grad: ['#D97757', '#9F4A30'] },
  { cat: 'web',    level: 'Trung cấp', title: 'React thực chiến',                desc: 'Hooks, state, form, router, tối ưu — lên được app thật.',     price: '899.000đ',    old: '1.490.000đ',   lessons: 58, hours: 26, tag: 'hot',  mark: '</>', grad: ['#E3814A', '#7A3824'] },
  { cat: 'web',    level: 'Nâng cao',  title: 'Next.js 15 + Server Actions',    desc: 'SSR, streaming, caching, deploy — kiểu production.',          price: '1.290.000đ',  old: null,           lessons: 46, hours: 22, tag: 'new',  mark: 'N',   grad: ['#14110C', '#3A342A'] },
  { cat: 'fund',   level: 'Cơ bản',    title: 'Git & GitHub cho người mới',     desc: 'Commit, branch, PR, conflict — không còn sợ merge.',          price: '399.000đ',    old: null,           lessons: 22, hours: 8,  tag: null,   mark: 'git', grad: ['#524B3D', '#25211A'] },
  { cat: 'mobile', level: 'Trung cấp', title: 'React Native từ 0 → store',       desc: 'Build app + đẩy lên App Store, Play Store.',                   price: '1.190.000đ',  old: null,           lessons: 52, hours: 24, tag: null,   mark: '⟡',   grad: ['#EDA470', '#C25E3E'] },
  { cat: 'data',   level: 'Trung cấp', title: 'Python + SQL cho data',          desc: 'Pandas, truy vấn, dashboard — từ file Excel đến Metabase.',   price: '990.000đ',    old: null,           lessons: 38, hours: 16, tag: null,   mark: 'py',  grad: ['#2A6A9A', '#14110C'] },
]

export default function Courses() {
  const [tab, setTab] = useState<TabId>('all')
  const shown = tab === 'all' ? all : all.filter(c => c.cat === tab)

  return (
    <section id="courses" className="max-w-page mx-auto px-5 py-12 md:px-6 md:py-16 lg:px-8 lg:py-24">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-10 gap-6 flex-wrap">
        <div className="max-w-[680px]">
          <div className="text-xs font-semibold text-brand-600 tracking-caps uppercase">
            38 khoá · Cập nhật tháng 4/2026
          </div>
          <h2 className="text-[28px] md:text-[32px] lg:text-[44px] leading-[1.1] tracking-[-0.03em] font-bold m-0 mt-3 mb-3">
            Chọn khoá hợp với bạn, bắt đầu hôm nay.
          </h2>
          <p className="text-[17px] leading-[1.55] text-fg-muted">
            Từ bài đầu tiên tới project đưa lên CV. Mỗi khoá đều có lộ trình rõ, mentor hỗ trợ.
          </p>
        </div>
        <div className="flex gap-1.5 bg-cream-100 p-1 rounded-lg border border-border flex-wrap">
          {tabs.map(t => {
            const active = tab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={[
                  'bg-transparent border-0 text-sm font-semibold px-4 py-2 rounded-md cursor-pointer transition',
                  active ? 'bg-white text-fg shadow-xs' : 'text-fg-muted hover:text-fg',
                ].join(' ')}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {shown.map(c => <CourseCard key={c.title} course={c} />)}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          className="bg-transparent border border-border-strong text-fg text-sm font-semibold px-[18px] py-2.5 rounded-md cursor-pointer inline-flex gap-2 items-center hover:bg-cream-100 transition"
        >
          Xem tất cả 38 khoá
          <Icon name="arrow" size={14} />
        </button>
      </div>
    </section>
  )
}

function CourseCard({ course: c }: { course: Course }) {
  const tagLabel = c.tag === 'hot' ? 'bán chạy' : c.tag === 'new' ? 'mới' : 'miễn phí'
  const tagStyle =
    c.tag === 'new'  ? 'bg-stone-900 text-white' :
    c.tag === 'free' ? 'bg-[#9BB078] text-white' :
                       'bg-white/95 text-stone-900'

  return (
    <div className="group bg-white border border-border rounded-xl overflow-hidden flex flex-col cursor-pointer transition duration-base ease-out shadow-sm hover:shadow-lg hover:-translate-y-0.5">
      <div
        className="h-[140px] relative flex items-end p-4 text-white"
        style={{ background: `linear-gradient(135deg, ${c.grad[0]}, ${c.grad[1]})` }}
      >
        <div className="absolute top-4 left-5 font-mono text-[40px] font-bold opacity-90 tracking-[-0.04em]">{c.mark}</div>
        {c.tag && (
          <div className={`absolute top-4 right-4 text-[11px] font-bold px-2 py-0.5 rounded-xs tracking-caps uppercase ${tagStyle}`}>
            {tagLabel}
          </div>
        )}
        <div className="text-xs font-semibold bg-black/25 backdrop-blur-sm px-2 py-0.5 rounded-xs">
          {c.level}
        </div>
      </div>

      <div className="px-5 py-5 pb-6 flex flex-col gap-2.5 flex-1">
        <h3 className="text-[19px] font-bold tracking-[-0.01em] m-0 leading-[1.25]">{c.title}</h3>
        <p className="text-sm leading-[1.5] text-fg-muted m-0">{c.desc}</p>
        <div className="flex gap-3.5 text-xs text-fg-subtle font-mono mt-1">
          <span className="flex items-center gap-1"><Icon name="book" size={12} /> {c.lessons} bài</span>
          <span className="flex items-center gap-1"><Icon name="clock" size={12} /> {c.hours} giờ</span>
        </div>
      </div>

      <div className="border-t border-border px-5 py-3.5 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          {c.price === 'Miễn phí' ? (
            <span className="text-base font-bold text-success">Miễn phí</span>
          ) : (
            <>
              <span className="text-md font-bold text-fg">{c.price}</span>
              {c.old && <span className="text-[13px] text-fg-subtle line-through">{c.old}</span>}
            </>
          )}
        </div>
        <div className="text-brand-600 text-[13px] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
          Xem khoá <Icon name="arrow" size={12} />
        </div>
      </div>
    </div>
  )
}
