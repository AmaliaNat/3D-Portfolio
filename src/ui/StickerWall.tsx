import { stickerState } from '../stickerState'
import type { Sticker } from './stickers'

// Renders a wall of scattered image "stickers"; each is a button that opens the modal.
export function StickerWall({ stickers }: { stickers: Sticker[] }) {
    return (
        <div className="relative h-full w-full select-none">
            {stickers.map((s, i) => (
                <button
                    key={i}
                    type="button"
                    onClick={() => stickerState.open(s)}
                    aria-label={`Open ${s.title}`}
                    className="group absolute cursor-pointer border-0 bg-transparent p-0"
                    style={{
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                        transform: `rotate(${s.rotate}deg)`,
                    }}
                >
                    <img
                        src={s.image}
                        alt={s.title}
                        draggable={false}
                        style={{ width: s.size }}
                        className="block rounded-md border-[10px] border-white shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110"
                    />
                </button>
            ))}
        </div>
    )
}
