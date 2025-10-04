/**
 * Jost Watches - Cart Management System
 * Handles local cart state, localStorage persistence, and cart operations
 */

class CartManager {
    constructor() {
        this.cartKey = 'jost-cart';
        this.cart = this.loadCart();
        this.listeners = [];
        this.init();
    }

    /**
     * Initialize cart manager
     */
    init() {
        this.updateCartBadge();
        this.bindEvents();
        console.log('Cart Manager initialized with', this.cart.length, 'items');
    }

    /**
     * Load cart from localStorage
     */
    loadCart() {
        try {
            const stored = localStorage.getItem(this.cartKey);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading cart from localStorage:', error);
            return [];
        }
    }

    /**
     * Save cart to localStorage
     */
    saveCart() {
        try {
            localStorage.setItem(this.cartKey, JSON.stringify(this.cart));
            this.notifyListeners();
        } catch (error) {
            console.error('Error saving cart to localStorage:', error);
        }
    }

    /**
     * Add item to cart
     */
    addItem(product) {
        // Validate product data
        const validation = window.CartUtils ? window.CartUtils.validateCartItem(product) : { isValid: true };
        if (!validation.isValid) {
            this.showNotification(`Invalid product data: ${validation.errors.join(', ')}`, 'error');
            return this.cart;
        }

        const existingItem = this.findExistingItem(product.id, product.size);
        
        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
            this.showNotification(`${product.name} (Size ${product.size}) quantity updated!`);
        } else {
            const cartItem = {
                id: this.generateId(),
                productId: product.id,
                name: product.name,
                size: product.size,
                price: product.price,
                quantity: product.quantity || 1,
                image: product.image,
                addedAt: new Date().toISOString(),
                lastModified: new Date().toISOString()
            };
            this.cart.push(cartItem);
            this.showNotification(`${product.name} (Size ${product.size}) added to cart!`);
        }
        
        this.saveCart();
        this.updateCartBadge();
        
        return this.cart;
    }

    /**
     * Remove item from cart
     */
    removeItem(itemId) {
        const index = this.cart.findIndex(item => item.id === itemId);
        if (index > -1) {
            const removedItem = this.cart.splice(index, 1)[0];
            this.saveCart();
            this.updateCartBadge();
            this.showNotification(`${removedItem.name} removed from cart`);
            return removedItem;
        }
        return null;
    }

    /**
     * Update item quantity
     */
    updateQuantity(itemId, quantity) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            if (quantity <= 0) {
                return this.removeItem(itemId);
            }
            const oldQuantity = item.quantity;
            item.quantity = quantity;
            item.lastModified = new Date().toISOString();
            this.saveCart();
            this.updateCartBadge();
            
            if (quantity > oldQuantity) {
                this.showNotification(`${item.name} quantity increased to ${quantity}`);
            } else if (quantity < oldQuantity) {
                this.showNotification(`${item.name} quantity decreased to ${quantity}`);
            }
            
            return item;
        }
        return null;
    }

    /**
     * Update item size
     */
    updateSize(itemId, newSize) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            const oldSize = item.size;
            item.size = newSize;
            item.lastModified = new Date().toISOString();
            this.saveCart();
            this.updateCartBadge();
            this.showNotification(`${item.name} size changed from ${oldSize} to ${newSize}`);
            return item;
        }
        return null;
    }

    /**
     * Clear entire cart
     */
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartBadge();
        this.showNotification('Cart cleared');
    }

    /**
     * Find existing item in cart
     */
    findExistingItem(productId, size) {
        return this.cart.find(item => 
            item.productId === productId && item.size === size
        );
    }

    /**
     * Calculate cart totals
     */
    calculateTotals() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const taxes = subtotal * 0.15; // 15% tax rate
        const shipping = 0; // Free shipping
        const total = subtotal + taxes + shipping;
        const itemCount = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const uniqueProducts = new Set(this.cart.map(item => item.productId)).size;

        return {
            subtotal,
            taxes,
            shipping,
            total,
            itemCount,
            uniqueProducts,
            averageItemPrice: itemCount > 0 ? subtotal / itemCount : 0
        };
    }

    /**
     * Update cart badge in navigation
     */
    updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        const badgeCount = document.getElementById('cart-badge-count');
        const totals = this.calculateTotals();

        if (badge && badgeCount) {
            if (totals.itemCount > 0) {
                badgeCount.textContent = totals.itemCount > 99 ? '99+' : totals.itemCount;
                badge.style.display = 'block';
            } else {
                badge.style.display = 'none';
            }
        }
    }

    /**
     * Show notification
     */
    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full ${
            type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    /**
     * Generate unique ID
     */
    generateId() {
        return 'cart_item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Listen for cart updates from other tabs
        window.addEventListener('storage', (e) => {
            if (e.key === this.cartKey) {
                this.cart = this.loadCart();
                this.updateCartBadge();
                this.notifyListeners();
            }
        });
    }

    /**
     * Add event listener for cart changes
     */
    addListener(callback) {
        this.listeners.push(callback);
    }

    /**
     * Notify all listeners of cart changes
     */
    notifyListeners() {
        this.listeners.forEach(callback => callback(this.cart));
    }

    /**
     * Get cart items
     */
    getCart() {
        return this.cart;
    }

    /**
     * Get cart item count
     */
    getItemCount() {
        return this.calculateTotals().itemCount;
    }

    /**
     * Check if cart is empty
     */
    isEmpty() {
        return this.cart.length === 0;
    }

    /**
     * Get cart statistics
     */
    getCartStats() {
        const totals = this.calculateTotals();
        const mostExpensiveItem = this.cart.reduce((max, item) => 
            item.price > max.price ? item : max, this.cart[0] || { price: 0 });
        const cheapestItem = this.cart.reduce((min, item) => 
            item.price < min.price ? item : min, this.cart[0] || { price: Infinity });

        return {
            ...totals,
            mostExpensiveItem,
            cheapestItem,
            cartAge: this.cart.length > 0 ? 
                new Date() - new Date(Math.min(...this.cart.map(item => new Date(item.addedAt)))) : 0
        };
    }

    /**
     * Duplicate an item in cart
     */
    duplicateItem(itemId) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            const duplicatedItem = {
                ...item,
                id: this.generateId(),
                quantity: 1,
                addedAt: new Date().toISOString(),
                lastModified: new Date().toISOString()
            };
            this.cart.push(duplicatedItem);
            this.saveCart();
            this.updateCartBadge();
            this.showNotification(`${item.name} duplicated in cart`);
            return duplicatedItem;
        }
        return null;
    }

    /**
     * Move item to top of cart
     */
    moveItemToTop(itemId) {
        const itemIndex = this.cart.findIndex(item => item.id === itemId);
        if (itemIndex > -1) {
            const item = this.cart.splice(itemIndex, 1)[0];
            this.cart.unshift(item);
            this.saveCart();
            this.updateCartBadge();
            this.showNotification(`${item.name} moved to top`);
            return item;
        }
        return null;
    }

    /**
     * Sort cart by different criteria
     */
    sortCart(criteria = 'dateAdded', ascending = true) {
        const sortedCart = [...this.cart].sort((a, b) => {
            let comparison = 0;
            
            switch (criteria) {
                case 'name':
                    comparison = a.name.localeCompare(b.name);
                    break;
                case 'price':
                    comparison = a.price - b.price;
                    break;
                case 'quantity':
                    comparison = a.quantity - b.quantity;
                    break;
                case 'dateAdded':
                default:
                    comparison = new Date(a.addedAt) - new Date(b.addedAt);
                    break;
            }
            
            return ascending ? comparison : -comparison;
        });
        
        this.cart = sortedCart;
        this.saveCart();
        this.updateCartBadge();
        this.showNotification(`Cart sorted by ${criteria}`);
        
        return this.cart;
    }

    /**
     * Apply discount to cart
     */
    applyDiscount(discountPercent) {
        if (discountPercent < 0 || discountPercent > 100) {
            this.showNotification('Invalid discount percentage', 'error');
            return false;
        }
        
        this.cart.forEach(item => {
            item.originalPrice = item.originalPrice || item.price;
            item.price = item.originalPrice * (1 - discountPercent / 100);
            item.lastModified = new Date().toISOString();
        });
        
        this.saveCart();
        this.updateCartBadge();
        this.showNotification(`${discountPercent}% discount applied to cart`);
        
        return true;
    }

    /**
     * Remove discount from cart
     */
    removeDiscount() {
        let discountRemoved = false;
        
        this.cart.forEach(item => {
            if (item.originalPrice) {
                item.price = item.originalPrice;
                delete item.originalPrice;
                item.lastModified = new Date().toISOString();
                discountRemoved = true;
            }
        });
        
        if (discountRemoved) {
            this.saveCart();
            this.updateCartBadge();
            this.showNotification('Discount removed from cart');
        }
        
        return discountRemoved;
    }
}

// Product selection manager
class ProductSelectionManager {
    constructor() {
        this.selectedSize = '';
        this.selectedVariant = null;
        this.selectionKey = 'jost-product-selection';
        this.loadSelection();
    }

    /**
     * Load selection from localStorage
     */
    loadSelection() {
        try {
            const stored = localStorage.getItem(this.selectionKey);
            if (stored) {
                const selection = JSON.parse(stored);
                this.selectedSize = selection.selectedSize || '';
                this.selectedVariant = selection.selectedVariant || null;
            }
        } catch (error) {
            console.error('Error loading product selection:', error);
        }
    }

    /**
     * Save selection to localStorage
     */
    saveSelection() {
        try {
            const selection = {
                selectedSize: this.selectedSize,
                selectedVariant: this.selectedVariant
            };
            localStorage.setItem(this.selectionKey, JSON.stringify(selection));
        } catch (error) {
            console.error('Error saving product selection:', error);
        }
    }

    /**
     * Set selected size
     */
    setSelectedSize(size) {
        this.selectedSize = size;
        this.saveSelection();
        this.updateSizeButtons();
        this.updateAddToCartButton();
    }

    /**
     * Get selected size
     */
    getSelectedSize() {
        return this.selectedSize;
    }

    /**
     * Check if size is selected
     */
    isSizeSelected() {
        return this.selectedSize !== '';
    }

    /**
     * Update size button states
     */
    updateSizeButtons() {
        const sizeButtons = document.querySelectorAll('.size-btn');
        sizeButtons.forEach(button => {
            const buttonSize = button.getAttribute('data-size');
            if (buttonSize === this.selectedSize) {
                button.classList.remove('bg-white', 'text-gray-700', 'border-gray-300', 'hover:border-gray-400');
                button.classList.add('bg-black', 'text-white', 'border-black');
            } else {
                button.classList.remove('bg-black', 'text-white', 'border-black');
                button.classList.add('bg-white', 'text-gray-700', 'border-gray-300', 'hover:border-gray-400');
            }
        });
    }

    /**
     * Update add to cart button state
     */
    updateAddToCartButton() {
        const addToCartBtn = document.getElementById('addToCartBtn');
        if (addToCartBtn) {
            if (this.selectedSize) {
                addToCartBtn.disabled = false;
                addToCartBtn.classList.remove('bg-gray-400', 'cursor-not-allowed');
                addToCartBtn.classList.add('bg-black', 'hover:bg-gray-800', 'cursor-pointer');
                addToCartBtn.textContent = `ADD TO CART - SIZE ${this.selectedSize}`;
            } else {
                addToCartBtn.disabled = true;
                addToCartBtn.classList.remove('bg-black', 'hover:bg-gray-800', 'cursor-pointer');
                addToCartBtn.classList.add('bg-gray-400', 'cursor-not-allowed');
                addToCartBtn.textContent = 'CHOOSE YOUR SIZE';
            }
        }
    }

    /**
     * Reset selection
     */
    resetSelection() {
        this.selectedSize = '';
        this.selectedVariant = null;
        this.saveSelection();
        this.updateSizeButtons();
        this.updateAddToCartButton();
    }
}

// Initialize global instances
window.cartManager = new CartManager();
window.productSelectionManager = new ProductSelectionManager();

// Global functions for backward compatibility
window.selectSize = function(size) {
    window.productSelectionManager.setSelectedSize(size.toString());
};

window.addToCart = function() {
    if (!window.productSelectionManager.isSizeSelected()) {
        window.cartManager.showNotification('Please select a size first', 'error');
        return;
    }

    const product = {
        id: 'jostera-1',
        name: 'JOSTERA',
        size: window.productSelectionManager.getSelectedSize() + ' mm',
        price: 12300,
        image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c81eeb6987f49ce2d3edb7/6312302f2_JOSTERA4K.png'
    };

    window.cartManager.addItem(product);
    
    // Reset selection after adding to cart
    window.productSelectionManager.resetSelection();
};

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    // Update UI elements
    window.productSelectionManager.updateSizeButtons();
    window.productSelectionManager.updateAddToCartButton();
    window.cartManager.updateCartBadge();
    
    console.log('Cart and Product Selection Managers initialized');
});
