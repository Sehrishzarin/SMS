import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, AlertCircle } from 'lucide-react';
import { scheduleApi, classroomsApi, coursesApi } from '../../../services/api';

const TimetableTab = ({ academicYear }) => {
  const [periods, setPeriods] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [selectedClassroomId, setSelectedClassroomId] = useState('');
  const [timetable, setTimetable] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Period Builder State
  const [isBuildingPeriods, setIsBuildingPeriods] = useState(false);
  const [draftPeriods, setDraftPeriods] = useState([]);

  // Assignment Modal
  const [isSlotModalOpen, setIsSlotModalOpen] = useState(false);
  const [slotFormData, setSlotFormData] = useState({ courseAssignmentId: '', periodSlotId: '', dayOfWeek: 1 });

  const days = [
    { id: 1, name: 'Monday' }, { id: 2, name: 'Tuesday' }, { id: 3, name: 'Wednesday' },
    { id: 4, name: 'Thursday' }, { id: 5, name: 'Friday' }, { id: 6, name: 'Saturday' }
  ];

  useEffect(() => {
    loadInitialData();
  }, [academicYear]);

  useEffect(() => {
    if (selectedClassroomId) {
      loadTimetable(selectedClassroomId);
      loadAssignments(selectedClassroomId);
    }
  }, [selectedClassroomId, academicYear]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [periodsRes, classroomsRes] = await Promise.all([
        scheduleApi.getPeriods(academicYear),
        classroomsApi.getClassrooms()
      ]);
      setPeriods(periodsRes.data);
      setClassrooms(classroomsRes.data);
      if (periodsRes.data.length === 0) setIsBuildingPeriods(true);
    } catch (err) {
      console.error(err);
      setError('Failed to load initial data');
    } finally {
      setLoading(false);
    }
  };

  const loadTimetable = async (classroomId) => {
    try {
      const res = await scheduleApi.getTimetable(classroomId, academicYear);
      setTimetable(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load timetable');
    }
  };

  const loadAssignments = async (classroomId) => {
    try {
      const res = await coursesApi.getAssignments(classroomId);
      setAssignments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const savePeriods = async () => {
    try {
      if (draftPeriods.length === 0) return setError('Add at least one period');
      const payload = draftPeriods.map((p, i) => ({ ...p, sortOrder: i + 1, academicYear }));
      const res = await scheduleApi.createPeriods(payload);
      setPeriods(res.data);
      setIsBuildingPeriods(false);
      setDraftPeriods([]);
      setError('');
    } catch (err) {
      setError(err.response?.data?.details || 'Failed to save periods');
    }
  };

  const assignSlot = async () => {
    try {
      setError('');
      await scheduleApi.createTimetableSlot({
        courseAssignmentId: slotFormData.courseAssignmentId,
        periodSlotId: slotFormData.periodSlotId,
        dayOfWeek: slotFormData.dayOfWeek,
        academicYear
      });
      setIsSlotModalOpen(false);
      loadTimetable(selectedClassroomId);
    } catch (err) {
      setError(err.response?.data?.details || 'Failed to assign slot');
    }
  };

  const cancelSlot = async (id) => {
    if(!window.confirm('Cancel this timetable slot?')) return;
    try {
      await scheduleApi.cancelTimetableSlot(id);
      loadTimetable(selectedClassroomId);
    } catch (err) {
      setError('Failed to cancel slot');
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading timetable data...</div>;

  if (isBuildingPeriods || periods.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Set up Period Structure</h2>
        <p className="text-slate-500 mb-6">Define your school's daily period structure before building timetables.</p>
        
        {error && <div className="mb-4 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2 text-sm"><AlertCircle size={16}/>{error}</div>}

        <div className="space-y-4 mb-6">
          {draftPeriods.map((p, index) => (
            <div key={index} className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl">
              <input type="text" placeholder="Name (e.g. Period 1)" value={p.name} onChange={e => { const newP = [...draftPeriods]; newP[index].name = e.target.value; setDraftPeriods(newP); }} className="flex-1 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500" />
              <input type="time" value={p.startTime} onChange={e => { const newP = [...draftPeriods]; newP[index].startTime = e.target.value; setDraftPeriods(newP); }} className="px-4 py-2 rounded-lg border" />
              <input type="time" value={p.endTime} onChange={e => { const newP = [...draftPeriods]; newP[index].endTime = e.target.value; setDraftPeriods(newP); }} className="px-4 py-2 rounded-lg border" />
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={p.isBreak} onChange={e => { const newP = [...draftPeriods]; newP[index].isBreak = e.target.checked; setDraftPeriods(newP); }} />
                Break?
              </label>
              <button onClick={() => setDraftPeriods(draftPeriods.filter((_, i) => i !== index))} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16}/></button>
            </div>
          ))}
          <button onClick={() => setDraftPeriods([...draftPeriods, { name: '', startTime: '08:00', endTime: '08:45', isBreak: false }])} className="w-full py-4 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:border-indigo-500 hover:text-indigo-600 font-medium flex items-center justify-center gap-2 transition-colors">
            <Plus size={18} /> Add Period
          </button>
        </div>
        <div className="flex justify-end">
          <button onClick={savePeriods} className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors">Save Period Structure</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <select value={selectedClassroomId} onChange={e => setSelectedClassroomId(e.target.value)} className="px-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 font-medium text-slate-700">
          <option value="">Select a Classroom...</option>
          {classrooms.filter(c => c.isActive).map(c => (
            <option key={c.id || c.classroomId} value={c.id || c.classroomId}>{c.grade} - {c.section}</option>
          ))}
        </select>
      </div>

      {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2 text-sm"><AlertCircle size={16}/>{error}</div>}

      {selectedClassroomId ? (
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
                        <td key={`${period.id}-${day.id}`} className="p-2 border-r border-slate-100 text-center relative group">
                          {period.isBreak ? (
                            <div className="h-full w-full rounded-lg bg-slate-50/50 flex items-center justify-center">
                               <div className="w-8 h-1 rounded-full bg-slate-200"></div>
                            </div>
                          ) : slot ? (
                            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 h-full flex flex-col justify-center items-center relative group/slot">
                              <div className="font-bold text-indigo-900 text-sm">{slot.subject.name}</div>
                              <div className="text-xs font-medium text-indigo-600/80 mt-1">{slot.teacher.name}</div>
                              <button onClick={() => cancelSlot(slot.id)} className="absolute -top-2 -right-2 p-1.5 bg-red-100 text-red-600 rounded-full opacity-0 group-hover/slot:opacity-100 transition-opacity shadow-sm hover:bg-red-500 hover:text-white">
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ) : (
                            <button onClick={() => {
                                setSlotFormData({ courseAssignmentId: '', periodSlotId: period.id, dayOfWeek: day.id });
                                setIsSlotModalOpen(true);
                            }} className="w-full h-full min-h-[60px] rounded-xl border-2 border-dashed border-transparent hover:border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-300 hover:text-indigo-500 transition-all opacity-0 group-hover:opacity-100">
                              <Plus size={20} />
                            </button>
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
      ) : (
        <div className="bg-slate-50 border border-slate-200 border-dashed rounded-3xl p-12 text-center">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="text-slate-400" size={24} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Classroom Selected</h3>
          <p className="text-slate-500 mt-2">Select a classroom from the dropdown to build or view its timetable.</p>
        </div>
      )}

      {isSlotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-lg font-black text-slate-800 tracking-tight">Assign Subject</h2>
              <button onClick={() => setIsSlotModalOpen(false)} className="text-slate-400 hover:text-slate-600"><Plus size={24} className="rotate-45" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Select Subject & Teacher</label>
                <select value={slotFormData.courseAssignmentId} onChange={e => setSlotFormData({...slotFormData, courseAssignmentId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500">
                  <option value="">Choose assignment...</option>
                  {assignments.map(a => (
                    <option key={a.id} value={a.id}>{a.subject.name} ({a.teacher.name})</option>
                  ))}
                </select>
              </div>
              <button onClick={assignSlot} disabled={!slotFormData.courseAssignmentId} className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50">Assign to Slot</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimetableTab;
