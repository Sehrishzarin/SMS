import React, { useState, useEffect, useContext } from 'react';
import { scheduleApi } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { AlertCircle, BookOpen } from 'lucide-react';
import TeacherSidebar from '../../components/teacher/TeacherSidebar';

const TeacherSchedulePage = () => {
  const { user } = useContext(AuthContext);
  const [timetable, setTimetable] = useState([]);
  const [periods, setPeriods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const academicYear = '2025-2026';

  const days = [
    { id: 1, name: 'Monday' }, { id: 2, name: 'Tuesday' }, { id: 3, name: 'Wednesday' },
    { id: 4, name: 'Thursday' }, { id: 5, name: 'Friday' }, { id: 6, name: 'Saturday' }
  ];

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [periodsRes, timetableRes] = await Promise.all([
        scheduleApi.getPeriods(academicYear),
        scheduleApi.getTeacherTimetable(user.id, academicYear)
      ]);
      setPeriods(periodsRes.data);
      setTimetable(timetableRes.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load your timetable');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading your timetable...</div>;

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
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">My Timetable</h1>
              <p className="text-slate-500 mt-2 text-lg">Your weekly class schedule for {academicYear}.</p>
            </div>

            {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2"><AlertCircle size={16}/>{error}</div>}

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 text-xs font-black text-slate-400 uppercase tracking-widest border-r border-slate-200 w-32">Period</th>
                {days.map(d => (
                  <th key={d.id} className="p-4 text-xs font-black text-slate-400 uppercase tracking-widest text-center border-r border-slate-200 min-w-[150px]">{d.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {periods.map(period => (
                <tr key={period.id} className="border-b border-slate-100 last:border-0">
                  <td className="p-4 border-r border-slate-100 bg-slate-50/50">
                    <div className="font-bold text-slate-800 text-sm">{period.name}</div>
                    <div className="text-[10px] font-medium text-slate-500 mt-1">{period.startTime.slice(0,5)} - {period.endTime.slice(0,5)}</div>
                    {period.isBreak && <span className="mt-2 inline-block px-2 py-0.5 bg-amber-100 text-amber-700 text-[9px] font-black uppercase rounded-md tracking-wider">Break</span>}
                  </td>
                  {days.map(day => {
                    const slot = timetable.find(t => t.periodSlotId === period.id && t.dayOfWeek === day.id);
                    return (
                      <td key={`${period.id}-${day.id}`} className="p-2 border-r border-slate-100 text-center">
                        {period.isBreak ? (
                          <div className="h-full w-full rounded-lg bg-slate-50/50 flex items-center justify-center">
                             <div className="w-8 h-1 rounded-full bg-slate-200"></div>
                          </div>
                        ) : slot ? (
                          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 h-full flex flex-col justify-center items-center">
                            <div className="font-bold text-indigo-900 text-sm">{slot.subject.name}</div>
                            <div className="text-xs font-medium text-indigo-600/80 mt-1">{slot.classroom.grade} - {slot.classroom.section}</div>
                          </div>
                        ) : (
                          <div className="w-full h-full min-h-[60px] rounded-xl bg-slate-50/30"></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherSchedulePage;
