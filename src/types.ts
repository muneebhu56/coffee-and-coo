export type ScreenId = 'home' | 'heritage' | 'menu' | 'roastery' | 'gallery';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceFormatted: string;
  priceNum: number;
  category: 'specials' | 'hot-sips' | 'iced-coffee' | 'boba-chillers' | 'sandwiches-burgers' | 'pizza' | 'fried-fantasy' | 'desserts' | 'breakfast';
  image?: string;
  isPopular?: boolean;
  isSignature?: boolean;
}

export interface MenuCategoryTeaser {
  id: string;
  title: string;
  image: string;
  items: { name: string; price: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'The Craft' | 'The Space' | 'The Cuisine' | 'The Community';
  image: string;
  caption: string;
}

export interface LocationItem {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  image: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ReservationFormData {
  date: string;
  time: string;
  guests: number;
  seating: 'Marble Bar' | 'Lounge Armchairs' | 'Window Arch' | 'Roastery View';
  specialRequests: string;
  fullName: string;
  phone: string;
}
