
import './Sidebar.css'

function Sidebar({ activePage, setActivePage }) {

  const menuItems = [
    'Dashboard',
    'My Profile',
    'DSA Tracker',
    'AI Interview',
    'Resume Analysis',
    'Progress'
  ]

  return (
    <aside className="sidebar">

      <h2 className="logo">PlacementPilot.</h2>

      <p className="menu-title">MENU</p>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            className={activePage === item ? 'active' : ''}
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        Your career, your control.
      </div>

    </aside>
  )
}

export default Sidebar
