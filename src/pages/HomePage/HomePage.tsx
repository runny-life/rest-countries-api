import styles from './HomePage.module.scss';
import SearchForm from '@/components/SearchForm/SearchForm.tsx';
import FilterSelect from '@/components/FilterSelect/FilterSelect.tsx';

function HomePage() {
  return (
    <section className={styles.section}>
      <div className={`${styles.inner} container`}>
        <div className={styles.actions}>
          <SearchForm />
          <FilterSelect />
        </div>
      </div>
    </section>
  );
}

export default HomePage;
