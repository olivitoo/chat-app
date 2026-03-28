import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Feed from './pages/Feed';
import Home from './pages/Home';
import RequireAuth from './components/RequireAuth';
import AuthRedirect from './components/AuthRedirect';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Routes>
            <Route path="/login" element={
              <AuthRedirect to="/feed">
                <Login />
              </AuthRedirect>
            } />
            <Route path="/register" element={
              <AuthRedirect to="/feed">
                <Register />
              </AuthRedirect>
            } />
            <Route path="/profile" element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            } />
            <Route path="/feed" element={
              <RequireAuth>
                <Feed />
              </RequireAuth>
            } />
<Route path="/" element={
              <RequireAuth>
                <Home />
              </RequireAuth>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
