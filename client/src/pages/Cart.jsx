import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="status-msg">
        <p>Your cart is empty.</p>
        <Link to="/">Continue shopping</Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      {cartItems.map((item) => (
        <div className="cart-item" key={item._id}>
          <img src={item.image} alt={item.name} />
          <div className="cart-item-info">
            <h3>{item.name}</h3>
            <p>${item.price.toFixed(2)} each</p>
          </div>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
          />
          <p className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</p>
          <button onClick={() => removeFromCart(item._id)} className="link-btn">Remove</button>
        </div>
      ))}
      <div className="cart-total">
        <h2>Total: ${totalPrice.toFixed(2)}</h2>
        <button onClick={handleCheckout} className="btn-primary">Proceed to Checkout</button>
      </div>
    </div>
  );
}
