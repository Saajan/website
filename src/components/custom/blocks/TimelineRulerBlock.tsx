import { cn } from '@/lib/utils'
import { ChevronsDown } from 'lucide-react'
import type React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import {
  useActiveIndex,
  usePrefersReducedMotion,
  useStepControls,
} from './timeline-scroll'

export interface TimelineRulerItem {
  id: string | number
  /** The label on the ruler, such as `2024-Now`. */
  date: string
  /** Role or title shown in the detail panel. */
  title: string
  /** Optional headline figure or project name. */
  value?: React.ReactNode
  /** Concise summary of the role. */
  description?: string
  /** Optional extra detail rendered beneath highlights. */
  content?: React.ReactNode
  /** Company or organization name. */
  tag?: string
  /** Short focus label beside the headline figure. */
  delta?: string
  /** Key accomplishments shown as a scannable list. */
  highlights?: string[]
}

export interface TimelineRulerBlockProps {
  items: TimelineRulerItem[]
  defaultIndex?: number
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const HEIGHT = 480
const ROW = 88

export function TimelineRulerBlock({
  items,
  defaultIndex = 0,
}: TimelineRulerBlockProps) {
  const motion = !usePrefersReducedMotion()
  const [active, setActive] = useActiveIndex(items.length, defaultIndex)
  const hostRef = useRef<HTMLDivElement | null>(null)
  const detailRef = useRef<HTMLDivElement>(null)
  const step = useCallback((delta: number) => setActive(active + delta), [active, setActive])

  useStepControls(hostRef, { count: items.length, active, onStep: step })

  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!motion) return
    const animation = detailRef.current?.animate(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 280, easing: EASE },
    )
    return () => animation?.cancel()
  }, [active, motion])

  const item = items[active]
  if (!item) return null
  const hasValue = item.value !== undefined && item.value !== null

  return (
    <div
      ref={hostRef}
      tabIndex={0}
      role="group"
      aria-label="Career timeline ruler"
      className="timeline-stage @container/timeline relative w-full touch-pan-x outline-none select-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      <div className="relative flex flex-col items-center gap-8 @2xl/timeline:flex-row @2xl/timeline:items-start @2xl/timeline:gap-14">
        {/* Interactive date ruler */}
        <div className="relative w-[248px] shrink-0 overflow-hidden" style={{ height: HEIGHT }}>
          <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]">
            <div
              className="absolute top-0 left-0 w-[144px]"
              style={{
                transform: `translateY(${HEIGHT / 2 - (active + 0.5) * ROW}px)`,
                transition: motion ? `transform 420ms ${EASE}` : 'none',
              }}
            >
              {items.map((entry, index) => {
                const distance = Math.abs(index - active)
                const current = distance === 0
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-current={current ? 'true' : undefined}
                    className="flex w-full cursor-pointer items-center justify-end gap-3 outline-none"
                    style={{ height: ROW }}
                  >
                    <span
                      className={cn(
                        'whitespace-nowrap tabular-nums transition-[color,opacity] duration-200',
                        current
                          ? 'text-[var(--text-body)] font-semibold text-foreground'
                          : distance === 1
                            ? 'text-[var(--text-sm)] font-medium text-muted-foreground'
                            : 'text-[var(--text-sm)] font-normal text-muted-foreground/65',
                      )}
                    >
                      {entry.date}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-px transition-[width,background-color] duration-200',
                        current
                          ? 'w-9 bg-foreground'
                          : distance === 1
                            ? 'w-6 bg-border'
                            : 'w-4 bg-border/60',
                      )}
                    />
                  </button>
                )
              })}
            </div>

            <svg
              aria-hidden="true"
              width={92}
              height={HEIGHT}
              viewBox={`0 0 92 ${HEIGHT}`}
              className="pointer-events-none absolute top-0 left-[148px]"
            >
              <path
                d={`M30 0V${HEIGHT / 2 - 80}C30 ${HEIGHT / 2 - 42} 10 ${HEIGHT / 2 - 42} 10 ${HEIGHT / 2}C10 ${HEIGHT / 2 + 42} 30 ${HEIGHT / 2 + 42} 30 ${HEIGHT / 2 + 80}V${HEIGHT}`}
                fill="none"
                strokeWidth={1.5}
                className="stroke-foreground/65"
              />
            </svg>
          </div>

          <button
            type="button"
            onClick={() => setActive(active === items.length - 1 ? 0 : active + 1)}
            aria-label={active === items.length - 1 ? 'Return to latest role' : 'Next role'}
            className="absolute top-1/2 left-[188px] flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground outline-none transition-[transform,background-color] duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
          >
            <ChevronsDown aria-hidden="true" className="size-5" />
          </button>
        </div>

        {/* Focused role details */}
        <div ref={detailRef} aria-live="polite" className="min-w-0 flex-1 py-2">
          <div className="timeline-meta-line">
            <span className="timeline-company">{item.tag ?? ''}</span>
            <span className="timeline-position-count">
              Role {active + 1} of {items.length}
            </span>
          </div>

          {hasValue ? (
            <div className="timeline-headline-row">
              <p className="timeline-metric">{item.value}</p>
              {item.delta ? <span className="timeline-delta">{item.delta}</span> : null}
            </div>
          ) : null}

          <h3 className="timeline-role-title">{item.title}</h3>

          {item.description ? <p className="timeline-desc">{item.description}</p> : null}

          {item.highlights && item.highlights.length > 0 ? (
            <ul className="timeline-highlights">
              {item.highlights.map((line) => (
                <li key={line} className="timeline-highlight-item">
                  <span className="timeline-highlight-dot" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {item.content ? <div className="timeline-stack-line">{item.content}</div> : null}
        </div>
      </div>
    </div>
  )
}
