import { CheckCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderSuccess = ({ orderId, total, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-3xl p-8 max-w-md w-full text-center animate-scale-in shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>

        <h2 className="font-heading font-bold text-2xl text-[#1A1A1A] mb-2">
          Order Placed Successfully!
        </h2>
        <p className="text-[#666] mb-6">
          Your order has been placed and will be prepared soon.
        </p>

        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-[#666]">Order ID</span>
            <span className="font-semibold text-[#1A1A1A]">#{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#666]">Total Amount</span>
            <span className="font-bold text-[#FF4D4D]">₹{total}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            to="/orders"
            className="flex-1 px-6 py-3 bg-[#FF4D4D] text-white rounded-xl font-medium hover:bg-[#E53935] transition-colors"
          >
            View Orders
          </Link>
          <Link
            to="/"
            className="flex-1 px-6 py-3 bg-gray-100 text-[#1A1A1A] rounded-xl font-medium hover:bg-gray-200 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
