import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  return (
    <div className="cart-item bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-heading font-semibold text-base text-gray-900 truncate">{product.name}</h3>
        <p className="text-green-500 font-bold text-lg">₹{product.price}</p>
        <div className="flex items-center gap-3 mt-2">
          <button onClick={() => updateQuantity(product.id, quantity - 1)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors">
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-semibold text-base w-8 text-center">{quantity}</span>
          <button onClick={() => updateQuantity(product.id, quantity + 1)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex flex-col items-end gap-3">
        <button onClick={() => removeFromCart(product.id)} className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors">
          <Trash2 className="w-5 h-5" />
        </button>
        <span className="font-bold text-lg text-gray-900">₹{product.price * quantity}</span>
      </div>
    </div>
  );
};

export default CartItem;
