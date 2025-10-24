import React from 'react';
import ProductList from '../components/ProductList';
import { getProducts } from '../services/api';

const Home = () => {
  const products = getProducts();

  return (
    <div className="home">
      <h1>Online Shop</h1>
      <ProductList products={products} />
    </div>
  );
};

export default Home;
