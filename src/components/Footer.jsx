import { Utensils, Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-14 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl">Smart Canteen</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">Your favorite food, just a click away. Fresh, delicious, and delivered straight to your table.</p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"><span className="text-lg">fb</span></a>
              <a href="#" className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"><span className="text-lg">ig</span></a>
              <a href="#" className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"><span className="text-lg">tw</span></a>
            </div>
          </div>
          <div><h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3><ul className="space-y-2"><li><a href="/" className="text-gray-400 hover:text-green-400 transition-colors">Home</a></li><li><a href="/foods" className="text-gray-400 hover:text-green-400 transition-colors">Foods</a></li><li><a href="/snacks" className="text-gray-400 hover:text-green-400 transition-colors">Snacks</a></li><li><a href="/drinks" className="text-gray-400 hover:text-green-400 transition-colors">Drinks</a></li><li><a href="/desserts" className="text-gray-400 hover:text-green-400 transition-colors">Desserts</a></li></ul></div>
          <div><h3 className="font-heading font-semibold text-lg mb-4">Contact Us</h3><ul className="space-y-3"><li className="flex items-center gap-3 text-gray-400"><MapPin className="w-4 h-4 text-green-500" /><span>College Campus, Building A</span></li><li className="flex items-center gap-3 text-gray-400"><Phone className="w-4 h-4 text-green-500" /><span>+91 98765 43210</span></li><li className="flex items-center gap-3 text-gray-400"><Mail className="w-4 h-4 text-green-500" /><span>info@smartcanteen.com</span></li><li className="flex items-center gap-3 text-gray-400"><Clock className="w-4 h-4 text-green-500" /><span>8:00 AM - 8:00 PM</span></li></ul></div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center"><p className="text-gray-400">© 2024 Smart Canteen. All rights reserved.</p></div>
      </div>
    </footer>
  );
};

export default Footer;
