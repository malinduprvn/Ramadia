import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MenuDisplay.css';

const MenuDisplay = () => {
  const navigate = useNavigate();
  const API_URL = "http://localhost:5000/api/menu";

  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [groupedItems, setGroupedItems] = useState({});

  // Category emojis mapping
  const categoryEmojis = {
    'Starters': '🥗',
    'Appetizers': '🥗',
    'Main Course': '🍛',
    'Pizza': '🍕',
    'Pasta': '🍝',
    'Beverages': '🍹',
    'Drinks': '🍹',
    'Desserts': '🍰',
    'Salads': '🥗'
  };

  useEffect(() => {
    fetchMenuItems();
    // Auto-refresh every 10 seconds for live updates
    const interval = setInterval(fetchMenuItems, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Group items by category
    const grouped = menuItems.reduce((acc, item) => {
      const category = item.category || 'Other';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {});
    setGroupedItems(grouped);
  }, [menuItems]);

  const fetchMenuItems = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      // Only show available items
      setMenuItems(data.filter(item => item.available));
    } catch (error) {
      console.error('Error fetching menu items:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', ...Object.keys(groupedItems).sort()];

  const filteredCategories = selectedCategory === 'All' 
    ? Object.keys(groupedItems).sort() 
    : [selectedCategory];

  return (
    <div className="menu-display-container">
      <div className="menu-display-header">
        <button className="back-btn-display" onClick={() => navigate('/dashboard')}>
          ← Back
        </button>
        <div className="header-content">
          <h1>🍽️ Our Menu</h1>
          <p className="subtitle">Delicious dishes made with love</p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'All' ? '🍽️ All' : `${categoryEmojis[category] || '🍴'} ${category}`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading delicious items...</p>
        </div>
      ) : menuItems.length === 0 ? (
        <div className="empty-menu">
          <div className="empty-icon">📭</div>
          <h2>No items available</h2>
          <p>Check back soon for delicious offerings!</p>
        </div>
      ) : (
        <div className="menu-display-content">
          {filteredCategories.map(category => (
            groupedItems[category] && groupedItems[category].length > 0 && (
              <div key={category} className="category-section">
                <div className="category-header">
                  <span className="category-emoji">{categoryEmojis[category] || '🍴'}</span>
                  <h2 className="category-title">{category}</h2>
                  <span className="category-count">({groupedItems[category].length} items)</span>
                </div>

                <div className="items-grid">
                  {groupedItems[category].map(item => (
                    <div key={item._id} className="menu-item-card-display">
                      <div className="item-image-display">
                        {item.image ? (
                          item.image.startsWith('/uploads/') ? (
                            <img src={`http://localhost:5000${item.image}`} alt={item.name} />
                          ) : item.image.startsWith('http') ? (
                            <img src={item.image} alt={item.name} />
                          ) : (
                            <span className="item-emoji-large">{item.image}</span>
                          )
                        ) : (
                          <span className="item-emoji-large">🍽️</span>
                        )}
                        <span className={`availability-badge ${item.available ? 'available' : 'unavailable'}`}>
                          {item.available ? 'Available' : 'Sold Out'}
                        </span>
                      </div>
                      
                      <div className="item-content">
                        <h3 className="item-title">{item.name}</h3>
                        {item.description && (
                          <p className="item-description">{item.description}</p>
                        )}
                        <div className="item-footer-display">
                          <span className="item-price-display">Rs. {item.price.toFixed(2)}</span>
                          <span className="item-category-tag">{item.category}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      )}

      {/* Live Update Indicator */}
      <div className="live-indicator">
        <span className="pulse-dot"></span>
        <span className="live-text">Live Menu</span>
      </div>
    </div>
  );
};

export default MenuDisplay;
