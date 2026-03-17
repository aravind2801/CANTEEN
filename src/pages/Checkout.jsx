import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Smartphone, Banknote, Check, X, Loader } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import OrderSuccess from '../components/OrderSuccess';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, cartTotal, clearCart, addOrder } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('gpay');
  const [formData, setFormData] = useState({ message: '', time: '' });
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('processing');
  const [orderId, setOrderId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (paymentMethod === 'hotcash') {
      const newOrderId = 'ORD' + Date.now().toString().slice(-6);
      const order = { id: newOrderId, items: cart, total: cartTotal + 10, paymentMethod, date: new Date(), status: 'pending', deliveryDetails: formData };
      addOrder(order);
      clearCart();
      setOrderId(newOrderId);
      setShowSuccess(true);
    } else {
      setShowPayment(true);
      setPaymentStatus('processing');
      setTimeout(() => setPaymentStatus('success'), 2000);
    }
  };

  const handlePaymentComplete = () => {
    const newOrderId = 'ORD' + Date.now().toString().slice(-6);
    const order = { id: newOrderId, items: cart, total: cartTotal + 10, paymentMethod, date: new Date(), status: 'confirmed', deliveryDetails: formData };
    addOrder(order);
    clearCart();
    setOrderId(newOrderId);
    setShowPayment(false);
    setShowSuccess(true);
  };

  const paymentMethods = [
    { id: 'gpay', name: 'G Pay', icon: Smartphone, desc: 'Pay via Google Pay' },
    { id: 'phonepe', name: 'PhonePe', icon: Smartphone, desc: 'Pay via PhonePe' },
    { id: 'hotcash', name: 'Hot Cash', icon: Banknote, desc: 'Pay at counter' },
  ];

  if (cart.length === 0) { navigate('/cart'); return null; }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="page-content">
        <div className="checkout-container">
          <Link to="/cart" className="inline-flex items-center gap-2 text-gray-600 hover:text-green-500 mb-6">
            <ArrowLeft className="w-5 h-5" /> Back to Cart
          </Link>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-8">Checkout</h1>
          <form onSubmit={handleSubmit}>
            <div className="checkout-grid">
              <div className="space-y-6">
                <div className="checkout-card delivery-card bg-white">
                  <h2 className="font-heading font-semibold text-xl text-gray-900 mb-4">Delivery Details</h2>
                  <div className="space-y-4">
                    <div><label className="block text-sm font-medium text-gray-600 mb-2">Message</label><textarea value={formData.message} onChange={e=>setFormData({...formData, message: e.target.value})} className="input-field resize-none" rows="3" placeholder="Any special instructions..." /></div>
                    <div><label className="block text-sm font-medium text-gray-600 mb-2">Preferred Time</label><input required type="time" value={formData.time} onChange={e=>setFormData({...formData, time: e.target.value})} className="input-field" /></div>
                  </div>
                </div>
                <div className="checkout-card bg-white">
                  <h2 className="font-heading font-semibold text-xl text-gray-900 mb-4">Payment Method</h2>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <label key={method.id} className={"payment-option flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all " + (paymentMethod === method.id ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300')}>
                        <input type="radio" name="payment" value={method.id} checked={paymentMethod === method.id} onChange={()=>setPaymentMethod(method.id)} className="hidden" />
                        <div className={"w-10 h-10 rounded-full flex items-center justify-center " + (paymentMethod === method.id ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-500')}>
                          <method.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1"><p className="font-medium text-gray-900">{method.name}</p><p className="text-sm text-gray-500">{method.desc}</p></div>
                        {paymentMethod === method.id && <Check className="w-5 h-5 text-green-500" />}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div className="checkout-card bg-gray-50">
                <h2 className="font-heading font-semibold text-xl text-gray-900 mb-4">Order Summary</h2>
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {cart.map(item => (
                    <div key={item.product.id} className="order-summary-row flex items-center gap-3">
                      <img src={item.product.image} alt={item.product.name} className="w-14 h-14 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0"><p className="font-medium text-gray-900 truncate">{item.product.name}</p><p className="text-sm text-gray-500">Qty: {item.quantity}</p></div>
                      <p className="font-medium">₹{item.product.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-3 space-y-2">
                  <div className="order-summary-row flex justify-between text-gray-600"><span>Subtotal</span><span>₹{cartTotal}</span></div>
                  <div className="order-summary-row flex justify-between text-gray-600"><span>Platform Fee</span><span>₹10</span></div>
                  <div className="total-line border-t pt-2 flex justify-between font-bold text-xl"><span>Total</span><span className="text-green-500">₹{cartTotal + 10}</span></div>
                </div>
                <button type="submit" className="btn-primary w-full place-order-btn">
                  Place Order - ₹{cartTotal + 10}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
      {showPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="success-modal animate-fade-in-up">
            {paymentStatus === 'processing' ? (
              <>
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Loader className="w-10 h-10 text-green-500 animate-spin" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-gray-900 mb-2">
                  Processing Payment...
                </h3>
                <p className="text-gray-500">
                  Paying ₹{cartTotal + 10} via {paymentMethod === 'gpay' ? 'G Pay' : 'PhonePe'}
                </p>
              </>
            ) : (
              <>
                <div className="success-icon-wrapper">
                  <Check className="w-10 h-10" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-gray-900 mb-2">
                  Payment Successful!
                </h3>
                <p className="text-gray-500 mb-4">
                  Your order has been confirmed successfully
                </p>
                {paymentStatus === 'success' && (
                  <button onClick={handlePaymentComplete} className="btn-primary success-btn">
                    Continue
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}
      {showSuccess && <OrderSuccess orderId={orderId} total={cartTotal + 10} onClose={() => setShowSuccess(false)} />}
    </div>
  );
};

export default Checkout;
