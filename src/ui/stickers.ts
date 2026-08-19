export type Sticker = {
    image: string
    title: string
    description: string
    x: number
    y: number
    rotate: number
    size: number
}

export const rightStickers: Sticker[] = [
    {
        image: '/images/sticker_kaotim_motor.png',
        title: 'Kaotim Car | Motor',
        description: 'Built the CMS and parts of the frontend using React, with a Node.js backend.',
        x: 6,
        y: 8,
        rotate: -8,
        size: 1000
    },
    {
        image: '/images/sticker_celcomdigi.png',
        title: 'Cardboard',
        description: 'Coded the Node.js backend for a temporary tournament game platform used during their sports day.',
        x: 68,
        y: 12,
        rotate: -5,
        size: 800
    },
    {
        image: '/images/sticker_celcomdigi.png',
        title: 'Grey Study',
        description: 'Placeholder artwork #4',
        x: 10,
        y: 40,
        rotate: 9,
        size: 600
    },
    {
        image: '/images/sticker_aeson.png',
        title: 'Nostalgia',
        description: 'Built a headless WordPress setup using JS, with a React frontend.',
        x: 66,
        y: 44,
        rotate: 5,
        size: 600
    },
    {
        image: '/images/fluffy-star.png',
        title: 'Fluffy Star',
        description: 'Placeholder artwork #7',
        x: 10,
        y: 70,
        rotate: -6,
        size: 340
    },
    {
        image: '/images/sticker_straitsbank.png',
        title: 'Test Two',
        description: 'Built a headless architecture utilizing Payload CMS.',
        x: 42,
        y: 72,
        rotate: 8,
        size: 500
    },
    {
        image: '/images/imu_sticker.png',
        title: 'Test One',
        description: 'Built using headless WordPress integrated with Next.js.',
        x: 70,
        y: 74,
        rotate: -9,
        size: 800
    },
]

// Back wall (opposite the App menu wall) — a different scattered arrangement
export const backStickers: Sticker[] = [
    { image: '/images/color.jpg', title: 'Back Color', description: 'Placeholder artwork #10', x: 8, y: 10, rotate: 7, size: 400 },
    { image: '/images/grey.png', title: 'Back Grey', description: 'Placeholder artwork #11', x: 40, y: 4, rotate: -6, size: 380 },
    { image: '/images/paper.jpg', title: 'Back Paper', description: 'Placeholder artwork #12', x: 70, y: 12, rotate: 5, size: 370 },
    { image: '/images/cardboard-texture.jpg', title: 'Back Cardboard', description: 'Placeholder artwork #13', x: 6, y: 40, rotate: -8, size: 410 },
    { image: '/images/25599.jpg', title: 'Back 25599', description: 'Placeholder artwork #14', x: 38, y: 38, rotate: 6, size: 440 },
    { image: '/images/bg-nostalgic.png', title: 'Back Nostalgia', description: 'Placeholder artwork #15', x: 70, y: 42, rotate: -6, size: 380 },
    { image: '/images/fluffy-star-white.png', title: 'Back Star White', description: 'Placeholder artwork #16', x: 10, y: 70, rotate: 9, size: 340 },
    { image: '/images/fluffy-star.png', title: 'Back Star', description: 'Placeholder artwork #17', x: 42, y: 72, rotate: -7, size: 360 },
    { image: '/images/test.png', title: 'Back Test', description: 'Placeholder artwork #18', x: 70, y: 72, rotate: 4, size: 350 },
    { image: '/images/testss2.png', title: 'Back Test 2', description: 'Placeholder artwork #19', x: 24, y: 56, rotate: -4, size: 320 },
]
