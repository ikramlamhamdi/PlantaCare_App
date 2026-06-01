export interface User {
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  location?: string;
  bio?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Flower' | 'Outil' | 'Seeds' | 'Plants';
}

export interface Plant {
  id: string;
  name: string;
  image: string;
  status: 'Healthy' | 'Needs Water' | 'Growing';
  scientificName?: string;
  watering?: string;
  sunlight?: string;
  temperature?: string;
  notes?: string;
}

export interface Comment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  timestamp: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
  commentsList: Comment[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}