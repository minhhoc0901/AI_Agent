// PhoneShopApp.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { getPhones, getPhoneById } from '../../services/phones';
import PhoneList from './PhoneList';
import PhoneDetail from './PhoneDetail';
import Cart from './Cart';

const CART_KEY = 'phone-shop-cart';

function loadCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export default function PhoneShopApp() {
  const [phones] = useState(getPhones());
  const [cart, setCart] = useState(loadCart());

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  function handleAddToCart(phone) {
    setCart(prev => {
      const found = prev.find(item => item.id === phone.id);
      if (found) {
        return prev.map(item => item.id === phone.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...phone, qty: 1 }];
    });
  }
  function handleQtyChange(id, qty) {
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty: Math.max(1, qty) } : item));
  }
  function handleRemove(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }

  return (
    <Router>
      <nav style={{ padding: '1rem', background: '#f5f5f5', marginBottom: 20 }}>
        <a href="/phones" style={{ marginRight: 20 }}>Phones</a>
        <a href="/cart">Cart ({cart.reduce((sum, i) => sum + i.qty, 0)})</a>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/phones" replace />} />
        <Route path="/phones" element={<PhoneList phones={phones} />} />
        <Route path="/phones/:id" element={<PhoneDetailPage onAddToCart={handleAddToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} onQtyChange={handleQtyChange} onRemove={handleRemove} />} />
        <Route path="*" element={<div style={{ padding: 40 }}>Page not found.</div>} />
      </Routes>
    </Router>
  );
}

function PhoneDetailPage({ onAddToCart }) {
  const id = window.location.pathname.split('/').pop();
  const phone = getPhoneById(id);
  return <PhoneDetail phone={phone} onAddToCart={() => onAddToCart(phone)} />;
}
