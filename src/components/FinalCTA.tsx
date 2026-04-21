import Icon from './Icon'

export default function FinalCTA() {
  return (
    <section className="max-w-page mx-auto px-5 pb-12 md:pb-16 lg:px-8 lg:pb-24">
      <div
        className="rounded-[24px] lg:rounded-[32px] px-5 py-10 md:px-8 md:py-14 lg:px-12 lg:py-18 text-white text-center relative overflow-hidden shadow-xl"
        style={{ background: 'linear-gradient(135deg, #D97757 0%, #9F4A30 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.12), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.08), transparent 40%)',
          }}
        />
        <div className="relative">
          <div className="font-mono text-[40px] opacity-30 mb-5 tracking-[-0.04em]">{'{ · }'}</div>
          <h2 className="text-[28px] md:text-[36px] lg:text-[52px] leading-[1.05] tracking-[-0.03em] font-extrabold m-0 mb-4 max-w-[700px] mx-auto">
            Viết dòng code đầu tiên, trong 10 phút tới.
          </h2>
          <p className="text-md md:text-lg leading-[1.55] text-white/85 max-w-[520px] mx-auto mb-8">
            Bắt đầu miễn phí với khoá JavaScript. Không thẻ tín dụng, không cam kết — chỉ bạn và một trình code.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap">
            <button
              type="button"
              className="bg-white text-brand-700 border-0 text-[15px] font-bold px-6 py-3.5 rounded-lg cursor-pointer inline-flex gap-2 items-center justify-center shadow-[0_10px_32px_rgba(0,0,0,0.18)] hover:bg-cream-50 transition"
            >
              Học ngay, miễn phí <Icon name="arrow" size={16} />
            </button>
            <button
              type="button"
              className="bg-white/10 text-white border border-white/30 text-[15px] font-semibold px-5 py-3 rounded-lg cursor-pointer hover:bg-white/20 transition"
            >
              Xem lộ trình 2026
            </button>
          </div>
          <div className="mt-6 text-[13px] text-white/75">
            Hoặc tham gia cộng đồng 12.400+ học viên trên Discord · sondoit.vn/discord
          </div>
        </div>
      </div>
    </section>
  )
}
