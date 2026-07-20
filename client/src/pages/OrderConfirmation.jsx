import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setError('Could not load order details.');
      }
    };
    fetchOrder();
  }, [id]);

  if (error) return <p className="status-msg error">{error}</p>;
  if (!order) return <p className="status-msg">Loading order...</p>;

  return (
    <div className="order-confirmation">
      <h1>Order Placed!</h1>
      <p>Thank you for your purchase. Your order ID is:</p>
      <p className="order-id">{order._id}</p>
      <h3>Order Summary</h3>
      {order.items.map((item, idx) => (
        <div className="cart-item" key={idx}>
          <div className="cart-item-info">
            <h3>{item.name}</h3>
            <p>Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
          </div>
        </div>
      ))}
      <h2>Total: ${order.totalAmount.toFixed(2)}</h2>
      <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>
        Continue Shopping
      </Link>
    </div>
  );
}
