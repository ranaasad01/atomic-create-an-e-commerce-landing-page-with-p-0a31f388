export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  badge?: "featured" | "sale" | "new";
  description: string;
};

export const CATEGORIES = ["All", "Electronics", "Clothing", "Home", "Sports", "Beauty"];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviewCount: 2341,
    image: "https://www.kroger.com/product/images/xlarge/front/0081006114507",
    category: "Electronics",
    badge: "sale",
    description: "Premium sound with active noise cancellation and 30-hour battery life.",
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    price: 149.99,
    rating: 4.7,
    reviewCount: 876,
    image: "https://www.kroger.com/product/images/xlarge/front/0081006114507",
    category: "Clothing",
    badge: "featured",
    description: "Slim profile with genuine leather strap and sapphire crystal glass.",
  },
  {
    id: 3,
    name: "Smart Fitness Tracker Band",
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.5,
    reviewCount: 1543,
    image: "https://m.media-amazon.com/images/I/71KwGt+7qSL._AC_UF894,1000_QL80_DpWeblab_.jpg",
    category: "Sports",
    badge: "sale",
    description: "Track steps, heart rate, sleep, and more with a 7-day battery.",
  },
  {
    id: 4,
    name: "Portable Bluetooth Speaker",
    price: 59.99,
    rating: 4.6,
    reviewCount: 987,
    image: "https://www.kroger.com/product/images/xlarge/front/0081006114507",
    category: "Electronics",
    badge: "new",
    description: "360° surround sound, waterproof IPX7, and 12-hour playtime.",
  },
  {
    id: 5,
    name: "Organic Cotton Crew Neck Tee",
    price: 29.99,
    rating: 4.4,
    reviewCount: 654,
    image: "http://www.fairindigo.com/cdn/shop/files/BG_OF_04750_Indigo_SS26_3081.jpg?v=1772308176",
    category: "Clothing",
    description: "Sustainably sourced 100% organic cotton in a relaxed modern fit.",
  },
  {
    id: 6,
    name: "Ceramic Pour-Over Coffee Set",
    price: 44.99,
    originalPrice: 59.99,
    rating: 4.9,
    reviewCount: 432,
    image: "https://m.media-amazon.com/images/I/7159+ELcEOL._AC_UF894,1000_QL80_.jpg",
    category: "Home",
    badge: "sale",
    description: "Handcrafted ceramic dripper with matching carafe and filters included.",
  },
  {
    id: 7,
    name: "Yoga Mat Premium Non-Slip",
    price: 39.99,
    rating: 4.7,
    reviewCount: 1102,
    image: "https://www.kroger.com/product/images/xlarge/front/0081006114507",
    category: "Sports",
    badge: "featured",
    description: "Extra-thick 6mm cushioning with alignment lines and carry strap.",
  },
  {
    id: 8,
    name: "Vitamin C Brightening Serum",
    price: 34.99,
    rating: 4.6,
    reviewCount: 2198,
    image: "https://m.media-amazon.com/images/I/71cFGPWHYoL._AC_UF1000,1000_QL80_.jpg",
    category: "Beauty",
    badge: "new",
    description: "20% Vitamin C with hyaluronic acid for radiant, even-toned skin.",
  },
  {
    id: 9,
    name: "Mechanical Gaming Keyboard",
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.8,
    reviewCount: 3421,
    image: "https://m.media-amazon.com/images/I/510V3Z7er2L._AC_UF1000,1000_QL80_.jpg",
    category: "Electronics",
    badge: "sale",
    description: "RGB backlit with tactile switches and programmable macro keys.",
  },
  {
    id: 10,
    name: "Linen Wide-Leg Trousers",
    price: 54.99,
    rating: 4.3,
    reviewCount: 321,
    image: "http://www.livingproof.com/cdn/shop/files/PDP-StyleRefreshMist-FS.png?v=1769463467",
    category: "Clothing",
    badge: "new",
    description: "Breathable linen blend with an elastic waistband and side pockets.",
  },
  {
    id: 11,
    name: "Scented Soy Candle Set",
    price: 27.99,
    rating: 4.8,
    reviewCount: 765,
    image: "https://media.designcafe.com/wp-content/uploads/2020/12/21184029/living-room-furniture-decor-ideas.jpg",
    category: "Home",
    badge: "featured",
    description: "Set of 3 hand-poured soy candles in amber, cedar, and vanilla.",
  },
  {
    id: 12,
    name: "Retinol Night Repair Cream",
    price: 42.99,
    originalPrice: 55.99,
    rating: 4.5,
    reviewCount: 1876,
    image: "https://i5.walmartimages.com/seo/No7-Pure-Retinol-Night-Repair-Cream-with-Collagen-Peptides-and-Bisabolol-All-Skin-Types-1-69-oz_7cac67a8-716b-4c60-aaa5-ab8ce884fbd3.872211a04cbbec8f8ff8c038934dd907.png",
    category: "Beauty",
    badge: "sale",
    description: "Clinically tested retinol formula that visibly reduces fine lines overnight.",
  },
];
