import styles from './CardPage.module.scss';
import { Link, useParams } from 'react-router';
import { useCountries } from '@/hooks/useCountries.ts';
import type { Country } from '@/types/country.ts';
import ArrowLeft from '@/components/Icons/ArrowLeft.tsx';

function CardPage() {
  const { id } = useParams();
  const { data } = useCountries();

  const searchCountry = (country: Country[], id: string) => {
    return country.find((item: Country) => String(item.alpha3Code) === id);
  };

  const country = searchCountry(data, String(id));

  return (
    <section className={styles.section}>
      <div className={`${styles.inner} container`}>
        <Link className={styles.button} to="/">
          <ArrowLeft />
          Back
        </Link>

        <div className={styles.body}>
          <div className={styles.imageWrapper}>
            <img className={styles.image} src={country?.flag} alt="" />
          </div>

          <div className={styles.content}>
            <h2 className={styles.name}>{country?.name}</h2>

            <div className={styles.contentWrapper}>
              <div className={styles.stats}>
                <div className={styles.infoWrapper}>
                  <p className={styles.info}>
                    Native Name: <span>{country?.nativeName}</span>
                  </p>
                  <p className={styles.info}>
                    Population: <span>{country?.population.toLocaleString('en-US')}</span>
                  </p>
                  <p className={styles.info}>
                    Region: <span>{country?.region}</span>
                  </p>
                  <p className={styles.info}>
                    Sub Region: <span>{country?.subregion}</span>
                  </p>
                  {country?.capital && (
                    <p className={styles.info}>
                      Capital: <span>{country?.capital}</span>
                    </p>
                  )}
                </div>
                <div className={styles.infoWrapper}>
                  <p className={styles.info}>
                    Top Level Domain: <span>{country?.topLevelDomain}</span>
                  </p>
                  {country?.currencies && (
                    <p className={styles.info}>
                      Currencies:{' '}
                      {country?.currencies.map((currency, index, array) => (
                        <span key={currency.name}>
                          {currency.name}
                          {index < array.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </p>
                  )}
                  <p className={styles.info}>
                    Languages:
                    {country?.languages.map((language, index, array) => (
                      <span key={language.name}>
                        {language.name}
                        {index < array.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              {country?.borders && (
                <div className={styles.countries}>
                  <h3 className={styles.subtitle}>Border Countries:</h3>
                  <ul className={styles.list} role="list">
                    {country?.borders?.map((item) => (
                      <li key={item}>
                        <Link className={styles.link} to={`/country/${item}`}>
                          {searchCountry(data, item)?.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CardPage;
