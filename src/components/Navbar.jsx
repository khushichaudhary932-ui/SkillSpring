
import { useState } from 'react';
import { Search, Bell, Sun, ChevronDown } from 'lucide-react';
import { useLocation } from 'react-router-dom';

function Navbar() {
  const [search, setSearch] = useState('');
  const location = useLocation();

  const pageNames = {
    '/dashboard': 'Dashboard',
    '/careers': 'Career Paths',
    '/assessment': 'Skill Assessment',
    '/roadmap': 'My Roadmap',
    '/resources': 'Learning Resources',
    '/progress': 'My Progress',
    '/goals': 'Goals & Achievements',
    '/profile': 'My Profile'
  };

  return (
    <header className="topbar">
      <div className="topbar-title">
        <span>Workspace</span>
        <h3>{pageNames[location.pathname] || 'Dashboard'}</h3>
      </div>

      <div className="topbar-right">
        <div className="top-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search skills, careers and resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="icon-button" aria-label="Theme">
          <Sun size={20} />
        </button>

        <button className="icon-button notification" aria-label="Notifications">
          <Bell size={20} />
          <span></span>
        </button>

        <div className="user-mini">
          <div className="avatar">S</div>
          <div>
            <strong>Student</strong>
            <small>My Account</small>
          </div>
          <ChevronDown size={15} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;

