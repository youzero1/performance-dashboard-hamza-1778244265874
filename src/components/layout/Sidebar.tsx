import { NavLink } from 'react-router-dom';
import { Home, BarChart3, FolderOpen, Settings, Users, Calendar, HelpCircle, LogOut } from 'lucide-react';
import clsx from 'clsx';
import styles from './Sidebar.module.css';
import type { NavigationItem } from '@/types';

const navigation: NavigationItem[] = [
  { id: '1', label: 'Dashboard', path: '/dashboard', icon: 'Home' },
  { id: '2', label: 'Analytics', path: '/analytics', icon: 'BarChart3' },
  { id: '3', label: 'Projects', path: '/projects', icon: 'FolderOpen' },
  { id: '4', label: 'Settings', path: '/settings', icon: 'Settings' },
];

const iconMap = {
  Home,
  BarChart3,
  FolderOpen,
  Settings,
  Users,
  Calendar,
  HelpCircle,
  LogOut
};

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>D</div>
        <span className={styles.logoText}>Dashboard</span>
      </div>
      
      <nav className={styles.nav}>
        <div className={styles.navSection}>
          {navigation.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  clsx(styles.navItem, isActive && styles.active)
                }
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
        
        <div className={styles.navSection}>
          <button className={styles.navItem}>
            <HelpCircle size={20} />
            <span>Help & Support</span>
          </button>
          <button className={styles.navItem}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}