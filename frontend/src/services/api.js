import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5084/api', // Adjust base URL as needed for ASP.NET Core default
});

export default api;

export const usersApi = {
  getTeachers: (includeInactive = false) => api.get(`/users/teachers?includeInactive=${includeInactive}`),
  getTeacher: (id) => api.get(`/users/teachers/${id}`),
  createTeacher: (data) => api.post('/users/teachers', data),
  updateTeacher: (id, data) => api.put(`/users/teachers/${id}`, data),
  deactivateTeacher: (id) => api.patch(`/users/teachers/${id}/deactivate`),
  
  getStudents: (includeInactive = false) => api.get(`/users/students?includeInactive=${includeInactive}`),
  getStudent: (id) => api.get(`/users/students/${id}`),
  createStudent: (data) => api.post('/users/students', data),
  updateStudent: (id, data) => api.put(`/users/students/${id}`, data),
  deactivateStudent: (id) => api.patch(`/users/students/${id}/deactivate`),
};

export const classroomsApi = {
  getClassrooms: (params) => api.get('/classrooms', { params }),
  createClassroom: (data) => api.post('/classrooms', data),
  updateClassroom: (id, data) => api.put(`/classrooms/${id}`, data),
  deactivateClassroom: (id) => api.patch(`/classrooms/${id}/deactivate`),
  deleteClassroom: (id) => api.patch(`/classrooms/${id}/deactivate`),
  getStudents: (id) => api.get(`/classrooms/${id}/students`),
  enrollStudent: (id, data) => api.post(`/classrooms/${id}/enroll`, data),
  getSubjects: (id) => api.get(`/classrooms/${id}/subjects`),
  updateEnrollmentStatus: (enrollmentId, status) => api.patch(`/classrooms/enrollments/${enrollmentId}/status`, { status }),
};

export const subjectsApi = {
  getSubjects: (grade) => api.get('/subjects', { params: grade ? { grade } : {} }),
  createSubject: (data) => api.post('/subjects', data),
  updateSubject: (id, data) => api.put(`/subjects/${id}`, data),
  deleteSubject: (id) => api.delete(`/subjects/${id}`),
};

export const coursesApi = {
  getAssignments: (classroomId) => api.get('/courses/assignments', { params: { classroomId } }),
  createAssignment: (data) => api.post('/courses/assignments', data),
  removeAssignment: (id) => api.delete(`/courses/assignments/${id}`),
};

export const scheduleApi = {
  // Periods
  getPeriods: (academicYear) => api.get('/schedule/periods', { params: { academicYear } }),
  createPeriods: (data) => api.post('/schedule/periods', data),
  updatePeriod: (id, data) => api.put(`/schedule/periods/${id}`, data),
  deletePeriod: (id) => api.delete(`/schedule/periods/${id}`),
  
  // Timetable
  getTimetable: (classroomId, academicYear) => api.get('/schedule/timetable', { params: { classroomId, academicYear } }),
  getTeacherTimetable: (teacherId, academicYear) => api.get(`/schedule/timetable/teacher/${teacherId}`, { params: { academicYear } }),
  createTimetableSlot: (data) => api.post('/schedule/timetable', data),
  updateTimetableSlot: (id, data) => api.put(`/schedule/timetable/${id}`, data),
  cancelTimetableSlot: (id) => api.patch(`/schedule/timetable/${id}/cancel`),

  // Exams
  getExams: (params) => api.get('/schedule/exams', { params }),
  getDatesheet: (grade, academicYear) => api.get('/schedule/exams/datesheet', { params: { grade, academicYear } }),
  createExam: (data) => api.post('/schedule/exams', data),
  updateExam: (id, data) => api.put(`/schedule/exams/${id}`, data),
  cancelExam: (id) => api.patch(`/schedule/exams/${id}/cancel`),

  // Calendar
  getCalendarEvents: (startDate, endDate, academicYear) => api.get('/schedule/calendar', { params: { startDate, endDate, academicYear } }),
  createCalendarEvent: (data) => api.post('/schedule/calendar/events', data),
  updateCalendarEvent: (id, data) => api.put(`/schedule/calendar/events/${id}`, data),
  cancelCalendarEvent: (id) => api.patch(`/schedule/calendar/events/${id}/cancel`),
};
