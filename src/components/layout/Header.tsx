import { Search, Bell, User } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const currentUser = {
    name: 'John Doe',
    role: 'Administrator',
    avatar: null
  };
  
  return (
    <header className={styles.header}>
      <div className={styles.search}>
        <Search size={20} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search..."
          className={styles.searchInput}
        />
      </div>
      
      <div className={styles.actions}>
        <button className={styles.iconButton}>
          <Bell size={20} />
          <span className={styles.badge}>3</span>
        </button>
        
        <div className={styles.profile}>
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>{currentUser.name}</span>
            <span className={styles.profileRole}>{currentUser.role}</span>
          </div>
          <div className={styles.profileAvatar}>
            {currentUser.avatar ? (
              <img src={currentUser.avatar} alt={currentUser.name} />
            ) : (
              <User size={20} />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}