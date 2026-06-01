import { Product, Plant, Post } from './types';

export const LOGO_URL = "/logo_plantaCare.png";


export const PROFILE_AVATAR =
'sara.jpeg';

export const MOCK_PRODUCTS: Product[] = [
{
  id: '1',
  name: 'Monstera Deliciosa',
  price: 24.99,
  image:
  'https://i.pinimg.com/1200x/7d/6d/8a/7d6d8aecf07f07389a43b832a73881f4.jpg',
  category: 'Plants'
},
{
    id: '14',
    name: 'Gardening Gloves',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?q=80&w=1200&auto=format&fit=crop',
    category: 'Outil'
  },
  {
  id: '4',
  name: 'Orchid',
  price: 35.0,
  image:
  'https://i.pinimg.com/736x/bb/c4/48/bbc4488610511504d56abaa336fbd519.jpg',
  category: 'Flower'
},
{
  id: '2',
  name: 'Gardening Trowel',
  price: 12.5,
  image:
  'https://i.pinimg.com/1200x/c2/dc/5d/c2dc5dadf40e26d165efcb08e723a222.jpg',
  category: 'Outil'
},
{
    id: '7',
    name: 'Pothos (Golden)',
    price: 15.0,
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=1200&auto=format&fit=crop',
    category: 'Plants'
},
{
    id: '21',
    name: 'African Violet',
    price: 14.50,
    image: 'https://i.pinimg.com/736x/af/d3/43/afd34351e1db6929d85c2f8b338fd829.jpg',
    category: 'Flower'
  },


{
  id: '6',
  name: 'Snake Plant',
  price: 20.0,
  image:
  'https://i.pinimg.com/1200x/24/d3/7a/24d37acbe66af6a2813fb788aeafe8c9.jpg',
  category: 'Plants'
},

{
    id: '15',
    name: 'Moisture Meter',
    price: 15.00,
    image: 'https://i.pinimg.com/1200x/b7/0d/72/b70d72d5b3f9bc07ade8ef193fdfe9b7.jpg',
    category: 'Outil'
  },
{
    id: '8',
    name: 'Fiddle Leaf Fig',
    price: 45.0,
    image: 'https://i.pinimg.com/1200x/2d/c5/f8/2dc5f86ece7e2ddc254a717702dd92bb.jpg',
    category: 'Plants'
  },
  {
    id: '34',
    name: 'Chamomile Seeds',
    price: 3.80,
    image: 'https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?q=80&w=1200&auto=format&fit=crop',
    category: 'Seeds'
  },
{
    id: '9',
    name: 'Peace Lily',
    price: 22.5,
    image: 'https://i.pinimg.com/1200x/91/eb/2a/91eb2a2872988f81740c55b2031cd21e.jpg',
    category: 'Plants'
},
{
    id: '10',
    name: 'Aloe Vera',
    price: 18.0,
    image: 'https://i.pinimg.com/736x/7c/de/5b/7cde5b6a3f8b7e51671052cd6d5d192e.jpg',
    category: 'Plants'
  },
  {
    id: '32',
    name: 'Hot Chili Pepper Mix',
    price: 4.99,
    image: 'https://i.pinimg.com/1200x/1a/ed/5e/1aed5e6994ef4ec153febc4ab90cd272.jpg',
    category: 'Seeds'
  },
{
    id: '11',
    name: 'Calathea Orbifolia',
    price: 28.0,
    image: 'https://i.pinimg.com/736x/f2/d0/74/f2d074ee9355c827774c93189d352906.jpg',
    category: 'Plants'
  },
  {
    id: '12',
    name: 'Premium Trowel',
    price: 12.50,
    image: 'https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?q=80&w=1200&auto=format&fit=crop',
    category: 'Outil'
  },
  {
    id: '24',
    name: 'Lavender Grow Kit',
    price: 12.99,
    image: 'https://i.pinimg.com/1200x/25/ab/9d/25ab9d96078a743d369ed356ae9a45c2.jpg',
    category: 'Seeds'
  },
{
    id: '13',
    name: 'Pruning Shears',
    price: 24.99,
    image: 'https://i.pinimg.com/736x/37/78/e7/3778e72993eeb251ec852d59a535f109.jpg',
    category: 'Outil'
  },
  
  
  {
    id: '16',
    name: 'Mini Plant Mister',
    price: 14.50,
    image: 'https://i.pinimg.com/736x/43/6b/53/436b530fc1643bd3a02886dc07a4ca7d.jpg',
    category: 'Outil'
  },
  {
    id: '23',
    name: 'Organic Basil Seeds',
    price: 3.50,
    image: 'https://i.pinimg.com/1200x/69/44/a0/6944a06c8e0447bb752b77f66980260b.jpg',
    category: 'Seeds'
  },
  
{
  id: '5',
  name: 'Watering Can',
  price: 18.99,
  image:
  'https://i.pinimg.com/1200x/24/26/c6/2426c662483bd1669ffa0ba9212a844d.jpg',
  category: 'Outil'
},
  {
    id: '18',
    name: 'Orchid (Phalaenopsis)',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?q=80&w=1200&auto=format&fit=crop',
    category: 'Flower'
  },
  {
    id: '19',
    name: 'Anthurium (Flamingo Flower)',
    price: 26.00,
    image: 'https://images.unsplash.com/photo-1603436326446-74e2d65f3168?q=80&w=1200&auto=format&fit=crop',
    category: 'Flower'
  },
  
  
  {
    id: '22',
    name: 'Begonia Maculata',
    price: 25.00,
    image: 'https://i.pinimg.com/1200x/5c/0d/7f/5c0d7fc63fd1e36e214bb098402edbd9.jpg',
    category: 'Flower'
  },
  {
  id: '3',
  name: 'Sunflower Seeds',
  price: 4.99,
  image:
  'https://i.pinimg.com/736x/2a/95/93/2a9593ec5a091ca39439af297ecd0610.jpg',
  category: 'Seeds'
},

  {
    id: '25',
    name: 'Cherry Tomato Seeds',
    price: 3.99,
    image: 'https://i.pinimg.com/1200x/cb/a4/d3/cba4d31cce9e67139dc17589f1955670.jpg',
    category: 'Seeds'
  }

];


export const MOCK_USER_PLANTS: Plant[] = [
{
  id: '1',
  name: 'Lettuce',
  image:
  'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=400',
  status: 'Growing',
  scientificName: 'Lactuca sativa',
  watering: 'Keep soil consistently moist',
  sunlight: 'Full sun to partial shade',
  temperature: '60-70°F (15-21°C)',
  notes: 'Harvest outer leaves first to keep it producing.'
},
{
  id: '2',
  name: 'Tomato',
  image:
  'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=400',
  status: 'Needs Water',
  scientificName: 'Solanum lycopersicum',
  watering: 'Deep watering 1-2 times a week',
  sunlight: 'Full sun (6-8 hours)',
  temperature: '70-85°F (21-29°C)',
  notes: 'Stake plants for support and prune suckers regularly.'
},
{
  id: '3',
  name: 'Basil',
  image:
  'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&q=80&w=400',
  status: 'Healthy',
  scientificName: 'Ocimum basilicum',
  watering: 'Water when top inch of soil is dry',
  sunlight: 'Full sun (6+ hours daily)',
  temperature: '65-80°F (18-27°C)',
  notes: 'Pinch off flower buds to keep leaves flavorful.'
},
{
  id: '4',
  name: 'Mint',
  image:
  'https://i.pinimg.com/1200x/af/4e/5c/af4e5cd43b3665108b22f1316de70855.jpg',
  status: 'Healthy',
  scientificName: 'Mentha',
  watering: 'Keep soil consistently moist',
  sunlight: 'Partial shade to full sun',
  temperature: '55-70°F (13-21°C)',
  notes: 'Can be invasive, best grown in pots.'
},
{
  id: '5',
  name: 'Rosemary',
  image:
  'https://i.pinimg.com/1200x/4f/2a/25/4f2a254bf11729dc388835ebc59a5880.jpg',
  status: 'Growing',
  scientificName: 'Salvia rosmarinus',
  watering: 'Allow soil to dry out between waterings',
  sunlight: 'Full sun (6-8 hours)',
  temperature: '55-80°F (13-27°C)',
  notes:
  'Drought-tolerant once established. Prune regularly to maintain shape.'
}];


export const MOCK_POSTS: Post[] = [
{
  id: '1',
  user: {
    name: 'Malika E.',
    avatar:
    'malika.jpeg'
  },
  timestamp: '2 hours ago',
  content: 'My monstera just grew a new leaf! Look at those fenestrations 😍',
  image:
 'https://i.pinimg.com/736x/2c/1e/0e/2c1e0ed3f8518e9504fdc3942ffaf782.jpg',
  likes: 24,
  comments: 2,
  isLiked: true,
  commentsList: [
  {
    id: 'c1',
    user: 'James T.',
    avatar:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    text: 'Wow, that looks amazing! How often do you water it?',
    timestamp: '1 hour ago'
  },
  {
    id: 'c2',
    user: 'Sarah',
    avatar: PROFILE_AVATAR,
    text: 'Beautiful! Mine is still so small.',
    timestamp: '30 mins ago'
  }]

},
{
  id: '2',
  user: {
    name: 'Ikram L.',
    avatar:
    'ikram.jpeg'
  },
  timestamp: '5 hours ago',
  content:
  "Does anyone know what's wrong with my tomato plant? The leaves are turning yellow at the bottom.",
  likes: 12,
  comments: 1,
  commentsList: [
  {
    id: 'c3',
    user: 'Emma W.',
    avatar:
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    text: 'Might be overwatering or lack of nitrogen!',
    timestamp: '4 hours ago'
  }]

},
{
  id: '3',
  user: {
    name: 'Sara (You)',
    avatar: 'sara.jpeg'
  },
  timestamp: '1 day ago',
  content: 'Just harvested my first batch of basil for homemade pesto! 🌱',
  image:
  'https://i.pinimg.com/1200x/c0/a8/26/c0a826220287a69ad8b790b9fd02daac.jpg',
  likes: 45,
  comments: 0,
  commentsList: []
}];