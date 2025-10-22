import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout, orders, kitchenOrders } = useApp();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    {
      title: 'Create Orders',
      icon: '📝',
      description: 'Take new table orders',
      path: '/tables',
      color: '#4CAF50'
    },
    {
      title: 'View Active Orders',
      icon: '📋',
      description: 'Manage current orders',
      path: '/orders',
      color: '#2196F3',
      badge: orders.filter(o => o.status === 'placed').length
    },
    {
      title: 'Menu Management',
      icon: '🍽️',
      description: 'Add & manage menu items',
      path: '/menu-manager',
      color: '#00BCD4'
    },
    {
      title: 'View Menu',
      icon: '📖',
      description: 'Browse menu by category',
      path: '/menu-display',
      color: '#8BC34A'
    },
    {
      title: 'Payments',
      icon: '💳',
      description: 'Process payments',
      path: '/orders',
      color: '#FF9800'
    },
    {
      title: 'Kitchen',
      icon: '👨‍🍳',
      description: 'Kitchen display',
      path: '/kitchen',
      color: '#E91E63',
      badge: kitchenOrders.filter(o => o.kitchenStatus === 'pending').length
    },
    {
      title: 'Reports',
      icon: '📊',
      description: 'View sales reports',
      path: '/reports',
      color: '#9C27B0'
    }
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-left">
          <h1>🍽️ RAMADIA</h1>
          <p className="welcome-text">Welcome, {user?.username}!</p>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-grid">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="dashboard-card"
              onClick={() => navigate(item.path)}
              style={{ borderTopColor: item.color }}
            >
              {item.badge > 0 && (
                <span className="card-badge">{item.badge}</span>
              )}
              <div className="card-icon" style={{ color: item.color }}>
                {item.icon}
              </div>
              <h2 className="card-title">{item.title}</h2>
              <p className="card-description">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-value">{orders.length}</div>
            <div className="stat-label">Total Orders Today</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              ${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
            </div>
            <div className="stat-label">Total Sales</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {kitchenOrders.filter(o => o.kitchenStatus === 'pending').length}
            </div>
            <div className="stat-label">Pending Orders</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
