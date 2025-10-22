import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Receipt.css';

const Receipt = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    navigate('/dashboard');
    return null;
  }

  const handlePrint = () => {
    window.print();
  };

  const handleNewOrder = () => {
    navigate('/tables');
  };

  const handleDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="receipt-container">
      <div className="receipt-content">
        <div className="receipt-card">
          <div className="receipt-header">
            <div className="success-icon">✓</div>
            <h1>Payment Successful!</h1>
            <p>Order has been sent to kitchen</p>
          </div>

          <div className="receipt-body">
            <div className="receipt-title">
              <h2>🍽️ Restaurant POS</h2>
              <p className="receipt-subtitle">Order Receipt</p>
            </div>

            <div className="receipt-info">
              <div className="info-row">
                <span>Order ID:</span>
                <span>#{order.id}</span>
              </div>
              <div className="info-row">
                <span>Table:</span>
                <span>Table {order.tableNumber}</span>
              </div>
              <div className="info-row">
                <span>Date:</span>
                <span>{new Date(order.timestamp).toLocaleDateString()}</span>
              </div>
              <div className="info-row">
                <span>Time:</span>
                <span>{new Date(order.timestamp).toLocaleTimeString()}</span>
              </div>
              <div className="info-row">
                <span>Staff:</span>
                <span>{order.staff}</span>
              </div>
            </div>

            <div className="receipt-items">
              <h3>Order Items</h3>
              <table className="items-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map(item => (
                    <tr key={item.id}>
                      <td>
                        <span className="item-emoji">{item.image}</span>
                        {item.name}
                      </td>
                      <td>{item.quantity}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>${(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="receipt-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Tax (10%):</span>
                <span>${(order.total * 0.1).toFixed(2)}</span>
              </div>
              <div className="total-row grand-total">
                <span>Grand Total:</span>
                <span>${(order.total * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="payment-info-section">
              <div className="payment-method">
                <span>Payment Method:</span>
                <span className="method-badge">
                  {order.paymentMethod === 'cash' && '💵 Cash'}
                  {order.paymentMethod === 'card' && '💳 Card'}
                  {order.paymentMethod === 'digital' && '📱 Digital'}
                </span>
              </div>
              <div className="payment-status">
                <span className="status-badge">✓ PAID</span>
              </div>
            </div>

            <div className="receipt-footer-text">
              <p>Thank you for dining with us!</p>
              <p className="footer-note">Please keep this receipt for your records</p>
            </div>
          </div>
        </div>

        <div className="receipt-actions no-print">
          <button className="action-btn print-btn" onClick={handlePrint}>
            🖨️ Print Receipt
          </button>
          <button className="action-btn new-order-btn" onClick={handleNewOrder}>
            📝 New Order
          </button>
          <button className="action-btn dashboard-btn" onClick={handleDashboard}>
            🏠 Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Receipt;
