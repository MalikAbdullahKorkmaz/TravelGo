// seedDestinations.js - Updated to use local assets and focus on key cities

const destinations = [
  {
    title: "Bali",
    country: "Indonesia",
    description: "Experience the spiritual calm and tropical beauty of Bali.",
    price: 3500,
    rating: 5,
    image: require('./assets/bali.jpg'),
    coordinates: { lat: -8.4095, lng: 115.1889 },
  },
  {
    title: "Paris",
    country: "France",
    description: "The city of love, art, and the Eiffel Tower.",
    price: 5000,
    rating: 5,
    image: require('./assets/paris.jpg'),
    coordinates: { lat: 48.8566, lng: 2.3522 },
  },
  {
    title: "Tokyo",
    country: "Japan",
    description: "Where technology meets tradition — explore the vibrant Tokyo.",
    price: 4800,
    rating: 4.8,
    image: require('./assets/tokyo.jpg'),
    coordinates: { lat: 35.6762, lng: 139.6503 },
  },
  {
    title: "Venice",
    country: "Italy",
    description: "Sail through romantic canals and experience classic Italian beauty.",
    price: 4200,
    rating: 4.7,
    image: require('./assets/venice.jpg'),
    coordinates: { lat: 45.4408, lng: 12.3155 },
  },
  {
    title: "New York",
    country: "United States",
    description: "The city that never sleeps — skyscrapers, art, and endless energy.",
    price: 5500,
    rating: 5,
    image: require('./assets/newyork.jpg'),
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  {
    title: "Labuan Bajo",
    country: "Indonesia",
    description: "Gateway to Komodo National Park and stunning island views.",
    price: 3200,
    rating: 4.9,
    image: require('./assets/labuan-bajo.jpg'),
    coordinates: { lat: -8.4839, lng: 119.8888 },
  },
];

export default destinations;
