import type { Analogy } from './types';

export const mockAnalogies: Analogy[] = [
  {
    id: '1',
    title: 'A Full Year of Secondary School Fees',
    narrative:
      "This could cover a child's tuition for an entire year in a decent private secondary school. It's the price of a brighter future.",
    source: 'Local School Survey',
    category: 'Education',
    image: {
      src: 'https://picsum.photos/seed/school/600/400',
      hint: 'student classroom',
      width: 600,
      height: 400
    },
  },
  {
    id: '2',
    title: 'Two Months Rent for a 2-Bedroom Flat',
    narrative:
      "This amount could secure a roof over a family's head for two months in a modest Lagos suburb. It's the cost of stability and safety.",
    source: 'Real Estate Agent Data',
    category: 'Housing',
    image: {
        src: 'https://picsum.photos/seed/apartment/600/400',
        hint: 'apartment building',
        width: 600,
        height: 400
    }
  },
  {
    id: '3',
    title: "A Family's Monthly Food Budget",
    narrative:
      "For a family of four, this could cover essential groceries for a whole month. It's the difference between eating well and going to bed hungry.",
    source: 'Market Price Watch',
    category: 'Food',
    image: {
        src: 'https://picsum.photos/seed/market/600/400',
        hint: 'food market',
        width: 600,
        height: 400
    }
  },
  {
    id: '4',
    title: 'Emergency Hospital Visit and Treatment',
    narrative:
      "This amount can cover the costs of a sudden, serious medical emergency, like treating a severe case of malaria. It's literally a lifesaver.",
    source: 'Hospital Bill Analysis',
    category: 'Health',
    image: {
        src: 'https://picsum.photos/seed/hospital/600/400',
        hint: 'hospital interior',
        width: 600,
        height: 400
    }
  },
];
