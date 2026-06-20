export interface FloorPlanRoom {
  id: string;
  label: string;
  points: string;
  description: string;
  photos: string[];
  highlights: string[];
}

export const floorPlan = {
  image: '/images/floor-plan.svg',
  imageWidth: 800,
  imageHeight: 600,
  intro:
    'Get oriented before you arrive. Tap each area to understand the layout — especially helpful for a home with flexible living space and a walkout lower level.',
  rooms: [
    {
      id: 'main-living',
      label: 'Main Living Area',
      points: '40,120 360,120 360,320 40,320',
      description:
        'Updated kitchen, gathering space, and bar seating with a wooded setting. The heart of everyday life — open, comfortable, and connected to the outdoors.',
      photos: ['/images/rooms/living.svg'],
      highlights: ['Updated kitchen', 'Bar seating', 'Gathering space', 'Wooded views'],
    },
    {
      id: 'primary',
      label: 'Primary Suite',
      points: '380,120 560,120 560,280 380,280',
      description:
        'Walk-in closet, private balcony, and wooded views. A quiet retreat at the end of the day.',
      photos: ['/images/rooms/primary.svg'],
      highlights: ['Walk-in closet', 'Private balcony', 'Wooded views'],
    },
    {
      id: 'lower-level',
      label: 'Walkout Lower Level',
      points: '40,340 280,340 280,520 40,520',
      description:
        'Bedroom, den, flex office/workout area, storage, and walkout access to the patio and firepit. Flexible space that adapts to how you live.',
      photos: ['/images/rooms/lower.svg'],
      highlights: ['Bedroom & den', 'Flex office/workout', 'Walkout to patio', 'Storage'],
    },
    {
      id: 'outdoor',
      label: 'Outdoor Spaces',
      points: '300,340 760,340 760,520 300,520',
      description:
        'Firepit patio, garden bed, shed, hillside trails, and a peaceful wooded setting. Where lake-country living happens outside the walls.',
      photos: ['/images/rooms/deck.svg'],
      highlights: ['Firepit patio', 'Garden bed', 'Shed', 'Hillside trails'],
    },
  ] satisfies FloorPlanRoom[],
};
