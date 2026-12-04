# Paradise Nursery Shopping Application

Paradise Nursery is a React shopping cart application for an online houseplant shop. Users can browse plants, add them to a cart, change quantities, remove products, and view the total price.

## Features

- Landing page with a Get Started button
- Navigation between Home, Plants, About Us, and Cart
- Plant listing divided into Aromatic and Medicinal Plants
- Product cards with images, descriptions, prices, and Add to Cart buttons
- Redux Toolkit cart state management
- Increase/decrease quantity and delete cart items
- Automatic cart subtotal and total calculation
- Responsive layout for mobile and desktop

## Technologies

- React
- Vite
- React Router
- Redux Toolkit
- React Redux
- CSS

## Run the project locally

1. Install [Node.js](https://nodejs.org/).
2. Download or clone this repository.
3. Open the project folder in a terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Create a production build

```bash
npm run build
```

The production files are created in the `dist` folder.

## Deployment

You can deploy this Vite project using Vercel or Netlify. Import the GitHub repository and use:

- Build command: `npm run build`
- Output directory: `dist`

## GitHub

Create a **public** repository named `e-plantShopping`, then upload all files and folders from this project. Keep the `src` folder structure unchanged because the assignment asks for specific files inside `src`.

## Note

Plant photos are loaded from Unsplash image URLs and require an internet connection.
