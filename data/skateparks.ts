import { Skatepark } from '@/models/Skatepark';

export const skateparks: Skatepark[] = [
  {
    id: 'avellanew',
    name: 'Skatepark Avellanew',
    zone: 'Avellaneda',
    description:
      'El skate continúa expandiéndose en la ciudad de Avellaneda... (texto completo)',
    latitude: -34.6646,
    longitude: -58.3658,
    images: [
      require('@/assets/images/avellanew.png'),
      require('@/assets/images/avellanew2.jpg'),
      require('@/assets/images/avellanew3.jpg'),
    ],
    features: {
      bowl: 5,
      bathrooms: true,
      parking: 'Al aire libre',
      lights: true,
    },
  },
];
