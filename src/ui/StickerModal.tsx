import { useEffect, useState } from 'react'
import { stickerState } from '../stickerState'
import { stickers } from './stickers'

export function StickerModal() {
    const [snapshot, setSnapshot] = useState(stickerState.getSnapshot())

    useEffect(() => stickerState.subscribe(setSnapshot), [])

    const { activeSticker } = snapshot
    if (activeSticker === null || activeSticker === undefined) return null

    const sticker = stickers[activeSticker]
    if (!sticker) return null

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
            onClick={() => stickerState.close()}
        >
            <div
                className="relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-xl bg-white p-4 shadow-2xl"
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
                    src={sticker.image}
                    alt={sticker.title}
                    className="max-h-[65vh] w-full rounded-md bg-neutral-100 object-contain"
                />

                <div className="mt-4 text-black">
                    <h3 className="text-xl font-bold leading-tight">{sticker.title}</h3>
                    <p className="mt-1 text-sm text-neutral-600">{sticker.description}</p>
                </div>
            </div>
        </div>
    )
}
