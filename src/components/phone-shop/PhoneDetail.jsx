// PhoneDetail.jsx
import React from 'react';
import styles from './PhoneDetail.module.css';

const PhoneDetail = ({ phone, onAddToCart }) => {
  if (!phone) return <div className={styles.notFound}>Phone not found.</div>;
  return (
    <div className={styles.detail}>
      <img
        src={`https://picsum.photos/seed/${phone.id}/600/400`}
        alt={phone.name}
        className={styles.image}
      />
      <div className={styles.info}>
        <h1>{phone.name}</h1>
        <p className={styles.brand}>{phone.brand}</p>
        <p>{phone.description}</p>
        <div className={styles.price}>${phone.price}</div>
        <button onClick={onAddToCart} aria-label={`Add ${phone.name} to cart`} className={styles.addBtn}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default PhoneDetail;
