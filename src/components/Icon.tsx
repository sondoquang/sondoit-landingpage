import type { CSSProperties } from 'react'

type IconDef = string | [tag: 'polygon', points: string] | [tag: 'compound', ...paths: string[]]

const icons: Record<string, IconDef> = {
  menu:     'M4 6h16M4 12h16M4 18h16',
  arrow:    'M5 12h14M13 5l7 7-7 7',
  code:     'M16 18l6-6-6-6M8 6l-6 6 6 6',
  play:     ['polygon', '6 3 20 12 6 21 6 3'],
  check:    'M20 6 9 17l-5-5',
  book:     ['compound', 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'],
  terminal: 'M4 17l6-6-6-6M12 19h8',
  rocket:   ['compound', 'M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2a3 3 0 0 0-3-3z', 'M9 12l-4-4 4-4 4 4-4 4zM15 5l4 4M19 15a7 7 0 0 1-7 7l-5-5a7 7 0 0 1 7-7z'],
  star:     ['polygon', '12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2'],
  search:   ['compound', 'circle:11:11:7', 'm21 21-4.3-4.3'],
  chevron:  'm9 18 6-6-6-6',
  user:     ['compound', 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'circle:12:7:4'],
  bolt:     ['polygon', '13 2 3 14 12 14 11 22 21 10 12 10 13 2'],
  clock:    ['compound', 'circle:12:12:10', 'M12 6v6l4 2'],
  x:        'M18 6 6 18M6 6l12 12',
  flame:    'M8.5 14.5A2.5 2.5 0 0 0 11 17c1.7 0 3-1.3 3-3 0-1.4-1.2-2.5-2.8-3.4a8 8 0 0 1-3.2-3c0 1-1 2-1 3 0-1 2-2 2-4 0-1.5-1-3-1-3-2 4-4 6-4 9a6 6 0 0 0 6 6',
  send:     'm3 3 18 9-18 9v-7l13-2-13-2V3z',
  heart:    'M19 14c1.5-1.5 3-3.3 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7z',
  lock:     ['compound', 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z', 'M7 11V7a5 5 0 0 1 10 0v4'],
  home:     'M3 9l9-7 9 7v11a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z',
  grid:     ['compound', 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z'],
  bookmark: 'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z',
  bell:     'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
}

export type IconName = keyof typeof icons

type IconProps = {
  name: IconName
  size?: number
  className?: string
  style?: CSSProperties
}

export default function Icon({ name, size = 20, className, style }: IconProps) {
  const data = icons[name]
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    style,
  }
  if (!data) return null
  if (typeof data === 'string') {
    return (
      <svg {...common}>
        <path d={data} />
      </svg>
    )
  }
  if (data[0] === 'polygon') {
    return (
      <svg {...common}>
        <polygon points={data[1]} />
      </svg>
    )
  }
  // compound
  return (
    <svg {...common}>
      {data.slice(1).map((d, i) => {
        if (typeof d === 'string' && d.startsWith('circle:')) {
          const [, cx, cy, r] = d.split(':')
          return <circle key={i} cx={cx} cy={cy} r={r} />
        }
        return <path key={i} d={d as string} />
      })}
    </svg>
  )
}
