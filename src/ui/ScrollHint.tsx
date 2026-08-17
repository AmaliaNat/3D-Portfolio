import { useEffect, useRef, useState } from 'react'

export function ScrollHint() {
    const [show, setShow] = useState(true)
    const [leaving, setLeaving] = useState(false)
    const timers = useRef<number[]>([])

    useEffect(() => {
        const dismiss = () => {
            setLeaving(true)
            // unmount after the fade-out finishes
            timers.current.push(window.setTimeout(() => setShow(false), 600))
        }
        window.addEventListener('wheel', dismiss, { once: true })
        timers.current.push(window.setTimeout(dismiss, 8000))
        const pending = timers.current
        return () => {
            window.removeEventListener('wheel', dismiss)
            pending.forEach((t) => window.clearTimeout(t))
        }
    }, [])

    if (!show) return null

    return (
        <div
            className={`pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-black/40 backdrop-blur-[2px] transition-opacity duration-500 ${leaving ? 'opacity-0' : 'opacity-100'}`}
        >
            <style>{`
                @keyframes hintFadeIn {
                    from { opacity: 0; transform: translateY(12px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes scrollWheel {
                    0% { opacity: 1; transform: translate(-50%, 0); }
                    70% { opacity: 1; transform: translate(-50%, 16px); }
                    100% { opacity: 0; transform: translate(-50%, 22px); }
                }
                @keyframes nudgeLeft {
                    0%, 100% { transform: translateX(0); opacity: 0.4; }
                    50% { transform: translateX(-10px); opacity: 1; }
                }
                @keyframes nudgeRight {
                    0%, 100% { transform: translateX(0); opacity: 0.4; }
                    50% { transform: translateX(10px); opacity: 1; }
                }
            `}</style>

            <div className="flex items-center gap-8" style={{ animation: 'hintFadeIn 0.6s ease-out both' }}>
                {/* left nudge arrow */}
                <svg
                    viewBox="0 0 24 24"
                    className="h-10 w-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ animation: 'nudgeLeft 1.6s ease-in-out infinite' }}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>

                {/* scroll mouse */}
                <div className="relative h-16 w-10 rounded-full border-2 border-white">
                    <span
                        className="absolute left-1/2 top-2 h-3 w-1.5 rounded-full bg-white"
                        style={{ animation: 'scrollWheel 1.6s ease-in-out infinite' }}
                    />
                </div>

                {/* right nudge arrow */}
                <svg
                    viewBox="0 0 24 24"
                    className="h-10 w-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ animation: 'nudgeRight 1.6s ease-in-out infinite' }}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
            </div>

            <p
                className="font-salsa text-2xl uppercase tracking-[0.3em] text-white"
                style={{ animation: 'hintFadeIn 0.6s ease-out 0.15s both' }}
            >
                Scroll to rotate
            </p>
        </div>
    )
}
