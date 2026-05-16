import { useState, useEffect } from 'react';
import { usersApi } from '../../services/api';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { 
  Bell, 
  Search, 
  Plus, 
  MoreVertical, 
  Edit2, 
  Eye, 
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Calendar,
  MapPin,
  Phone,
  Mail,
  User as UserIcon,
  HeartPulse,
  Info,
  ShieldCheck,
  BookOpen,
  GraduationCap,
  Wallet,
  RefreshCw,
  Key,
  Shield
} from 'lucide-react';
import api from '../../services/api';

const UsersPage = () => {
  const [activeTab, setActiveTab] = useState('teachers');
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modal states
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showViewEditModal, setShowViewEditModal] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [successBanner, setSuccessBanner] = useState(null);
  const [showInactive, setShowInactive] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeTab, showInactive]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      if (activeTab === 'teachers') {
        const res = await usersApi.getTeachers(showInactive);
        setTeachers(res.data);
      } else {
        const res = await usersApi.getStudents(showInactive);
        setStudents(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const openTeacherModal = () => setShowTeacherModal(true);
  const openStudentModal = () => setShowStudentModal(true);
  const closeModals = () => {
    setShowTeacherModal(false);
    setShowStudentModal(false);
    setShowViewEditModal(false);
    setShowDeactivateModal(false);
    setSelectedUser(null);
    setEditMode(false);
    setSuccessBanner(null);
  };

  const handleDeactivate = async () => {
    if (!selectedUser) return;
    try {
      if (activeTab === 'teachers') {
        await usersApi.deactivateTeacher(selectedUser.userId);
      } else {
        await usersApi.deactivateStudent(selectedUser.userId);
      }
      fetchData();
      closeModals();
    } catch (err) {
      console.error(err);
    }
  };

  const renderBadge = (isActive) => (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'}`}>
      {isActive ? <CheckCircle2 size={14} className="text-emerald-500" /> : <XCircle size={14} className="text-slate-400" />}
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <AdminSidebar />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10 shrink-0">
          <h1 className="text-2xl font-bold text-slate-800">Users</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="space-y-6">
            
            {/* Tabs and Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex bg-slate-200/50 p-1 rounded-xl w-max">
                <button 
                  onClick={() => setActiveTab('teachers')}
                  className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${activeTab === 'teachers' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Teachers
                </button>
                <button 
                  onClick={() => setActiveTab('students')}
                  className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${activeTab === 'students' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Students
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white px-3 py-2 border border-slate-200 rounded-lg shadow-sm">
                  <input 
                    type="checkbox" 
                    id="showInactive" 
                    checked={showInactive} 
                    onChange={(e) => setShowInactive(e.target.checked)} 
                    className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="showInactive" className="text-sm font-medium text-slate-600 cursor-pointer select-none">
                    Show inactive
                  </label>
                </div>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search users..." 
                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 w-64 bg-white"
                  />
                </div>
                <button 
                  onClick={activeTab === 'teachers' ? openTeacherModal : openStudentModal}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  <Plus size={18} />
                  Add {activeTab === 'teachers' ? 'Teacher' : 'Student'}
                </button>
              </div>
            </div>

            {/* Table Area */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">{activeTab === 'teachers' ? 'Serial ID' : 'Enrollment ID'}</th>
                      <th className="px-6 py-4">{activeTab === 'teachers' ? 'Department' : 'Class'}</th>
                      <th className="px-6 py-4">{activeTab === 'teachers' ? 'Homeroom' : 'Section'}</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {isLoading ? (
                      <tr><td colSpan="6" className="text-center py-8 text-slate-400">Loading...</td></tr>
                    ) : (activeTab === 'teachers' ? teachers : students).length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center py-12">
                          <div className="text-slate-400 mb-2">No {activeTab} found.</div>
                          <button onClick={activeTab === 'teachers' ? openTeacherModal : openStudentModal} className="text-indigo-600 font-medium hover:underline">Add your first {activeTab === 'teachers' ? 'teacher' : 'student'}</button>
                        </td>
                      </tr>
                    ) : (
                      (activeTab === 'teachers' ? teachers : students).map((user) => (
                        <tr 
                          key={user.userId} 
                          onClick={() => { setSelectedUser(user); setEditMode(false); setShowViewEditModal(true); }}
                          className="hover:bg-slate-50 transition-colors group cursor-pointer"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${activeTab === 'teachers' ? 'bg-teal-500' : 'bg-orange-500'}`}>
                                {user.name.charAt(0)}
                              </div>
                              <div className="font-medium text-slate-900">{user.name}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-mono text-slate-500">{activeTab === 'teachers' ? user.serialId : user.enrollmentId}</td>
                          <td className="px-6 py-4">{activeTab === 'teachers' ? user.department : user.class}</td>
                          <td className="px-6 py-4">
                            {activeTab === 'teachers' ? (
                              user.isHomeroom ? <span className="text-slate-600 font-medium">Yes</span> : <span className="text-slate-400">No</span>
                            ) : (
                              <span className="font-medium">{user.section}</span>
                            )}
                          </td>
                          <td className="px-6 py-4">{renderBadge(user.isActive)}</td>
                          <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-2 transition-opacity">
                              <button 
                                onClick={() => { setSelectedUser(user); setEditMode(false); setShowViewEditModal(true); }}
                                className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors" title="View"
                              >
                                <Eye size={18} />
                              </button>
                              <button 
                                onClick={() => { setSelectedUser(user); setEditMode(true); setShowViewEditModal(true); }}
                                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Edit"
                              >
                                <Edit2 size={18} />
                              </button>
                              <button 
                                onClick={() => { setSelectedUser(user); setShowDeactivateModal(true); }}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Deactivate"
                                disabled={!user.isActive}
                              >
                                <Trash2 size={18} className={!user.isActive ? 'opacity-30' : ''} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* MODALS WILL GO HERE */}
      {(showTeacherModal || showStudentModal) && (
        <CreateUserModal 
          type={showTeacherModal ? 'teacher' : 'student'} 
          onClose={closeModals} 
          onSuccess={(data) => {
            setSuccessBanner(data);
            fetchData();
          }} 
          successBanner={successBanner}
        />
      )}

      {showDeactivateModal && selectedUser && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-100">
            <div className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Deactivate User</h3>
              <p className="text-slate-600 mb-6">
                Are you sure you want to deactivate <span className="font-semibold text-slate-800">{selectedUser.name}</span>? 
                They will no longer be able to log in. This action can be reversed by an administrator later.
              </p>
              <div className="flex items-center justify-end gap-3">
                <button onClick={closeModals} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button onClick={handleDeactivate} className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-sm">Deactivate</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showViewEditModal && selectedUser && (
        <ViewEditUserModal 
          user={selectedUser} 
          editMode={editMode} 
          type={activeTab}
          onClose={closeModals}
          onSuccess={() => {
            fetchData();
            closeModals();
          }}
        />
      )}
    </div>
  );
};

// --- Create User Modal Component ---
const CreateUserModal = ({ type, onClose, onSuccess, successBanner }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(
    type === 'teacher' 
      ? { 
          name: '', 
          cnic: '', 
          department: '', 
          isHomeroom: false,
          monthlySalary: '',
          joiningDate: new Date().toISOString().split('T')[0],
          qualification: '',
          subjectSpeciality: ''
        } 
      : { 
          // Step 1: Academic
          class: '', 
          section: '',
          admissionDate: new Date().toISOString().split('T')[0],
          previousSchool: '',
          previousGrade: '',
          admissionRemarks: '',
          // Step 2: Personal
          name: '', 
          cnic: '', 
          dateOfBirth: '',
          gender: '',
          bloodGroup: '',
          nationality: 'Pakistani',
          religion: '',
          homeAddress: '',
          personalPhone: '',
          personalEmail: '',
          // Step 3: Guardian & Emergency
          guardianName: '',
          guardianRelation: '',
          guardianCNIC: '',
          guardianPhone: '',
          guardianEmail: '',
          guardianOccupation: '',
          guardianAddress: '',
          sameAddress: false,
          emergencyContactName: '',
          emergencyContactPhone: '',
          emergencyContactRelation: '',
          // Step 4: Health
          hasAllergies: false,
          allergyDetails: '',
          hasChronicCondition: false,
          medicalConditions: '',
          currentMedications: '',
          doctorName: '',
          doctorPhone: ''
        }
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateStep = () => {
    setError('');
    if (step === 1) {
      if (!formData.class) { setError('Academic class is required.'); return false; }
      if (!formData.section) { setError('Section is required.'); return false; }
      if (!formData.admissionDate) { setError('Admission date is required.'); return false; }
    } else if (step === 2) {
      if (!formData.name) { setError('Student full name is required.'); return false; }
      if (!formData.cnic) { setError('Student CNIC/B-Form is required.'); return false; }
      const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
      if (!cnicRegex.test(formData.cnic)) { setError('Invalid CNIC format. Expected XXXXX-XXXXXXX-X'); return false; }
      if (!formData.dateOfBirth) { setError('Date of birth is required.'); return false; }
      if (!formData.gender) { setError('Gender selection is required.'); return false; }
    } else if (step === 3) {
      if (!formData.guardianName) { setError('Guardian name is required.'); return false; }
      if (!formData.guardianRelation) { setError('Relationship to student is required.'); return false; }
      if (!formData.guardianPhone) { setError('Guardian contact phone is required.'); return false; }
      if (formData.guardianCNIC && !/^\d{5}-\d{7}-\d{1}$/.test(formData.guardianCNIC)) {
        setError('Invalid Guardian CNIC format. Expected XXXXX-XXXXXXX-X'); return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(s => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  const prevStep = () => {
    setError('');
    setStep(s => s - 1);
  };

  const handleCheckboxChange = (e) => {
    const { id, checked } = e.target;
    if (id === 'sameAddress' && checked) {
      setFormData({ ...formData, sameAddress: true, guardianAddress: formData.homeAddress });
    } else {
      setFormData({ ...formData, [id]: checked });
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    
    // Final step validation
    if (step === 4) {
      if (formData.hasAllergies && !formData.allergyDetails.trim()) {
        setError('Please provide details for the allergies mentioned.');
        return;
      }
      if (formData.hasChronicCondition && !formData.medicalConditions.trim()) {
        setError('Please provide details for the chronic conditions mentioned.');
        return;
      }
    }

    setError('');
    setLoading(true);

    try {
      let res;
      if (type === 'teacher') {
        res = await usersApi.createTeacher(formData);
      } else {
        res = await usersApi.createStudent(formData);
      }
      onSuccess(res.data);
    } catch (err) {
      if (err.response?.data?.message) setError(err.response.data.message);
      else if (err.response?.data?.errors) setError("Validation failed. Check required fields and CNIC format.");
      else setError('An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  if (successBanner) {
    return (
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-100 text-center p-8">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            {type === 'teacher' ? 'Teacher Created Successfully!' : 'Student Enrolled Successfully!'}
          </h3>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 my-6 text-left space-y-3 font-mono text-sm">
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">{type === 'teacher' ? 'Serial ID:' : 'Enrollment ID:'}</span>
              <span className="font-bold text-slate-900">{type === 'teacher' ? successBanner.serialId : successBanner.enrollmentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Default Password:</span>
              <span className="font-bold text-indigo-600">{successBanner.defaultPassword}</span>
            </div>
          </div>
          <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-100 mb-6">
            ⚠️ Share these credentials with the {type}. The password can be changed after first login.
          </p>
          <button onClick={onClose} className="w-full bg-slate-900 text-white font-medium py-2.5 rounded-xl hover:bg-slate-800 transition-colors">
            Close
          </button>
        </div>
      </div>
    );
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-8 px-2">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= i ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
            {step > i ? <Check size={16} /> : i}
          </div>
          {i < 4 && <div className={`w-12 h-0.5 mx-2 ${step > i ? 'bg-indigo-600' : 'bg-slate-200'}`} />}
        </div>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 shrink-0">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {type === 'teacher' ? 'Add New Teacher' : `Student Enrollment — Step ${step} of 4`}
            </h3>
            {type === 'student' && (
              <p className="text-xs text-slate-500 mt-1">
                {step === 1 && "Academic Placement"}
                {step === 2 && "Personal Information"}
                {step === 3 && "Guardian & Emergency Contact"}
                {step === 4 && "Health & Medical Information"}
              </p>
            )}
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors"><X size={20} /></button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
          {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 mb-4">{error}</div>}
          
          {type === 'teacher' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Full Name *</label>
                  <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">CNIC *</label>
                  <input type="text" required placeholder="42101-1234567-1" value={formData.cnic} onChange={e => setFormData({...formData, cnic: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 font-mono text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Department *</label>
                  <select required value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white">
                    <option value="">Select Department</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Sciences">Sciences</option>
                    <option value="English">English</option>
                    <option value="Urdu">Urdu</option>
                    <option value="Social Studies">Social Studies</option>
                    <option value="Arts">Arts</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Monthly Salary (PKR)</label>
                  <input type="number" value={formData.monthlySalary} onChange={e => setFormData({...formData, monthlySalary: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Joining Date</label>
                  <input type="date" value={formData.joiningDate} onChange={e => setFormData({...formData, joiningDate: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Qualification</label>
                  <input type="text" placeholder="e.g. M.Sc. Mathematics" value={formData.qualification} onChange={e => setFormData({...formData, qualification: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Subject Speciality</label>
                <input type="text" placeholder="e.g. Mathematics, Physics" value={formData.subjectSpeciality} onChange={e => setFormData({...formData, subjectSpeciality: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input type="checkbox" id="isHomeroom" checked={formData.isHomeroom} onChange={handleCheckboxChange} className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500" />
                <label htmlFor="isHomeroom" className="text-sm text-slate-700">Homeroom Teacher</label>
              </div>
            </div>
          ) : (
            <>
              {renderStepIndicator()}
              
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Class *</label>
                      <select required value={formData.class} onChange={e => setFormData({...formData, class: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white">
                        <option value="">Select Class</option>
                        {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => <option key={n} value={`Grade ${n}`}>Grade {n}</option>)}
                        <option value="O-Level Year 1">O-Level Year 1</option>
                        <option value="O-Level Year 2">O-Level Year 2</option>
                        <option value="A-Level Year 1">A-Level Year 1</option>
                        <option value="A-Level Year 2">A-Level Year 2</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Section *</label>
                      <input type="text" required placeholder="e.g. A" value={formData.section} onChange={e => setFormData({...formData, section: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Admission Date *</label>
                    <input type="date" required value={formData.admissionDate} onChange={e => setFormData({...formData, admissionDate: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Previous School</label>
                      <input type="text" value={formData.previousSchool} onChange={e => setFormData({...formData, previousSchool: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Previous Grade</label>
                      <input type="text" value={formData.previousGrade} onChange={e => setFormData({...formData, previousGrade: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Admission Remarks</label>
                    <textarea rows="2" value={formData.admissionRemarks} onChange={e => setFormData({...formData, admissionRemarks: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none" />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Full Name *</label>
                      <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">CNIC *</label>
                      <input type="text" required placeholder="XXXXX-XXXXXXX-X" value={formData.cnic} onChange={e => setFormData({...formData, cnic: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 font-mono text-sm" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Date of Birth *</label>
                      <input type="date" required value={formData.dateOfBirth} onChange={e => setFormData({...formData, dateOfBirth: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Gender *</label>
                      <select required value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white">
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Blood Group</label>
                      <select value={formData.bloodGroup} onChange={e => setFormData({...formData, bloodGroup: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white">
                        <option value="">Select</option>
                        {['A+','A-','B+','B-','AB+','AB-','O+','O-','Unknown'].map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Nationality</label>
                      <input type="text" value={formData.nationality} onChange={e => setFormData({...formData, nationality: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Home Address</label>
                    <textarea rows="2" value={formData.homeAddress} onChange={e => setFormData({...formData, homeAddress: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Personal Phone</label>
                      <input type="text" value={formData.personalPhone} onChange={e => setFormData({...formData, personalPhone: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Personal Email</label>
                      <input type="email" value={formData.personalEmail} onChange={e => setFormData({...formData, personalEmail: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center gap-2 mb-2">
                    <UserIcon size={18} className="text-indigo-500" />
                    <span className="text-sm font-bold text-slate-700 uppercase tracking-tight">Guardian Details</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Guardian Name *</label>
                      <input type="text" required value={formData.guardianName} onChange={e => setFormData({...formData, guardianName: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Relation *</label>
                      <select required value={formData.guardianRelation} onChange={e => setFormData({...formData, guardianRelation: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white">
                        <option value="">Select Relation</option>
                        {['Father','Mother','Brother','Sister','Uncle','Aunt','Grandparent','Legal Guardian','Other'].map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Guardian Phone *</label>
                      <input type="text" required value={formData.guardianPhone} onChange={e => setFormData({...formData, guardianPhone: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Guardian CNIC</label>
                      <input type="text" placeholder="XXXXX-XXXXXXX-X" value={formData.guardianCNIC} onChange={e => setFormData({...formData, guardianCNIC: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 font-mono text-sm" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-slate-700">Guardian Address</label>
                      <div className="flex items-center gap-1.5 cursor-pointer">
                        <input type="checkbox" id="sameAddress" checked={formData.sameAddress} onChange={handleCheckboxChange} className="w-3.5 h-3.5 text-indigo-600 rounded border-slate-300" />
                        <label htmlFor="sameAddress" className="text-[11px] text-slate-500 font-medium">Same as student address</label>
                      </div>
                    </div>
                    <input type="text" value={formData.guardianAddress} onChange={e => setFormData({...formData, guardianAddress: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center gap-2 mt-4 mb-2">
                    <HeartPulse size={18} className="text-red-500" />
                    <span className="text-sm font-bold text-slate-700 uppercase tracking-tight">Emergency Contact</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Contact Name</label>
                      <input type="text" value={formData.emergencyContactName} onChange={e => setFormData({...formData, emergencyContactName: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Contact Phone</label>
                      <input type="text" value={formData.emergencyContactPhone} onChange={e => setFormData({...formData, emergencyContactPhone: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div>
                        <p className="text-sm font-bold text-slate-800">Known Allergies?</p>
                        <p className="text-xs text-slate-500">Any food, drug or environmental allergies</p>
                      </div>
                      <div className="flex bg-white p-1 rounded-lg border border-slate-200">
                        <button type="button" onClick={() => setFormData({...formData, hasAllergies: false})} className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${!formData.hasAllergies ? 'bg-slate-100 text-slate-700' : 'text-slate-400'}`}>No</button>
                        <button type="button" onClick={() => setFormData({...formData, hasAllergies: true})} className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${formData.hasAllergies ? 'bg-red-500 text-white shadow-sm' : 'text-slate-400'}`}>Yes</button>
                      </div>
                    </div>
                    {formData.hasAllergies && (
                      <textarea required placeholder="Please list details of allergies..." value={formData.allergyDetails} onChange={e => setFormData({...formData, allergyDetails: e.target.value})} className="w-full px-3 py-2 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-red-50/20 text-sm animate-in slide-in-from-top-2" />
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div>
                        <p className="text-sm font-bold text-slate-800">Chronic Conditions?</p>
                        <p className="text-xs text-slate-500">e.g. Asthma, Diabetes, Heart Conditions</p>
                      </div>
                      <div className="flex bg-white p-1 rounded-lg border border-slate-200">
                        <button type="button" onClick={() => setFormData({...formData, hasChronicCondition: false})} className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${!formData.hasChronicCondition ? 'bg-slate-100 text-slate-700' : 'text-slate-400'}`}>No</button>
                        <button type="button" onClick={() => setFormData({...formData, hasChronicCondition: true})} className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${formData.hasChronicCondition ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-400'}`}>Yes</button>
                      </div>
                    </div>
                    {formData.hasChronicCondition && (
                      <textarea required placeholder="Please describe medical conditions..." value={formData.medicalConditions} onChange={e => setFormData({...formData, medicalConditions: e.target.value})} className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-amber-50/20 text-sm animate-in slide-in-from-top-2" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Current Medications</label>
                    <input type="text" placeholder="e.g. Inhaler, Insulin" value={formData.currentMedications} onChange={e => setFormData({...formData, currentMedications: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Doctor Name</label>
                      <input type="text" value={formData.doctorName} onChange={e => setFormData({...formData, doctorName: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">Doctor Phone</label>
                      <input type="text" value={formData.doctorPhone} onChange={e => setFormData({...formData, doctorPhone: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                    </div>
                  </div>

                  {/* Summary Card before submit */}
                  <div className="mt-6 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Summary Review</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Enrolling <span className="font-bold text-indigo-700">{formData.name || 'New Student'}</span> into <span className="font-bold">{formData.class} {formData.section}</span>.</p>
                      <p className="text-xs text-slate-500 mt-1">Guardian: {formData.guardianName} ({formData.guardianPhone})</p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
        
        <div className="p-6 border-t border-slate-100 bg-slate-50 shrink-0 flex items-center justify-between">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200">Cancel</button>
          
          <div className="flex items-center gap-3">
            {type === 'student' && step > 1 && (
              <button type="button" onClick={prevStep} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <ChevronLeft size={16} /> Back
              </button>
            )}
            
            {type === 'teacher' ? (
              <button onClick={handleSubmit} disabled={loading} className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-sm transition-all disabled:opacity-50">
                {loading ? 'Creating...' : 'Create Teacher'}
              </button>
            ) : (
              step < 4 ? (
                <button type="button" onClick={nextStep} className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-sm transition-all">
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={loading} className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 shadow-sm transition-all disabled:opacity-50">
                  {loading ? 'Submitting...' : 'Submit Enrollment'}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- View / Edit User Modal ---
const ViewEditUserModal = ({ user: initialUser, editMode, type, onClose, onSuccess }) => {
  const [user, setUser] = useState(initialUser);
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserDetails();
  }, [initialUser.userId]);

  const fetchUserDetails = async () => {
    setIsFetching(true);
    try {
      let res;
      if (type === 'teachers') {
        res = await usersApi.getTeacher(initialUser.userId);
      } else {
        res = await usersApi.getStudent(initialUser.userId);
      }
      setUser(res.data);
      setFormData(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load user details.');
    } finally {
      setIsFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (type === 'teachers') {
        await usersApi.updateTeacher(user.userId, formData);
      } else {
        await usersApi.updateStudent(user.userId, formData);
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user.');
    } finally {
      setLoading(false);
    }
  };

  const InfoRow = ({ label, value, icon: Icon }) => (
    <div className="flex items-center gap-4 py-3 border-b border-slate-50 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
        {Icon ? <Icon size={16} /> : <div className="w-1 h-1 rounded-full bg-slate-300" />}
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <p className="text-sm font-semibold text-slate-700">{value || '—'}</p>
      </div>
    </div>
  );

  const EditField = ({ label, name, type = "text", placeholder }) => (
    <div className="space-y-1">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</label>
      <input 
        type={type} 
        value={formData[name] || ''} 
        onChange={e => setFormData({...formData, [name]: e.target.value})} 
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white text-sm" 
      />
    </div>
  );

  return (
    <div 
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-end z-50"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col animate-in slide-in-from-right-8 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 shrink-0">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">{editMode ? 'Edit Profile' : 'User Profile'}</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 bg-white rounded-full shadow-sm border border-slate-100"><X size={20} /></button>
          </div>
          
          <div className="flex items-center gap-5">
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-lg rotate-3 ${type === 'teachers' ? 'bg-indigo-600' : 'bg-orange-500'}`}>
              {user?.name?.charAt(0) || '?'}
            </div>
            <div>
              <h4 className="text-2xl font-black text-slate-900 tracking-tight">{user?.name || 'Loading...'}</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  {type === 'teachers' ? user?.serialId : user?.enrollmentId}
                </span>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${user?.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                  {user?.isActive ? 'Active' : 'Deactivated'}
                </span>
              </div>
            </div>
          </div>

          {/* Modal Tabs */}
          {type === 'students' && !editMode && (
            <div className="flex gap-1 mt-8 bg-slate-200/50 p-1 rounded-xl w-max">
              {['general', 'guardian', 'health'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          {isFetching ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
              <RefreshCw className="animate-spin" size={32} />
              <p className="text-sm font-medium">Fetching secure data...</p>
            </div>
          ) : error ? (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-medium">{error}</div>
          ) : editMode ? (
            <form id="editForm" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <EditField label="Full Name" name="name" />
                {type === 'teachers' ? (
                   <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Department</label>
                     <select 
                       value={formData.department || ''} 
                       onChange={e => setFormData({...formData, department: e.target.value})} 
                       className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white text-sm"
                     >
                       <option value="">Select Department</option>
                       <option value="Mathematics">Mathematics</option>
                       <option value="Sciences">Sciences</option>
                       <option value="English">English</option>
                       <option value="Urdu">Urdu</option>
                       <option value="Social Studies">Social Studies</option>
                       <option value="Arts">Arts</option>
                     </select>
                   </div>
                ) : (
                   <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Class</label>
                     <select 
                       value={formData.class || ''} 
                       onChange={e => setFormData({...formData, class: e.target.value})} 
                       className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white text-sm"
                     >
                       <option value="">Select Class</option>
                       {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => <option key={n} value={`Grade ${n}`}>Grade {n}</option>)}
                       <option value="O-Level Year 1">O-Level Year 1</option>
                       <option value="O-Level Year 2">O-Level Year 2</option>
                       <option value="A-Level Year 1">A-Level Year 1</option>
                       <option value="A-Level Year 2">A-Level Year 2</option>
                     </select>
                   </div>
                )}
              </div>
              {type === 'students' && <EditField label="Section" name="section" />}
              
              <div className="bg-[#0f172a] rounded-2xl p-6 text-white space-y-4 shadow-xl shadow-slate-200 border border-slate-800">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Shield size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Login Credentials</p>
                    <p className="text-xs text-slate-500 font-medium">Confidential access details</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <UserIcon size={12} /> Username (CNIC)
                    </label>
                    <p className="text-sm font-mono font-bold text-slate-100 bg-slate-800 p-3 rounded-xl border border-slate-700 select-all">
                      {user?.cnic || '—'}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <Key size={12} /> Default Password
                    </label>
                    <p className="text-sm font-mono font-bold text-indigo-400 bg-slate-800 p-3 rounded-xl border border-slate-700 select-all">
                      {type === 'teachers' ? user?.serialId : user?.enrollmentId}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 pt-2">
                  <Info size={12} className="text-slate-500" />
                  <p className="text-[10px] font-medium text-slate-500">Note: The system generates the initial password based on the {type === 'teachers' ? 'Serial' : 'Enrollment'} ID.</p>
                </div>
              </div>

              {type === 'teachers' && (
                <div className="grid grid-cols-2 gap-4">
                  <EditField label="Monthly Salary" name="monthlySalary" type="number" />
                  <EditField label="Qualification" name="qualification" />
                </div>
              )}

              {type === 'students' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <EditField label="Guardian Name" name="guardianName" />
                    <EditField label="Guardian Phone" name="guardianPhone" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Home Address</label>
                    <textarea 
                      value={formData.homeAddress || ''} 
                      onChange={e => setFormData({...formData, homeAddress: e.target.value})} 
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white text-sm resize-none" 
                      rows="2"
                    />
                  </div>
                </>
              )}
            </form>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {type === 'teachers' ? (
                <div className="space-y-1">
                  <InfoRow label="Department" value={user?.department} icon={BookOpen} />
                  <InfoRow label="Homeroom Teacher" value={user?.isHomeroom ? 'Yes' : 'No'} icon={CheckCircle2} />
                  <InfoRow label="Qualification" value={user?.qualification} icon={GraduationCap} />
                  <InfoRow label="Speciality" value={user?.subjectSpeciality} icon={Info} />
                  <InfoRow label="Monthly Salary" value={user?.monthlySalary ? `PKR ${Number(user.monthlySalary).toLocaleString()}` : 'Not Set'} icon={Wallet} />
                  <InfoRow label="Joining Date" value={user?.joiningDate ? new Date(user.joiningDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'} icon={Calendar} />
                  <InfoRow label="CNIC" value={user?.cnic} icon={ShieldCheck} />
                </div>
              ) : (
                <>
                  {activeTab === 'general' && (
                    <div className="space-y-1">
                      <div className="grid grid-cols-2 gap-x-8">
                        <InfoRow label="Class" value={user?.class} icon={BookOpen} />
                        <InfoRow label="Section" value={user?.section} icon={Info} />
                      </div>
                      <div className="grid grid-cols-2 gap-x-8">
                        <InfoRow label="Date of Birth" value={user?.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : '—'} icon={Calendar} />
                        <InfoRow label="Gender" value={user?.gender} icon={UserIcon} />
                      </div>
                      <div className="grid grid-cols-2 gap-x-8">
                        <InfoRow label="Blood Group" value={user?.bloodGroup} icon={HeartPulse} />
                        <InfoRow label="Nationality" value={user?.nationality} icon={MapPin} />
                      </div>
                      <InfoRow label="Home Address" value={user?.homeAddress} icon={MapPin} />
                      <InfoRow label="Admission Date" value={user?.admissionDate ? new Date(user.admissionDate).toLocaleDateString() : '—'} icon={Calendar} />
                      <InfoRow label="Admission Remarks" value={user?.admissionRemarks} icon={Info} />
                    </div>
                  )}
                  {activeTab === 'guardian' && (
                    <div className="space-y-1">
                      <InfoRow label="Guardian Name" value={user?.guardianName} icon={UserIcon} />
                      <InfoRow label="Relationship" value={user?.guardianRelation} icon={Info} />
                      <InfoRow label="Contact Phone" value={user?.guardianPhone} icon={Phone} />
                      <InfoRow label="Guardian CNIC" value={user?.guardianCNIC} icon={ShieldCheck} />
                      <InfoRow label="Guardian Address" value={user?.guardianAddress} icon={MapPin} />
                      <div className="mt-8 bg-red-50 p-4 rounded-xl border border-red-100">
                        <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-2">Emergency Contact</p>
                        <p className="text-sm font-bold text-red-900">{user?.emergencyContactName} ({user?.emergencyContactRelation})</p>
                        <p className="text-lg font-black text-red-600 mt-1">{user?.emergencyContactPhone}</p>
                      </div>
                    </div>
                  )}
                  {activeTab === 'health' && (
                    <div className="space-y-6">
                      <div className={`p-4 rounded-2xl border ${user.hasAllergies ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100'}`}>
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${user.hasAllergies ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
                            {user.hasAllergies ? <X size={18} /> : <Check size={18} />}
                          </div>
                          <span className="font-bold text-slate-800">Allergies</span>
                        </div>
                        <p className="text-sm text-slate-600 pl-11">{user.hasAllergies ? user.allergyDetails : 'No known allergies reported.'}</p>
                      </div>

                      <div className={`p-4 rounded-2xl border ${user.hasChronicCondition ? 'bg-amber-50 border-amber-100' : 'bg-emerald-50 border-emerald-100'}`}>
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${user.hasChronicCondition ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'}`}>
                            <Info size={18} />
                          </div>
                          <span className="font-bold text-slate-800">Chronic Conditions</span>
                        </div>
                        <p className="text-sm text-slate-600 pl-11">{user.hasChronicCondition ? user.medicalConditions : 'No chronic conditions reported.'}</p>
                      </div>

                      <div className="space-y-1">
                        <InfoRow label="Current Medications" value={user?.currentMedications} icon={Info} />
                        <InfoRow label="Preferred Doctor" value={user?.doctorName} icon={UserIcon} />
                        <InfoRow label="Doctor Phone" value={user?.doctorPhone} icon={Phone} />
                      </div>
                    </div>
                  )}
                </>
              )}
              
              {/* Login Credentials Section (View Mode) */}
              <div className="mt-8 bg-[#0f172a] rounded-2xl p-6 text-white space-y-4 shadow-xl shadow-slate-200 border border-slate-800">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Shield size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Login Credentials</p>
                    <p className="text-xs text-slate-500 font-medium">Confidential access details</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <UserIcon size={12} /> Username (CNIC)
                    </label>
                    <p className="text-sm font-mono font-bold text-slate-100 bg-slate-800 p-3 rounded-xl border border-slate-700 select-all">
                      {user?.cnic || '—'}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <Key size={12} /> Default Password
                    </label>
                    <p className="text-sm font-mono font-bold text-indigo-400 bg-slate-800 p-3 rounded-xl border border-slate-700 select-all">
                      {type === 'teachers' ? user?.serialId : user?.enrollmentId}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50 shrink-0 flex justify-end gap-3">
          {editMode ? (
            <>
              <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-white rounded-lg transition-colors border border-slate-200">Cancel</button>
              <button 
                onClick={handleSubmit} 
                disabled={loading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-sm transition-all disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </>
          ) : (
            <button onClick={onClose} className="w-full py-2.5 bg-white text-slate-700 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm">
              Close Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
