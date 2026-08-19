import { useEffect, useRef, useState } from 'react'
import { loadingState } from '../loadingState'

const SEGMENTS = 24
const MIN_DISPLAY_MS = 1300

export function LoadingScreen() {
    const [snapshot, setSnapshot] = useState(loadingState.getSnapshot())
    const [gone, setGone] = useState(false)

    useEffect(() => loadingState.subscribe(setSnapshot), [])


    const display = useRef(0)
    const [, forceRender] = useState(0)
    useEffect(() => {
        const start = performance.now()
        let raf = 0

        const tick = (now: number) => {
            const { progress, done } = loadingState.getSnapshot()
            const target = done ? 100 : progress


            const minCover = Math.min(
                100,
                ((now - start) / MIN_DISPLAY_MS) * 100,
            )
            const desired = Math.max(target, minCover)
            display.current += (desired - display.current) * 0.12

            const elapsed = now - start
            if (
                done &&
                display.current >= 99.6 &&
                elapsed >= MIN_DISPLAY_MS
            ) {
                display.current = 100
                forceRender((n) => n + 1)
                setGone(true) // triggers fade-out
                return
            }

            forceRender((n) => n + 1)
            raf = requestAnimationFrame(tick)
        }

        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [])

    const filled = display.current / 100
    const pct = Math.round(display.current).toString().padStart(3, '0')

    if (gone) return null

    return (
        <div
            className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-9 bg-white transition-opacity duration-500 ${gone ? 'opacity-0' : 'opacity-100'}`}
        >
            {/* pixel-art checker strip for the vintage vibe */}
            <div
                className="h-3 w-[clamp(220px,60vw,520px)] opacity-80"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(90deg,#000 0 6px,#fff 6px 12px)',
                }}
                aria-hidden
            />

            {/* title */}
            <div className="flex items-center gap-3">
                <h2 className="font-salsa text-[clamp(1.3rem,4vw,1.7rem)] uppercase tracking-[0.35em] text-black">
                    Loading
                </h2>
                <span className="inline-block h-4 w-2 bg-black" style={{ animation: 'loadBlink 1s steps(1) infinite' }} />
            </div>

            <style>{`
                @keyframes loadBlink {
                    0%, 49% { opacity: 1; }
                    50%, 100% { opacity: 0; }
                }
            `}</style>

            {/* segmented loading bar (black outline + vertical black cells) */}
            <div
                className="relative"
                style={{
                    width: 'clamp(220px,60vw,520px)',
                    height: 'clamp(30px,7vw,44px)',
                    border: '3px solid #000',
                    background: '#fff',
                    padding: '5px',
                }}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                aria-label="Loading"
            >
                <div
                    className="flex h-full w-full"
                    style={{ gap: '4px' }}
                >
                    {Array.from({ length: SEGMENTS }, (_, i) => {
                        const on = (i + 1) / SEGMENTS <= filled
                        return (
                            <div
                                key={i}
                                className="h-full"
                                style={{
                                    flex: '1',
                                    background: on ? '#000' : 'transparent',
                                }}
                            />
                        )
                    })}
                </div>
            </div>

            {/* percent readout */}
            <div className="flex w-[clamp(220px,60vw,520px)] items-center justify-between">
                <span className="font-mono text-sm uppercase tracking-[0.25em] text-black/70">
                    Amalia.portfolio
                </span>
                <span
                    className="font-mono text-sm font-bold tabular-nums text-black"
                    style={{ letterSpacing: '0.15em' }}
                >
                    {pct}%
                </span>
            </div>
        </div>
    )
}