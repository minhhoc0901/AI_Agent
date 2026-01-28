// Cart.jsx
import React from 'react';
import styles from './Cart.module.css';

const TAX_RATE = 0.1;

function getSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}
function getTax(subtotal) {
  return subtotal * TAX_RATE;
}
function getTotal(subtotal, tax) {
  return subtotal + tax;
}

const Cart = ({ cart, onQtyChange, onRemove }) => {
  const subtotal = getSubtotal(cart);
  const tax = getTax(subtotal);
  const total = getTotal(subtotal, tax);

  return (
    <div className={styles.cart}>
      <h1>Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className={styles.empty}>Your cart is empty.</div>
      ) : (
        <table className={styles.table} aria-label="Cart items">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {cart.map(item => (
              <tr key={item.id}>
                <td>
                  <img
                    src={`https://picsum.photos/seed/${item.id}/100/70`}
                    alt={item.name}
                    className={styles.thumb}
                  />
                  <span>{item.name}</span>
                </td>
                <td>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    aria-label={`Quantity for ${item.name}`}
                    onChange={e => onQtyChange(item.id, Number(e.target.value))}
                    className={styles.qtyInput}
                  />
                </td>
                <td>${item.price * item.qty}</td>
                <td>
                  <button onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name} from cart`} className={styles.removeBtn}>
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className={styles.summary}>
        <div>Subtotal: <b>${subtotal.toFixed(2)}</b></div>
        <div>Tax (10%): <b>${tax.toFixed(2)}</b></div>
        <div>Total: <b>${total.toFixed(2)}</b></div>
      </div>
    </div>
  );
};

export default Cart;
