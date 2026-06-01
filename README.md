# ShopApp

React Native shopping app with Redux Toolkit — product list, wishlist, cart with quantity controls.

## Structure

```
ShopApp/
├── App.js
├── package.json
└── src/
    ├── store/
    ├── screens/
    ├── components/
    ├── navigation/
    ├── data/
    └── utils/
```

## Run

```bash
cd ShopApp
npm install
npm start
```

Then press `i` for iOS simulator, `a` for Android, or scan the QR code with Expo Go.

## Features

- Product list with search and category filters
- Product detail with color picker
- Wishlist (toggle from list/detail, dedicated screen)
- Cart with increment/decrement, swipe to remove, free delivery banner
- Redux Toolkit slices with selectors
