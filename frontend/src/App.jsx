import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import StudentDashboard from './pages/student/StudentDashboard';
import UsersPage from './pages/admin/UsersPage';
import CoursesPage from './pages/admin/CoursesPage';
import SchedulePage from './pages/admin/schedule/SchedulePage';
import TeacherSchedulePage from './pages/teacher/TeacherSchedulePage';
import TeacherExamsPage from './pages/teacher/TeacherExamsPage';
import StudentSchedulePage from './pages/student/StudentSchedulePage';
import StudentExamsPage from './pages/student/StudentExamsPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <UsersPage />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin/courses" 
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <CoursesPage />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin/schedule" 
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <SchedulePage />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/teacher/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['Teacher']}>
                <TeacherDashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/teacher/schedule" 
            element={
              <ProtectedRoute allowedRoles={['Teacher']}>
                <TeacherSchedulePage />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/teacher/exams" 
            element={
              <ProtectedRoute allowedRoles={['Teacher']}>
                <TeacherExamsPage />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/student/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['Student']}>
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/student/schedule" 
            element={
              <ProtectedRoute allowedRoles={['Student']}>
                <StudentSchedulePage />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/student/exams" 
            element={
              <ProtectedRoute allowedRoles={['Student']}>
                <StudentExamsPage />
              </ProtectedRoute>
            } 
          />

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
