import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Briefcase, Mail, Lock, Eye, EyeOff, User, UtensilsCrossed } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [emailError, setEmailError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('users')) {
      const defaultUsers = [
        { email: 'student@gmail.com', password: 'student123', type: 'student', name: 'Student User' },
        { email: 'worker@gmail.com', password: 'worker123', type: 'worker', name: 'Worker User' },
      ];
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmailError('');
    setSuccessMessage('');
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailRegex.test(formData.email)) {
      setEmailError('Please enter a valid Gmail address');
      return;
    }

    if (!formData.name || !formData.password) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      const existingUser = users.find(u => u.email === formData.email && u.type === userType);
      if (existingUser) {
        setEmailError('Gmail already registered');
        setLoading(false);
        return;
      }

      const newUser = {
        email: formData.email,
        password: formData.password,
        type: userType,
        name: formData.name
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      setSuccessMessage('Registration successful');
      setLoading(false);
      
      setTimeout(() => navigate('/login'), 2000);
    }, 500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-green-50 via-white to-orange-50">
      <div className="absolute top-20 left-20 w-72 h-72 bg-green-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-100/20 rounded-full blur-3xl"></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden flex max-w-[1100px] w-full max-h-[650px]">
        <div className="w-[55%] relative h-full hidden lg:block">
          <img 
            src="https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80" 
            alt="Canteen" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 text-left flex flex-col items-start p-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-6">
              <UtensilsCrossed className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-3">Join Smart Canteen</h2>
            <p className="text-white/90 text-lg max-w-md">
              Create your account and start ordering easily.
            </p>
          </div>
        </div>

        <div className="w-[45%] lg:w-[45%] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col justify-center items-center p-8 lg:p-12 overflow-y-auto">
          <div className="w-full max-w-[420px]">
            <h1 className="text-3xl font-bold text-white mb-3">
              Create Account
            </h1>
            <p className="text-gray-400 mb-6">
              Join Smart Canteen today
            </p>

            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setUserType('student')}
                className={`flex-1 h-12 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                  userType === 'student'
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                    : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50 border border-gray-700'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Student
              </button>
              <button
                onClick={() => setUserType('worker')}
                className={`flex-1 h-12 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                  userType === 'worker'
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                    : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50 border border-gray-700'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Worker
              </button>
            </div>

            {successMessage && (
              <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl text-sm text-center mb-5">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all h-14 pl-12 pr-14"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      setEmailError('');
                    }}
                    className="w-full bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all h-14 pl-12 pr-14"
                    placeholder="Enter your email"
                  />
                </div>
                {emailError && (
                  <p className="text-red-400 text-sm mt-2">{emailError}</p>
                )}
              </div>
              
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all h-14 pl-12 pr-14"
                    placeholder="Enter a password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg shadow-green-500/30 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </form>

            <div className="text-center mt-4">
              <span className="text-gray-400">Already have an account? </span>
              <span onClick={() => navigate('/login')} className="text-green-400 font-medium cursor-pointer hover:text-green-300 transition-colors">
                Login
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
