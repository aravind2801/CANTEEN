import { useState } from 'react';
import { Star, Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const FoodCard = ({ product, className = '', style = {} }) => {
  const { addToCart, cart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const isInCart = cart.some(item => item.product.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className={`food-card group overflow-hidden transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full ${className}`} style={style}>
      {/* Image Container */}
      <div className="food-card-image-wrapper relative h-56 overflow-hidden flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        {product.popular && (
          <span className="absolute top-4 left-4 bg-amber-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
            Popular
          </span>
        )}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1 shadow-md">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span className="text-xs font-bold text-gray-700">{product.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="food-card-content p-1 flex flex-col flex-grow">
        <h3 className="food-card-title font-heading font-semibold text-lg text-gray-900 truncate">
          {product.name}
        </h3>
        <p className="food-card-description text-sm text-gray-500 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
          <span className="text-2xl font-bold text-green-500">
            ₹{product.price}
          </span>
          <button
            onClick={handleAddToCart}
            className={`add-btn ${
              isAdded || isInCart
                ? 'bg-green-500 text-white'
                : 'bg-green-500 text-white hover:bg-green-600 hover:shadow-lg hover:scale-105'
            }`}
          >
            {isAdded || isInCart ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
