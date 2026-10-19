import { Properties } from '@/properties/Properties';

import { AppButton } from '../app-button/app-button';

import styles from './search-input.module.css';

export const SearchInput = (): React.JSX.Element => {
  return (
    <form className={styles.searchContainer}>
      <input
        className={styles.searchInput}
        type="text"
        placeholder={Properties.lang.dict?.search.inputSearchObject}
        autoFocus={true}
      />
      <AppButton
        onClick={() => {
          alert('Work!');
        }}
        caption={Properties.lang.dict?.search.buttonFind ?? ''}
      ></AppButton>
    </form>
  );
};
