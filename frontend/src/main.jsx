import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { PopupProvider } from './components/PopupContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PopupProvider>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </PopupProvider>
  </StrictMode>,
)
