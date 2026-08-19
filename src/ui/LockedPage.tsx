export function LockedPage() {
    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center"
            style={{
                background: 'rgb(255 147 56 / 80%)',
            }}
        >
            <div className="flex flex-col gap-4  p-5 bg-black rounded-[5px] text-white">
                <h1
                    className="font-hiker text-center  tracking-tight"
                    style={{ fontSize: 'clamp(4rem, 16vw, 16rem)' }}
                >
                    LOCKED
                </h1>
                <p className="font-neue text-xs">Work in Progress ! Come Back Soon</p></div>

        </div>
    )
}