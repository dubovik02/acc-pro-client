import { NavLink } from 'react-router-dom';

import styles from './app-header.module.css';

export const AppHeader = (): React.JSX.Element => {
  return (
    <header className={styles.header}>
      <nav className={`${styles.menu} p-4`}>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.link_active}` : `${styles.link}`
          }
          to={'/'}
        >
          <p>Main</p>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.link_active}` : `${styles.link}`
          }
          to={'/search'}
        >
          <p>Search</p>
        </NavLink>
      </nav>
    </header>
  );
};
