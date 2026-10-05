import { useEffect, useState } from 'react'
import { stickerState } from '../stickerState'

export function StickerModal() {
    const [snapshot, setSnapshot] = useState(stickerState.getSnapshot())

    useEffect(() => stickerState.subscribe(setSnapshot), [])

    const sticker = snapshot.activeSticker
    if (!sticker) return null

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 "
            onClick={() => stickerState.close()}
        >
            <div
                className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto bg-orange-600   p-4 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                style={{ animation: 'stickerPop 0.25s ease-out' }}
            >
                <style>{`
                    @keyframes stickerPop {
                        from { opacity: 0; transform: scale(0.9); }
                        to { opacity: 1; transform: scale(1); }
                    }
                `}</style>

                <button
                    type="button"
                    onClick={() => stickerState.close()}
                    aria-label="Close"
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
                >
                    ✕
                </button>

                <img
                    src={sticker.gif ?? sticker.image}
                    alt={sticker.title}
                    className="max-h-[50vh] w-full rounded-md bg-neutral-100 object-contain"
                />

                <div className="mt-4 text-black ">
                    <h3 className="text-xl font-bold leading-tight">{sticker.title}</h3>
                    <div className=' w-full bg-blue flex flex-row'>
                        {sticker.tags && sticker.tags.length > 0 && (
                            <div className="mt-2 flex flex-wrap text-white gap-2">
                                {sticker.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="inline-flex items-center rounded-full bg-amber-300 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-neutral-900 shadow-sm transition-transform hover:-translate-y-0.5"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                        <hr className="my-4 border-t border-white/40" />
                        <p className="mt-3 text-sm leading-relaxed text-white">{sticker.description}</p>
                    </div>


                </div>
            </div>
        </div>
    )
}
