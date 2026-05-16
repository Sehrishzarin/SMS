import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { 
  LogOut, 
  LayoutDashboard, 
  CalendarCheck, 
  GraduationCap, 
  CreditCard, 
  Bell, 
  School,
  CalendarDays,
  FileText
} from 'lucide-react';

const StudentSidebar = () => {
  const { logout } = useContext(AuthContext);

  const activeClass = "flex items-center gap-3 px-3 py-2.5 bg-sky-800/40 text-sky-100 rounded-xl font-medium transition-colors border border-sky-700/50 shadow-sm";
  const inactiveClass = "flex items-center gap-3 px-3 py-2.5 hover:bg-sky-800/30 rounded-xl text-sky-300/70 transition-colors group";
  const disabledClass = "flex items-center gap-3 px-3 py-2.5 hover:bg-sky-800/30 rounded-xl text-sky-300/70 cursor-not-allowed transition-colors group opacity-70";

  return (
    <aside className="hidden md:flex w-64 bg-sky-900 text-sky-50 flex-col shadow-xl z-20 shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-sky-800 bg-sky-950">
        <School className="text-sky-400 mr-3" size={28} />
        <span className="text-xl font-bold text-white tracking-tight">EduManage</span>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="text-xs font-semibold text-sky-400/60 uppercase tracking-wider mb-3 px-2">Menu</div>
        <nav className="space-y-1.5">
          <NavLink 
            to="/student/dashboard" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
            end
          >
            <LayoutDashboard size={20} className={({ isActive }) => isActive ? "text-sky-400" : "group-hover:text-sky-300 transition-colors"} />
            Overview
          </NavLink>
          <NavLink 
            to="/student/schedule" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
          >
            <CalendarDays size={20} className={({ isActive }) => isActive ? "text-sky-400" : "group-hover:text-sky-300 transition-colors"} />
            My Timetable
          </NavLink>
          <NavLink 
            to="/student/exams" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
          >
            <FileText size={20} className={({ isActive }) => isActive ? "text-sky-400" : "group-hover:text-sky-300 transition-colors"} />
            Exam Datesheet
          </NavLink>

          <a href="#" className={disabledClass}>
            <CalendarCheck size={20} className="group-hover:text-sky-300 transition-colors" />
            Attendance
            <span className="ml-auto text-[10px] bg-sky-950 px-1.5 py-0.5 rounded border border-sky-800 text-sky-500">Soon</span>
          </a>
          <a href="#" className={disabledClass}>
            <GraduationCap size={20} className="group-hover:text-sky-300 transition-colors" />
            Report Card
            <span className="ml-auto text-[10px] bg-sky-950 px-1.5 py-0.5 rounded border border-sky-800 text-sky-500">Soon</span>
          </a>
          <a href="#" className={disabledClass}>
            <CreditCard size={20} className="group-hover:text-sky-300 transition-colors" />
            Fees
            <span className="ml-auto text-[10px] bg-sky-950 px-1.5 py-0.5 rounded border border-sky-800 text-sky-500">Soon</span>
          </a>
          <a href="#" className={disabledClass}>
            <Bell size={20} className="group-hover:text-sky-300 transition-colors" />
            Notices
            <span className="ml-auto text-[10px] bg-sky-950 px-1.5 py-0.5 rounded border border-sky-800 text-sky-500">Soon</span>
          </a>
        </nav>
      </div>

      <div className="p-4 border-t border-sky-800 bg-sky-950/30">
        <button 
          onClick={logout} 
          className="w-full flex items-center justify-center gap-2 px-3 py-3 bg-sky-900 hover:bg-red-500/20 hover:text-red-300 border border-sky-800 hover:border-red-500/30 rounded-xl text-sky-300 transition-all duration-200 shadow-sm"
        >
          <LogOut size={18} />
          <span className="font-medium">Sign out</span>
        </button>
      </div>
    </aside>
  );
};

export default StudentSidebar;
