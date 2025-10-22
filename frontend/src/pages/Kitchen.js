import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Kitchen.css';

const Kitchen = () => {
  const navigate = useNavigate();
  const { kitchenOrders, updateKitchenOrderStatus } = useApp();

  const handleStatusUpdate = (orderId, status) => {
    updateKitchenOrderStatus(orderId, status);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ff9800';
      case 'in-progress': return '#2196f3';
      case 'completed': return '#4caf50';
      default: return '#999';
    }
  };

  return (
    <div className="kitchen-container">
      <div className="kitchen-header">
        <button className="back-button" onClick={() => navigate('/dashboard')}>
          ← Back
        </button>
        <div className="kitchen-header-content">
          <h1>👨‍🍳 Kitchen Display</h1>
          <div className="order-count">
            {kitchenOrders.filter(o => o.kitchenStatus !== 'completed').length} Active Orders
          </div>
        </div>
      </div>

      <div className="kitchen-content">
        {kitchenOrders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">🍽️</div>
            <h2>No Orders Yet</h2>
            <p>New orders will appear here</p>
          </div>
        ) : (
          <div className="orders-grid">
            {kitchenOrders
              .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
              .map(order => (
                <div 
                  key={order.id} 
                  className={`kitchen-order-card ${order.kitchenStatus}`}
                >
                  <div className="order-header">
                    <div className="order-table">
                      <span className="table-icon">🪑</span>
                      Table {order.tableNumber}
                    </div>
                    <div 
                      className="order-status-badge"
                      style={{ backgroundColor: getStatusColor(order.kitchenStatus) }}
                    >
                      {order.kitchenStatus.replace('-', ' ').toUpperCase()}
                    </div>
                  </div>

                  <div className="order-time">
                    {new Date(order.timestamp).toLocaleTimeString()}
                  </div>

                  <div className="order-items-list">
                    {order.items.map(item => (
                      <div key={item.id} className="kitchen-item">
                        <span className="item-qty-badge">{item.quantity}x</span>
                        <span className="item-emoji">{item.image}</span>
                        <span className="item-name">{item.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="order-actions">
                    {order.kitchenStatus === 'pending' && (
                      <button
                        className="action-btn start-btn"
                        onClick={() => handleStatusUpdate(order.id, 'in-progress')}
                      >
                        ▶ Start Cooking
                      </button>
                    )}
                    {order.kitchenStatus === 'in-progress' && (
                      <button
                        className="action-btn complete-btn"
                        onClick={() => handleStatusUpdate(order.id, 'completed')}
                      >
                        ✓ Mark Complete
                      </button>
                    )}
                    {order.kitchenStatus === 'completed' && (
                      <div className="completed-message">
                        ✓ Order Ready for Serving
                      </div>
                    )}
                  </div>

                  <div className="order-footer">
                    <span>Staff: {order.staff}</span>
                    <span>Order #{order.id}</span>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Kitchen;
