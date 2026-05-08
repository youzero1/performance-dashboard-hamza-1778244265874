import styles from './Chart.module.css';
import type { ChartData } from '@/types';

type ChartProps = {
  data: ChartData[];
};

export default function Chart({ data }: ChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div className={styles.chart}>
      <div className={styles.bars}>
        {data.map((item, index) => (
          <div key={index} className={styles.barContainer}>
            <div className={styles.barWrapper}>
              <div
                className={styles.bar}
                style={{ height: `${(item.value / maxValue) * 100}%` }}
              >
                <span className={styles.value}>
                  ${(item.value / 1000).toFixed(0)}k
                </span>
              </div>
            </div>
            <span className={styles.label}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}