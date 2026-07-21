import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import GroqModal from './components/GroqModal';
import Dashboard from './pages/Dashboard';
import ComplaintList from './pages/ComplaintList';
import NewComplaint from './pages/NewComplaint';
import ComplaintDetail from './pages/ComplaintDetail';
import CapaList from './pages/CapaList';

export function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <div className="content-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/complaints" element={<ComplaintList />} />
              <Route path="/complaints/:id" element={<ComplaintDetail />} />
              <Route path="/ingestion" element={<NewComplaint />} />
              <Route path="/capa" element={<CapaList />} />
            </Routes>
          </main>
        </div>
        <GroqModal />
      </div>
    </Router>
  );
}

export default App;
