import styles from './AnalyticsPage.module.css';

export default function AnalyticsPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Analytics</h1>
      <p className={styles.description}>Detailed analytics and insights for your business.</p>
      
      <div className={styles.grid}>
        <div className={styles.card}>
          <h2>Traffic Sources</h2>
          <p>Organic Search: 45%</p>
          <p>Direct: 25%</p>
          <p>Social Media: 20%</p>
          <p>Referral: 10%</p>
        </div>
        
        <div className={styles.card}>
          <h2>User Demographics</h2>
          <p>Desktop: 60%</p>
          <p>Mobile: 35%</p>
          <p>Tablet: 5%</p>
        </div>
        
        <div className={styles.card}>
          <h2>Page Views</h2>
          <p>Today: 2,345</p>
          <p>This Week: 14,230</p>
          <p>This Month: 58,942</p>
        </div>
        
        <div className={styles.card}>
          <h2>Bounce Rate</h2>
          <p>Current: 35.2%</p>
          <p>Previous: 38.5%</p>
          <p>Change: -3.3%</p>
        </div>
      </div>
    </div>
  );
}