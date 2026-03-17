import { Search } from 'lucide-react';

const SearchBar = ({ value, onChange, placeholder = "Search for your favorite food..." }) => {
  return (
    <div className="relative w-full max-w-xl mx-auto">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-6 py-4 pl-14 bg-white rounded-2xl shadow-lg text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:ring-2 focus:ring-[#FF4D4D]/50 transition-all"
      />
      <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999]" />
    </div>
  );
};

export default SearchBar;
