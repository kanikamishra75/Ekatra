import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';
import { ThemeProvider } from './context/ThemeContext'; // Keep ThemeProvider
import { OrderProvider } from './context/OrderContext'; // Changed from CartProvider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <OrderProvider> {/* Changed from CartProvider */}
        <App />
      </OrderProvider> {/* Changed from CartProvider */}
    </ThemeProvider>
  </React.StrictMode>
);