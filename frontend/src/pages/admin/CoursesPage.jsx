import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { 
  BookOpen, 
  Plus, 
  Users, 
  Search, 
  Trash2, 
  Edit, 
  Calendar, 
  Layout, 
  Library, 
  UserPlus, 
  X, 
  Check, 
  ChevronRight,
  User,
  School,
  GraduationCap,
  ClipboardList,
  Filter,
  AlertTriangle
} from 'lucide-react';
import { classroomsApi, subjectsApi, coursesApi, usersApi } from '../../services/api';

const GRADE_OPTIONS = [
  'Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6',
  'Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12',
  'O-Level Year 1','O-Level Year 2','A-Level Year 1','A-Level Year 2'
];

const CoursesPage = () => {
  const [activeTab, setActiveTab] = useState('classrooms');
  const [classrooms, setClassrooms] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [error, setError] = useState('');
  const [selectedClassroom, setSelectedClassroom] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [subjectGradeFilter, setSubjectGradeFilter] = useState('');
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    fetchData();
  }, [activeTab, subjectGradeFilter]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'classrooms') {
        const res = await classroomsApi.getClassrooms();
        setClassrooms(res.data);
      } else if (activeTab === 'subjects') {
        const res = await subjectsApi.getSubjects(subjectGradeFilter || undefined);
        setSubjects(res.data);
      } else if (activeTab === 'assignments') {
        const res = await coursesApi.getAssignments();
        setAssignments(res.data);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch data.');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (type, data = null) => {
    setModalType(type);
    setEditData(data);
    setIsModalOpen(true);
    setError('');
  };

  const handleDeleteClassroom = async (id) => {
    if (window.confirm('Are you sure you want to delete this classroom?')) {
      try {
        await classroomsApi.deleteClassroom(id);
        fetchData();
      } catch (err) {
        console.error(err);
        setError('Failed to delete classroom.');
      }
    }
  };

  const handleSuccess = () => {
    setIsModalOpen(false);
    fetchData();
  };

  const openDetail = (classroom) => {
    setSelectedClassroom(classroom);
    setIsDetailOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <AdminSidebar activeItem="Courses" />
      
      <main className="flex-1 p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Academic Management</h1>
            <p className="text-slate-500 font-medium">Manage classrooms, curriculum, and teacher assignments.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => openModal(activeTab === 'assignments' ? 'assignment' : activeTab === 'subjects' ? 'subject' : 'classroom')}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              <Plus size={18} />
              <span>Add {activeTab.slice(0, -1)}</span>
            </button>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 bg-white p-1.5 rounded-2xl border border-slate-200 w-max shadow-sm">
          {[
            { id: 'classrooms', label: 'Classrooms', icon: Layout },
            { id: 'subjects', label: 'Subjects', icon: Library },
            { id: 'assignments', label: 'Teacher Assignments', icon: UserPlus }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            {activeTab === 'classrooms' && (
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Name</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Grade & Section</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Capacity</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {classrooms.length > 0 ? (
                      [...classrooms].sort((a, b) => {
                        const gradeA = a.grade || '';
                        const gradeB = b.grade || '';
                        const gradeCompare = gradeA.localeCompare(gradeB, undefined, { numeric: true, sensitivity: 'base' });
                        if (gradeCompare !== 0) return gradeCompare;
                        return (a.section || '').localeCompare(b.section || '');
                      }).map(c => (
                        <tr key={c.id || c.classroomId} onClick={() => openDetail(c)} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                <School size={16} />
                              </div>
                              <span className="text-sm font-bold text-slate-800">{c.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs font-medium text-slate-500">{c.grade} • Section {c.section}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Users size={14} className="text-slate-400" />
                              <span className="text-sm font-bold text-slate-700">{c.studentCount} / {c.capacity}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${c.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                              {c.isActive ? 'Active' : 'Archived'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2 transition-opacity">
                              <button onClick={(e) => { e.stopPropagation(); openModal('editClassroom', c); }} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                                <Edit size={18} />
                              </button>
                              <button onClick={(e) => { e.stopPropagation(); handleDeleteClassroom(c.id || c.classroomId); }} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="p-0">
                          <EmptyState title="No Classrooms Yet" description="Create sections to start enrolling students." icon={Layout} />
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'subjects' && (
              <div>
                {/* Grade Filter */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Filter size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Grade</span>
                  </div>
                  <select
                    value={subjectGradeFilter}
                    onChange={e => setSubjectGradeFilter(e.target.value)}
                    className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                  >
                    <option value="">All Grades</option>
                    {GRADE_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>

                {subjects.length > 0 ? (
                  <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Name</th>
                          <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Code</th>
                          <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Grade</th>
                          <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Description</th>
                          <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {subjects.map(s => (
                          <tr key={s.id} className="hover:bg-slate-50/50 transition-colors group">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                                  <BookOpen size={16} />
                                </div>
                                <span className="text-sm font-bold text-slate-800">{s.name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-xs font-mono font-bold text-slate-500">{s.code}</span>
                            </td>
                            <td className="px-6 py-4">
                              {s.grade ? (
                                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold border border-indigo-100">{s.grade}</span>
                              ) : (
                                <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-lg text-xs font-bold border border-amber-100 flex items-center gap-1 w-max">
                                  <AlertTriangle size={12} /> No grade set
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500 max-w-xs truncate">{s.description || '—'}</td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${s.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                {s.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState title="No Subjects Found" description={subjectGradeFilter ? `No subjects found for ${subjectGradeFilter}.` : "Add subjects to define your school's curriculum."} icon={Library} />
                )}
              </div>
            )}

            {activeTab === 'assignments' && (
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Teacher</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Subject</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Classroom</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Year</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {assignments.length > 0 ? assignments.map(a => (
                      <tr key={a.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                              {a.teacherName?.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-800">{a.teacherName}</p>
                              <p className="text-[10px] font-mono text-slate-400">{a.teacherSerialId}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-lg text-xs font-bold border border-amber-100">
                            {a.subjectName}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Layout size={14} className="text-slate-400" />
                            <span className="text-sm font-bold text-slate-700">{a.classroomName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-500">{a.academicYear}</td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-20 text-center">
                          <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                              <UserPlus size={32} />
                            </div>
                            <p className="text-slate-500 font-medium">No teacher assignments found for this year.</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      {isModalOpen && (
        <CreateCourseModal 
          type={modalType} 
          initialData={editData}
          onClose={() => setIsModalOpen(false)} 
          onSuccess={handleSuccess} 
        />
      )}

      {isDetailOpen && selectedClassroom && (
        <ClassroomDetailPanel 
          classroom={selectedClassroom} 
          onClose={() => setIsDetailOpen(false)} 
        />
      )}
    </div>
  );
};

const ClassroomCard = ({ classroom, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all group cursor-pointer"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 transition-transform group-hover:scale-110">
        <School size={24} />
      </div>
      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${classroom.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
        {classroom.isActive ? 'Active' : 'Archived'}
      </span>
    </div>
    <h3 className="text-xl font-black text-slate-900 mb-1">{classroom.name}</h3>
    <p className="text-slate-500 text-sm font-medium mb-6">Grade {classroom.grade} • Section {classroom.section}</p>
    
    <div className="space-y-3 pt-4 border-t border-slate-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-400">
          <Users size={16} />
          <span className="text-xs font-bold uppercase tracking-tight">Enrollment</span>
        </div>
        <span className="text-sm font-black text-slate-800">{classroom.studentCount} / {classroom.capacity}</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-indigo-600 h-full transition-all duration-1000 ease-out" 
          style={{ width: `${(classroom.studentCount / classroom.capacity) * 100}%` }}
        />
      </div>
    </div>
  </div>
);

const SubjectCard = ({ subject }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-200 transition-all group">
    <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 mb-4 transition-transform group-hover:rotate-12">
      <BookOpen size={20} />
    </div>
    <h4 className="text-lg font-bold text-slate-900 mb-1">{subject.name}</h4>
    <p className="text-slate-400 text-xs font-mono mb-4">{subject.code}</p>
    <p className="text-slate-500 text-xs line-clamp-2 mb-4 leading-relaxed">{subject.description || 'No curriculum description provided.'}</p>
    <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest">
      <Calendar size={12} />
      <span>Added {new Date().getFullYear()}</span>
    </div>
  </div>
);

const EmptyState = ({ title, description, icon: Icon }) => (
  <div className="col-span-full py-20 flex flex-col items-center justify-center bg-white rounded-3xl border border-dashed border-slate-300">
    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
      <Icon size={40} />
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-500 max-w-xs text-center">{description}</p>
  </div>
);

// --- Create Modal ---
const CreateCourseModal = ({ type, onClose, onSuccess, initialData }) => {
  const [formData, setFormData] = useState({
    // Classroom
    name: initialData?.name || '',
    grade: initialData?.grade || '',
    section: initialData?.section || '',
    capacity: initialData?.capacity || 40,
    roomNumber: initialData?.roomNumber || '',
    // Subject
    code: '',
    subjectGrade: '',
    description: '',
    // Assignment
    teacherId: '',
    subjectId: '',
    classroomId: '',
    academicYear: new Date().getFullYear().toString()
  });
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (type === 'assignment') {
      loadDropdownData();
    }
  }, [type]);

  // When a classroom is selected in the assignment form, filter subjects by that classroom's grade
  useEffect(() => {
    if (type === 'assignment' && formData.classroomId) {
      const selectedClassroom = classrooms.find(c => c.id === formData.classroomId || c.classroomId === formData.classroomId);
      if (selectedClassroom) {
        subjectsApi.getSubjects(selectedClassroom.grade).then(res => setSubjects(res.data)).catch(console.error);
      }
    }
  }, [formData.classroomId]);

  const loadDropdownData = async () => {
    try {
      const [tRes, cRes] = await Promise.all([
        usersApi.getTeachers(),
        classroomsApi.getClassrooms()
      ]);
      setTeachers(tRes.data);
      setClassrooms(cRes.data);
      // Don't load subjects yet — they will load when a classroom is selected
      setSubjects([]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (type === 'classroom') {
        await classroomsApi.createClassroom({
          grade: formData.grade,
          section: formData.section,
          capacity: parseInt(formData.capacity),
          academicYear: formData.academicYear
        });
      } else if (type === 'editClassroom') {
        await classroomsApi.updateClassroom(initialData.id || initialData.classroomId, {
          name: formData.name,
          roomNumber: formData.roomNumber,
          capacity: parseInt(formData.capacity)
        });
      } else if (type === 'subject') {
        await subjectsApi.createSubject({
          name: formData.name,
          code: formData.code,
          grade: formData.subjectGrade,
          description: formData.description
        });
      } else if (type === 'assignment') {
        await coursesApi.createAssignment({
          teacherId: formData.teacherId,
          subjectId: formData.subjectId,
          classroomId: formData.classroomId,
          academicYear: formData.academicYear
        });
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || `Failed to ${type.includes('edit') ? 'update' : 'create'}.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100 flex flex-col">
        <div className="flex items-center justify-between p-8 border-b border-slate-100 shrink-0">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight capitalize">
              {type === 'editClassroom' ? 'Edit Classroom' : `Add New ${type}`}
            </h3>
            <p className="text-slate-500 text-sm font-medium mt-1">Fill in the details below to proceed.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 bg-slate-50 rounded-xl transition-colors"><X size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && <div className="p-4 bg-red-50 text-red-600 text-sm rounded-2xl border border-red-100 font-bold">{error}</div>}
          
          {type === 'classroom' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Academic Grade *</label>
                  <select required value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold text-slate-700">
                    <option value="">Select Grade</option>
                    {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => <option key={n} value={`Grade ${n}`}>Grade {n}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Section Letter *</label>
                  <input type="text" required placeholder="e.g. A, B, C" value={formData.section} onChange={e => setFormData({...formData, section: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold placeholder:text-slate-300" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Max Capacity</label>
                <input type="number" required value={formData.capacity} onChange={e => setFormData({...formData, capacity: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold" />
              </div>
            </div>
          )}

          {type === 'editClassroom' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Classroom Name *</label>
                <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Room Number</label>
                <input type="text" value={formData.roomNumber} onChange={e => setFormData({...formData, roomNumber: e.target.value})} placeholder="e.g. Room 101" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Max Capacity</label>
                <input type="number" required value={formData.capacity} onChange={e => setFormData({...formData, capacity: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold" />
              </div>
            </div>
          )}

          {type === 'subject' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Subject Name *</label>
                <input type="text" required placeholder="e.g. Advanced Physics" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold placeholder:text-slate-300" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Subject Code *</label>
                <input type="text" required placeholder="e.g. PHY-201" value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold font-mono placeholder:text-slate-300" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Grade *</label>
                <select required value={formData.subjectGrade} onChange={e => setFormData({...formData, subjectGrade: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold text-slate-700">
                  <option value="">Select Grade</option>
                  {GRADE_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Description</label>
                <textarea rows="3" placeholder="Describe the curriculum briefly..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium text-sm resize-none placeholder:text-slate-300" />
              </div>
            </div>
          )}

          {type === 'assignment' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Select Teacher *</label>
                <select required value={formData.teacherId} onChange={e => setFormData({...formData, teacherId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold text-slate-700">
                  <option value="">Select a Teacher</option>
                  {teachers.map(t => <option key={t.teacherId} value={t.teacherId}>{t.name} ({t.serialId})</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Classroom *</label>
                <select required value={formData.classroomId} onChange={e => setFormData({...formData, classroomId: e.target.value, subjectId: ''})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold text-slate-700">
                  <option value="">Choose Classroom</option>
                  {classrooms.map(c => <option key={c.id || c.classroomId} value={c.id || c.classroomId}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Subject * {!formData.classroomId && <span className="text-amber-500 normal-case tracking-normal">(select classroom first)</span>}</label>
                <select required disabled={!formData.classroomId} value={formData.subjectId} onChange={e => setFormData({...formData, subjectId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold text-slate-700 disabled:opacity-50">
                  <option value="">{formData.classroomId ? 'Choose Subject' : '— Select classroom first —'}</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Academic Year</label>
                <input type="text" required value={formData.academicYear} onChange={e => setFormData({...formData, academicYear: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold" />
              </div>
            </div>
          )}

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 py-4 bg-slate-50 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">Cancel</button>
            <button type="submit" disabled={loading} className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all disabled:opacity-50">
              {loading ? 'Processing...' : (type === 'editClassroom' ? 'Save Changes' : `Save ${type}`)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Classroom Detail Panel ---
const ClassroomDetailPanel = ({ classroom, onClose }) => {
  const [activeSubTab, setActiveSubTab] = useState('students');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubTabData();
  }, [activeSubTab, classroom.id]);

  const fetchSubTabData = async () => {
    setLoading(true);
    try {
      if (activeSubTab === 'students') {
        const res = await classroomsApi.getStudents(classroom.id);
        setData(res.data);
      } else {
        const res = await classroomsApi.getSubjects(classroom.id);
        setData(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col">
        {/* Header */}
        <div className="p-8 border-b border-slate-100 shrink-0">
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
              <School size={24} />
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 bg-slate-50 rounded-xl transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">{classroom.name}</h2>
          <div className="flex items-center gap-4 mt-2">
            <span className="text-slate-500 font-medium">{classroom.grade} • Section {classroom.section}</span>
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${classroom.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
              {classroom.isActive ? 'Active' : 'Archived'}
            </span>
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="px-8 pt-6 border-b border-slate-100 flex gap-8 shrink-0">
          {[
            { id: 'students', label: 'Enrolled Students', icon: Users },
            { id: 'subjects', label: 'Assigned Subjects', icon: Library }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`pb-4 text-sm font-black uppercase tracking-widest flex items-center gap-2 transition-all border-b-2 ${
                activeSubTab === tab.id ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
          ) : (
            <div className="space-y-4">
              {activeSubTab === 'students' ? (
                <>
                  {data.length > 0 ? data.map(student => (
                    <div key={student.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-400 font-bold border border-slate-200">
                          {student.name?.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{student.name}</p>
                          <p className="text-[10px] font-mono text-slate-400">{student.enrollmentId}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        student.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {student.status}
                      </span>
                    </div>
                  )) : (
                    <div className="text-center py-10 opacity-50">
                      <Users size={40} className="mx-auto mb-4" />
                      <p className="font-bold">No students enrolled yet.</p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {data.length > 0 ? data.map(subject => (
                    <div key={subject.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-slate-800">{subject.subjectName}</h4>
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{subject.subjectCode}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] text-indigo-600 font-bold">
                          {subject.teacherName?.charAt(0)}
                        </div>
                        <span className="text-[10px] font-bold text-slate-400">Taught by {subject.teacherName}</span>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-10 opacity-50">
                      <Library size={40} className="mx-auto mb-4" />
                      <p className="font-bold">No subjects assigned yet.</p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
