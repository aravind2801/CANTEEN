import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Utensils, Home, Coffee, IceCream, Cookie, LogIn } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Foods', path: '/foods', icon: Utensils },
    { name: 'Snacks', path: '/snacks', icon: Cookie },
    { name: 'Drinks', path: '/drinks', icon: Coffee },
    { name: 'Desserts', path: '/desserts', icon: IceCream },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : ''}`}>
      <div className="navbar flex items-center justify-between h-[75px] px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
            <Utensils className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading font-bold text-xl text-gray-900">
            Smart Canteen
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="nav-links hidden md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`nav-link relative ${isActive(link.path) ? 'active' : ''}`}
            >
              <link.icon className="w-4 h-4" />
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            className="cart-link"
          >
            <ShoppingCart className="w-6 h-6 text-gray-700" />
            <span className="font-medium text-gray-700">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to="/login"
            className="hidden sm:flex login-btn items-center gap-2 font-medium text-sm bg-green-500 text-white hover:bg-green-600 transition-all duration-200"
          >
            <LogIn className="w-4 h-4" />
            Login
          </Link>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-80' : 'max-h-0'}`}>
        <div className="bg-white border-t px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                isActive(link.path)
                  ? 'bg-green-500 text-white'
                  : 'text-gray-600 hover:bg-green-50'
              }`}
            >
              <link.icon className="w-5 h-5" />
              {link.name}
            </Link>
          ))}
          <Link
            to="/login"
            className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium bg-green-500 text-white"
          >
            <LogIn className="w-5 h-5" />
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
