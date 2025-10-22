import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { toast } from 'react-toastify';
import './Menu.css';

const Menu = () => {
  const navigate = useNavigate();
  const { selectedTable, cart, addToCart, updateCartQuantity, removeFromCart, getCartTotal } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCart, setShowCart] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://localhost:5000/api/menu";

  useEffect(() => {
    if (!selectedTable) {
      navigate('/tables');
      return;
    }
    
    fetchMenuItems();
    // Auto-refresh every 10 seconds for live updates
    const interval = setInterval(fetchMenuItems, 10000);
    return () => clearInterval(interval);
  }, [selectedTable, navigate]);

  const fetchMenuItems = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      // Only show available items
      setMenuItems(data.filter(item => item.available));
    } catch (error) {
      console.error('Error fetching menu items:', error);
      toast.error('Failed to load menu items');
    } finally {
      setLoading(false);
    }
  };

  // Get unique categories from menu items
  const categories = ['All', ...new Set(menuItems.map(item => item.category))];
  
  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  if (!selectedTable) {
    return null;
  }

  const getItemQuantity = (itemId) => {
    const cartItem = cart.find(item => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const handleAddToCart = (item) => {
    // Convert database item format to cart format
    const cartItem = {
      id: item._id,
      name: item.name,
      price: item.price,
      image: item.image || '🍽️',
      category: item.category,
      description: item.description
    };
    addToCart(cartItem);
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    updateCartQuantity(itemId, newQuantity);
  };

  const handleProceedToPayment = () => {
    if (cart.length > 0) {
      navigate('/payment');
    }
  };

  return (
    <div className="menu-container">
      <div className="menu-header">
        <button className="back-button" onClick={() => navigate('/tables')}>
          ← Back
        </button>
        <div className="menu-header-content">
          <h1>Menu - Table {selectedTable}</h1>
          <button className="cart-toggle" onClick={() => setShowCart(!showCart)}>
            🛒 Cart ({cart.length})
          </button>
        </div>
      </div>

      <div className="menu-content">
        <div className="menu-main">
          <div className="category-tabs">
            {categories.map(category => (
              <button
                key={category}
                className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading menu...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🍽️</div>
              <p>No items available in this category</p>
            </div>
          ) : (
            <div className="menu-items-grid">
              {filteredItems.map(item => {
                const quantity = getItemQuantity(item._id);
                
                return (
                  <div key={item._id} className="menu-item-card">
                    <div className="item-image">
                      {item.image ? (
                        item.image.startsWith('/uploads/') ? (
                          <img src={`http://localhost:5000${item.image}`} alt={item.name} style={{width: '100%', height: '120px', objectFit: 'cover'}} />
                        ) : item.image.startsWith('http') ? (
                          <img src={item.image} alt={item.name} style={{width: '100%', height: '120px', objectFit: 'cover'}} />
                        ) : (
                          item.image
                        )
                      ) : (
                        '🍽️'
                      )}
                    </div>
                    <div className="item-details">
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-description">{item.description}</p>
                      <div className="item-footer">
                        <span className="item-price">${item.price.toFixed(2)}</span>
                        {quantity > 0 ? (
                          <div className="quantity-controls">
                            <button 
                              className="qty-btn"
                              onClick={() => handleUpdateQuantity(item._id, quantity - 1)}
                            >
                              −
                            </button>
                            <span className="qty-display">{quantity}</span>
                            <button 
                              className="qty-btn"
                              onClick={() => handleUpdateQuantity(item._id, quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button 
                            className="add-to-cart-btn"
                            onClick={() => handleAddToCart(item)}
                          >
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className={`cart-sidebar ${showCart ? 'show' : ''}`}>
          <div className="cart-header">
            <h2>Order Summary</h2>
            <button className="close-cart" onClick={() => setShowCart(false)}>✕</button>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-icon">🛒</div>
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <span className="cart-item-emoji">{item.image}</span>
                      <div className="cart-item-details">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-price">${item.price.toFixed(2)}</div>
                      </div>
                    </div>
                    <div className="cart-item-controls">
                      <button 
                        className="cart-qty-btn"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="cart-qty">{item.quantity}</span>
                      <button 
                        className="cart-qty-btn"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                      <button 
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                    <div className="cart-item-total">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total:</span>
                  <span className="total-amount">${getCartTotal().toFixed(2)}</span>
                </div>
                <button 
                  className="proceed-button"
                  onClick={handleProceedToPayment}
                >
                  Proceed to Payment →
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {cart.length > 0 && (
        <div className="mobile-cart-footer">
          <div className="mobile-total">
            <span>Total:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <button className="mobile-proceed-btn" onClick={handleProceedToPayment}>
            Proceed to Payment
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;
