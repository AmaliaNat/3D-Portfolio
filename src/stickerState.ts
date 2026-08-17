type State = {
    activeSticker: number | null
}

type Listener = (state: State) => void

let listeners: Listener[] = []
let state: State = { activeSticker: null }

export const stickerState = {
    open(i: number) {
        state = { activeSticker: i }
        listeners.forEach((l) => l(state))
    },
    close() {
        state = { activeSticker: null }
        listeners.forEach((l) => l(state))
    },
    getSnapshot() {
        return state
    },
    subscribe(fn: Listener) {
        listeners.push(fn)
        return () => {
            listeners = listeners.filter((l) => l !== fn)
        }
    },
}
