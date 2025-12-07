# React Native Developer Task: E-Commerce Shopping App
A client-side e-commerce shopping application built with **React Native**.  
Users can browse a catalog of products, view details, add items to the cart, and simulate a checkout — all without a backend API by using mock data and local storage.

## App Preview
[![Watch Demo](https://youtube.com/shorts/wFJ-8PePAdU?feature=share)](https://www.youtube.com/shorts/wFJ-8PePAdU)

# Setup and Run
```sh
# cloning project
git clone https://github.com/HADEER-ESS/E-Commerce-Shopping-App.git
```
**Install Dependencies**
```sh
# Using npm
npm install

# OR using Yarn
yarn install
```

**Run Application**
```sh
#Using npm
- npm run android / npm run ios (open emulator/simulator and install the app)
- npm start ( start the Metro and Dev server)

# Using yarn
- yarn android / yarn ios (open emulator/simulator and install the app)
- yarn start ( start the metro and Dev server)
```

# Features
**Product Catalog**
- Displays products with images, names, prices, and small descriptions.
- Pull-to-refresh support with simulated API delay.

**Product Details**
- Carousel auto-scroll for multiple images.
- Specifications and detailed descriptions.
- Add Cart button with quantity control.

**Shopping Cart**
- Add, remove, and update product quantities.
- Cart total quantity and price calculation.
- Persistent cart using `AsyncStorage`.

**Performance Optimization**
- `Map` structure for O(1) add/remove operations.
- `FlatList` for products renders at the Home and Cart screens.
- Efficient re-renders using `useCallback` and memoized components.

**Dark Mode**
- User can toggle between light and dark themes.
- Theme preference persisted in `AsyncStorage`.



# Technologies
**React Native CLI** 
- for full native access and customization.
  
**React Navigation**
- smooth navigation between screens with data passing.

**AsyncStorage**
- persistent storage for cart and theme state.

**React Context**
- lightweight state management for small-scale projects.
> **Note** Avoided Redux/Zustand due to project scale. In production, Redux Toolkit or Zustand could be introduced for scalability.


# Folder Structure


<img width="800" height="400" alt="Screenshot from 2025-08-14 20-47-50" src="https://github.com/user-attachments/assets/21fb7a35-1616-48c4-8e6f-6db22d41ce02" />


# Notes
## Home Screen
- Simulate application first-time enter screen API call using `setTimeout` callback.
- Simulate pull-to-refresh using FlatList `refreshController` property.
- Getting data from `STORAGE` in Map form with a constant (set, get, delete) time, and storing it at the Context state in the application run first time
- 
## Details Screen
- Adding an Auto-scroll Carousel for displaying more product Images.
- Add to Cart button, and represent the product quantity in the cart.
- increment and decrement the products' cart quantity using `product_id`, updating data in the  Map.
- Item added to Cart storage in `[id, quantity]` array form to reduce the memory usage, then get the remaining data by product ID.
- 
## Cart Screen
- Display stored cart data by product_id, with the SUM of product quantity and cost
- Ability to change the product quantity or even delete
- Simulate `Success buy process` by processing the Cart data
