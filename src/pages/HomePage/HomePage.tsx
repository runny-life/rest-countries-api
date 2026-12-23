import styles from './HomePage.module.scss';
import SearchForm from '@/components/SearchForm/SearchForm.tsx';
import FilterSelect from '@/components/FilterSelect/FilterSelect.tsx';
import { useCountries } from '@/hooks/useCountries.ts';
import Card from '@/components/Card/Card.tsx';

function HomePage() {
  const { data, status } = useCountries();

  return (
    <section className={styles.section}>
      <div className={`${styles.inner} container`}>
        <div className={styles.actions}>
          <SearchForm />
          <FilterSelect />
        </div>
        {status === 'success' && (
          <ul className={styles.list} role="list">
            {data.map((item) => (
              <li key={item.alpha3Code}>
                <Card
                  name={item.name}
                  topLevelDomain={item.topLevelDomain}
                  alpha2Code={item.alpha2Code}
                  alpha3Code={item.alpha3Code}
                  callingCodes={item.callingCodes}
                  subregion={item.subregion}
                  region={item.region}
                  population={item.population}
                  demonym={item.demonym}
                  timezones={item.timezones}
                  nativeName={item.nativeName}
                  numericCode={item.numericCode}
                  flags={item.flags}
                  languages={item.languages}
                  translations={item.translations}
                  flag={item.flag}
                  independent={item.independent}
                  capital={item.capital}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default HomePage;
