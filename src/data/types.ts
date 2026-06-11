export interface Category {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  icon: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  size?: string;
  tagline: string;
  specs: ProductSpec[];
  features: string[];
  warranty?: string;
  imagePath: string;
  featured?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  color: string;
  type: 'product' | 'service';
  description: string;
}
