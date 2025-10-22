import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [orders, setOrders] = useState([]);
  const [kitchenOrders, setKitchenOrders] = useState([]);

  // Login
  const login = (username, password) => {
    // Mock authentication
    if (username && password) {
      setUser({ username, role: 'staff' });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setSelectedTable(null);
  };

  // Cart operations
  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateCartQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Order operations
  const placeOrder = (paymentMethod) => {
    const order = {
      id: Date.now(),
      tableNumber: selectedTable,
      items: [...cart],
      total: getCartTotal(),
      paymentMethod,
      status: 'placed',
      timestamp: new Date().toISOString(),
      staff: user.username
    };

    setOrders([...orders, order]);
    setKitchenOrders([...kitchenOrders, { ...order, kitchenStatus: 'pending' }]);
    clearCart();
    return order;
  };

  const updateKitchenOrderStatus = (orderId, status) => {
    setKitchenOrders(kitchenOrders.map(order =>
      order.id === orderId ? { ...order, kitchenStatus: status } : order
    ));
  };

  const value = {
    user,
    login,
    logout,
    cart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    selectedTable,
    setSelectedTable,
    orders,
    placeOrder,
    kitchenOrders,
    updateKitchenOrderStatus
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
