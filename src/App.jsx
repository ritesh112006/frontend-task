// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import ProjectListPage from './pages/ProjectListPage';
import DPRFormPage from './pages/DPRFormPage';

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public route */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected routes — wrapped in Layout (with Navbar) */}
            <Route
              path="/projects"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ProjectListPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dpr"
              element={
                <ProtectedRoute>
                  <Layout>
                    <DPRFormPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dpr/:projectId"
              element={
                <ProtectedRoute>
                  <Layout>
                    <DPRFormPage />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Catch-all → login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
