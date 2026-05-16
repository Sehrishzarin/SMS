import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Wallet, 
  Bell 
} from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header Background Pattern */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-indigo-600 z-0">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:20px_20px]"></div>
        </div>

        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 z-10 text-white border-b border-white/10 bg-indigo-600/50 backdrop-blur-sm">
          <h1 className="text-xl font-medium tracking-tight">Overview</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-indigo-600"></span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 z-10">
          {/* Welcome Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8 backdrop-blur-xl bg-white/90">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">
                Good morning, {user?.name?.split(' ')[0] || 'Admin'} 👋
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed">
                Welcome to your EduManage Control Center. Here is what's happening at your institution today.
              </p>
            </div>
          </div>

          {/* Stats Grid - Phase 1 Placeholders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Total Students</p>
                  <p className="text-2xl font-bold text-slate-800">1,248</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <BookOpen size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Active Courses</p>
                  <p className="text-2xl font-bold text-slate-800">84</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
                  <Wallet size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Fees Collected</p>
                  <p className="text-2xl font-bold text-slate-800">₨ 4.2M</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-lg font-semibold text-slate-800">Recent Activity</h3>
            </div>
            <div className="p-6 flex flex-col items-center justify-center text-center py-16 text-slate-400">
              <div className="bg-slate-100 p-4 rounded-full mb-4">
                <LayoutDashboard size={32} className="text-slate-300" />
              </div>
              <p className="font-medium">Activity feed will be available in Phase 2</p>
              <p className="text-sm mt-1 max-w-sm">Stay tuned for detailed logs of user enrollments, course updates, and financial transactions.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
