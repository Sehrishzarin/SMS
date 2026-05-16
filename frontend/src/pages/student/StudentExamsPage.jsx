import React, { useState, useEffect, useContext } from 'react';
import { scheduleApi } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { AlertCircle, Calendar, School } from 'lucide-react';
import StudentSidebar from '../../components/student/StudentSidebar';

const StudentExamsPage = () => {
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
      // Assuming user profile has a grade. Hardcoding "Grade 9" as a fallback for demo
      const grade = user.studentProfile?.grade || 'Grade 9'; 
      const res = await scheduleApi.getDatesheet(grade, academicYear);
      setExams(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load your datesheet');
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

  const isUpcoming = (dateStr) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    const examDate = new Date(dateStr);
    return examDate >= today;
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading your datesheet...</div>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      <StudentSidebar />
      <main className="flex-1 flex flex-col min-h-0 bg-slate-50/50">
        <header className="h-16 flex items-center justify-between px-6 md:px-8 bg-white border-b border-slate-200 z-10 shadow-sm md:hidden">
          <div className="flex items-center gap-4">
            <School className="text-sky-600" size={24} />
            <h1 className="text-xl font-bold text-slate-800">Student Portal</h1>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">Exam Datesheet</h1>
              <p className="text-slate-500 mt-2 text-lg">Upcoming exams for {academicYear}.</p>
            </div>

            {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2"><AlertCircle size={16}/>{error}</div>}

            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Subject</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Type</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Room</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Marks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {exams.length > 0 ? exams.map(exam => {
              const highlight = isUpcoming(exam.examDate) && (new Date(exam.examDate).getTime() - new Date().getTime() < 86400000 * 2);
              return (
              <tr key={exam.id} className={`transition-colors ${highlight ? 'bg-indigo-50/50' : 'hover:bg-slate-50'}`}>
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-800 flex items-center gap-2">
                    {new Date(exam.examDate).toLocaleDateString()}
                    {highlight && <span className="w-2 h-2 rounded-full bg-indigo-500"></span>}
                  </div>
                  <div className="text-xs font-medium text-slate-500">{exam.startTime.slice(0,5)} - {exam.endTime.slice(0,5)}</div>
                </td>
                <td className="px-6 py-4 font-bold text-slate-800">{exam.subject.name}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getExamColor(exam.examType)}`}>
                    {exam.examType}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-slate-600">{exam.roomNumber || '-'}</td>
                <td className="px-6 py-4 font-bold text-slate-600">{exam.totalMarks}</td>
              </tr>
            )}) : (
              <tr>
                <td colSpan="5" className="p-12 text-center text-slate-500">
                  <Calendar className="mx-auto text-slate-300 mb-3" size={32} />
                  No upcoming exams on your datesheet.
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

export default StudentExamsPage;
