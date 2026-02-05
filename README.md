# POS System - Vue 3

A modern Point of Sale (POS) system built with Vue 3, TypeScript, Vite, Pinia, Vue Router, and Tailwind CSS.

## Features

✨ **Product Catalog**
- Grid view of products with categories
- Search functionality
- Real-time stock tracking
- Category filtering

🛒 **Shopping Cart**
- Add/remove items
- Quantity management
- Real-time total calculation
- Tax calculation (10%)

💳 **Payment Processing**
- Multiple payment methods (Cash, Card, Mobile)
- Payment confirmation
- Order processing

🧾 **Receipt Generation**
- Detailed order receipts
- Printable receipts
- Order information

📋 **Order History**
- Complete order history
- Order details view
- Revenue statistics
- Average order value

🌐 **Multi-language Support (i18n)**
- English, Spanish, French, and Khmer translations
- Language switcher in navigation
- Persistent language preference
- All UI elements translated

⚙️ **Product Management**
- Add new products dynamically
- Edit product details
- Delete products
- Real-time inventory updates

👥 **Cashier Management**
- Multiple cashier profiles
- Quick cashier switching
- Add new cashiers on the fly
- Persistent cashier selection

## Tech Stack

- **Vue 3** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Pinia** - State management
- **Vue Router** - Routing
- **Vue I18n** - Internationalization (i18n) for multi-language support
- **Tailwind CSS** - Utility-first CSS framework

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Vue components
│   ├── ProductCatalog.vue
│   ├── ShoppingCart.vue
│   ├── PaymentModal.vue
│   ├── OrderHistory.vue
│   └── LanguageSwitcher.vue
├── stores/             # Pinia stores
│   ├── cart.ts
│   └── products.ts
├── locales/            # i18n translation files
│   ├── en.ts          # English translations
│   ├── es.ts          # Spanish translations
│   └── fr.ts          # French translations
├── router/             # Vue Router configuration
│   └── index.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── views/              # Page views
│   └── POS.vue
├── i18n.ts             # i18n configuration         # Page views
│   └── POS.vue
├── App.vue             # Root component
├── main.ts             # Application entry point
└── sChange Language**: Click the language switcher in the top navigation (🇺🇸/🇪🇸/🇫🇷)
3. **Filter by Category**: Click category buttons to filter products
4. **Search**: Use the search bar to find specific products
5. **Add to Cart**: Click on a product to add it to the cart
6. **Manage Cart**: Adjust quantities or remove items from cart
7. **Checkout**: Click "Checkout" button to proceed to payment
8. **Select Payment**: Choose payment method (Cash/Card/Mobile)
9. **Complete Order**: Confirm payment to complete the transaction
10. **View Receipt**: Receipt is automatically generated after payment
11 **Add to Cart**: Click on a product to add it to the cart
5. **Manage Cart**: Adjust quantities or remove items from cart
6. **Checkout**: Click "Checkout" button to proceed to payment
7. **Select Payment**: Choose payment method (Cash/Card/Mobile)
8. **Complete Order**: Confirm payment to complete the transaction
9. **View Receipt**: Receipt is automatically generated after payment
10. **Order History**: Click "History" button to view past orders

## Features in Detail

### Cashier Management
- Multiple pre-configured cashier profiles
- Add new cashiers with name and role
- Quick switching between cashiers
- Persistent selection across sessions

### Product Management
- Dynamically add new products
- Form validation for required fields
- Real-time product list updates
- Delete products with confirmation
- Categories: Coffee, Pastry, Tea, Food, Beverage

### Cart Management
- Live total calculation
- Quantity controls with stock validation
- Individual item removal
- Clear cart functionality

### Payment Processing
- Three payment methods supported
- Payment confirmation modal
- Order ID generation
- Transaction timestamp

### Order History
- Complete New Cashiers at Runtime
Users can add new cashiers directly from the UI:
1. Click the cashier button in the navigation
2. Click "Add New Cashier" button
3. Enter name and role
4. Cashier is immediately available

### Adding Products at Runtime
Users can add products directly from the UI:
1. Click "Manage Products" button in navigation (green button with 📦)
2. Fill in the product form with:
   - Name (required)
   - Price (required)
   - Category (required)
   - Emoji icon (optional, defaults to 📦)
   - Stock quantity (required)
   - Description (optional)
3. Click "Add Product" button
4. Product appears immediately in the catalog

### Adding Products Programmatically
Edit [src/stores/products.ts](src/stores/products.ts) to add products in code
- Revenue analytics
- Status tracking

## Customization

### Adding Products
Edit [src/stores/products.ts](src/stores/products.ts) to add or modify products:

```typescript
{
  id: 'unique-id',
  name: 'Product Name',
  price: 9.99,
  category: 'Category',
  image: '🎁',
  stock: 100,
  description: 'Product description'
}
```

### Changing Tax Rate
Edit [src/com

### Adding Languages
To add a new language:

1. Create a new translation file in [src/locales/](src/locales/):
```typescript
// src/locales/de.ts
export default {
  common: {
    currency: '€',
    add: 'Hinzufügen',
    // ... other translations
  }
}
```

2. Import and register in [src/i18n.ts](src/i18n.ts):
```typescript
import de from './locales/de'

const i18n = createI18n({
  // ...
  messages: {
    en,
    es,
    fr,
    de  // Add new language
  }
})
```

3. Add the language option to [LanguageSwitcher.vue](src/components/LanguageSwitcher.vue):
```typescript
const languages = [
  // ... existing languages
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' }
]
```ponents/ShoppingCart.vue](src/components/ShoppingCart.vue) and [src/components/PaymentModal.vue](src/components/PaymentModal.vue) to modify the tax calculation (currently 10%).

### Styling
Tailwind CSS is configured. Modify [tailwind.config.js](tailwind.config.js) to customize the theme:
- Colors
- Fonts
- Spacing
- Breakpoints

## License

MIT

## Author

Created with ❤️ using Vue 3
