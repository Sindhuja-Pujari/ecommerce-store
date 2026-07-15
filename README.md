# E-Commerce Storefront with Wishlist Merge

## Overview

This project is a React-based e-commerce storefront that allows users to browse products, create and manage multiple wishlists, and merge two wishlists into one. Wishlist data is persisted using LocalStorage, ensuring that user data remains available even after refreshing the browser.

## Features

- Browse products from Fake Store API
- Create multiple wishlists
- Add products to selected wishlists
- Remove products from wishlists
- Delete wishlists
- Merge two wishlists into one
- Prevent duplicate products during merge
- Persist wishlist data using LocalStorage
- Responsive user interface

## Tech Stack

- React
- Vite
- React Router
- JavaScript
- CSS
- LocalStorage
- Fake Store API

## Merge Logic

The merge feature combines two existing wishlists by:
- Adding all unique products from the source wishlist to the destination wishlist.
- Preventing duplicate products from being added.
- Removing the source wishlist after a successful merge.

## Project Structure

```text
src/
├── components/
├── context/
├── pages/
├── services/
├── styles/
└── data/
```

## How to Run

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the application in your browser at:

```
http://localhost:5173
```

## Future Improvements

- User authentication
- Backend database integration
- Product search and filtering
- Wishlist sharing
- Toast notification animations