import { InfoCard } from '@/components/info-card/info-card';
import { SearchInput } from '@/components/search-input/search-input';
import { Tag } from '@/components/tag/tag';
import { Properties } from '@/properties/Properties';

import suggestIco from '../../../public/idea256.png';
import issueIco from '../../../public/issue256.png';
import shareIco from '../../../public/paper-plane256.png';

import styles from './brief.module.css';

export const Brief = (): React.JSX.Element => {
  return (
    <section className={styles.container}>
      <div className={styles.brief}>
        <h1 className={styles.briefTitle}>{Properties.lang.dict?.main.briefTitle}</h1>
        <p className={styles.briefSubTitle}>
          {Properties.lang.dict?.main.briefSubTitle}
        </p>
        <div className={styles.serachContainer}>
          <SearchInput></SearchInput>
          <div className={styles.tagsContainer}>
            <Tag caption="Обязательства" />
            <Tag caption="Учет" />
            <Tag caption="Учет" />
            <Tag caption="АУБУ" />
          </div>
        </div>
      </div>
      <div className={styles.infoContainer}>
        <h2 className={styles.infoTitle}>{Properties.lang.dict?.main.libraryTitle}</h2>
        <div className={styles.cardsContainer}>
          <InfoCard
            iconPath={issueIco}
            title={Properties.lang.dict?.main.librarySearch ?? ''}
            description={Properties.lang.dict?.main.libraryText ?? ''}
          />
          <InfoCard
            iconPath={suggestIco}
            title={Properties.lang.dict?.main.librarySuggest ?? ''}
            description={Properties.lang.dict?.main.librarySuggestText ?? ''}
          />
          <InfoCard
            iconPath={shareIco}
            title={Properties.lang.dict?.main.libraryShare ?? ''}
            description={Properties.lang.dict?.main.libraryShareText ?? ''}
          />
        </div>
      </div>
      <div className={`${styles.infoContainer} + ' ' + ${styles.themeBlack}`}>
        <h3 className={`${styles.infoTitle} + ' ' + ${styles.themeBlack}`}>
          {Properties.lang.dict?.main.accountTitle}
        </h3>
        <div className={styles.pictureTextContainer}>
          <img
            src={Properties.lang.dict?.pictures.account}
            alt="account pic"
            className={styles.picture}
          />
          <div className={styles.textContainer}>
            <p className={styles.text}>{Properties.lang.dict?.main.accountP1}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.accountP2}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.accountP3}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.accountP4}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.accountP5}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.accountP6}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.accountP7}</p>
          </div>
        </div>
      </div>
      <div className={styles.infoContainer}>
        <h3 className={styles.infoTitle}>
          {Properties.lang.dict?.main.doubleEntryTitle}
        </h3>
        <div className={styles.pictureTextContainer}>
          <img
            src={Properties.lang.dict?.pictures.flows}
            alt="flow pic"
            className={styles.pictureLarge}
          />
          <div className={styles.textContainer}>
            <p className={styles.text}>{Properties.lang.dict?.main.doubleEntryP1}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.doubleEntryP2}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.doubleEntryP3}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.doubleEntryP4}</p>
            <p className={styles.text}>{Properties.lang.dict?.main.doubleEntryP5}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
