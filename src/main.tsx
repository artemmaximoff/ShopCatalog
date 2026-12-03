import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import { store } from './store';
import ShopCatalog from './ShopCatalog';
import CartList from './CartList';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ShopCatalog />} />
          <Route path="/cart" element={<CartList />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);