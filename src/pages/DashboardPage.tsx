import MetricCard from '@/components/dashboard/MetricCard';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import ProjectCard from '@/components/dashboard/ProjectCard';
import Chart from '@/components/dashboard/Chart';
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingBag, Target } from 'lucide-react';
import styles from './DashboardPage.module.css';
import type { Metric, Project, Activity, ChartData } from '@/types';

const metrics: Metric[] = [
  {
    id: '1',
    label: 'Total Revenue',
    value: '$45,231',
    change: 12.5,
    changeType: 'increase',
    icon: 'DollarSign',
    color: 'primary'
  },
  {
    id: '2',
    label: 'New Users',
    value: '1,234',
    change: 8.2,
    changeType: 'increase',
    icon: 'Users',
    color: 'secondary'
  },
  {
    id: '3',
    label: 'Total Orders',
    value: '856',
    change: -3.1,
    changeType: 'decrease',
    icon: 'ShoppingBag',
    color: 'warning'
  },
  {
    id: '4',
    label: 'Conversion Rate',
    value: '3.45%',
    change: 1.2,
    changeType: 'increase',
    icon: 'Target',
    color: 'danger'
  }
];

const projects: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Modernize the company website with new UI/UX',
    status: 'active',
    progress: 65,
    dueDate: '2024-03-15',
    team: ['John', 'Sarah', 'Mike']
  },
  {
    id: '2',
    name: 'Mobile App Development',
    description: 'Build native iOS and Android applications',
    status: 'active',
    progress: 40,
    dueDate: '2024-04-20',
    team: ['Emma', 'David', 'Lisa']
  },
  {
    id: '3',
    name: 'Marketing Campaign',
    description: 'Q1 2024 product launch campaign',
    status: 'completed',
    progress: 100,
    dueDate: '2024-02-01',
    team: ['Alex', 'Rachel']
  }
];

const activities: Activity[] = [
  {
    id: '1',
    user: 'John Doe',
    action: 'created',
    target: 'New project proposal',
    timestamp: '2 hours ago',
    type: 'create'
  },
  {
    id: '2',
    user: 'Sarah Smith',
    action: 'updated',
    target: 'Website redesign mockups',
    timestamp: '4 hours ago',
    type: 'update'
  },
  {
    id: '3',
    user: 'Mike Johnson',
    action: 'commented on',
    target: 'API documentation',
    timestamp: '1 day ago',
    type: 'comment'
  },
  {
    id: '4',
    user: 'Emma Wilson',
    action: 'deleted',
    target: 'Old backup files',
    timestamp: '2 days ago',
    type: 'delete'
  }
];

const chartData: ChartData[] = [
  { label: 'Jan', value: 12000 },
  { label: 'Feb', value: 19000 },
  { label: 'Mar', value: 15000 },
  { label: 'Apr', value: 25000 },
  { label: 'May', value: 22000 },
  { label: 'Jun', value: 30000 }
];

const iconMap = {
  DollarSign,
  Users,
  ShoppingBag,
  Target,
  TrendingUp,
  TrendingDown
};

export default function DashboardPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard Overview</h1>
        <p className={styles.subtitle}>Welcome back! Here's what's happening with your business today.</p>
      </div>
      
      <div className={styles.metrics}>
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} iconMap={iconMap} />
        ))}
      </div>
      
      <div className={styles.content}>
        <div className={styles.mainColumn}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Revenue Overview</h2>
            <Chart data={chartData} />
          </section>
          
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Active Projects</h2>
            <div className={styles.projects}>
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        </div>
        
        <div className={styles.sideColumn}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Recent Activity</h2>
            <ActivityFeed activities={activities} />
          </section>
        </div>
      </div>
    </div>
  );
}