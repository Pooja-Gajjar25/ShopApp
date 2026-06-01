export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home', 'Sports'];

export const products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 89.99,
    category: 'Electronics',
    rating: 4.7,
    description:
      'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear sound.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    colors: ['#1F2937', '#F3F4F6', '#2563EB'],
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    price: 199.99,
    category: 'Electronics',
    rating: 4.5,
    description:
      'Track fitness, receive notifications, and monitor health with this sleek smart watch.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    colors: ['#111827', '#C0C0C0', '#F59E0B'],
  },
  {
    id: '3',
    name: 'Classic Leather Jacket',
    price: 149.99,
    category: 'Fashion',
    rating: 4.8,
    description:
      'Genuine leather jacket with a timeless cut. Perfect for casual and semi-formal occasions.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
    colors: ['#78350F', '#1C1917', '#44403C'],
  },
  {
    id: '4',
    name: 'Running Sneakers',
    price: 79.99,
    category: 'Sports',
    rating: 4.6,
    description:
      'Lightweight breathable sneakers designed for comfort on long runs and daily workouts.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    colors: ['#EF4444', '#1E40AF', '#FFFFFF'],
  },
  {
    id: '5',
    name: 'Ceramic Plant Pot Set',
    price: 34.99,
    category: 'Home',
    rating: 4.4,
    description:
      'Set of three minimalist ceramic pots with drainage trays. Ideal for indoor plants.',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400',
    colors: ['#F5F5F4', '#78716C', '#0D9488'],
  },
  {
    id: '6',
    name: 'Yoga Mat Premium',
    price: 45.99,
    category: 'Sports',
    rating: 4.9,
    description:
      'Extra-thick non-slip yoga mat with carrying strap. Eco-friendly TPE material.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b44?w=400',
    colors: ['#7C3AED', '#059669', '#DB2777'],
  },
  {
    id: '7',
    name: 'Linen Throw Blanket',
    price: 59.99,
    category: 'Home',
    rating: 4.3,
    description:
      'Soft washed linen blanket that adds warmth and style to any living room or bedroom.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400',
    colors: ['#E7E5E4', '#A8A29E', '#57534E'],
  },
  {
    id: '8',
    name: 'Sunglasses Aviator',
    price: 64.99,
    category: 'Fashion',
    rating: 4.5,
    description:
      'UV400 polarized aviator sunglasses with metal frame and anti-glare lenses.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    colors: ['#CA8A04', '#18181B', '#A1A1AA'],
  },
];

export const getProductById = (id) => products.find((p) => p.id === id);
