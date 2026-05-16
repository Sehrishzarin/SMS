import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, AlertCircle, Calendar } from 'lucide-react';
import { scheduleApi, classroomsApi, subjectsApi } from '../../../services/api';

const ExamsTab = ({ academicYear }) => {
  const [exams, setExams] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters
  const [filterClassroomId, setFilterClassroomId] = useState('');
  
  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    classroomId: '', subjectId: '', examType: 'Mid-Term',
    examDate: '', startTime: '', endTime: '',
    roomNumber: '', totalMarks: 100, instructions: ''
  });

  useEffect(() => {
    loadInitialData();
  }, [academicYear]);

  useEffect(() => {
    loadExams();
  }, [filterClassroomId, academicYear]);

  useEffect(() => {
    if (formData.classroomId) {
      const selectedClassroom = classrooms.find(c => (c.id || c.classroomId) === formData.classroomId);
      if (selectedClassroom) {
        subjectsApi.getSubjects(selectedClassroom.grade).then(res => setSubjects(res.data)).catch(console.error);
      }
    }
  }, [formData.classroomId, classrooms]);

  const loadInitialData = async () => {
    try {
      const [classroomsRes] = await Promise.all([
        classroomsApi.getClassrooms()
      ]);
      setClassrooms(classroomsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadExams = async () => {
    try {
      setLoading(true);
      const res = await scheduleApi.getExams({ classroomId: filterClassroomId, academicYear });
      setExams(res.data);
    } catch (err) {
      setError('Failed to load exams');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await scheduleApi.createExam({ ...formData, academicYear });
      setIsModalOpen(false);
      loadExams();
    } catch (err) {
      setError(err.response?.data?.details || 'Failed to schedule exam');
    }
  };

  const cancelExam = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this exam?')) return;
    try {
      await scheduleApi.cancelExam(id);
      loadExams();
    } catch (err) {
      setError('Failed to cancel exam');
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <select value={filterClassroomId} onChange={e => setFilterClassroomId(e.target.value)} className="px-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700">
          <option value="">All Classrooms</option>
          {classrooms.map(c => (
            <option key={c.id || c.classroomId} value={c.id || c.classroomId}>{c.grade} - {c.section}</option>
          ))}
        </select>
        <button onClick={() => {
            setFormData({ classroomId: '', subjectId: '', examType: 'Mid-Term', examDate: '', startTime: '09:00', endTime: '11:00', roomNumber: '', totalMarks: 100, instructions: '' });
            setIsModalOpen(true);
          }} className="px-5 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 flex items-center gap-2 transition-colors shadow-sm">
          <Plus size={18} /> Schedule Exam
        </button>
      </div>

      {loading ? (
        <div className="p-8 text-center text-slate-500">Loading exams...</div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Subject</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Classroom</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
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
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => cancelExam(exam.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="p-12 text-center text-slate-500">
                    <Calendar className="mx-auto text-slate-300 mb-3" size={32} />
                    No upcoming exams scheduled.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-xl font-black text-slate-800 tracking-tight">Schedule Exam</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><Plus size={24} className="rotate-45" /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6">
              {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl flex items-start gap-3 text-sm font-medium"><AlertCircle size={18} className="shrink-0 mt-0.5"/><div>{error}</div></div>}
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Classroom *</label>
                  <select required value={formData.classroomId} onChange={e => setFormData({...formData, classroomId: e.target.value, subjectId: ''})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700">
                    <option value="">Select Classroom...</option>
                    {classrooms.map(c => (
                      <option key={c.id || c.classroomId} value={c.id || c.classroomId}>{c.grade} - {c.section}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Subject *</label>
                  <select required value={formData.subjectId} onChange={e => setFormData({...formData, subjectId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700">
                    <option value="">Select Subject...</option>
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Exam Type *</label>
                  <select required value={formData.examType} onChange={e => setFormData({...formData, examType: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700">
                    <option value="Mid-Term">Mid-Term</option>
                    <option value="Final">Final</option>
                    <option value="Unit Test">Unit Test</option>
                    <option value="Mock">Mock</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Total Marks *</label>
                  <input type="number" required value={formData.totalMarks} onChange={e => setFormData({...formData, totalMarks: parseInt(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700" />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Exam Date *</label>
                  <input type="date" required value={formData.examDate} onChange={e => setFormData({...formData, examDate: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Start Time *</label>
                  <input type="time" required value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">End Time *</label>
                  <input type="time" required value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700" />
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Room (Optional)</label>
                  <input type="text" placeholder="e.g. Hall A" value={formData.roomNumber} onChange={e => setFormData({...formData, roomNumber: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700" />
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Instructions (Optional)</label>
                  <textarea rows="3" value={formData.instructions} onChange={e => setFormData({...formData, instructions: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700" placeholder="e.g. Bring calculators..."></textarea>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-4 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">Cancel</button>
                <button type="submit" className="flex-1 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors">Schedule Exam</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamsTab;
