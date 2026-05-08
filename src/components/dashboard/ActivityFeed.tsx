import { Activity as ActivityIcon, Edit, MessageCircle, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import styles from './ActivityFeed.module.css';
import type { Activity } from '@/types';

type ActivityFeedProps = {
  activities: Activity[];
};

const typeIcons = {
  create: ActivityIcon,
  update: Edit,
  delete: Trash2,
  comment: MessageCircle
};

const typeColors = {
  create: 'primary',
  update: 'secondary',
  delete: 'danger',
  comment: 'warning'
};

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className={styles.feed}>
      {activities.map((activity) => {
        const Icon = typeIcons[activity.type];
        const colorClass = typeColors[activity.type];
        
        return (
          <div key={activity.id} className={styles.item}>
            <div className={clsx(styles.icon, styles[colorClass])}>
              <Icon size={16} />
            </div>
            <div className={styles.content}>
              <div className={styles.text}>
                <span className={styles.user}>{activity.user}</span>
                <span> {activity.action} </span>
                <span className={styles.target}>{activity.target}</span>
              </div>
              <div className={styles.timestamp}>{activity.timestamp}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}