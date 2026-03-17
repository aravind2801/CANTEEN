import { useState } from 'react';
import { Search } from 'lucide-react';
import { products } from '../data/products';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FoodCard from '../components/FoodCard';

const Snacks = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const snacks = products.filter(p => p.category === 'snacks');
  const filteredSnacks = searchTerm ? snacks.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())) : snacks;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="page-content">
        <div className="container">
          <div className="text-center mb-10">
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-2">Snacks</h1>
            <p className="text-gray-500">Crispy samosas, puffs and more</p>
          </div>
          <div className="search-container max-w-md mx-auto mb-10">
            <Search className="search-icon w-5 h-5 text-gray-400" />
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search snacks..." className="search-input" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredSnacks.map((product) => (<FoodCard key={product.id} product={product} />))}
          </div>
          {filteredSnacks.length === 0 && <p className="text-center text-gray-500 py-12">No snacks found</p>}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Snacks;
