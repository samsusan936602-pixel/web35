export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  images: string[];
  variants: ProductVariant[];
  featured?: boolean;
  tags?: string[];
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  image: string;
  price: number;
  variantId: string;
  variantTitle: string;
  quantity: number;
}

export interface NavItem {
  label: string;
  href: string;
}
