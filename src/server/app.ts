import express from 'express';
import cors from 'cors';
import path from 'path';
import { devConfig, mockStore, mockProducts, mockCategories } from '../config/development';
import { TwigContext } from '../types';
import { setupTwigEngine } from '../utils/twig-setup';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../../themes/jost-watches-theme/assets')));
app.use(express.static(path.join(__dirname, '../../themes/jost-watches-theme')));

// Serve React app for frontend routes
app.use('/app', express.static(path.join(__dirname, '../../frontend/dist')));

// Setup Twig engine
setupTwigEngine(app, devConfig.themePath);

// Routes
app.get('/', (req, res) => {
  const context: TwigContext = {
    store: mockStore,
    products: mockProducts,
    categories: mockCategories,
    currentPage: 'home'
  };
  
  res.render('templates/home.twig', context);
});

app.get('/products', (req, res) => {
  const context: TwigContext = {
    store: mockStore,
    products: mockProducts,
    categories: mockCategories,
    currentPage: 'products'
  };
  
  res.render('templates/products.twig', context);
});

app.get('/product', (req, res) => {
  const product = mockProducts[0]; // Get first product for demo
  const context: TwigContext = {
    store: mockStore,
    product: product,
    products: mockProducts,
    categories: mockCategories,
    currentPage: 'product'
  };
  
  res.render('templates/product.twig', context);
});

app.get('/cart', (req, res) => {
  const context: TwigContext = {
    store: mockStore,
    products: mockProducts,
    categories: mockCategories,
    currentPage: 'cart'
  };
  
  res.render('templates/cart.twig', context);
});

app.get('/pages/policy', (req, res) => {
  const context: TwigContext = {
    store: mockStore,
    products: mockProducts,
    categories: mockCategories,
    currentPage: 'policy'
  };
  
  res.render('templates/page.twig', context);
});

// React App Route
app.get('/app*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../frontend/dist/index.html'));
});

// API Routes for development
app.get('/api/products', (req, res) => {
  res.json(mockProducts);
});

app.get('/api/categories', (req, res) => {
  res.json(mockCategories);
});

app.get('/api/store', (req, res) => {
  res.json(mockStore);
});

// 404 handler
app.use((req, res) => {
  const context: TwigContext = {
    store: mockStore,
    products: mockProducts,
    categories: mockCategories,
    currentPage: '404'
  };
  
  res.status(404).render('templates/404.twig', context);
});

export default app;
