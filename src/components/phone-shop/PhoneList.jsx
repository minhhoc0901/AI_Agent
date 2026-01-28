// PhoneList.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './PhoneList.module.css';

const PhoneList = ({ phones }) => (
  <div className={styles.grid}>
    {phones.map(phone => (
      <div key={phone.id} className={styles.card}>
        <Link to={`/phones/${phone.id}`} aria-label={`View details for ${phone.name}`}>
          <img
            src={`https://picsum.photos/seed/${phone.id}/600/400`}
            alt={phone.name}
            className={styles.image}
          />
          <div className={styles.info}>
            <h2>{phone.name}</h2>
            <p>{phone.brand}</p>
            <p className={styles.price}>${phone.price}</p>
          </div>
        </Link>
      </div>
    ))}
  </div>
);

export default PhoneList;
