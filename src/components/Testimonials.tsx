type Item = { q: string; n: string; r: string; color: string }

const items: Item[] = [
  { q: 'Học xong khoá React mình được offer Junior ở một startup Sing — 1.800 USD. Trước đó học BK 4 năm mà chưa biết deploy là gì.', n: 'Lan Anh',  r: 'Junior Frontend · Shopee',      color: '#D97757' },
  { q: 'Bài tập chấm tự động rất đã. Không phải chờ ai chấm, cứ code → test → đỏ thì sửa. Giống đi làm thật.',                       n: 'Quang Vũ', r: 'Fullstack · Finhay',            color: '#9F4A30' },
  { q: 'Mentor trả lời nhanh hơn cả đồng nghiệp mình trong công ty cũ 😂. Sơn pair với mình 1 buổi, gỡ được lỗi bị stuck 2 tuần.',     n: 'Mỹ Ngân',  r: 'Mobile Dev · MoMo',             color: '#524B3D' },
  { q: 'Mình chuyển ngành từ kế toán. 6 tháng học lộ trình Web, 2 tháng nữa là có việc. Tổng chi phí dưới 4 triệu.',                    n: 'Thu Hà',   r: 'Career switcher → Tiki',       color: '#E3814A' },
  { q: 'Khoá Next.js rất đậm đặc — mỗi bài 10 phút mà học xong làm được app thật. Không vòng vo.',                                      n: 'Đức Tuấn', r: 'Senior Dev · VNG',              color: '#2F7D4F' },
  { q: 'Lộ trình Data + AI kết hợp được với công việc phân tích hiện tại. Giờ mình tự build được dashboard + chatbot cho team.',        n: 'Hải Yến',  r: 'Data Analyst · Techcombank',    color: '#2A6A9A' },
]

export default function Testimonials() {
  return (
    <section className="max-w-page mx-auto px-5 py-12 md:px-6 md:py-16 lg:px-8 lg:py-24">
      <div className="text-center mb-12 max-w-[720px] mx-auto">
        <div className="text-xs font-semibold text-brand-600 tracking-caps uppercase">Học viên nói gì</div>
        <h2 className="text-[28px] md:text-[32px] lg:text-[44px] leading-[1.1] tracking-[-0.03em] font-bold m-0 mt-3 mb-3">
          Không marketing. Chỉ là người đã đi làm được.
        </h2>
        <p className="text-[17px] text-fg-muted">
          1.830 đánh giá, 4,8/5 trung bình. Dưới đây là 6 câu chuyện điển hình.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <div key={i} className="bg-white border border-border rounded-[18px] p-6 flex flex-col gap-3.5">
            <div className="text-brand-500 text-sm tracking-[2px]">★★★★★</div>
            <div className="text-[15px] leading-[1.6] text-fg">"{it.q}"</div>
            <div className="flex items-center gap-3 pt-3 border-t border-dashed border-border mt-auto">
              <div
                className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold text-[15px]"
                style={{ background: it.color }}
              >
                {it.n.split(' ').slice(-1)[0][0]}
              </div>
              <div>
                <div className="text-sm font-semibold">{it.n}</div>
                <div className="text-xs text-fg-subtle font-mono">{it.r}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
