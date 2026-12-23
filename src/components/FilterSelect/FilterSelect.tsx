import styles from './FilterSelect.module.scss';
import ArrowDownIcon from '@/components/Icons/ArrowDownIcon.tsx';
import type { Region } from '@/types/country.ts';

export interface RegionOption {
  label: string;
  value: Region;
}

const REGIONS: RegionOption[] = [
  { label: 'Africa', value: 'Africa' },
  { label: 'America', value: 'Americas' },
  { label: 'Asia', value: 'Asia' },
  { label: 'Europe', value: 'Europe' },
  { label: 'Oceania', value: 'Oceania' },
];

function FilterSelect() {
  return (
    <div className={styles.filter}>
      <button className={styles.select} type="button">
        Filter by Region
        <ArrowDownIcon />
      </button>
      <div className={styles.dropdown}>
        <ul className={styles.list} role="list">
          {REGIONS.map((region) => (
            <li key={region.value}>
              <button className={styles.regionButton} type="button">
                {region.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default FilterSelect;
