import { DevServerConfig, ZidStore, ZidProduct, ZidCategory } from '../types';

export const devConfig: DevServerConfig = {
  port: 3991,
  host: 'localhost',
  themePath: './themes/jost-watches-theme',
  hotReload: true
};

// Mock data for development
export const mockStore: ZidStore = {
  name: 'Jost Watches',
  language: 'en',
  currency: 'SAR',
  logo: '/assets/logo.png',
  favicon: '/assets/favicon.ico'
};

export const mockProducts: ZidProduct[] = [
  {
    id: '1',
    name: 'JOSTERA Watch',
    description: 'Premium luxury watch with exceptional craftsmanship and timeless design.',
    price: 2500,
    images: [
      'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c81eeb6987f49ce2d3edb7/6312302f2_JOSTERA4K.png',
      'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c81eeb6987f49ce2d3edb7/abbf6dfec_JOSTERADIAL4K.png',
      'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c81eeb6987f49ce2d3edb7/2e1310550_Gemini_Generated_Image_6et1sb6et1sb6et1.png',
      'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c7c580a68528d105bb1316/ff58486bf_Gemini_Generated_Image_phg9llphg9llphg9.png'
    ],
    category: 'luxury-watches',
    inStock: true,
    variants: [
      {
        id: '1-1',
        name: 'Black Leather Strap',
        price: 2500,
        sku: 'JOST-BLK-001',
        inStock: true
      },
      {
        id: '1-2',
        name: 'Brown Leather Strap',
        price: 2500,
        sku: 'JOST-BRN-001',
        inStock: true
      }
    ]
  },
  {
    id: '2',
    name: 'JOSTERA Premium',
    description: 'Ultra-premium watch with advanced features and superior materials.',
    price: 3500,
    images: [
      'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c81eeb6987f49ce2d3edb7/6312302f2_JOSTERA4K.png'
    ],
    category: 'luxury-watches',
    inStock: true
  }
];

export const mockCategories: ZidCategory[] = [
  {
    id: 'luxury-watches',
    name: 'Luxury Watches',
    description: 'Premium timepieces for the discerning customer',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c81eeb6987f49ce2d3edb7/6312302f2_JOSTERA4K.png',
    products: mockProducts
  }
];
