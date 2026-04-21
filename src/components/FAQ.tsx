import { useState } from 'react'
import Icon from './Icon'

const items = [
  { q: 'Mình chưa biết gì, bắt đầu từ đâu?',                          a: 'Vào khoá JavaScript miễn phí trước — 42 bài, mất ~2 tuần. Xong bài 5 là bạn đã biết mình có hợp học code không, rồi mới quyết định mua Pro.' },
  { q: 'Có chứng chỉ không? Nhà tuyển dụng có công nhận không?',       a: 'Có chứng chỉ hoàn thành khi bạn pass đủ bài tập. Nhưng thật lòng: nhà tuyển dụng nhìn GitHub + project của bạn chứ không nhìn chứng chỉ. Mình giúp bạn xây portfolio, quan trọng hơn nhiều.' },
  { q: 'Khác gì so với các khoá khác trên mạng?',                      a: 'Bài chấm tự động (không phải xem video rồi tự nghĩ), mentor người thật (không phải forum bỏ hoang), và dự án thật (không phải todo-list lần thứ 47). Mỗi khoá đều do Sơn hoặc contributor đi làm viết, không outsource.' },
  { q: 'Bao lâu thì đi làm được?',                                     a: 'Trung bình 4–6 tháng với lộ trình full-time (3–4 giờ/ngày). Part-time thì 8–10 tháng. Quan trọng là bạn làm đủ project, không chỉ xem video.' },
  { q: 'Không hợp thì hoàn tiền được không?',                           a: 'Có. 14 ngày đầu không ưng, mình hoàn 100% — không hỏi lý do. Sau 14 ngày thì mình hoàn theo tỷ lệ tháng chưa dùng.' },
  { q: 'Học bằng tiếng Việt hay tiếng Anh?',                            a: 'Nội dung giảng bằng tiếng Việt. Thuật ngữ kỹ thuật (commit, state, component…) giữ nguyên tiếng Anh vì đi làm sẽ dùng tiếng Anh. Tài liệu tham khảo mình gắn link cả 2.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number>(0)

  return (
    <section className="max-w-[860px] mx-auto px-5 py-12 md:px-6 md:py-16 lg:px-8 lg:py-24">
      <div className="mb-10">
        <div className="text-xs font-semibold text-brand-600 tracking-caps uppercase">Câu hỏi hay gặp</div>
        <h2 className="text-[28px] md:text-[32px] lg:text-[40px] leading-[1.1] tracking-[-0.03em] font-bold m-0 mt-3">
          Hỏi đáp thẳng, không né.
        </h2>
      </div>
      <div className="flex flex-col border-t border-border">
        {items.map((it, i) => {
          const isOpen = open === i
          return (
            <div key={i} className="border-b border-border">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full bg-transparent border-0 text-left py-5 px-1 text-base md:text-md font-semibold text-fg cursor-pointer flex items-center justify-between gap-4"
              >
                {it.q}
                <Icon
                  name="chevron"
                  size={18}
                  className="transition-transform duration-base ease-out text-fg-subtle"
                  style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0)' }}
                />
              </button>
              {isOpen && <div className="text-[15px] leading-[1.7] text-fg-muted px-1 pb-6">{it.a}</div>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
