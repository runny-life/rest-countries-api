import styles from './SearchForm.module.scss';
import { useId } from 'react';
import SearchIcon from '@/components/Icons/SearchIcon.tsx';

function SearchForm() {
  const searchInputId = useId();

  return (
    <form className={styles.form} noValidate>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={searchInputId}>
          Searching for a country
        </label>
        <button className={styles.submit} type="submit">
          <SearchIcon />
        </button>
        <input
          className={styles.input}
          id={searchInputId}
          type="search"
          name="search"
          placeholder="Search for a country…"
        />
      </div>
    </form>
  );
}

export default SearchForm;
