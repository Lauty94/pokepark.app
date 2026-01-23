export type Skatepark = {
  id: string;
  name: string;
  zone: string;
  description: string;
  latitude: number;
  longitude: number;
  images: string[];
  features: {
    bowl: number; // estrellas
    bathrooms: boolean;
    parking: string;
    lights: boolean;
  };
};
