
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, BriefcaseBusiness, ClipboardCheck,
  Map, BookOpen, ChartNoAxesCombined, Target, UserRound,
  GraduationCap, LogOut, Sparkles
} from 'lucide-react';

function Sidebar() {
  const items = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Career Paths', path: '/careers', icon: BriefcaseBusiness },
    { name: 'Skill Assessment', path: '/assessment', icon: ClipboardCheck },
    { name: 'My Roadmap', path: '/roadmap', icon: Map },
    { name: 'Learning Resources', path: '/resources', icon: BookOpen },
    { name: 'My Progress', path: '/progress', icon: ChartNoAxesCombined },
    { name: 'Goals & Achievements', path: '/goals', icon: Target },
    { name: 'My Profile', path: '/profile', icon: UserRound }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon"><GraduationCap size={25} /></div>
        <div>
          <h2>SkillSpring</h2>
          <span>LEARN • GROW • ACHIEVE</span>
        </div>
      </div>

      <div className="sidebar-label">MENU</div>

      <nav className="sidebar-nav">
        {items.map(({ name, path, icon: Icon }) => (
          <NavLink key={path} to={path} className={({ isActive }) =>
            isActive ? 'side-link active' : 'side-link'
          }>
            <Icon size={19} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <Sparkles size={22} />
          <h4>Keep growing!</h4>
          <p>Small steps every day lead to big achievements.</p>
          <NavLink to="/roadmap">View roadmap →</NavLink>
        </div>

        <NavLink to="/login" className="logout-link">
          <LogOut size={18} />
          Sign out
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
