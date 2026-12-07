import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { OrderProvider } from './context/OrderContext';
import Dashboard from './pages/ekatra/Dashboard';
import OrderHistoryPage from './pages/ekatra/OrderHistoryPage';
import ToastContainer from './components/shared/Toast';

function App() {
  return (
    <ThemeProvider>
      <OrderProvider>
        <Router>
          <ToastContainer />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/order-history" element={<OrderHistoryPage />} />
          </Routes>
        </Router>
      </OrderProvider>
    </ThemeProvider>
  );
}

export default App;