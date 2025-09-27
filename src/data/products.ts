import { Product } from '@/types';

export const products: Product[] = [
  // Yoga Products
  {
    id: 'yoga-1',
    name: 'Eco-Friendly Yoga Mat',
    description: 'Premium cork and natural rubber yoga mat with excellent grip and sustainability. Perfect for all yoga practices.',
    price: 89.99,
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
      'https://images.unsplash.com/photo-1506629905607-c28d316c9c20?w=400'
    ],
    category: 'yoga',
    colors: ['Natural', 'Purple', 'Teal'],
    sizes: ['Standard'],
    brand: 'ZenFlow',
    rating: 4.8,
    inStock: true,
    tags: ['eco-friendly', 'cork', 'non-slip', 'premium']
  },
  {
    id: 'yoga-2',
    name: 'Yoga Block Set',
    description: 'High-density foam yoga blocks for support and alignment. Set of 2 blocks with carrying strap.',
    price: 24.99,
    images: [
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400'
    ],
    category: 'yoga',
    colors: ['Purple', 'Blue', 'Pink', 'Gray'],
    sizes: ['Standard'],
    brand: 'FlexiFit',
    rating: 4.6,
    inStock: true,
    tags: ['support', 'alignment', 'foam', 'set']
  },
  {
    id: 'yoga-3',
    name: 'Meditation Cushion',
    description: 'Comfortable zafu meditation cushion with buckwheat hull filling. Promotes proper posture during meditation.',
    price: 45.99,
    images: [
      'https://images.unsplash.com/photo-1593811167562-9cef47bfc4a7?w=400'
    ],
    category: 'yoga',
    colors: ['Blue', 'Purple', 'Green', 'Red'],
    sizes: ['Standard'],
    brand: 'MindfulMats',
    rating: 4.7,
    inStock: true,
    tags: ['meditation', 'buckwheat', 'posture', 'comfort']
  },
  {
    id: 'yoga-4',
    name: 'Yoga Strap',
    description: 'Durable cotton yoga strap with D-ring closure. Helps improve flexibility and achieve proper alignment.',
    price: 15.99,
    images: [
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400'
    ],
    category: 'yoga',
    colors: ['Black', 'Purple', 'Blue'],
    sizes: ['6ft', '8ft', '10ft'],
    brand: 'FlexiFit',
    rating: 4.5,
    inStock: true,
    tags: ['cotton', 'flexibility', 'alignment', 'durable']
  },

  // Running Products
  {
    id: 'running-1',
    name: 'Ultra Boost Running Shoes',
    description: 'Premium running shoes with responsive cushioning and energy return. Perfect for long distance runs.',
    price: 159.99,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400'
    ],
    category: 'running',
    colors: ['White', 'Black', 'Blue', 'Red'],
    sizes: ['7', '8', '9', '10', '11', '12'],
    brand: 'RunTech',
    rating: 4.9,
    inStock: true,
    tags: ['cushioning', 'energy-return', 'long-distance', 'premium']
  },
  {
    id: 'running-2',
    name: 'Moisture-Wicking Running Shirt',
    description: 'Lightweight, breathable running shirt with moisture-wicking technology. UPF 50+ sun protection.',
    price: 34.99,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
    ],
    category: 'running',
    colors: ['Blue', 'Black', 'Gray', 'Green', 'Red'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    brand: 'RunTech',
    rating: 4.6,
    inStock: true,
    tags: ['moisture-wicking', 'lightweight', 'sun-protection', 'breathable']
  },
  {
    id: 'running-3',
    name: 'Running Shorts',
    description: 'Comfortable running shorts with built-in liner and multiple pockets for essentials.',
    price: 29.99,
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400'
    ],
    category: 'running',
    colors: ['Black', 'Navy', 'Gray', 'Blue'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    brand: 'SpeedFlex',
    rating: 4.4,
    inStock: true,
    tags: ['liner', 'pockets', 'comfortable', 'essentials']
  },
  {
    id: 'running-4',
    name: 'GPS Running Watch',
    description: 'Advanced GPS running watch with heart rate monitoring, training plans, and 40-hour battery life.',
    price: 299.99,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'
    ],
    category: 'running',
    colors: ['Black', 'White', 'Blue'],
    sizes: ['Standard'],
    brand: 'TechRun',
    rating: 4.8,
    inStock: true,
    tags: ['GPS', 'heart-rate', 'training', 'long-battery']
  },
  {
    id: 'running-5',
    name: 'Hydration Belt',
    description: 'Lightweight hydration belt with 4 water bottles and storage for phone and energy gels.',
    price: 39.99,
    images: [
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400'
    ],
    category: 'running',
    colors: ['Black', 'Blue', 'Pink'],
    sizes: ['S/M', 'L/XL'],
    brand: 'HydroRun',
    rating: 4.3,
    inStock: true,
    tags: ['hydration', 'storage', 'lightweight', 'bottles']
  },

  // Gym Products
  {
    id: 'gym-1',
    name: 'Adjustable Dumbbells Set',
    description: 'Space-saving adjustable dumbbells that replace 15 sets of weights. Quick weight changes from 5-50 lbs each.',
    price: 449.99,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
    ],
    category: 'gym',
    colors: ['Black', 'Silver'],
    sizes: ['5-50 lbs', '5-90 lbs'],
    brand: 'PowerFlex',
    rating: 4.7,
    inStock: true,
    tags: ['adjustable', 'space-saving', 'quick-change', 'versatile']
  },
  {
    id: 'gym-2',
    name: 'Resistance Bands Set',
    description: 'Complete resistance bands set with 5 bands, door anchor, ankle straps, and workout guide.',
    price: 34.99,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
    ],
    category: 'gym',
    colors: ['Multi-Color'],
    sizes: ['Standard'],
    brand: 'FlexiFit',
    rating: 4.5,
    inStock: true,
    tags: ['resistance', 'portable', 'complete-set', 'workout-guide']
  },
  {
    id: 'gym-3',
    name: 'Gym Gloves',
    description: 'Premium leather gym gloves with wrist support and enhanced grip. Perfect for weightlifting.',
    price: 19.99,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
    ],
    category: 'gym',
    colors: ['Black', 'Brown', 'Blue'],
    sizes: ['S', 'M', 'L', 'XL'],
    brand: 'PowerFlex',
    rating: 4.4,
    inStock: true,
    tags: ['leather', 'wrist-support', 'grip', 'weightlifting']
  },
  {
    id: 'gym-4',
    name: 'Protein Shaker Bottle',
    description: 'BPA-free protein shaker with mixing ball and measurement marks. 28oz capacity with leak-proof design.',
    price: 12.99,
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400'
    ],
    category: 'gym',
    colors: ['Black', 'Blue', 'Red', 'Pink', 'Clear'],
    sizes: ['28oz'],
    brand: 'NutriShake',
    rating: 4.6,
    inStock: true,
    tags: ['BPA-free', 'mixing-ball', 'leak-proof', 'measurements']
  },
  {
    id: 'gym-5',
    name: 'Exercise Mat',
    description: 'Extra thick exercise mat for floor workouts, stretching, and core training. Non-slip surface.',
    price: 39.99,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
    ],
    category: 'gym',
    colors: ['Black', 'Purple', 'Blue', 'Gray'],
    sizes: ['Standard', 'XL'],
    brand: 'FlexiFit',
    rating: 4.5,
    inStock: true,
    tags: ['thick', 'non-slip', 'floor-workouts', 'stretching']
  },
  {
    id: 'gym-6',
    name: 'Foam Roller',
    description: 'High-density foam roller for muscle recovery and myofascial release. Helps reduce muscle soreness.',
    price: 24.99,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
    ],
    category: 'gym',
    colors: ['Black', 'Blue', 'Green'],
    sizes: ['18 inch', '24 inch', '36 inch'],
    brand: 'RecoverPro',
    rating: 4.7,
    inStock: true,
    tags: ['recovery', 'myofascial', 'muscle-soreness', 'high-density']
  }
];

export const getProductsByCategory = (category: 'yoga' | 'running' | 'gym') => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};

export const getAllBrands = () => {
  return Array.from(new Set(products.map(product => product.brand)));
};

export const getAllColors = () => {
  const colors = new Set<string>();
  products.forEach(product => {
    product.colors.forEach(color => colors.add(color));
  });
  return Array.from(colors);
};

export const getAllSizes = () => {
  const sizes = new Set<string>();
  products.forEach(product => {
    product.sizes.forEach(size => sizes.add(size));
  });
  return Array.from(sizes);
};

export const getPriceRange = () => {
  const prices = products.map(product => product.price);
  return [Math.min(...prices), Math.max(...prices)] as [number, number];
};