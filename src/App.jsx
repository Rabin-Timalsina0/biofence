import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Simulation from './pages/Simulation.jsx'
import Analyst from './pages/Analyst.jsx'
import RangerOps from './pages/RangerOps.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="simulation" element={<Simulation />} />
        <Route path="analyst" element={<Analyst />} />
        <Route path="ranger-ops" element={<RangerOps />} />
      </Route>
    </Routes>
  )
}
