// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';

/**
 * Hjelpekomponent: Sørger for at siden alltid starter øverst ved navigering.
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * HelpPage integrert direkte for enkelhet
 */
const HelpPage = () => (
  <div className="container">
    <div className="page-header">
      <h2>Hjelp</h2>
      <p className="subtitle">Alt du trenger å vite om IT-støtte portalen.</p>
    </div>
    <div className="content-grid">
      <div className="form-card">
        <h3>Hvordan sende forespørsel?</h3>
        <p>Gå til <strong>Hjem</strong>, fyll ut skjemaet og trykk på den gule knappen. Din sak vil da dukke opp i listen til høyre.</p>
        <br />
        <h3>Hva betyr statusene?</h3>
        <p><strong>Ny:</strong> Vi har mottatt saken.<br />
           <strong>Behandles:</strong> En tekniker ser på saken.<br />
           <strong>Løst:</strong> Problemet er fikset!</p>
      </div>
      <div className="list-card">
        <h3>Ofte stilte spørsmål</h3>
        <div className="request-item">
          <strong>Glemt passord?</strong>
          <p>Bruk selvbetjeningsportalen på skolens nettside.</p>
        </div>
        <div className="request-item">
          <strong>WiFi problemer?</strong>
          <p>Sørg for at du bruker korrekt elev-passord og brukernavn ved pålogging.</p>
        </div>
      </div>
    </div>
  </div>
);

function App() {
  const [requests, setRequests] = useState([]);

  // Last data fra localStorage
  useEffect(() => {
    const saved = localStorage.getItem('it-support-requests');
    if (saved) {
      try {
        setRequests(JSON.parse(saved));
      } catch (e) {
        console.error("Feil ved parsing av data", e);
      }
    }
  }, []);

  // Lagre data til localStorage
  useEffect(() => {
    localStorage.setItem('it-support-requests', JSON.stringify(requests));
  }, [requests]);

  const addRequest = (newRequest) => {
    const requestWithId = {
      ...newRequest,
      id: Date.now().toString(),
      status: 'Ny',
      dato: new Date().toLocaleDateString('no-NO'),
      tid: new Date().toLocaleTimeString('no-NO', { hour: '2-digit', minute: '2-digit' })
    };
    setRequests(prev => [requestWithId, ...prev]);
  };

  const updateRequestStatus = (id, newStatus) => {
    setRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
  };

  const deleteRequest = (id) => {
    if (window.confirm("Vil du slette denne forespørselen permanent?")) {
      setRequests(prev => prev.filter(req => req.id !== id));
    }
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        
        <header className="header">
          <div className="header-content">
            <div className="logo">
              <h1>IT SUPPORT</h1>
              <p className="tagline">support for elever</p>
            </div>
            
            <nav className="nav">
              <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                HJEM
              </NavLink>
              <NavLink to="/admin" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                ADMIN
              </NavLink>
              <NavLink to="/help" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                HJELP
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <div className="container">
                <HomePage requests={requests} addRequest={addRequest} />
              </div>
            } />
            <Route path="/admin" element={
              <div className="admin-container">
                <AdminPage 
                  requests={requests} 
                  updateRequestStatus={updateRequestStatus} 
                  deleteRequest={deleteRequest} 
                />
              </div>
            } />
            <Route path="/help" element={<HelpPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <div className="footer-content">
            <p className="copyright">
              © {new Date().getFullYear()} IT SUPPORT PORTAL • ELEV-ASSISTANSE
            </p>
          </div>
        </footer>

      </div>
    </Router>
  );
}

export default App;