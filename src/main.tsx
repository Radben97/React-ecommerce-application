import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import App from './App.tsx'
import { CartProvider } from './context/CartProvider.tsx'
import { ProductProvider } from './context/ProductsProvider.tsx'
import UtilityProvider from './context/UtilityProvider.tsx'

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UtilityProvider>
      <ProductProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ProductProvider>
    </UtilityProvider>
  </StrictMode>
);
