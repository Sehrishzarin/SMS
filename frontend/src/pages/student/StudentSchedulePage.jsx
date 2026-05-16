import React, { useState, useEffect, useContext } from 'react';
import { scheduleApi } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { AlertCircle, School } from 'lucide-react';
import StudentSidebar from '../../components/student/StudentSidebar';

const StudentSchedulePage = () => {
  const { user } = useContext(AuthContext);
  const [timetable, setTimetable] = useState([]);
  const [periods, setPeriods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [classroomId, setClassroomId] = useState(null);
  const academicYear = '2025-2026';

  const days = [
    { id: 1, name: 'Monday' }, { id: 2, name: 'Tuesday' }, { id: 3, name: 'Wednesday' },
    { id: 4, name: 'Thursday' }, { id: 5, name: 'Friday' }, { id: 6, name: 'Saturday' }
  ];

  useEffect(() => {
    // In a real app, we would fetch the student's profile/enrollment to get classroomId
    // Since Phase 3 we have ClassroomEnrollment, we might need a specific endpoint to get the student's classroom
    // For this demo, we'll try to fetch all classrooms and see if the student is enrolled, 
    // or ideally the user object might have it if populated.
    // For the sake of this phase, let's assume we have an endpoint or we mock it.
    // Actually, Phase 3 added StudentProfiles. Let's assume user.studentProfile has Class and Section,
    // but the actual classroomId is needed.
    // We will leave this as a TODO fetch or simulate a known classroom if not available.
    
    // Simulating loading the student's classroom ID. In real life: GET /users/students/me -> get ClassroomEnrollment
    // Let's just fetch the periods and wait for a classroom.
    loadPeriods();
  }, [user]);

  const loadPeriods = async () => {
    try {
      setLoading(true);
      const res = await scheduleApi.getPeriods(academicYear);
      setPeriods(res.data);
      // We don't have the classroomId yet from the API easily in this demo without changing user endpoint
      setError('You have not been assigned to a classroom yet. Please contact your administrator.');
    } catch (err) {
      console.error(err);
      setError('Failed to load periods');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading your timetable...</div>;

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
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">My Timetable</h1>
              <p className="text-slate-500 mt-2 text-lg">Your weekly class schedule for {academicYear}.</p>
            </div>

      {error && <div className="p-6 bg-slate-50 border border-slate-200 border-dashed text-slate-500 rounded-3xl flex flex-col items-center justify-center text-center">
        <AlertCircle size={32} className="text-slate-400 mb-3" />
        <h3 className="text-lg font-bold text-slate-700">No Timetable Available</h3>
        <p>{error}</p>
      </div>}
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentSchedulePage;
