import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import JobDetails from './pages/JobDetails';
import EmployerDashboard from './pages/EmployerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 font-sans">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs/:id" element={<JobDetails />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute allowedRoles={['employer']} />}>
              <Route path="/dashboard" element={<EmployerDashboard />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>

          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
// auto change 0
// auto change 1
// auto change 2
// auto change 3
// auto change 4
// auto change 5
// auto change 6
// auto change 7
// auto change 8
// auto change 9
// auto change 10
// auto change 11
// auto change 12
// auto change 13
// auto change 14
// auto change 15
// auto change 16
// auto change 17
// auto change 18
// auto change 19
// auto change 20
// auto change 21
// auto change 22
// auto change 23
// auto change 24
// auto change 25
// auto change 26
// auto change 27
// auto change 28
// auto change 29
// auto change 0
// auto change 1
// auto change 2
// auto change 3
// auto change 4
// auto change 5
// auto change 6
// auto change 7
// auto change 8
// auto change 9
// auto change 10
// auto change 11
// auto change 12
// auto change 13
// auto change 14
// auto change 15
// auto change 16
// auto change 17
// auto change 18
// auto change 19
// auto change 20
// auto change 21
// auto change 22
// auto change 23
// auto change 24
// auto change 25
// auto change 26
// auto change 27
// auto change 28
// auto change 29
