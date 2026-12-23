import styles from './FilterSelect.module.scss';
import ArrowDownIcon from '@/components/Icons/ArrowDownIcon.tsx';

function FilterSelect() {
  const REGIONS = ['Africa', 'America', 'Asia', 'Europe', 'Oceania'];

  return (
    <div className={styles.filter}>
      <button className={styles.select} type="button">
        Filter by Region
        <ArrowDownIcon />
      </button>
      <div className={styles.dropdown}>
        <ul className={styles.list} role="list">
          {REGIONS.map((region, index) => (
            <li key={index}>
              <button className={styles.regionButton} type="button">
                {region}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default FilterSelect;
