# Jost Watches - Twig Theme Cart System

This document describes the local cart management system implemented for the Twig theme in the Jost Watches application.

## Overview

The cart system provides a complete client-side shopping cart experience with localStorage persistence, allowing users to:
- Add products to cart with size selection
- Manage quantities and remove items
- View real-time cart totals and item counts
- Persist cart data across browser sessions
- Experience seamless cart management without server dependencies

## Architecture

### Core Components

1. **CartManager Class** (`cart-manager.js`)
   - Manages cart state and operations
   - Handles localStorage persistence
   - Provides cart calculations and notifications

2. **ProductSelectionManager Class** (`cart-manager.js`)
   - Manages product size selection
   - Persists selection state
   - Updates UI elements dynamically

3. **Cart Badge** (`header.twig`)
   - Real-time cart item counter
   - Visual indicator in navigation

4. **Dynamic Cart Page** (`cart.twig`)
   - Renders cart items dynamically
   - Provides quantity controls and item removal
   - Shows real-time totals

## Features

### Cart Management
- ✅ Add items to cart with size selection
- ✅ Remove individual items
- ✅ Update item quantities
- ✅ Clear entire cart
- ✅ Real-time cart totals calculation
- ✅ localStorage persistence
- ✅ Cross-tab synchronization

### Product Selection
- ✅ Size selection with visual feedback
- ✅ Persistent selection state
- ✅ Add to cart button state management
- ✅ Validation before adding to cart

### User Interface
- ✅ Cart badge with item count
- ✅ Dynamic cart page rendering
- ✅ Quantity controls (+/- buttons)
- ✅ Empty cart state handling
- ✅ Success/error notifications
- ✅ Responsive design

### Data Persistence
- ✅ localStorage for cart items
- ✅ localStorage for product selection
- ✅ Automatic data recovery on page load
- ✅ Cross-session persistence

## File Structure

```
backend/themes/jost-watches-theme/
├── assets/
│   └── cart-manager.js          # Main cart management system
├── templates/
│   ├── cart.twig               # Dynamic cart page
│   ├── product.twig            # Product page with cart integration
│   └── layout.twig             # Layout with cart manager script
├── header.twig                 # Navigation with cart badge
└── CART_SYSTEM_README.md       # This documentation
```

## Usage

### Adding Items to Cart

```javascript
// Product data structure
const product = {
    id: 'jostera-1',
    name: 'JOSTERA',
    size: '14 mm',
    price: 12300,
    image: 'product-image-url'
};

// Add to cart
window.cartManager.addItem(product);
```

### Managing Cart Items

```javascript
// Update quantity
window.cartManager.updateQuantity(itemId, newQuantity);

// Remove item
window.cartManager.removeItem(itemId);

// Clear cart
window.cartManager.clearCart();
```

### Product Selection

```javascript
// Select size
window.productSelectionManager.setSelectedSize('14');

// Check if size is selected
if (window.productSelectionManager.isSizeSelected()) {
    // Proceed with add to cart
}
```

## Cart Data Structure

### Cart Item
```javascript
{
    id: 'cart_item_1234567890_abc123def',
    productId: 'jostera-1',
    name: 'JOSTERA',
    size: '14 mm',
    price: 12300,
    quantity: 1,
    image: 'product-image-url',
    addedAt: '2025-01-27T10:30:00.000Z'
}
```

### Cart Totals
```javascript
{
    subtotal: 12300,
    taxes: 1845,        // 15% tax rate
    shipping: 0,        // Free shipping
    total: 14145,
    itemCount: 1
}
```

## localStorage Keys

- `jost-cart`: Cart items array
- `jost-product-selection`: Product selection state

## Integration Points

### Header Navigation
- Cart badge shows real-time item count
- Links to cart page
- Updates automatically when cart changes

### Product Page
- Size selection with visual feedback
- Add to cart button with validation
- Persistent selection state

### Cart Page
- Dynamic item rendering
- Quantity controls
- Real-time totals
- Empty state handling

## Browser Compatibility

- Modern browsers with localStorage support
- ES6+ JavaScript features
- CSS Grid and Flexbox
- SVG icons

## Performance Considerations

- Efficient localStorage operations
- Minimal DOM manipulation
- Event delegation for dynamic content
- Lazy loading of cart data

## Error Handling

- localStorage quota exceeded
- Invalid cart data recovery
- Network-independent operation
- Graceful degradation

## Future Enhancements

### Potential Additions
- [ ] Cart item size editing
- [ ] Save for later functionality
- [ ] Cart sharing via URL
- [ ] Wishlist integration
- [ ] Cart abandonment recovery
- [ ] Multi-currency support
- [ ] Discount codes
- [ ] Gift wrapping options

### Backend Integration
- [ ] Cart synchronization with user accounts
- [ ] Server-side cart persistence
- [ ] Inventory checking
- [ ] Price updates
- [ ] Order processing

## Testing

### Manual Testing Checklist
- [ ] Add items to cart
- [ ] Remove items from cart
- [ ] Update quantities
- [ ] Clear cart
- [ ] Size selection persistence
- [ ] Cart badge updates
- [ ] Page refresh persistence
- [ ] Cross-tab synchronization
- [ ] Empty cart state
- [ ] Total calculations

### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

## Troubleshooting

### Common Issues

1. **Cart not persisting**
   - Check localStorage availability
   - Verify browser privacy settings
   - Check for JavaScript errors

2. **Cart badge not updating**
   - Verify cart-manager.js is loaded
   - Check for DOM element IDs
   - Ensure event listeners are bound

3. **Size selection not working**
   - Check product selection manager initialization
   - Verify button click handlers
   - Check localStorage permissions

### Debug Mode

Enable debug logging by opening browser console and running:
```javascript
window.cartManager.debug = true;
```

## Security Considerations

- Client-side only (no sensitive data)
- XSS prevention in dynamic content
- Input validation for cart operations
- localStorage data sanitization

## Conclusion

The Twig theme cart system provides a robust, user-friendly shopping cart experience with full client-side functionality. It ensures data persistence, real-time updates, and seamless user interaction while maintaining compatibility with the existing Twig template structure.
