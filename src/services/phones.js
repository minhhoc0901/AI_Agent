// src/services/phones.js
import phones from '../data/phones.json';

export function getPhones() {
  return phones;
}

export function getPhoneById(id) {
  return phones.find(phone => String(phone.id) === String(id));
}
