import Icon from './Icon'

const bullets = [
  'Code React + Node 6 ngày/tuần, không phải giảng viên full-time',
  'Từng interview hơn 200 ứng viên → biết điểm yếu của junior VN',
  'Viết blog sondoit.blog · 40k người đọc/tháng',
  'Mỗi bài giảng đều có code mình viết, test thật, commit thật',
]

export default function Instructor() {
  return (
    <section className="bg-stone-900 text-cream-50 relative overflow-hidden">
      <div className="max-w-page mx-auto px-5 py-12 md:px-6 md:py-16 lg:px-8 lg:py-24 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-18 items-center">
        <div>
          <div className="text-xs font-semibold text-brand-300 tracking-caps uppercase mb-4">Người đứng lớp</div>
          <h2 className="text-[28px] md:text-[32px] lg:text-[42px] leading-[1.1] tracking-[-0.03em] font-bold m-0 mb-5">
            Chào, mình là Sơn.
          </h2>
          <p className="text-lg leading-[1.55] text-cream-100 mb-6">
            "8 năm đi làm, từ intern PHP tới tech lead ở một startup fintech. Mình làm SonDoIT vì hồi mới vào nghề không tìm được khoá nào dạy{' '}
            <em className="text-brand-300 not-italic">đi làm được</em>
            {' '}— toàn lý thuyết hoặc tutorial hell. Giờ mình tự dạy thứ đó."
          </p>
          <div className="font-mono text-[13px] text-brand-300 mb-8">— Sơn Đỗ · founder @ SonDoIT</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-7 border-t border-white/10">
            <div>
              <div className="text-[28px] font-bold tracking-tight">8 năm</div>
              <div className="text-xs text-stone-400 mt-1">Kinh nghiệm production</div>
            </div>
            <div>
              <div className="text-[28px] font-bold tracking-tight">3</div>
              <div className="text-xs text-stone-400 mt-1">Startup đã làm tech lead</div>
            </div>
            <div>
              <div className="text-[28px] font-bold tracking-tight">120+</div>
              <div className="text-xs text-stone-400 mt-1">Mentee đã đi làm</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#3A342A] to-[#14110C] rounded-[24px] p-8 border border-white/[0.08] relative overflow-hidden">
          <div className="w-[120px] h-[120px] rounded-full bg-gradient-to-br from-[#EDA470] to-[#9F4A30] flex items-center justify-center text-5xl font-extrabold text-white mb-6 font-sans tracking-[-0.04em]">
            S
          </div>
          <div className="text-xl font-bold tracking-[-0.01em]">Sơn Đỗ</div>
          <div className="text-sm text-stone-400 mb-5">Ex-VNG, Ex-Tiki · Tech lead @ Finhay</div>
          <div className="flex flex-col gap-3">
            {bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-3 text-[15px] leading-[1.5]">
                <div className="w-5 h-5 rounded-full bg-brand-500 text-white flex items-center justify-center flex-shrink-0 mt-[2px]">
                  <Icon name="check" size={12} />
                </div>
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
