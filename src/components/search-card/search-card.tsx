import { Properties } from '@/properties/Properties';

import likeIco from '../../../public/like32.png';
import viewIco from '../../../public/view64.png';

import styles from './search-card.module.css';

export const SearchCard = (): React.JSX.Element => {
  return (
    <div className={styles.cardContainer}>
      <div>
        <span className={styles.cardText}>
          {Properties.lang.dict?.notebook.notebook + ':\u00A0'}
        </span>
        <span className={styles.cardLink}>sdsadwwweqw66456yg553f4343</span>
      </div>
      <div>
        <span className={styles.cardText}>
          {Properties.lang.dict?.notebook.create + ':\u00A0'}
        </span>
        <span className={styles.cardText}>{'20.01.2026'}</span>
      </div>
      <div>
        <span className={styles.cardText}>
          {Properties.lang.dict?.notebook.name + ':\u00A0'}
        </span>
        <span className={styles.cardText}>{'Name of notebook'}</span>
      </div>
      <div>
        <span className={styles.cardText}>
          {Properties.lang.dict?.notebook.hashtags + ':\u00A0'}
        </span>
        <span className={styles.cardText}>{'Hash tags'}</span>
      </div>
      <div>
        <span className={styles.cardText}>
          {Properties.lang.dict?.notebook.description + ':\u00A0'}
        </span>
        <span className={styles.cardText}>{'Description'}</span>
      </div>
      <span className={styles.cardLink}>
        {Properties.lang.dict?.searchPanel.additional}
      </span>
      <div className={styles.infoContainer}>
        <div className={styles.icoContainer}>
          <img className={styles.icoImage} src={viewIco} alt="view icon" />
          <span className={styles.icoText}>{12}</span>
        </div>
        <div className={styles.icoContainer}>
          <img className={styles.icoImage} src={likeIco} alt="like icon" />
          <span className={styles.icoText}>{12}</span>
        </div>
      </div>
    </div>
  );
};
