/**
 * Плитки блока концептов на главной (Figma: my works block, 738:11824).
 *   small — 455×444, tall — 455×676, wide — 930×676, wideShort — 930×444.
 * Место плитки в сетке задаёт id (Concepts.module.css), порядок в списке — порядок на мобильном.
 * video — ролик из public/ (исходники: ../shots), 2–4× от размера плитки; пока его нет, стоит заглушка с названием.
 */
export type ConceptTile = {
  id: 'sidebar' | 'timely' | 'tasks' | 'flight' | 'pricing' | 'wallet' | 'book';
  size: 'small' | 'tall' | 'wide' | 'wideShort';
  name: string;
  video?: { src: string; poster: string };
};

export const concepts: ConceptTile[] = [
  {
    id: 'sidebar',
    size: 'small',
    name: 'Merchly',
    video: { src: '/videos/concepts/sidebar.mp4', poster: '/videos/concepts/sidebar-poster.webp' },
  },
  {
    id: 'timely',
    size: 'wide',
    name: 'Timely',
    video: { src: '/videos/concepts/timely.mp4', poster: '/videos/concepts/timely-poster.webp' },
  },
  {
    id: 'tasks',
    size: 'tall',
    name: 'Tasks',
    video: { src: '/videos/concepts/tasks.mp4', poster: '/videos/concepts/tasks-poster.webp' },
  },
  {
    id: 'flight',
    size: 'small',
    name: 'Flight',
    video: { src: '/videos/concepts/flight.mp4', poster: '/videos/concepts/flight-poster.webp' },
  },
  {
    id: 'pricing',
    size: 'wideShort',
    name: 'Pricing',
    video: { src: '/videos/concepts/pricing.mp4', poster: '/videos/concepts/pricing-poster.webp' },
  },
  {
    id: 'wallet',
    size: 'small',
    name: 'Wallet',
    video: { src: '/videos/concepts/wallet.mp4', poster: '/videos/concepts/wallet-poster.webp' },
  },
  {
    id: 'book',
    size: 'tall',
    name: '1984',
    video: { src: '/videos/concepts/book.mp4', poster: '/videos/concepts/book-poster.webp' },
  },
];
