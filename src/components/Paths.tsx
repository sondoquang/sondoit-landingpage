import { useState } from 'react'
import Icon from './Icon'

type Step = { n: number; t: string; items: string[] }
type Track = {
  name: string
  sub: string
  months: number
  outcome: string
  steps: Step[]
}

const tracks: Track[] = [
  {
    name: 'Web Developer',
    sub: 'Từ HTML đầu tiên → fullstack đi làm',
    months: 6,
    outcome: 'Junior Frontend / Fullstack',
    steps: [
      { n: 1, t: 'Nền tảng',   items: ['HTML, CSS, JS cơ bản', 'Git & terminal', 'Thuật toán căn bản'] },
      { n: 2, t: 'Frontend',   items: ['React 18 + hooks', 'Tailwind + thiết kế UI', 'Form, auth, fetch API'] },
      { n: 3, t: 'Backend',    items: ['Node.js + Express', 'PostgreSQL + Prisma', 'REST, auth, JWT'] },
      { n: 4, t: 'Production', items: ['Next.js 15 SSR', 'Deploy Vercel + Railway', 'CI/CD cơ bản'] },
      { n: 5, t: 'Đi làm',     items: ['Capstone: app thật', 'CV + GitHub profile', 'Mock interview 1-1'] },
    ],
  },
  {
    name: 'Mobile Developer',
    sub: 'Native-feel với React Native',
    months: 5,
    outcome: 'Junior Mobile Dev',
    steps: [
      { n: 1, t: 'JavaScript vững', items: ['ES6+, async/await', 'Debug & console', 'Git căn bản'] },
      { n: 2, t: 'React Native',    items: ['Component + navigation', 'State + async storage', 'Animation cơ bản'] },
      { n: 3, t: 'Tích hợp',        items: ['REST + GraphQL', 'Push notification', 'Auth, Firebase'] },
      { n: 4, t: 'Publish',         items: ['Build iOS + Android', 'App Store review', 'Play Store release'] },
      { n: 5, t: 'Portfolio',       items: ['2 app trên store', 'Open-source 1 lib', 'Phỏng vấn thật'] },
    ],
  },
  {
    name: 'Data / AI',
    sub: 'Python → Analyst → AI Engineer',
    months: 7,
    outcome: 'Data Analyst / AI Engineer',
    steps: [
      { n: 1, t: 'Python & SQL',     items: ['Cú pháp + pandas', 'SQL truy vấn thật', 'Jupyter + notebook'] },
      { n: 2, t: 'Phân tích',        items: ['EDA + visualization', 'A/B test căn bản', 'Metabase dashboard'] },
      { n: 3, t: 'Machine Learning', items: ['scikit-learn', 'Regression + classification', 'Đánh giá model'] },
      { n: 4, t: 'LLM & RAG',        items: ['OpenAI API + prompts', 'RAG với Pinecone', 'Agent đơn giản'] },
      { n: 5, t: 'Dự án',            items: ['Chatbot cho doanh nghiệp', 'Dashboard phân tích', 'Phỏng vấn AI eng'] },
    ],
  },
]

export default function Paths() {
  const [track, setTrack] = useState(0)
  const t = tracks[track]

  return (
    <section id="paths" className="max-w-page mx-auto px-5 py-12 md:px-6 md:py-16 lg:px-8 lg:py-24">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 flex-wrap">
        <div className="max-w-[640px]">
          <div className="text-xs font-semibold text-brand-600 tracking-caps uppercase">Lộ trình</div>
          <h2 className="text-[28px] md:text-[32px] lg:text-[44px] leading-[1.1] tracking-[-0.03em] font-bold m-0 mt-3 mb-3">
            Không biết học gì trước? Chọn lộ trình.
          </h2>
          <p className="text-[17px] leading-[1.55] text-fg-muted">
            3 lộ trình đi làm, tháng nào học gì — mình vạch sẵn. Bạn chỉ cần đi theo, không tự dò đường.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {tracks.map((tr, i) => {
            const active = track === i
            return (
              <button
                key={i}
                type="button"
                onClick={() => setTrack(i)}
                className={[
                  'px-4 py-2.5 rounded-md text-sm font-semibold cursor-pointer flex items-center gap-2 border transition',
                  active ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-fg-muted border-border hover:text-fg',
                ].join(' ')}
              >
                <span className={`font-mono text-[11px] ${active ? 'text-cream-200' : 'text-fg-subtle'}`}>0{i + 1}</span>
                {tr.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* Summary card */}
      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-4 lg:gap-8 items-start lg:items-center bg-cream-100 border border-border rounded-xl px-6 py-5 lg:px-7 lg:py-6 mb-8">
        <div>
          <div className="text-[11px] font-semibold text-fg-subtle tracking-caps uppercase mb-1">Lộ trình</div>
          <div className="text-lg font-bold tracking-[-0.01em]">{t.name}</div>
          <div className="text-sm text-fg-muted mt-0.5">{t.sub}</div>
        </div>
        <div className="flex gap-10 flex-wrap">
          <div>
            <div className="text-[11px] font-semibold text-fg-subtle tracking-caps uppercase mb-1">Thời gian</div>
            <div className="text-lg font-bold tracking-[-0.01em]">{t.months} tháng</div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-fg-subtle tracking-caps uppercase mb-1">Kết quả</div>
            <div className="text-lg font-bold tracking-[-0.01em]">{t.outcome}</div>
          </div>
        </div>
        <button
          type="button"
          className="bg-brand-500 text-white border-0 px-5 py-3 rounded-md font-semibold text-sm cursor-pointer inline-flex gap-2 items-center shadow-brand justify-self-start lg:justify-self-end hover:bg-brand-600 transition"
        >
          Bắt đầu lộ trình <Icon name="arrow" size={14} />
        </button>
      </div>

      {/* Roadmap */}
      <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Line and fill show only on lg+ */}
        <div className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-0.5 bg-border-strong z-0" />
        <div className="hidden lg:block absolute top-7 left-[8%] w-[32%] h-0.5 bg-brand-500 z-[1]" />

        {t.steps.map((st, i) => {
          const done = i < 1
          const active = i === 1
          return (
            <div key={i} className="relative z-[2] flex flex-col gap-2.5 items-stretch">
              <div
                className={[
                  'w-14 h-14 rounded-full flex items-center justify-center font-mono text-lg font-bold lg:mx-auto',
                  done   ? 'bg-stone-900 text-white border-0' :
                  active ? 'bg-brand-500 text-white border-0 shadow-brand' :
                           'bg-white text-fg-muted border-2 border-border',
                ].join(' ')}
              >
                {done ? <Icon name="check" size={20} /> : st.n}
              </div>
              <div className="bg-white border border-border rounded-lg p-4 w-full flex flex-col gap-2">
                <div className="text-[15px] font-bold tracking-[-0.01em]">{st.t}</div>
                {st.items.map((it, j) => (
                  <div key={j} className="text-[13px] leading-[1.55] text-fg-muted flex items-start gap-1.5">
                    <Icon name="check" size={12} className="text-success flex-shrink-0 mt-[3px]" />
                    <span>{it}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
