import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type FretValue = number | 'x'

type AlphaTabChordCardProps = {
  name: string
  tex: string
  frets: readonly FretValue[]
  barre?: number
  hintKey: string
  difficultyKey: string
  compact?: boolean
}

const stringCount = 6
const fretCount = 4

export function AlphaTabChordCard({
  name,
  frets,
  barre,
  hintKey,
  difficultyKey,
  compact = false
}: AlphaTabChordCardProps): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <div
      className={cn(
        'flex flex-col rounded-md bg-card text-card-foreground shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--border)_58%,transparent)]',
        compact ? 'items-center gap-1 px-2 py-2' : 'gap-2 p-3'
      )}
    >
      <div className={cn('flex items-center gap-2', compact ? 'justify-center' : 'justify-between')}>
        <div className={cn('font-semibold leading-none', compact ? 'text-xs' : 'text-sm')}>{name}</div>
        {!compact ? <Badge variant="secondary">{t(difficultyKey)}</Badge> : null}
      </div>
      <ChordDiagram barre={barre} compact={compact} frets={frets} name={name} />
      {!compact ? <p className="text-xs leading-5 text-muted-foreground">{t(hintKey)}</p> : null}
    </div>
  )
}

function ChordDiagram({
  name,
  frets,
  barre,
  compact
}: {
  name: string
  frets: readonly FretValue[]
  barre?: number
  compact: boolean
}): React.JSX.Element {
  const width = compact ? 52 : 104
  const height = compact ? 74 : 116
  const left = compact ? 10 : 19
  const top = compact ? 18 : 26
  const stringGap = compact ? 6.2 : 12
  const fretGap = compact ? 9.5 : 15
  const dotRadius = compact ? 2.8 : 5
  const gridWidth = stringGap * (stringCount - 1)
  const gridHeight = fretGap * fretCount
  const activeFrets = frets.filter((fret): fret is number => typeof fret === 'number' && fret > 0)
  const minFret = Math.min(...activeFrets, 1)
  const baseFret = minFret > fretCount ? minFret : 1

  const stringX = (index: number): number => left + index * stringGap
  const fretY = (fret: number): number => top + (fret - baseFret + 0.5) * fretGap

  return (
    <svg
      aria-label={`${name} chord`}
      className={cn('text-paper-foreground', compact ? 'h-[74px] w-[52px]' : 'h-[116px] w-[104px]')}
      role="img"
      viewBox={`0 0 ${width} ${height}`}
    >
      <g opacity="0.88" stroke="currentColor" strokeLinecap="round">
        {Array.from({ length: stringCount }, (_, index) => (
          <line key={`string-${index}`} strokeWidth={index === 0 || index === stringCount - 1 ? 1.15 : 0.8} x1={stringX(index)} x2={stringX(index)} y1={top} y2={top + gridHeight} />
        ))}
        {Array.from({ length: fretCount + 1 }, (_, index) => (
          <line
            key={`fret-${index}`}
            strokeWidth={index === 0 && baseFret === 1 ? 2.4 : 0.8}
            x1={left}
            x2={left + gridWidth}
            y1={top + index * fretGap}
            y2={top + index * fretGap}
          />
        ))}
      </g>

      {baseFret > 1 ? (
        <text className="fill-muted-foreground text-[9px] font-medium" x={left + gridWidth + 6} y={top + fretGap * 0.75}>
          {baseFret}
        </text>
      ) : null}

      {frets.map((fret, index) => {
        const x = stringX(index)

        if (fret === 'x' || fret === 0) {
          return (
            <text
              key={`open-${index}`}
              className={cn('fill-muted-foreground font-medium', compact ? 'text-[8px]' : 'text-[11px]')}
              textAnchor="middle"
              x={x}
              y={compact ? 10 : 15}
            >
              {fret === 'x' ? 'x' : 'o'}
            </text>
          )
        }

        if (barre === fret && index > 0) {
          return null
        }

        return <circle key={`dot-${index}`} cx={x} cy={fretY(fret)} fill="currentColor" r={dotRadius} />
      })}

      {barre ? (
        <rect
          fill="currentColor"
          height={dotRadius * 1.75}
          rx={dotRadius}
          width={gridWidth}
          x={left}
          y={fretY(barre) - dotRadius * 0.875}
        />
      ) : null}
    </svg>
  )
}
