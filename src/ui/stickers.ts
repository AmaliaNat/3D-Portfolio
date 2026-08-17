export type Sticker = {
    image: string
    title: string
    description: string
    x: number
    y: number
    rotate: number
    size: number
}

export const stickers: Sticker[] = [
    { image: '/images/color.jpg', title: 'Color Study', description: 'Placeholder artwork #1', x: 6, y: 8, rotate: -8, size: 430 },
    { image: '/images/paper.jpg', title: 'Paper Notes', description: 'Placeholder artwork #2', x: 38, y: 4, rotate: 6, size: 380 },
    { image: '/images/cardboard-texture.jpg', title: 'Cardboard', description: 'Placeholder artwork #3', x: 68, y: 12, rotate: -5, size: 400 },
    { image: '/images/grey.png', title: 'Grey Study', description: 'Placeholder artwork #4', x: 14, y: 40, rotate: 9, size: 360 },
    { image: '/images/25599.jpg', title: 'Mockup 25599', description: 'Placeholder artwork #5', x: 44, y: 38, rotate: -7, size: 440 },
    { image: '/images/bg-nostalgic.png', title: 'Nostalgia', description: 'Placeholder artwork #6', x: 72, y: 44, rotate: 5, size: 380 },
    { image: '/images/fluffy-star.png', title: 'Fluffy Star', description: 'Placeholder artwork #7', x: 10, y: 70, rotate: -6, size: 340 },
    { image: '/images/testss2.png', title: 'Test Two', description: 'Placeholder artwork #8', x: 42, y: 72, rotate: 8, size: 360 },
    { image: '/images/test.png', title: 'Test One', description: 'Placeholder artwork #9', x: 70, y: 74, rotate: -9, size: 350 },
]
