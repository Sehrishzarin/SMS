import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { 
  CalendarCheck, 
  GraduationCap, 
  AlertTriangle, 
  BookOpen
} from 'lucide-react';
import TeacherSidebar from '../../components/teacher/TeacherSidebar';

const TeacherDashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <TeacherSidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative min-h-0">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 md:px-8 bg-white border-b border-slate-200 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <BookOpen className="text-teal-600" size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800">Teacher Portal</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-bold text-slate-700">{user?.name}</span>
              <span className="text-xs text-teal-600 font-mono bg-teal-50 px-2 rounded-full border border-teal-100">{user?.profileId}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-teal-100 border-2 border-teal-200 flex items-center justify-center text-teal-700 font-bold shadow-sm">
              {user?.name?.charAt(0) || 'T'}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50/50">
          
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
            <p className="text-slate-500 mt-1">Manage your classes, students, and academic responsibilities.</p>
          </div>

          {/* Teacher Profile Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8 relative">
            <div className="absolute top-0 left-0 w-1 bg-teal-500 h-full"></div>
            <div className="p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg ring-4 ring-teal-50">
                {user?.name?.charAt(0) || 'T'}
              </div>
              <div className="text-center sm:text-left flex-1">
                <h3 className="text-2xl font-bold text-slate-800 mb-1">{user?.name}</h3>
                <p className="text-teal-600 font-medium mb-3">Senior Faculty Member</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200">
                    ID: {user?.profileId}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active Status
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions (Phase 2 Placeholders) */}
          <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: CalendarCheck, label: 'Mark Attendance', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: GraduationCap, label: 'Upload Grades', color: 'text-purple-500', bg: 'bg-purple-50' },
              { icon: AlertTriangle, label: 'Issue Fine', color: 'text-amber-500', bg: 'bg-amber-50' },
              { icon: BookOpen, label: 'Course Materials', color: 'text-teal-500', bg: 'bg-teal-50' }
            ].map((action, i) => (
              <button key={i} className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-slate-200 hover:border-teal-300 hover:shadow-md transition-all group opacity-70 cursor-not-allowed relative overflow-hidden">
                <div className={`p-4 rounded-full ${action.bg} ${action.color} mb-3 group-hover:scale-110 transition-transform`}>
                  <action.icon size={24} />
                </div>
                <span className="text-sm font-semibold text-slate-700">{action.label}</span>
                <div className="absolute inset-0 bg-slate-50/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[1px]">
                  <span className="bg-slate-800 text-white text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-bold">Phase 2</span>
                </div>
              </button>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;
