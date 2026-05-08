import { Save } from 'lucide-react';
import styles from './SettingsPage.module.css';

export default function SettingsPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Settings</h1>
      <p className={styles.description}>Manage your account and application preferences</p>
      
      <div className={styles.sections}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Profile Information</h2>
          <div className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Full Name</label>
              <input type="text" className={styles.input} defaultValue="John Doe" />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Email Address</label>
              <input type="email" className={styles.input} defaultValue="john.doe@example.com" />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Role</label>
              <select className={styles.input}>
                <option>Administrator</option>
                <option>Manager</option>
                <option>User</option>
              </select>
            </div>
          </div>
        </section>
        
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Notifications</h2>
          <div className={styles.toggleGroup}>
            <label className={styles.toggle}>
              <input type="checkbox" defaultChecked />
              <span>Email notifications</span>
            </label>
            <label className={styles.toggle}>
              <input type="checkbox" defaultChecked />
              <span>Push notifications</span>
            </label>
            <label className={styles.toggle}>
              <input type="checkbox" />
              <span>SMS notifications</span>
            </label>
          </div>
        </section>
        
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Security</h2>
          <div className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Current Password</label>
              <input type="password" className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>New Password</label>
              <input type="password" className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Confirm New Password</label>
              <input type="password" className={styles.input} />
            </div>
          </div>
        </section>
        
        <div className={styles.actions}>
          <button className={styles.saveButton}>
            <Save size={20} />
            <span>Save Changes</span>
          </button>
          <button className={styles.cancelButton}>Cancel</button>
        </div>
      </div>
    </div>
  );
}