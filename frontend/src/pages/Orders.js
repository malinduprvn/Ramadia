import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Orders.css';

const Orders = () => {
  const navigate = useNavigate();
  const { orders } = useApp();

  const activeOrders = orders.filter(o => o.status === 'placed');

  return (
    <div className="orders-container">
      <div className="orders-header">
        <button className="back-button" onClick={() => navigate('/dashboard')}>
          ← Back
        </button>
        <h1>Active Orders</h1>
      </div>

      <div className="orders-content">
        {activeOrders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">📋</div>
            <h2>No Active Orders</h2>
            <p>All orders have been completed</p>
            <button className="create-order-btn" onClick={() => navigate('/tables')}>
              Create New Order
            </button>
          </div>
        ) : (
          <div className="orders-grid">
            {activeOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-card-header">
                  <div className="order-table">Table {order.tableNumber}</div>
                  <div className="order-id">#{order.id}</div>
                </div>

                <div className="order-timestamp">
                  {new Date(order.timestamp).toLocaleString()}
                </div>

                <div className="order-items-list">
                  {order.items.map(item => (
                    <div key={item.id} className="order-item">
                      <span className="item-emoji">{item.image}</span>
                      <span className="item-name">{item.name}</span>
                      <span className="item-qty">x{item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    Total: ${(order.total * 1.1).toFixed(2)}
                  </div>
                  <div className="order-payment">
                    {order.paymentMethod === 'cash' && '💵 Cash'}
                    {order.paymentMethod === 'card' && '💳 Card'}
                    {order.paymentMethod === 'digital' && '📱 Digital'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
