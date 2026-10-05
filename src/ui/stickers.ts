export type Sticker = {
    image: string
    /** Shown inside the modal instead of `image` — point this at an animated .gif for each project. */
    gif?: string
    title: string
    description: string
    /** Tech highlight buttons shown under the title inside the modal. */
    tags?: string[]
    x: number
    y: number
    rotate: number
    size: number
}

// TODO: swap for a real animated gif per project (e.g. '/images/kaotim.gif')
const PLACEHOLDER_GIF = '/images/placeholder.gif'

export const rightStickers: Sticker[] = [
    {
        image: '/images/sticker_kaotim_motor.png',
        gif: PLACEHOLDER_GIF,
        title: 'Kaotim Car | Motor',
        description:
            'Led the build of the CMS from the ground up and developed key parts of the customer-facing frontend in React, backed by a Node.js API. The platform powers policy purchasing, renewals, and claims flows for car and motor insurance, while editors can manage content, promos, and form configuration without touching code.',
        tags: ['React', 'Node.js', 'CMS'],
        x: 6,
        y: 8,
        rotate: -8,
        size: 1000
    },
    {
        image: '/images/sticker_celcomdigi.png',
        gif: PLACEHOLDER_GIF,
        title: 'Cardboard',
        description:
            'Designed and coded the Node.js backend for a temporary tournament game platform used during the company sports day. It handled live score tracking, match scheduling, and a real-time leaderboard for hundreds of employees, packaged as a lightweight service that could be spun up for the event and torn down right after.',
        tags: ['Node.js', 'REST API', 'Game Platform'],
        x: 68,
        y: 12,
        rotate: -5,
        size: 800
    },
    {
        image: '/images/sticker_celcomdigi.png',
        gif: PLACEHOLDER_GIF,
        title: 'Grey Study',
        description:
            'Placeholder artwork #4 — this longer copy previews how extended project write-ups will sit inside the modal. Swap it for a real case study covering the brief, the approach, the stack, and the outcome once the project page is ready.',
        tags: ['Artwork', 'WIP'],
        x: 10,
        y: 40,
        rotate: 9,
        size: 600
    },
    {
        image: '/images/sticker_aeson.png',
        gif: PLACEHOLDER_GIF,
        title: 'Nostalgia',
        description:
            'Built a headless WordPress setup served over the REST API, with a React frontend owning all rendering and routing. Editors keep the familiar WordPress dashboard while visitors get a fast, app-like site, and the decoupled architecture made caching and image delivery much easier to optimise.',
        tags: ['WordPress', 'Headless', 'React'],
        x: 66,
        y: 44,
        rotate: 5,
        size: 600
    },
    {
        image: '/images/fluffy-star.png',
        gif: PLACEHOLDER_GIF,
        title: 'Fluffy Star',
        description:
            'Placeholder artwork #7 — an extended description to test longer copy in the modal layout. Replace this with a real project summary describing the goal, your role, the tech stack, and what shipped.',
        tags: ['Artwork', 'WIP'],
        x: 10,
        y: 70,
        rotate: -6,
        size: 340
    },
    {
        image: '/images/sticker_straitsbank.png',
        gif: PLACEHOLDER_GIF,
        title: 'Test Two',
        description:
            'Architected a headless stack built around Payload CMS, giving the marketing team full control over pages, banners, and product content. The frontend consumes the Payload API to render fast, SEO-friendly pages, and a typed content schema keeps everything structured and consistent across the site.',
        tags: ['Payload CMS', 'Headless', 'TypeScript'],
        x: 42,
        y: 72,
        rotate: 8,
        size: 500
    },
    {
        image: '/images/imu_sticker.png',
        gif: PLACEHOLDER_GIF,
        title: 'Test One',
        description:
            'Built with headless WordPress integrated into a Next.js frontend, using incremental static regeneration so content updates from editors go live within seconds. The setup pairs the WordPress editorial workflow with Next.js performance — optimised images, file-based routing, and API-driven previews for draft content.',
        tags: ['Next.js', 'WordPress', 'Headless', 'ISR'],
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
