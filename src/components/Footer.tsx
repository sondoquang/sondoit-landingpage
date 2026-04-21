const cols: { title: string; items: string[] }[] = [
  { title: 'Học',      items: ['Tất cả khoá', 'Lộ trình Web', 'Lộ trình Mobile', 'Lộ trình Data/AI', 'Khoá miễn phí'] },
  { title: 'Công ty',  items: ['Về SonDoIT', 'Blog', 'Tuyển dụng', 'Liên hệ', 'Dành cho doanh nghiệp'] },
  { title: 'Hỗ trợ',   items: ['Câu hỏi thường gặp', 'Chính sách hoàn tiền', 'Điều khoản', 'Bảo mật'] },
  { title: 'Theo dõi', items: ['YouTube', 'Facebook', 'Discord', 'GitHub', 'Newsletter'] },
]

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-cream-100 px-5 pt-10 pb-6 md:px-6 md:pt-12 md:pb-7 lg:px-8 lg:pt-16 lg:pb-8">
      <div className="max-w-page mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-7 lg:gap-10 pb-9 lg:pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 mb-4 font-bold text-md">
              <div className="w-8 h-8 rounded-[9px] bg-brand-500 flex items-center justify-center font-mono text-white">
                {'{}'}
              </div>
              SonDoIT
            </div>
            <div className="text-sm text-stone-400 leading-[1.6] max-w-[280px]">
              Học lập trình kiểu làm được việc. Ngắn, thực chiến, có bài chấm tự động — từ người đi làm, cho người muốn đi làm.
            </div>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <div className="text-xs font-bold text-white tracking-caps uppercase mb-4">{col.title}</div>
              {col.items.map(item => (
                <a key={item} href="#" className="block text-stone-400 text-sm py-1 no-underline hover:text-cream-100 transition-colors">
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-6 text-[13px] text-stone-400 gap-2 sm:gap-4 flex-wrap">
          <div>© 2026 SonDoIT · Vận hành tại Hà Nội &amp; Sài Gòn</div>
          <div className="font-mono">v2026.04 · main@a3f9c12</div>
        </div>
      </div>
    </footer>
  )
}
