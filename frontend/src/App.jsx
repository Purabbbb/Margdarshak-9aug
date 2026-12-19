import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import LoginPage from './pages/login.jsx'
import SignupPage from './pages/signup.jsx'
import Dashboard from './pages/dashboard.jsx'
import TeacherDashboard from './pages/teacher-dashboard.jsx'
import TeacherResumeAnalysis from './pages/teacher-resume-analysis.jsx'
import LandingPage from './pages/LandingPage.jsx'

function LandingRoute() {
  const navigate = useNavigate()

  return (
    <LandingPage
      onLogin={() => navigate('/dashboard')}
      onSignup={() => navigate('/dashboard')}
      onTeacherLogin={() => navigate('/teacher/dashboard')}
    />
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingRoute />} />
      <Route path="/login" element={<LoginPage role="student" />} />
      <Route path="/signup" element={<SignupPage role="student" />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/teacher-login" element={<LoginPage role="teacher" />} />
      <Route path="/teacher-signup" element={<SignupPage role="teacher" />} />
      <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
      <Route path="/teacher/analyze" element={<TeacherResumeAnalysis />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
