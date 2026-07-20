import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="status-msg">Loading orders...</p>;
  if (error) return <p className="status-msg error">{error}</p>;
  if (orders.length === 0) return <p className="status-msg">You have no orders yet. <Link to="/">Shop now</Link></p>;

  return (
    <div>
      <h1>My Orders</h1>
      {orders.map((order) => (
        <div className="order-summary-card" key={order._id}>
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Total:</strong> ${order.totalAmount.toFixed(2)}</p>
          <p><strong>Placed:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
          <Link to={`/order-confirmation/${order._id}`}>View details</Link>
        </div>
      ))}
    </div>
  );
}
