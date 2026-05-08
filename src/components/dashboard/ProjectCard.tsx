import { Calendar, Users } from 'lucide-react';
import clsx from 'clsx';
import styles from './ProjectCard.module.css';
import type { Project } from '@/types';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const statusColors = {
    active: 'active',
    completed: 'completed',
    'on-hold': 'onHold'
  };
  
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>{project.name}</h3>
        <span className={clsx(styles.status, styles[statusColors[project.status]])}>
          {project.status.replace('-', ' ')}
        </span>
      </div>
      
      <p className={styles.description}>{project.description}</p>
      
      <div className={styles.progress}>
        <div className={styles.progressHeader}>
          <span className={styles.progressLabel}>Progress</span>
          <span className={styles.progressValue}>{project.progress}%</span>
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>
      
      <div className={styles.footer}>
        <div className={styles.info}>
          <Calendar size={16} />
          <span>{new Date(project.dueDate).toLocaleDateString()}</span>
        </div>
        <div className={styles.info}>
          <Users size={16} />
          <span>{project.team.length} members</span>
        </div>
      </div>
    </div>
  );
}