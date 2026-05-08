import { Plus } from 'lucide-react';
import ProjectCard from '@/components/dashboard/ProjectCard';
import styles from './ProjectsPage.module.css';
import type { Project } from '@/types';

const projects: Project[] = [
  {
    id: '1',
    name: 'E-commerce Platform',
    description: 'Complete online shopping solution with payment integration',
    status: 'active',
    progress: 75,
    dueDate: '2024-03-30',
    team: ['John', 'Sarah', 'Mike', 'Emma']
  },
  {
    id: '2',
    name: 'Data Analytics Dashboard',
    description: 'Real-time analytics and reporting system',
    status: 'active',
    progress: 45,
    dueDate: '2024-04-15',
    team: ['David', 'Lisa', 'Alex']
  },
  {
    id: '3',
    name: 'Customer Support Portal',
    description: 'Ticketing system with knowledge base',
    status: 'on-hold',
    progress: 30,
    dueDate: '2024-05-01',
    team: ['Rachel', 'Tom']
  },
  {
    id: '4',
    name: 'Mobile Banking App',
    description: 'Secure banking application for iOS and Android',
    status: 'completed',
    progress: 100,
    dueDate: '2024-02-15',
    team: ['Sarah', 'Mike', 'John', 'Emma', 'David']
  },
  {
    id: '5',
    name: 'HR Management System',
    description: 'Employee management and payroll processing',
    status: 'active',
    progress: 60,
    dueDate: '2024-03-25',
    team: ['Lisa', 'Alex', 'Tom']
  },
  {
    id: '6',
    name: 'Inventory Management',
    description: 'Stock tracking and automated reordering system',
    status: 'active',
    progress: 85,
    dueDate: '2024-03-10',
    team: ['Rachel', 'John', 'David']
  }
];

export default function ProjectsPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Projects</h1>
          <p className={styles.description}>Manage and track all your ongoing projects</p>
        </div>
        <button className={styles.addButton}>
          <Plus size={20} />
          <span>New Project</span>
        </button>
      </div>
      
      <div className={styles.filters}>
        <button className={styles.filterButton}>All Projects</button>
        <button className={styles.filterButton}>Active</button>
        <button className={styles.filterButton}>Completed</button>
        <button className={styles.filterButton}>On Hold</button>
      </div>
      
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}