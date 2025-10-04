import express from 'express';
import Twig from 'twig';
import path from 'path';

export function setupTwigEngine(app: express.Application, themePath: string): void {
  // Configure Twig
  Twig.cache(false); // Disable cache in development
  
  // Set Twig as the view engine
  app.set('view engine', 'twig');
  app.set('views', path.resolve(themePath));
  
  // Custom Twig functions for Zid compatibility
  Twig.extendFunction('assetUrl', (assetPath: string) => {
    return `/assets/${assetPath}`;
  });
  
  Twig.extendFunction('url', (route: string, params?: any) => {
    // Simple URL generation for development
    switch (route) {
      case 'home':
        return '/';
      case 'products':
        return '/products';
      case 'product':
        return '/product';
      case 'cart':
        return '/cart';
      case 'page':
        return `/pages/${params?.slug || 'policy'}`;
      default:
        return '/';
    }
  });
  
  // Add global variables
  Twig.extendFunction('store', () => {
    return {
      name: 'Jost Watches',
      language: 'en',
      currency: 'SAR'
    };
  });
  
  // Custom filters
  Twig.extendFilter('json_encode', (value: any, options?: any) => {
    return JSON.stringify(value, null, options?.pretty ? 2 : 0);
  });
  
  Twig.extendFilter('dump', (value: any) => {
    console.log('Twig dump:', value);
    return '';
  });
}
