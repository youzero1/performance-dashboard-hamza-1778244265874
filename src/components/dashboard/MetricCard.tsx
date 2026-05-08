import { TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './MetricCard.module.css';
import type { Metric } from '@/types';

type MetricCardProps = {
  metric: Metric;
  iconMap: Record<string, any>;
};

export default function MetricCard({ metric, iconMap }: MetricCardProps) {
  const Icon = iconMap[metric.icon || 'TrendingUp'];
  const TrendIcon = metric.changeType === 'increase' ? TrendingUp : TrendingDown;
  
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={clsx(styles.icon, styles[metric.color || 'primary'])}>
          <Icon size={24} />
        </div>
        {metric.change !== undefined && (
          <div className={clsx(
            styles.trend,
            metric.changeType === 'increase' ? styles.trendUp : styles.trendDown
          )}>
            <TrendIcon size={16} />
            <span>{Math.abs(metric.change)}%</span>
          </div>
        )}
      </div>
      <div className={styles.value}>{metric.value}</div>
      <div className={styles.label}>{metric.label}</div>
    </div>
  );
}