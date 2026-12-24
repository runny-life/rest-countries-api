import styles from './Card.module.scss';
import type { Country } from '@/types/country.ts';
import { Link } from 'react-router';

function Card({ flag, name, population, region, capital, alpha3Code }: Country) {
  return (
    <Link className={styles.card} to={`/country/${alpha3Code}`}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={flag} alt="" />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{name}</h3>
        <div className={styles.infoWrapper}>
          <p className={styles.info}>
            Population: <span>{population.toLocaleString('en-US')}</span>
          </p>
          <p className={styles.info}>
            Region: <span>{region}</span>
          </p>
          {capital && (
            <p className={styles.info}>
              Capital: <span>{capital}</span>
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

export default Card;
