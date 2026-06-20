import { ThemeProvider, useTheme } from './context/ThemeContext';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import About from './pages/About';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Onboarding from './pages/Onboarding';
import Roadmap from './pages/Roadmap';
import Chat from './pages/Chat';
import Projects from './pages/Projects';
import Resources from './pages/Resources';
import Profile from './pages/Profile';

import Navbar from './components/Navbar';
import ProtectedRoute from './routes/ProtectedRoute';

function AppContent() {
  const { theme } = useTheme();

  return (
    <AuthProvider>
      <Router>
        <div
          className="min-h-screen"
          style={{
            background: 'rgb(var(--bg))',
            color: 'rgb(var(--text))'
          }}
        >
            <Navbar />

            <ToastContainer theme={theme} />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />

                <Route
                path="/onboarding"
                element={
                    <ProtectedRoute>
                    <Onboarding />
                    </ProtectedRoute>
                }
                />

                <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                    <Dashboard />
                    </ProtectedRoute>
                }
                />
                <Route path="/about" element={<About />} />

                <Route
                path="/roadmap"
                element={
                    <ProtectedRoute>
                    <Roadmap />
                    </ProtectedRoute>
                }
                />

                <Route
                path="/chat"
                element={
                    <ProtectedRoute>
                    <Chat />
                    </ProtectedRoute>
                }
                />

                <Route
                path="/projects"
                element={
                    <ProtectedRoute>
                    <Projects />
                    </ProtectedRoute>
                }
                />

                <Route
                path="/resources"
                element={
                    <ProtectedRoute>
                    <Resources />
                    </ProtectedRoute>
                }
                />

                <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                    <Profile />
                    </ProtectedRoute>
                }
                />
            </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
