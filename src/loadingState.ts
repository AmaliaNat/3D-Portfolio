type State = {
    progress: number
    done: boolean
}

type Listener = (state: State) => void

let listeners: Listener[] = []
let state: State = { progress: 0, done: false }

export const loadingState = {
    setProgress(p: number) {
        const progress = Math.min(100, Math.max(state.progress, p))
        state = { ...state, progress }
        listeners.forEach((l) => l(state))
    },
    setDone() {
        state = { ...state, done: true }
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