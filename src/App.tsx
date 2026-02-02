import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home, Search, Plus, User, Menu } from 'lucide-react';
import Explore from './pages/Explore/Explore';
import CreateActivity from './pages/CreateActivity/CreateActivity';
import Profile from './pages/Profile/Profile';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        {/* Navigation */}
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-brand">
              <h1>Link!</h1>
            </Link>
            
            <div className="nav-links">
              <Link to="/" className="nav-link">
                <Home size={20} />
                <span>Home</span>
              </Link>
              <Link to="/explore" className="nav-link">
                <Search size={20} />
                <span>Explore</span>
              </Link>
              <Link to="/create" className="nav-link">
                <Plus size={20} />
                <span>Create</span>
              </Link>
              <Link to="/profile" className="nav-link">
                <User size={20} />
                <span>Profile</span>
              </Link>
            </div>

            <button className="mobile-menu-btn">
              <Menu size={24} />
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/create" element={<CreateActivity />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

// Home Page Component
const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Connect Through Activities</h1>
          <p>Discover amazing activities, meet new people, and create unforgettable experiences together.</p>
          <div className="hero-actions">
            <Link to="/explore" className="cta-btn primary">
              Explore Activities
            </Link>
            <Link to="/create" className="cta-btn secondary">
              Create Activity
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">
            <div className="activity-cards-preview">
              <div className="preview-card card-1"></div>
              <div className="preview-card card-2"></div>
              <div className="preview-card card-3"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose Link!</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Discover Activities</h3>
            <p>Find activities that match your interests and skill level</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Connect with People</h3>
            <p>Meet like-minded individuals and build meaningful connections</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌟</div>
            <h3>Create Experiences</h3>
            <p>Host your own activities and share your passions with others</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Local & Global</h3>
            <p>Find activities near you or explore opportunities worldwide</p>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Activities Created</p>
          </div>
          <div className="stat-item">
            <h3>2,000+</h3>
            <p>Active Users</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Cities Covered</p>
          </div>
          <div className="stat-item">
            <h3>95%</h3>
            <p>Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
