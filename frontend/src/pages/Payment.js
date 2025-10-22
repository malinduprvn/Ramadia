import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { toast } from 'react-toastify';
import './Payment.css';

const Payment = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, selectedTable, placeOrder } = useApp();
  const [selectedPayment, setSelectedPayment] = useState('');
  const [processing, setProcessing] = useState(false);

  if (cart.length === 0) {
    navigate('/menu');
    return null;
  }

  const paymentMethods = [
    { id: 'cash', name: 'Cash', icon: '💵', description: 'Pay with cash' },
    { id: 'card', name: 'Card', icon: '💳', description: 'Credit/Debit card' },
    { id: 'digital', name: 'Digital', icon: '📱', description: 'QR/Mobile payment' }
  ];

  const handlePayment = async () => {
    if (!selectedPayment) {
      toast.error('Please select a payment method');
      return;
    }

    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      const order = placeOrder(selectedPayment);
      setProcessing(false);
      toast.success('Payment successful! Order sent to kitchen.');
      navigate('/receipt', { state: { order } });
    }, 2000);
  };

  return (
    <div className="payment-container">
      <div className="payment-header">
        <button className="back-button" onClick={() => navigate('/menu')}>
          ← Back to Menu
        </button>
        <h1>Payment</h1>
      </div>

      <div className="payment-content">
        <div className="payment-main">
          <div className="order-summary-section">
            <h2>Order Summary</h2>
            <div className="summary-table-info">
              <span>Table {selectedTable}</span>
            </div>
            
            <div className="summary-items">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <div className="summary-item-info">
                    <span className="summary-item-emoji">{item.image}</span>
                    <div>
                      <div className="summary-item-name">{item.name}</div>
                      <div className="summary-item-qty">Quantity: {item.quantity}</div>
                    </div>
                  </div>
                  <div className="summary-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (10%):</span>
                <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="payment-method-section">
            <h2>Select Payment Method</h2>
            <div className="payment-methods">
              {paymentMethods.map(method => (
                <div
                  key={method.id}
                  className={`payment-method-card ${selectedPayment === method.id ? 'selected' : ''}`}
                  onClick={() => setSelectedPayment(method.id)}
                >
                  <div className="payment-icon">{method.icon}</div>
                  <div className="payment-info">
                    <div className="payment-name">{method.name}</div>
                    <div className="payment-description">{method.description}</div>
                  </div>
                  <div className="payment-radio">
                    {selectedPayment === method.id && <span className="radio-check">✓</span>}
                  </div>
                </div>
              ))}
            </div>

            {selectedPayment === 'digital' && (
              <div className="qr-code-section">
                <div className="qr-placeholder">
                  <div className="qr-icon">📱</div>
                  <p>Scan QR Code to Pay</p>
                  <div className="qr-code">QR</div>
                </div>
              </div>
            )}
          </div>

          <div className="payment-actions">
            <button 
              className="confirm-payment-btn"
              onClick={handlePayment}
              disabled={!selectedPayment || processing}
            >
              {processing ? (
                <>
                  <span className="spinner">⏳</span> Processing...
                </>
              ) : (
                `Confirm Payment - $${(getCartTotal() * 1.1).toFixed(2)}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
