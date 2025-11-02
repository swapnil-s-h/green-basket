import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { products } from '../data/products';
import './ProductListing.css';

const ProductListing = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [disabledButtons, setDisabledButtons] = useState({});

  useEffect(() => {
    const disabled = cartItems.reduce((acc, item) => {
      acc[item.id] = true;
      return acc;
    }, {});
    setDisabledButtons(disabled);
  }, [cartItems]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setDisabledButtons({ ...disabledButtons, [product.id]: true });
  };

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="product-listing">
      <h1 className="page-title">Our Houseplants</h1>
      {categories.map((category) => (
        <div key={category} className="category-section">
          <h2 className="category-title">{category}</h2>
          <div className="products-grid">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <div key={product.id} className="product-card">
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="product-thumbnail"
                  />
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  <button
                    className="add-to-cart-button"
                    onClick={() => handleAddToCart(product)}
                    disabled={disabledButtons[product.id]}
                  >
                    {disabledButtons[product.id] ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListing;

