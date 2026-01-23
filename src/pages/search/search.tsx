import { SearchCard } from '@/components/search-card/search-card';
import { SearchInput } from '@/components/search-input/search-input';
import { Properties } from '@/properties/Properties';

import styles from './search.module.css';

export const Search = (): React.JSX.Element => {
  return (
    <section className={styles.search}>
      <div className={styles.headerContainer}>
        <div className={styles.serachInputContainer}>
          <SearchInput />
          <div className={styles.searchParamContainer}>
            <p className={styles.text}>{Properties.lang.dict?.search.searchIn + ': '}</p>
            <p className={`${styles.searchPropsText} + ' ' + ${styles.themeActive}`}>
              {Properties.lang.dict?.search.searchDocument}
            </p>
            <p className={styles.searchPropsText}>
              {Properties.lang.dict?.search.searchHashTags}
            </p>
            <p className={styles.searchPropsText}>
              {Properties.lang.dict?.search.searchDescription}
            </p>
            <p className={styles.searchPropsText}>
              {Properties.lang.dict?.search.searchName}
            </p>
          </div>
        </div>
      </div>
      <div className={styles.resultContainer}>
        <div className={styles.resultTextContainer}>
          <span className={styles.resultTextBold}>
            {Properties.lang.dict?.searchPanel.found + ': ' + '711'}
          </span>
          <span className={styles.resultText}>
            {'\u00A0' +
              Properties.lang.dict?.searchPanel.results +
              ' ' +
              Properties.lang.dict?.searchPanel.byquery +
              ': ' +
              'Вот такой был запрос or something like it'}
          </span>
        </div>
        <div className={styles.cardsContainer}>
          <SearchCard />
          <SearchCard />
          <SearchCard />
          <SearchCard />
          <SearchCard />
          <SearchCard />
          <SearchCard />
        </div>
      </div>
    </section>
  );
};
