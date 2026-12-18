# Warehouse
A web app to track and manage supplies in my house.

* Frontend: React + Vite + Tanstack Router
* Backend: Node.js + Express + node-postgres
* Database: PostgreSQL


### Current features
- each items has 5 properties: ID, Name, Brand, food Group, Expiration date
- Add (existent) item
- Take item
- Search item
- Add New item (== add new row to DB)
- Remove item (== remove row from DB)

### FEATURES to add
- [ ] add food via barcode scanning (with openfoodfacts API)
- [ ] ...

### Backend Security
- [x] Parameterized queries
- [ ] Input Sanitization
- [ ] User authentication (password hashing, MFA, token-based auth)
- [ ] ...
