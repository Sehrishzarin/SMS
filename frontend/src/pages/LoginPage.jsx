import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogIn, User, Lock, GraduationCap, ShieldCheck, CheckCircle2 } from 'lucide-react';

const LoginPage = () => {
  const [cnic, setCnic] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const cleanCnic = cnic.replace(/\s+/g, '');
      const user = await login(cleanCnic, password);
      setTimeout(() => {
        if (user.role === 'Admin') navigate('/admin/dashboard');
        else if (user.role === 'Teacher') navigate('/teacher/dashboard');
        else if (user.role === 'Student') navigate('/student/dashboard');
      }, 500); // Small delay for UX animation
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please check your CNIC and password.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Column: Visual/Brand */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-900 via-blue-800 to-indigo-900 p-12 text-white relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-400 blur-3xl mix-blend-screen"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-indigo-500 blur-3xl mix-blend-screen opacity-50"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-purple-400 blur-3xl mix-blend-screen"></div>
        </div>

        <div className="relative z-10 flex flex-col justify-between h-full w-full max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 shadow-xl">
              <GraduationCap size={40} className="text-blue-200" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">EduManage</h1>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-5xl font-extrabold leading-tight tracking-tight">
              A smarter way to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">
                manage your school
              </span>
            </h2>
            <p className="text-lg text-blue-100/80 leading-relaxed font-medium max-w-md">
              Streamline administration, empower teachers, and engage students with our unified hybrid-cloud platform.
            </p>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-blue-100">
                <CheckCircle2 className="text-cyan-400" size={20} />
                <span>Role-based secure access</span>
              </div>
              <div className="flex items-center gap-3 text-blue-100">
                <CheckCircle2 className="text-cyan-400" size={20} />
                <span>Real-time cloud synchronization</span>
              </div>
              <div className="flex items-center gap-3 text-blue-100">
                <CheckCircle2 className="text-cyan-400" size={20} />
                <span>Comprehensive academic tracking</span>
              </div>
            </div>
          </div>
          
          <div className="text-sm text-blue-200/60 font-medium">
            &copy; 2026 EduManage Inc. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Column: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative">
        <div className="w-full max-w-md space-y-8 relative z-10">
          <div className="text-center lg:text-left">
            <div className="flex justify-center lg:hidden mb-6">
              <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-200">
                <GraduationCap size={40} className="text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome back
            </h2>
            <p className="mt-2 text-sm text-slate-500 font-medium">
              Please sign in to your account
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50/80 backdrop-blur-sm border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-center gap-3 text-sm animate-in fade-in slide-in-from-top-2 duration-300">
                <ShieldCheck className="shrink-0" size={18} />
                <span className="font-medium">{error}</span>
              </div>
            )}

            <div className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="cnic" className="block text-sm font-semibold text-slate-700">
                  CNIC Number
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <User size={18} />
                  </div>
                  <input
                    id="cnic"
                    name="cnic"
                    type="text"
                    required
                    value={cnic}
                    onChange={(e) => setCnic(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 shadow-sm bg-white"
                    placeholder="e.g. 42101-1234567-1"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <Lock size={18} />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 shadow-sm bg-white"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    Sign in
                    <LogIn size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
                
                {/* Button shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"></div>
              </button>
            </div>
            
            {/* Helpful Credentials info for this phase */}
            <div className="mt-8 p-4 bg-slate-100 rounded-xl border border-slate-200 text-xs text-slate-600 font-mono">
              <p className="font-bold text-slate-800 mb-2 border-b border-slate-200 pb-1">Phase 1 Test Credentials:</p>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div>Admin: <br/><span className="text-indigo-600 font-semibold text-xs whitespace-nowrap">42101-1234567-1 / Admin@123</span></div>
                <div>Teacher: <br/><span className="text-green-600 font-semibold text-xs whitespace-nowrap">42201-9876543-2 / TCH-00001</span></div>
                <div className="col-span-2">Student: <span className="text-orange-600 font-semibold text-xs">35202-1122334-5 / STU-00001</span></div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
