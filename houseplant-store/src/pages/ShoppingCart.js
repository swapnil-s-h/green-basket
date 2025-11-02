import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { increase, decrease, remove } from '../redux/cartSlice';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleIncrease = (id) => {
    dispatch(increase(id));
  };

  const handleDecrease = (id) => {
    dispatch(decrease(id));
  };

  const handleRemove = (id) => {
    dispatch(remove(id));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality will be available soon.');
  };

  if (cartItems.length === 0) {
    return (
      <div className="shopping-cart empty-cart">
        <h1 className="page-title">Shopping Cart</h1>
        <p className="empty-message">Your cart is empty.</p>
        <Link to="/products" className="continue-shopping-button">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <h1 className="page-title">Shopping Cart</h1>
      
      <div className="cart-summary">
        <p className="total-items">Total Items: {totalItems}</p>
        <p className="total-cost">Total Cost: ${totalCost.toFixed(2)}</p>
      </div>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <img
              src={item.thumbnail}
              alt={item.name}
              className="cart-item-thumbnail"
            />
            <div className="cart-item-info">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-unit-price">${item.price.toFixed(2)} each</p>
            </div>
            <div className="cart-item-controls">
              <div className="quantity-controls">
                <button
                  className="quantity-button decrease-button"
                  onClick={() => handleDecrease(item.id)}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="quantity-display">{item.quantity}</span>
                <button
                  className="quantity-button increase-button"
                  onClick={() => handleIncrease(item.id)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <p className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</p>
              <button
                className="delete-button"
                onClick={() => handleRemove(item.id)}
                aria-label="Remove item"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <button className="checkout-button" onClick={handleCheckout}>
          Checkout
        </button>
        <Link to="/products" className="continue-shopping-button">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default ShoppingCart;

