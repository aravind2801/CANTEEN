import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Briefcase, Mail, Lock, Eye, EyeOff, UtensilsCrossed } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('users')) {
      const defaultUsers = [
        { email: 'student@gmail.com', password: 'student123', type: 'student' },
        { email: 'worker@gmail.com', password: 'worker123', type: 'worker' },
      ];
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (!formData.email.endsWith('@gmail.com')) {
      setError('Please enter a valid Gmail address');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const registeredUser = users.find(u => u.email === formData.email && u.type === userType);

      if (!registeredUser) {
        setError('Gmail not registered');
        setLoading(false);
        return;
      }

      if (registeredUser.password !== formData.password) {
        setError('Incorrect password');
        setLoading(false);
        return;
      }

      localStorage.setItem('userType', userType);
      localStorage.setItem('userEmail', formData.email);
      setLoading(false);
      navigate('/');
    }, 500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 bg-[#0f0f0f]">
      <style>{`
        .input-wrapper {
          position: relative;
        }

        .input-wrapper input {
          padding-left: 72px !important;
          padding-right: 52px !important;
          height: 58px;
        }

        .input-wrapper .left-icon {
          position: absolute;
          left: 24px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
        }
      `}</style>
      <div className="absolute top-32 left-32 w-80 h-80 bg-green-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 right-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
      
      <div className="relative bg-[#1a1a1a] rounded-[24px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden flex w-[1100px] h-[650px] border border-[#2a2a2a]">
        <div className="w-[55%] relative h-full hidden lg:block rounded-l-[24px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&q=85" 
            alt="Premium Food Combo" 
            className="absolute inset-0 w-full h-full object-cover brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 from-black/45 to-black/15"></div>
          
          <div className="absolute top-8 left-8 flex items-center gap-3">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
            <span className="text-white font-bold text-xl">Smart Canteen</span>
          </div>

          <div className="absolute bottom-7 left-8 right-0 text-left flex flex-col items-start pr-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight pl-8">
              Welcome Back!
            </h2>
            <p className="text-white/90 text-lg md:text-xl max-w-md leading-relaxed pl-8">
              Login to Smart Canteen and order your favorite food easily.
            </p>
          </div>
        </div>

        <div className="w-[45%] lg:w-[45%] flex flex-col justify-center items-center p-12">
          <div className="w-full max-w-[380px] bg-[#1e1e1e] rounded-[18px] p-8 shadow-lg">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Login
            </h1>
            <p className="text-gray-400 mb-8 text-sm">
              Enter your credentials to access your account
            </p>

            <div className="flex gap-3 mb-8 p-1 bg-[#2a2a2a] rounded-xl">
              <button
                onClick={() => setUserType('student')}
                className={`flex-1 h-11 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                  userType === 'student'
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                    : 'bg-transparent text-gray-400 hover:text-white hover:bg-[#333]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Student
              </button>
              <button
                onClick={() => setUserType('worker')}
                className={`flex-1 h-11 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                  userType === 'worker'
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                    : 'bg-transparent text-gray-400 hover:text-white hover:bg-[#333]'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Worker
              </button>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm text-center mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <div className="input-wrapper relative">
                  <Mail className="left-icon absolute w-5 h-5 text-gray-500" />
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all h-[58px] pl-[72px] pr-[52px] text-[18px]"
                    placeholder={userType === 'student' ? 'student@college.com' : 'worker@company.com'}
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <div className="input-wrapper relative">
                  <Lock className="left-icon absolute w-5 h-5 text-gray-500" />
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-white border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all h-[58px] pl-[72px] pr-[52px] text-[18px]"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-[18px] top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end mt-[10px] mb-6 pr-2">
                <button
                  type="button"
                  className="text-sm text-green-400 hover:text-green-300 transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold text-base hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg shadow-green-500/25 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="text-center mt-4">
              <span className="text-gray-400">Don't have an account? </span>
              <span onClick={() => navigate('/register')} className="text-green-400 font-medium cursor-pointer hover:text-green-300 transition-colors">
                Register
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
