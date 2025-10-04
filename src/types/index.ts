// Zid Theme Types
export interface ZidThemeConfig {
  name: string;
  version: string;
  description: string;
  author: string;
  license: string;
}

export interface ZidProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  inStock: boolean;
  variants?: ZidProductVariant[];
}

export interface ZidProductVariant {
  id: string;
  name: string;
  price: number;
  sku: string;
  inStock: boolean;
}

export interface ZidCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  products: ZidProduct[];
}

export interface ZidStore {
  name: string;
  language: string;
  currency: string;
  logo: string;
  favicon: string;
}

export interface ZidCartItem {
  product: ZidProduct;
  quantity: number;
  variant?: ZidProductVariant;
}

export interface ZidCart {
  items: ZidCartItem[];
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
}

// Development Server Types
export interface DevServerConfig {
  port: number;
  host: string;
  themePath: string;
  hotReload: boolean;
}

export interface TwigContext {
  store: ZidStore;
  products: ZidProduct[];
  categories: ZidCategory[];
  cart?: ZidCart;
  product?: ZidProduct;
  currentPage: string;
  [key: string]: any;
}

// Build Types
export interface BuildOptions {
  outputDir: string;
  themeName: string;
  minify: boolean;
  sourceMaps: boolean;
}
