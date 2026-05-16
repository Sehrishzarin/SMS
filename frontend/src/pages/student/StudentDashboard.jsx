import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { 
  LogOut, 
  LayoutDashboard, 
  Award, 
  CreditCard, 
  Calendar, 
  Bell, 
  User as UserIcon,
  BookOpen
} from 'lucide-react';
import StudentSidebar from '../../components/student/StudentSidebar';

const StudentDashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      
      <StudentSidebar />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-0 bg-slate-50/50">
        
        {/* Desktop Header */}
        <header className="hidden md:flex h-20 items-center justify-end px-8 bg-white border-b border-slate-200 z-10">
          <div className="flex items-center gap-5">
            <button className="relative p-2 text-slate-400 hover:text-orange-500 transition-colors">
              <Bell size={22} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">{user?.name}</p>
                <p className="text-xs text-slate-500">{user?.profileId}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold border-2 border-orange-200">
                <UserIcon size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-6 md:p-10 text-white shadow-lg mb-8 relative overflow-hidden">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-20 w-40 h-40 bg-amber-300 opacity-20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold tracking-wider uppercase mb-4 shadow-sm border border-white/30">
                Student Portal
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-2 text-shadow-sm">
                Hello, {user?.name?.split(' ')[0]}! 👋
              </h1>
              <p className="text-orange-50 max-w-lg text-lg font-medium opacity-90">
                Welcome back to your academic hub. Keep up the great work!
              </p>
            </div>
          </div>

          {/* Info Cards */}
          <h2 className="text-xl font-bold text-slate-800 mb-4 px-1">Academic Status</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Award size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-1">Current Term</h3>
                <p className="text-sm text-slate-500 mb-3">Spring Semester 2026</p>
                <div className="inline-flex items-center text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-md border border-blue-100">
                  Enrolled
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <CreditCard size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-1">Fee Status</h3>
                <p className="text-sm text-slate-500 mb-3">All dues cleared for this month.</p>
                <div className="inline-flex items-center text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
                  Paid
                </div>
              </div>
            </div>
          </div>

          {/* Notice Board Placeholder */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800">Recent Notices</h2>
              <button className="text-sm font-bold text-orange-600 hover:text-orange-700">View All</button>
            </div>
            
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded uppercase">Phase 2</span>
                    <span className="text-xs text-slate-400 font-medium">Coming Soon</span>
                  </div>
                  <h4 className="font-bold text-slate-700 mb-1">Feature not available yet</h4>
                  <p className="text-sm text-slate-500">The announcements module will be implemented in the next phase of development.</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
