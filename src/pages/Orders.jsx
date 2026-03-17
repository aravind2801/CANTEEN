import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, Clock, CheckCircle, Lock } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

const Orders = () => {
  const { orders } = useCart();
  const navigate = useNavigate();
  const userType = localStorage.getItem('userType');

  useEffect(() => {
    if (userType !== 'worker') {
      navigate('/');
    }
  }, [userType, navigate]);

  if (userType !== 'worker') {
    return null;
  }

  const getStatusIcon = (status) => {
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (status === 'pending') return <Clock className="w-5 h-5 text-yellow-500" />;
    return <Clock className="w-5 h-5 text-gray-500" />;
  };

  const getStatusClass = (status) => {
    if (status === 'completed') return 'text-green-500';
    return 'text-yellow-500';
  };

  const formatDate = (date) => new Date(date).toLocaleDateString('en-IN', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="page-content">
        <div className="container">
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-10">Your Orders</h1>
          
          {orders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
              <Package className="w-24 h-24 text-gray-300 mx-auto mb-4" />
              <h2 className="font-heading font-semibold text-2xl text-gray-900 mb-2">No orders yet</h2>
              <p className="text-gray-500 mb-6">Your order history will appear here</p>
              <Link to="/" className="btn-primary">
                Browse Foods
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-heading font-semibold text-lg text-gray-900">Order #{order.id}</p>
                      <p className="text-sm text-gray-500">{formatDate(order.date)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      <span className={'font-medium capitalize ' + getStatusClass(order.status)}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="border-t border-b py-3 mb-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 mb-2">
                        <img src={item.product.image} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="text-gray-900">{item.product.name}</span>
                        <span className="text-gray-500 text-sm">x{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <span className="font-medium text-gray-900">
                        {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod.toUpperCase()}
                      </span>
                    </div>
                    <p className="font-bold text-xl text-green-500">₹{order.total}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Orders;
