import { Link } from 'react-router-dom';
import { ArrowRight, Utensils, Cookie, Coffee, IceCream } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FoodCard from '../components/FoodCard';
import { products } from '../data/products';

const Home = () => {
  const popularItems = products.filter(p => p.popular);

  const categories = [
    { name: 'Foods', path: '/foods', icon: Utensils, color: '#ef4444', bg: '#fef2f2', desc: 'Biryani, Fried Rice & Meals' },
    { name: 'Snacks', path: '/snacks', icon: Cookie, color: '#f59e0b', bg: '#fffbeb', desc: 'Samosa, Puffs & Sandwich' },
    { name: 'Drinks', path: '/drinks', icon: Coffee, color: '#22c55e', bg: '#f0fdf4', desc: 'Tea, Coffee & Juices' },
    { name: 'Desserts', path: '/desserts', icon: IceCream, color: '#8b5cf6', bg: '#f5f3ff', desc: 'Ice Cream, Cake & Sweets' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[550px] flex items-center justify-center overflow-hidden pt-16">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1920&h=1080&fit=crop"
            alt="Canteen Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/90 to-green-600/85" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 container">
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            Welcome to Smart Canteen
          </h1>
          <p className="text-xl text-white/90">
            Fresh food delivered instantly to your table
          </p>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-16 fill-gray-50">
            <path d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z" />
          </svg>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-gray-900 mb-10 text-center">
            Browse Categories
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, index) => (
              <Link
                key={cat.name}
                to={cat.path}
                className="category-card group bg-white rounded-2xl p-6 md:p-8 text-center shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                style={{animationDelay: index * 0.05 + 's'}}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: cat.bg }}
                >
                  <cat.icon className="w-8 h-8" style={{ color: cat.color }} />
                </div>
                <h3 className="font-heading font-semibold text-lg md:text-xl text-gray-900 mb-2">
                  {cat.name}
                </h3>
                <p className="description text-sm text-gray-500">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Items */}
      <section className="section bg-white">
        <div className="container">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-gray-900">
              Popular Items
            </h2>
            <Link
              to="/foods"
              className="flex items-center gap-2 text-green-500 font-medium text-sm hover:gap-3 transition-all"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularItems.map((product, index) => (
              <FoodCard key={product.id} product={product} className="animate-fade-in-up" style={{animationDelay: index * 0.1 + 's'}} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-8 bg-white rounded-2xl shadow-md">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">
                Fast Delivery
              </h3>
              <p className="text-gray-500 text-sm">
                Quick service to your table within minutes
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-md">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <span className="text-3xl">⭐</span>
              </div>
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">
                Best Quality
              </h3>
              <p className="text-gray-500 text-sm">
                Fresh ingredients for delicious meals every day
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">
                Affordable Prices
              </h3>
              <p className="text-gray-500 text-sm">
                Great food at student-friendly prices
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
