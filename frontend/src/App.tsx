import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PropertyDetails from './pages/PropertyDetails';
import Login from './pages/Login';
import Admin from './pages/Admin';
import PropertyForm from './pages/PropertyForm';
import ChangePassword from './pages/ChangePassword';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/property/new" 
          element={
            <ProtectedRoute>
              <PropertyForm />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/property/edit/:id" 
          element={
            <ProtectedRoute>
              <PropertyForm />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/change-password" 
          element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
