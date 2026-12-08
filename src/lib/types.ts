export interface ProductImage {
  id: number;
  src: string;
  thumbnail?: string;
  alt: string;
  name?: string;
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  parent?: number;
  count?: number;
  image?: string | null;
  description?: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  sku: string;
  type: string;
  shortDescription: string;
  description: string;
  price: number; // In major currency unit (BDT)
  regularPrice: number;
  salePrice: number | null;
  onSale: boolean;
  currencySymbol: string;
  currencyCode: string;
  inStock: boolean;
  stockStatus: string;
  averageRating: number;
  reviewCount: number;
  images: ProductImage[];
  categories: { id: number; name: string; slug: string }[];
  brands?: { id: number; name: string; slug: string }[];
  attributes?: { name: string; options: string[] }[];
  weight?: string;
  dimensions?: string;
  permalink: string;
  featured?: boolean;
  isPurchasable: boolean;
}

export interface StoreCartItem {
  key: string;
  id: number;
  quantity: number;
  name: string;
  sku: string;
  permalink: string;
  images: { id: number; src: string; thumbnail: string; alt: string }[];
  prices: {
    price: string;
    regular_price: string;
    sale_price: string;
    currency_symbol: string;
    currency_minor_unit: number;
  };
  totals: {
    line_subtotal: string;
    line_total: string;
    currency_symbol: string;
    currency_minor_unit: number;
  };
}

export interface StoreCart {
  items: StoreCartItem[];
  items_count: number;
  items_weight: number;
  needs_payment: boolean;
  needs_shipping: boolean;
  payment_methods: string[];
  totals: {
    total_items: string;
    total_shipping: string;
    total_discount: string;
    total_tax: string;
    total_price: string;
    currency_code: string;
    currency_symbol: string;
    currency_minor_unit: number;
  };
}

export interface WPPage {
  id: number;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
}

export interface WPPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  featuredImage: string;
  authorName: string;
}
