import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { 
  LogOut, 
  LayoutDashboard, 
  CalendarCheck, 
  GraduationCap, 
  AlertTriangle, 
  Bell, 
  BookOpen,
  CalendarDays,
  FileText
} from 'lucide-react';

const TeacherSidebar = () => {
  const { logout } = useContext(AuthContext);

  const activeClass = "flex items-center gap-3 px-3 py-2.5 bg-teal-800/40 text-teal-100 rounded-xl font-medium transition-colors border border-teal-700/50 shadow-sm";
  const inactiveClass = "flex items-center gap-3 px-3 py-2.5 hover:bg-teal-800/30 rounded-xl text-teal-300/70 transition-colors group";
  const disabledClass = "flex items-center gap-3 px-3 py-2.5 hover:bg-teal-800/30 rounded-xl text-teal-300/70 cursor-not-allowed transition-colors group opacity-70";

  return (
    <aside className="hidden md:flex w-64 bg-teal-900 text-teal-50 flex-col shadow-xl z-20 shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-teal-800 bg-teal-950">
        <BookOpen className="text-teal-400 mr-3" size={28} />
        <span className="text-xl font-bold text-white tracking-tight">EduManage</span>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="text-xs font-semibold text-teal-400/60 uppercase tracking-wider mb-3 px-2">Menu</div>
        <nav className="space-y-1.5">
          <NavLink 
            to="/teacher/dashboard" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
            end
          >
            <LayoutDashboard size={20} className={({ isActive }) => isActive ? "text-teal-400" : "group-hover:text-teal-300 transition-colors"} />
            Overview
          </NavLink>
          <NavLink 
            to="/teacher/schedule" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
          >
            <CalendarDays size={20} className={({ isActive }) => isActive ? "text-teal-400" : "group-hover:text-teal-300 transition-colors"} />
            My Timetable
          </NavLink>
          <NavLink 
            to="/teacher/exams" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
          >
            <FileText size={20} className={({ isActive }) => isActive ? "text-teal-400" : "group-hover:text-teal-300 transition-colors"} />
            Upcoming Exams
          </NavLink>
          
          <a href="#" className={disabledClass}>
            <CalendarCheck size={20} className="group-hover:text-teal-300 transition-colors" />
            Attendance
            <span className="ml-auto text-[10px] bg-teal-950 px-1.5 py-0.5 rounded border border-teal-800 text-teal-500">Soon</span>
          </a>
          <a href="#" className={disabledClass}>
            <GraduationCap size={20} className="group-hover:text-teal-300 transition-colors" />
            Grades
            <span className="ml-auto text-[10px] bg-teal-950 px-1.5 py-0.5 rounded border border-teal-800 text-teal-500">Soon</span>
          </a>
          <a href="#" className={disabledClass}>
            <AlertTriangle size={20} className="group-hover:text-teal-300 transition-colors" />
            Fines
            <span className="ml-auto text-[10px] bg-teal-950 px-1.5 py-0.5 rounded border border-teal-800 text-teal-500">Soon</span>
          </a>
          <a href="#" className={disabledClass}>
            <Bell size={20} className="group-hover:text-teal-300 transition-colors" />
            Notices
            <span className="ml-auto text-[10px] bg-teal-950 px-1.5 py-0.5 rounded border border-teal-800 text-teal-500">Soon</span>
          </a>
        </nav>
      </div>

      <div className="p-4 border-t border-teal-800 bg-teal-950/30">
        <button 
          onClick={logout} 
          className="w-full flex items-center justify-center gap-2 px-3 py-3 bg-teal-900 hover:bg-red-500/20 hover:text-red-300 border border-teal-800 hover:border-red-500/30 rounded-xl text-teal-300 transition-all duration-200 shadow-sm"
        >
          <LogOut size={18} />
          <span className="font-medium">Sign out</span>
        </button>
      </div>
    </aside>
  );
};

export default TeacherSidebar;
