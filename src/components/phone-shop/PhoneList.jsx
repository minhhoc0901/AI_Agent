// PhoneList.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './PhoneList.module.css';

function formatPrice(price) {
  return price.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function renderStars(rating = 5) {
  return (
    <span className={styles.stars} aria-label={`Rating: ${rating} out of 5`}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </span>
  );
}

const PhoneList = ({ phones }) => (
  <div className={styles.grid}>
    {phones.map(phone => (
      <article key={phone.id} className={styles.card}>
        <Link to={`/phones/${phone.id}`} aria-label={`View details for ${phone.name}`}
          tabIndex={-1} style={{ textDecoration: 'none', color: 'inherit' }}>
          <img
            src={`https://picsum.photos/seed/${phone.id}/600/400`}
            alt={phone.name}
            className={styles.image}
            loading="lazy"
          />
        </Link>
        <div className={styles.info}>
          <h3 className={styles.name}>{phone.name}</h3>
          <div className={styles.brand}>{phone.brand}</div>
          {renderStars(5)}
          <div className={styles.price}>{formatPrice(phone.price)}</div>
          <Link to={`/phones/${phone.id}`} tabIndex={-1} style={{ display: 'contents' }}>
            <button
              className={styles.addBtn}
              aria-label={`Add ${phone.name} to cart`}
              tabIndex={0}
            >
              Add to cart
            </button>
          </Link>
        </div>
      </article>
    ))}
  </div>
);

export default PhoneList;
