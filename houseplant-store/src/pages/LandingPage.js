import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="landing-background" />
      <div className="landing-content">
        <h1 className="company-name">Green Basket</h1>
        <p className="company-description">
          Welcome to Green Basket, your premier destination for beautiful houseplants! 
          We specialize in bringing nature into your home with a curated selection of 
          tropical plants, low-light varieties, and flowering beauties. Each plant is 
          carefully selected for quality and health, ensuring your indoor garden thrives. 
          Transform your living space into a green oasis with our handpicked collection 
          of houseplants that purify the air and bring life to any room.
        </p>
        <Link to="/products" className="get-started-button">
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;

