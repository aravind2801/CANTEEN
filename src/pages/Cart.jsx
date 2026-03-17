import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, cartTotal } = useCart();
  const totalItems = cart.reduce((a,b) => a + b.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="page-content">
        <div className="container">
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-8">Your Cart</h1>
          
          {cart.length === 0 ? (
            <div className="cart-box bg-white text-center">
              <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
              <h2 className="font-heading font-semibold text-2xl text-gray-900 mb-2">Your cart is empty</h2>
              <p className="text-gray-500 mb-6">Add some delicious food to get started</p>
              <Link to="/" className="btn-primary">
                Browse Foods <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          ) : (
            <div className="cart-box">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 cart-items-container">
                  {cart.map((item) => (<CartItem key={item.product.id} item={item} />))}
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h2 className="font-heading font-semibold text-xl text-gray-900 mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({totalItems} items)</span>
                      <span>₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Platform Fee</span>
                      <span>₹10</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between font-bold text-xl">
                      <span>Total</span>
                      <span className="text-green-500">₹{cartTotal + 10}</span>
                    </div>
                  </div>
                  <Link to="/checkout" className="btn-primary w-full">
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
