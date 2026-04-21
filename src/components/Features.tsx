import Icon from './Icon'

const cardBase = 'bg-white border border-border rounded-xl p-7 flex flex-col gap-4'
const iconBox = 'w-10 h-10 rounded-md bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100'
const cardTitle = 'text-xl font-bold tracking-[-0.01em] m-0'
const cardDesc = 'text-[15px] leading-[1.6] text-fg-muted m-0'

export default function Features() {
  return (
    <section className="bg-cream-100 border-y border-border">
      <div className="max-w-page mx-auto px-5 py-12 md:px-6 md:py-16 lg:px-8 lg:py-24">
        <div className="max-w-[720px] mb-10 lg:mb-14">
          <div className="text-xs font-semibold text-brand-600 tracking-caps uppercase">Vì sao chọn SonDoIT</div>
          <h2 className="text-[28px] md:text-[32px] lg:text-[44px] leading-[1.1] tracking-[-0.03em] font-bold m-0 mt-3 mb-4">
            Không khác biệt thì không đáng học.
          </h2>
          <p className="text-md leading-[1.55] text-fg-muted">
            4 thứ mình làm khác — và đây là lý do học viên của SonDoIT đi làm được ngay sau 3–6 tháng.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className={`${cardBase} lg:col-span-7`}>
            <div className={iconBox}><Icon name="check" size={20} /></div>
            <h3 className={cardTitle}>Bài tập chấm tự động</h3>
            <p className={cardDesc}>Mỗi bài là 1 thử thách nhỏ. Nộp code → máy chạy test → feedback chi tiết trong 2 giây. Không ai chờ giảng viên rep chat.</p>
            <AutograderMock />
          </div>

          <div className={`${cardBase} lg:col-span-5`}>
            <div className={iconBox}><Icon name="rocket" size={20} /></div>
            <h3 className={cardTitle}>Học qua dự án thật</h3>
            <p className={cardDesc}>Mỗi khoá = 1 sản phẩm bạn có thể đưa vào CV. Không phải ví dụ "tính tổng 2 số" nữa.</p>
            <ProjectMock />
          </div>

          <div className={`${cardBase} lg:col-span-5`}>
            <div className={iconBox}><Icon name="bolt" size={20} /></div>
            <h3 className={cardTitle}>Ngắn, dày, không dài dòng</h3>
            <p className={cardDesc}>Mỗi bài 8–15 phút. Học trên tàu điện, giờ nghỉ trưa, trước khi ngủ. Tiến bộ hàng ngày, không ngốn cuối tuần.</p>
            <LessonStackMock />
          </div>

          <div className={`${cardBase} lg:col-span-7`}>
            <div className={iconBox}><Icon name="heart" size={20} /></div>
            <h3 className={cardTitle}>Mentor người thật, không bot</h3>
            <p className={cardDesc}>Stuck quá 15 phút? Mở chat hỏi — mentor trả lời trong ngày làm việc. Không phải AI copy-paste Stack Overflow.</p>
            <MentorMock />
          </div>
        </div>
      </div>
    </section>
  )
}

function AutograderMock() {
  return (
    <div className="bg-code-bg rounded-lg p-4 font-mono text-[12.5px] leading-[1.6] text-code-fg grid grid-cols-2 overflow-hidden mt-auto">
      <div className="pr-3.5 border-r border-white/10">
        <div className="text-[11px] text-code-fg/50 mb-2 tracking-wide uppercase">solution.js</div>
        <div><span className="inline-block w-5 text-code-fg/30">1</span><span className="text-code-keyword">function</span>{' '}<span className="text-code-func">tinhTong</span>(a, b) {'{'}</div>
        <div><span className="inline-block w-5 text-code-fg/30">2</span>{'  '}<span className="text-code-keyword">return</span> a + b;</div>
        <div><span className="inline-block w-5 text-code-fg/30">3</span>{'}'}</div>
      </div>
      <div className="pl-3.5">
        <div className="text-[11px] text-code-fg/50 mb-2 tracking-wide uppercase">kết quả</div>
        <div className="flex items-center gap-1.5 text-[#9BB078] mb-1"><Icon name="check" size={12} /> test 1 · 2+3 = 5</div>
        <div className="flex items-center gap-1.5 text-[#9BB078] mb-1"><Icon name="check" size={12} /> test 2 · âm + âm</div>
        <div className="flex items-center gap-1.5 text-[#9BB078] mb-1"><Icon name="check" size={12} /> test 3 · 0 + 0</div>
        <div className="text-[#D9A93E] mt-1.5 text-[11px] font-semibold">3/3 pass · 128ms</div>
      </div>
    </div>
  )
}

function ProjectMock() {
  return (
    <div className="relative min-h-[120px] overflow-hidden rounded-lg p-4 bg-gradient-to-br from-[#FAE4D2] to-[#EDA470] mt-auto">
      <div className="absolute top-3.5 left-3.5 right-10 bg-white rounded-md shadow-md p-2.5 text-[11px] text-fg -rotate-2 border border-border">
        <div className="flex gap-1 mb-1.5">
          <div className="w-[7px] h-[7px] rounded-full bg-cream-200" />
          <div className="w-[7px] h-[7px] rounded-full bg-cream-200" />
          <div className="w-[7px] h-[7px] rounded-full bg-cream-200" />
        </div>
        <div className="font-bold text-[12px] mb-1.5">bookly.io</div>
        <div className="h-1.5 bg-cream-200 rounded-[3px] my-1 w-[70%]" />
        <div className="h-1.5 bg-cream-200 rounded-[3px] my-1" />
        <div className="h-1.5 bg-cream-200 rounded-[3px] my-1 w-[40%]" />
      </div>
      <div className="absolute bottom-2.5 right-2.5 bg-stone-900 text-white text-[11px] px-2 py-1 rounded-md font-mono font-semibold">
        next.js · postgres
      </div>
    </div>
  )
}

function LessonStackMock() {
  const item = 'flex items-center gap-2.5 px-3 py-2.5 bg-cream-50 border border-border rounded-md text-[13px]'
  const check = 'w-[18px] h-[18px] rounded-sm bg-brand-500 text-white flex items-center justify-center flex-shrink-0'
  const time = 'ml-auto font-mono text-[11px] text-fg-subtle'
  return (
    <div className="flex flex-col gap-2 mt-auto">
      <div className={item}>
        <div className={check}><Icon name="check" size={12} /></div>
        <span>1. Hello, biến và kiểu dữ liệu</span>
        <span className={time}>8 phút</span>
      </div>
      <div className={item}>
        <div className={check}><Icon name="check" size={12} /></div>
        <span>2. If / else — ra quyết định</span>
        <span className={time}>11 phút</span>
      </div>
      <div className={`${item} !border-brand-300 !bg-brand-50`}>
        <div className={`${check} animate-pulseRing`}><Icon name="play" size={10} /></div>
        <span className="font-semibold">3. Vòng lặp — lặp thông minh</span>
        <span className={time}>14 phút</span>
      </div>
      <div className={item}>
        <div className="w-[18px] h-[18px] rounded-sm border-[1.5px] border-dashed border-border-strong flex-shrink-0" />
        <span className="text-fg-muted">4. Mảng và object</span>
        <span className={time}>12 phút</span>
      </div>
    </div>
  )
}

function MentorMock() {
  return (
    <div className="flex flex-col gap-2 py-1 mt-auto">
      <div className="max-w-[85%] self-start">
        <div className="text-[11px] text-fg-subtle font-semibold mb-0.5">Bạn · 09:14</div>
      </div>
      <div className="max-w-[85%] px-3.5 py-2.5 rounded-[14px] bg-cream-100 border border-border self-start rounded-tl-[4px] text-[13.5px] leading-[1.45]">
        Em bị lỗi{' '}
        <span className="font-mono text-xs bg-cream-200 px-1.5 py-px rounded-[3px]">Cannot read 'map' of undefined</span>
        {' '}ở dòng 14, không hiểu sao :(
      </div>
      <div className="max-w-[85%] px-3.5 py-2.5 rounded-[14px] bg-stone-900 text-cream-50 self-end rounded-tr-[4px] text-[13.5px] leading-[1.45]">
        API trả về trước khi state update. Thử{' '}
        <span className="font-mono text-xs bg-white/10 px-1.5 py-px rounded-[3px]">data?.map(...)</span>
        {' '}— optional chaining sẽ bỏ qua nếu{' '}
        <span className="font-mono text-xs bg-white/10 px-1.5 py-px rounded-[3px]">data</span>
        {' '}chưa có. 👇
      </div>
      <div className="flex items-center gap-2 self-end">
        <div className="w-[22px] h-[22px] rounded-full bg-brand-500 text-white text-[10px] font-bold flex items-center justify-center">SN</div>
        <div className="text-[11px] text-fg-subtle">Sơn · mentor · <span className="text-success">● online</span></div>
      </div>
    </div>
  )
}
