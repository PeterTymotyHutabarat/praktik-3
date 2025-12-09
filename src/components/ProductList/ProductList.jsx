import React from 'react';
import './ProductList.css';
import Button from '../Button/Button';

const ProductList = ({ products }) => {
  return (
    <div className="product-list">
      {products.map((p) => (
        <div className="product-item" key={p.id}>
          <img src={p.image} alt={p.name} />
          <h4>{p.name}</h4>
          <p>Rp {p.price.toLocaleString('id-ID')}</p>
          <Button label="Beli Sekarang" />
        </div>
      ))}
    </div>
  );
};

export default ProductList;
