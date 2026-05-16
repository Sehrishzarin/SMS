import React, { useState, useEffect, useContext } from 'react';
import { scheduleApi } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { AlertCircle, Calendar, BookOpen } from 'lucide-react';
import TeacherSidebar from '../../components/teacher/TeacherSidebar';

const TeacherExamsPage = () => {
  const { user } = useContext(AuthContext);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const academicYear = '2025-2026';

  useEffect(() => {
    loadExams();
  }, [user]);

  const loadExams = async () => {
    try {
      setLoading(true);
      const res = await scheduleApi.getExams({ teacherId: user.id, academicYear });
      setExams(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load upcoming exams');
    } finally {
      setLoading(false);
    }
  };

  const getExamColor = (type) => {
    switch(type) {
      case 'Mid-Term': return 'bg-amber-100 text-amber-700';
      case 'Final': return 'bg-red-100 text-red-700';
      case 'Unit Test': return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading upcoming exams...</div>;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <TeacherSidebar />
      <main className="flex-1 flex flex-col relative min-h-0">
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
            </div>
            <div className="w-10 h-10 rounded-full bg-teal-100 border-2 border-teal-200 flex items-center justify-center text-teal-700 font-bold shadow-sm">
              {user?.name?.charAt(0) || 'T'}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50/50">
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">Upcoming Exams</h1>
              <p className="text-slate-500 mt-2 text-lg">Exams scheduled for your assigned classes in {academicYear}.</p>
            </div>

            {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2"><AlertCircle size={16}/>{error}</div>}

            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Subject</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Classroom</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Type</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Room</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {exams.length > 0 ? exams.map(exam => (
              <tr key={exam.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-800">{new Date(exam.examDate).toLocaleDateString()}</div>
                  <div className="text-xs font-medium text-slate-500">{exam.startTime.slice(0,5)} - {exam.endTime.slice(0,5)}</div>
                </td>
                <td className="px-6 py-4 font-bold text-slate-800">{exam.subject.name}</td>
                <td className="px-6 py-4 text-slate-600">{exam.classroom.grade} - {exam.classroom.section}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getExamColor(exam.examType)}`}>
                    {exam.examType}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-slate-600">{exam.roomNumber || '-'}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" className="p-12 text-center text-slate-500">
                  <Calendar className="mx-auto text-slate-300 mb-3" size={32} />
                  No upcoming exams scheduled for your classes.
                </td>
              </tr>
            )}
          </tbody>
        </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherExamsPage;
