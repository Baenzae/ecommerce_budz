# ShopEase — MERN Ecommerce

A minimal ecommerce app: product listing, product detail, cart, auth (JWT), checkout, order history.

## Stack
- **Backend:** Node, Express, MongoDB (Mongoose), JWT auth, bcrypt password hashing
- **Frontend:** React (Vite), React Router, Context API (Auth + Cart), Axios


## Setup

### 1. Backend

```bash
cd server
npm install
```

Create a `.env` file in `server/` (copy `.env.example`):


MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.oap4mol.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=any_long_random_string
PORT=5000


Seed the database with sample products:

bash
npm run seed


Start the server:

bash
npm run dev


You should see `MongoDB connected successfully` and `Server running on port 5000`.

### 2. Frontend

In a **new terminal**:


cd client
npm install
npm run dev




| Method | Route | Protected | Description |
|---|---|---|---|
| POST | /api/auth/register | No | Create account |
| POST | /api/auth/login | No | Login |
| GET | /api/products | No | List all products |
| GET | /api/products/:id | No | Single product |
| POST | /api/orders | Yes | Place an order |
| GET | /api/orders/myorders | Yes | Logged-in user's orders |
| GET | /api/orders/:id | Yes | Single order |

---

## App Flow
1. Browse products on Home → click into Product Detail
2. Add to cart (stored in localStorage via CartContext)
3. Go to Cart → Checkout (requires login — redirects if not logged in)
4. Fill shipping info → Place Order → creates an Order in MongoDB
5. Order Confirmation page shows order summary
6. "My Orders" page lists all past orders for the logged-in user

## Notes
- Cart is client-side only (localStorage) until checkout, where it becomes a permanent Order in MongoDB — standard pattern, keeps things simple.
- No real payment integration — "Place Order" just saves the order as `pending`.
- Passwords are hashed with bcrypt before saving; JWT tokens expire in 7 days.
