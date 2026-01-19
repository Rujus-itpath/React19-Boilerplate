import { Link } from 'react-router-dom';

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-header">
        <h3>Navigation</h3>
        <button onClick={onClose} className="close-btn">
          ×
        </button>
      </div>
      
      <nav className="sidebar-nav">
        <Link to="/" onClick={onClose}>Dashboard</Link>
        <Link to="/jobs" onClick={onClose}>Jobs</Link>
        <Link to="/profile" onClick={onClose}>Profile</Link>
        <Link to="/settings" onClick={onClose}>Settings</Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
