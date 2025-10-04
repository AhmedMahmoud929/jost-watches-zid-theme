/**
 * Jost Watches - Cart Utilities
 * Additional helper functions for cart operations
 */

// Cart utility functions
const CartUtils = {
    /**
     * Format price for display
     */
    formatPrice(price, currency = 'SR') {
        return `${price.toLocaleString()} ${currency}`;
    },

    /**
     * Validate cart item data
     */
    validateCartItem(item) {
        const errors = [];
        
        if (!item.productId) errors.push('Product ID is required');
        if (!item.name) errors.push('Product name is required');
        if (!item.price || item.price <= 0) errors.push('Valid price is required');
        if (!item.quantity || item.quantity <= 0) errors.push('Valid quantity is required');
        if (!item.size) errors.push('Size is required');
        
        return {
            isValid: errors.length === 0,
            errors
        };
    },

    /**
     * Generate unique cart item ID
     */
    generateCartItemId() {
        return 'cart_item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Calculate item total
     */
    calculateItemTotal(price, quantity) {
        return price * quantity;
    },

    /**
     * Calculate tax amount
     */
    calculateTax(subtotal, taxRate = 0.15) {
        return subtotal * taxRate;
    },

    /**
     * Get cart summary
     */
    getCartSummary(cart) {
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const taxes = this.calculateTax(subtotal);
        const total = subtotal + taxes;

        return {
            itemCount,
            subtotal,
            taxes,
            total,
            shipping: 0 // Free shipping
        };
    },

    /**
     * Check if cart is empty
     */
    isCartEmpty(cart) {
        return !cart || cart.length === 0;
    },

    /**
     * Find item in cart by ID
     */
    findCartItem(cart, itemId) {
        return cart.find(item => item.id === itemId);
    },

    /**
     * Find existing item by product and size
     */
    findExistingItem(cart, productId, size) {
        return cart.find(item => item.productId === productId && item.size === size);
    },

    /**
     * Get cart item count
     */
    getCartItemCount(cart) {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    },

    /**
     * Sort cart items by date added
     */
    sortCartByDate(cart, ascending = true) {
        return [...cart].sort((a, b) => {
            const dateA = new Date(a.addedAt);
            const dateB = new Date(b.addedAt);
            return ascending ? dateA - dateB : dateB - dateA;
        });
    },

    /**
     * Export cart data (for sharing or backup)
     */
    exportCartData(cart) {
        return {
            items: cart,
            exportedAt: new Date().toISOString(),
            version: '1.0'
        };
    },

    /**
     * Import cart data (from backup or sharing)
     */
    importCartData(data) {
        if (data && data.items && Array.isArray(data.items)) {
            return data.items;
        }
        return [];
    },

    /**
     * Get cart statistics
     */
    getCartStats(cart) {
        const summary = this.getCartSummary(cart);
        const uniqueProducts = new Set(cart.map(item => item.productId)).size;
        const averageItemPrice = cart.length > 0 ? summary.subtotal / summary.itemCount : 0;
        const mostExpensiveItem = cart.reduce((max, item) => 
            item.price > max.price ? item : max, cart[0] || { price: 0 });
        const cheapestItem = cart.reduce((min, item) => 
            item.price < min.price ? item : min, cart[0] || { price: Infinity });

        // Calculate cart age
        const cartAge = cart.length > 0 ? 
            new Date() - new Date(Math.min(...cart.map(item => new Date(item.addedAt)))) : 0;

        // Calculate size distribution
        const sizeDistribution = cart.reduce((dist, item) => {
            dist[item.size] = (dist[item.size] || 0) + item.quantity;
            return dist;
        }, {});

        return {
            ...summary,
            uniqueProducts,
            averageItemPrice,
            mostExpensiveItem,
            cheapestItem,
            cartAge,
            sizeDistribution,
            totalSavings: cart.reduce((savings, item) => 
                savings + ((item.originalPrice || item.price) - item.price) * item.quantity, 0)
        };
    }
};

// Product utility functions
const ProductUtils = {
    /**
     * Validate size selection
     */
    isValidSize(size, availableSizes = ['14', '15', '16', '17']) {
        return availableSizes.includes(size.toString());
    },

    /**
     * Get size display text
     */
    getSizeDisplayText(size) {
        return `${size} mm`;
    },

    /**
     * Format product name
     */
    formatProductName(name) {
        return name.toUpperCase();
    },

    /**
     * Get product image URL
     */
    getProductImageUrl(productId, imageIndex = 0) {
        const baseUrl = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c81eeb6987f49ce2d3edb7/';
        const images = {
            'jostera-1': [
                '6312302f2_JOSTERA4K.png',
                'abbf6dfec_JOSTERADIAL4K.png',
                '2e1310550_Gemini_Generated_Image_6et1sb6et1sb6et1.png'
            ]
        };
        
        const productImages = images[productId] || images['jostera-1'];
        return baseUrl + (productImages[imageIndex] || productImages[0]);
    },

    /**
     * Get available sizes for a product
     */
    getAvailableSizes(productId = 'jostera-1') {
        const sizes = {
            'jostera-1': ['14', '15', '16', '17']
        };
        return sizes[productId] || sizes['jostera-1'];
    },

    /**
     * Get product price
     */
    getProductPrice(productId = 'jostera-1') {
        const prices = {
            'jostera-1': 12300
        };
        return prices[productId] || prices['jostera-1'];
    },

    /**
     * Get product name
     */
    getProductName(productId = 'jostera-1') {
        const names = {
            'jostera-1': 'JOSTERA'
        };
        return names[productId] || names['jostera-1'];
    },

    /**
     * Create product object
     */
    createProduct(productId, size, quantity = 1) {
        return {
            id: productId,
            name: this.getProductName(productId),
            size: this.getSizeDisplayText(size),
            price: this.getProductPrice(productId),
            quantity: quantity,
            image: this.getProductImageUrl(productId)
        };
    }
};

// Local storage utility functions
const StorageUtils = {
    /**
     * Safe localStorage get
     */
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error(`Error reading localStorage key "${key}":`, error);
            return defaultValue;
        }
    },

    /**
     * Safe localStorage set
     */
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error setting localStorage key "${key}":`, error);
            return false;
        }
    },

    /**
     * Safe localStorage remove
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing localStorage key "${key}":`, error);
            return false;
        }
    },

    /**
     * Clear all cart-related data
     */
    clearCartData() {
        this.remove('jost-cart');
        this.remove('jost-product-selection');
    },

    /**
     * Get storage usage info
     */
    getStorageInfo() {
        let totalSize = 0;
        let cartSize = 0;
        let selectionSize = 0;
        
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                const itemSize = localStorage[key].length;
                totalSize += itemSize;
                
                if (key === 'jost-cart') cartSize = itemSize;
                if (key === 'jost-product-selection') selectionSize = itemSize;
            }
        }
        
        return {
            totalSize,
            totalSizeKB: (totalSize / 1024).toFixed(2),
            itemCount: localStorage.length,
            cartSize,
            cartSizeKB: (cartSize / 1024).toFixed(2),
            selectionSize,
            selectionSizeKB: (selectionSize / 1024).toFixed(2)
        };
    },

    /**
     * Backup cart data
     */
    backupCartData() {
        const cart = this.get('jost-cart', []);
        const selection = this.get('jost-product-selection', {});
        const backup = {
            cart,
            selection,
            timestamp: new Date().toISOString(),
            version: '1.0'
        };
        
        this.set('jost-cart-backup', backup);
        return backup;
    },

    /**
     * Restore cart data from backup
     */
    restoreCartData() {
        const backup = this.get('jost-cart-backup');
        if (backup && backup.cart && backup.selection) {
            this.set('jost-cart', backup.cart);
            this.set('jost-product-selection', backup.selection);
            return true;
        }
        return false;
    },

    /**
     * Check if backup exists
     */
    hasBackup() {
        return this.get('jost-cart-backup') !== null;
    },

    /**
     * Clear backup data
     */
    clearBackup() {
        this.remove('jost-cart-backup');
    }
};

// Notification utility functions
const NotificationUtils = {
    /**
     * Show success notification
     */
    showSuccess(message, duration = 3000) {
        this.showNotification(message, 'success', duration);
    },

    /**
     * Show error notification
     */
    showError(message, duration = 3000) {
        this.showNotification(message, 'error', duration);
    },

    /**
     * Show info notification
     */
    showInfo(message, duration = 3000) {
        this.showNotification(message, 'info', duration);
    },

    /**
     * Show notification
     */
    showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full ${
            type === 'success' ? 'bg-green-500 text-white' :
            type === 'error' ? 'bg-red-500 text-white' :
            type === 'info' ? 'bg-blue-500 text-white' :
            'bg-gray-500 text-white'
        }`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);

        // Remove after duration
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, duration);
    }
};

// Make utilities available globally
window.CartUtils = CartUtils;
window.ProductUtils = ProductUtils;
window.StorageUtils = StorageUtils;
window.NotificationUtils = NotificationUtils;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CartUtils,
        ProductUtils,
        StorageUtils,
        NotificationUtils
    };
}
