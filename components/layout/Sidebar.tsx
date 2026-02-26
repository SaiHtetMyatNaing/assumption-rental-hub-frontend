'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

const adminNav: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/dashboard/equipment', label: 'Equipment', icon: '🔧' },
  { href: '/dashboard/rentals', label: 'Rentals', icon: '📋' },
  { href: '/dashboard/users', label: 'Users', icon: '👥' },
];

const borrowerNav: NavItem[] = [
  { href: '/equipment', label: 'Browse Equipment', icon: '🔍' },
  { href: '/my-rentals', label: 'My Rentals', icon: '📋' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const nav = user.role === 'Admin' ? adminNav : borrowerNav;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">R</div>
        <div>
          <h1>RentalHub</h1>
          <span>Equipment Management</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">{user.role === 'Admin' ? 'Admin Menu' : 'Menu'}</div>
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${pathname === item.href || pathname.startsWith(item.href + '/') ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
          <div>
            <div className="user-name">{user.name}</div>
            <span className="user-role">{user.role}</span>
          </div>
        </div>
        <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={logout}>
          🚪 Sign Out
        </button>
      </div>
    </aside>
  );
}
