import { useEffect, useState, type CSSProperties } from 'react'
import Icon from './Icon'

type Part = [cls: '' | 'k' | 'st' | 'cm' | 'fn' | 'nm', txt: string]
type Line = { g: number; parts: Part[] }

const lines: Line[] = [
  { g: 1, parts: [['cm', '// Bài 1 — Chào bạn mới 👋']] },
  { g: 2, parts: [['k', 'async function'], ['', ' '], ['fn', 'batDau'], ['', '('], ['', 'hocVien'], ['', ') {']] },
  { g: 3, parts: [['', '  '], ['k', 'const'], ['', ' ketQua = '], ['k', 'await'], ['', ' sonDoIT.'], ['fn', 'day'], ['', '({']] },
  { g: 4, parts: [['', '    ten: '], ['st', "'"], ['st', 'Minh'], ['st', "'"], ['', ',']] },
  { g: 5, parts: [['', '    muc: '], ['st', "'thực chiến'"], ['', ',']] },
  { g: 6, parts: [['', '    kien_nhan: '], ['k', 'true']] },
  { g: 7, parts: [['', '  })']] },
  { g: 8, parts: [['', '  '], ['k', 'return'], ['', ' ketQua.'], ['fn', 'đi_làm'], ['', '()']] },
  { g: 9, parts: [['', '}']] },
]

const partColor: Record<Part[0], string> = {
  '':   '',
  k:    'text-code-keyword',
  st:   'text-code-string',
  cm:   'text-code-comment italic',
  fn:   'text-code-func',
  nm:   'text-code-number',
}

export default function HeroCodeCard() {
  const totalChars = lines.reduce((n, l) => n + l.parts.reduce((m, p) => m + p[1].length, 0), 0)
  const [typed, setTyped] = useState(0)
  const [loopKey, setLoopKey] = useState(0)

  useEffect(() => {
    if (typed < totalChars) {
      const t = setTimeout(() => setTyped(typed + 1), typed < 20 ? 60 : 22)
      return () => clearTimeout(t)
    }
    const r = setTimeout(() => { setTyped(0); setLoopKey(k => k + 1) }, 3800)
    return () => clearTimeout(r)
  }, [typed, totalChars])

  // Render lines truncated to `typed` chars
  let budget = typed
  const rendered: Line[] = lines.map(line => {
    const parts: Part[] = []
    for (const [cls, txt] of line.parts) {
      if (budget <= 0) { parts.push([cls, '']); continue }
      if (budget >= txt.length) { parts.push([cls, txt]); budget -= txt.length }
      else { parts.push([cls, txt.slice(0, budget)]); budget = 0 }
    }
    return { g: line.g, parts }
  })
  const showCaret = typed < totalChars
  const showOutput = typed >= totalChars

  return (
    <div className="sd-hero-card relative px-2 py-3" key={loopKey}>
      {/* Terminal */}
      <div className="relative bg-code-bg rounded-[18px] shadow-xl overflow-hidden font-mono border border-white/[0.06]">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.08] bg-white/[0.02]">
          <div className="w-[11px] h-[11px] rounded-full bg-[#E06C5A]" />
          <div className="w-[11px] h-[11px] rounded-full bg-[#E3B34A]" />
          <div className="w-[11px] h-[11px] rounded-full bg-[#7FB069]" />
          <div className="flex ml-3.5 text-xs">
            <div className="px-2.5 py-1 rounded-md bg-white/[0.06] text-code-fg">bai-01.js</div>
            <div className="px-2.5 py-1 rounded-md text-code-fg/50">README.md</div>
          </div>
          <div className="ml-auto text-[11px] text-code-fg/40 flex gap-2.5 items-center">
            <Icon name="terminal" size={12} />
            sondoit · zsh
          </div>
        </div>

        {/* Body */}
        <div className="px-5 py-5 text-[13.5px] leading-[1.8] text-code-fg min-h-[242px]">
          {rendered.map((line, i) => {
            const hasContent = line.parts.some(p => p[1])
            const isCaretLine = showCaret && hasContent && rendered.slice(i + 1).every(l => l.parts.every(p => !p[1]))
            return (
              <div key={i}>
                <span className="inline-block w-7 text-code-fg/30 select-none">{line.g}</span>
                {line.parts.map((p, j) => (
                  <span key={j} className={partColor[p[0]]}>{p[1]}</span>
                ))}
                {isCaretLine && (
                  <span className="inline-block w-2 h-3.5 bg-brand-400 ml-0.5 align-middle animate-blink" />
                )}
              </div>
            )
          })}
        </div>

        {/* Output */}
        <div className="px-5 py-3 border-t border-white/[0.08] text-[13px] text-code-fg/85 flex items-center gap-2.5 bg-[#9BB07810]">
          <span className="text-[#9BB078] font-bold">▸</span>
          {showOutput ? (
            <>
              <span>Minh đã hoàn thành bài 1</span>
              <span className="text-[#9BB078] font-bold ml-auto text-xs">exit 0 · 248ms</span>
            </>
          ) : (
            <span className="text-code-fg/50">đang chạy…</span>
          )}
        </div>
      </div>

      {/* Floating cards */}
      <div
        className="absolute -top-3.5 -right-[18px] bg-white border border-border rounded-lg px-3.5 py-2.5 shadow-md flex items-center gap-2.5 text-[13px] font-semibold text-fg animate-float z-[3]"
        style={{ ['--r' as string]: '2deg' } as CSSProperties}
      >
        <span className="text-[11px] font-mono text-success bg-success-tint px-1.5 py-0.5 rounded-xs font-semibold">+ 1 bài</span>
        <span className="text-fg-muted font-medium">streak 12 ngày</span>
        <span className="text-base">🔥</span>
      </div>
      <div
        className="absolute -bottom-[18px] -left-[22px] bg-white border border-border rounded-lg px-3.5 py-3 shadow-md flex items-center gap-2.5 text-[13px] text-fg z-[3] animate-[float_5s_cubic-bezier(0.22,1,0.36,1)_infinite_0.8s]"
        style={{ ['--r' as string]: '-2deg' } as CSSProperties}
      >
        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white font-mono font-bold text-[13px]">
          JS
        </div>
        <div>
          <div className="font-semibold text-[13px]">JavaScript cơ bản</div>
          <div className="w-[90px] h-[5px] bg-cream-200 rounded-full overflow-hidden mt-1">
            <div className="w-[72%] h-full bg-gradient-to-r from-brand-400 to-brand-600 rounded-full" />
          </div>
        </div>
        <div className="text-xs text-fg-muted font-mono ml-1">18/25</div>
      </div>
    </div>
  )
}
