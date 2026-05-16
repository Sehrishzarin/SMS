import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { 
  LogOut, 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Wallet, 
  Bell, 
  RefreshCw,
  GraduationCap,
  Calendar
} from 'lucide-react';

const AdminSidebar = () => {
  const { user, logout } = useContext(AuthContext);

  const activeClass = "flex items-center gap-3 px-3 py-2.5 bg-indigo-600/10 text-indigo-400 rounded-lg font-medium transition-colors border border-indigo-500/20 shadow-sm";
  const inactiveClass = "flex items-center gap-3 px-3 py-2.5 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors group opacity-80";
  const disabledClass = "flex items-center gap-3 px-3 py-2.5 hover:bg-slate-800 rounded-lg text-slate-400 cursor-not-allowed transition-colors group opacity-60";

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-2xl z-20">
      <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950">
        <GraduationCap className="text-indigo-500 mr-3" size={28} />
        <span className="text-xl font-bold text-white tracking-tight">EduManage</span>
      </div>
      
      <div className="p-4">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Main Menu</div>
        <nav className="space-y-1">
          <NavLink 
            to="/admin/dashboard" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
          >
            <LayoutDashboard size={20} className="group-hover:text-slate-300 transition-colors" />
            Dashboard
          </NavLink>
          <NavLink 
            to="/admin/users" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
          >
            <Users size={20} className="group-hover:text-slate-300 transition-colors" />
            Users
          </NavLink>
          <NavLink 
            to="/admin/courses" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
          >
            <BookOpen size={20} className="group-hover:text-slate-300 transition-colors" />
            Courses
          </NavLink>
          <NavLink 
            to="/admin/schedule" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
          >
            <Calendar size={20} className="group-hover:text-slate-300 transition-colors" />
            Schedule
          </NavLink>
          <a href="#" className={disabledClass}>
            <Wallet size={20} className="group-hover:text-slate-300 transition-colors" />
            Finances <span className="ml-auto text-[10px] bg-slate-800 px-1.5 py-0.5 rounded-md text-slate-500">Phase 2</span>
          </a>
        </nav>

        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-8 mb-2 px-2">System</div>
        <nav className="space-y-1">
          <a href="#" className={disabledClass}>
            <Bell size={20} className="group-hover:text-slate-300 transition-colors" />
            Announcements <span className="ml-auto text-[10px] bg-slate-800 px-1.5 py-0.5 rounded-md text-slate-500">Phase 2</span>
          </a>
          <a href="#" className={disabledClass}>
            <RefreshCw size={20} className="group-hover:text-slate-300 transition-colors" />
            Sync Engine <span className="ml-auto text-[10px] bg-slate-800 px-1.5 py-0.5 rounded-md text-slate-500">Phase 2</span>
          </a>
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-indigo-400 truncate">Administrator</p>
          </div>
        </div>
        <button 
          onClick={logout} 
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-slate-800 hover:bg-red-500/10 hover:text-red-400 rounded-lg text-slate-400 transition-all duration-200"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
