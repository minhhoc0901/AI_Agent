# PhoneShop - Minimal React Phone Marketplace

## Features
- Product listing page (`/phones`) with grid view
- Product detail page (`/phones/:id`)
- Cart page with localStorage persistence, subtotal, tax (10%), total
- Mock data in `src/data/phones.json`
- Service functions in `src/services/phones.js`
- All components under `src/components/phone-shop/`
- CSS Modules for styling (mobile-first, accessible)
- Placeholder images via `https://picsum.photos/seed/{id}/600/400`

## Getting Started

1. **Install dependencies:**
   ```powershell
   npm install
   ```
2. **Run the app:**
   ```powershell
   npm run dev
   ```
3. **Run tests:**
   ```powershell
   npm test
   ```

## Project Structure
- `src/components/phone-shop/` — Phone marketplace UI components
- `src/data/phones.json` — Mock phone data
- `src/services/phones.js` — Data service functions

## Changes
- Added phone shop feature with product list, detail, and cart pages
- All UI is responsive and accessible
- Cart state is persisted in localStorage
- CSS Modules used for all new components

---
This project was generated and updated by AI automation.
