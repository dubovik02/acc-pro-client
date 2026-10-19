import { Properties } from '@/properties/Properties';
import { NavLink } from 'react-router-dom';

import mailIco from '../../../public/mail.png';
import hostIco from '../../../public/monitor.png';

import styles from './app-footer.module.css';

export const AppFooter = (): React.JSX.Element => {
  const siteText = '2024 - ' + new Date().getFullYear() + ' ' + Properties.site.name;
  return (
    <div className={styles.footer}>
      <span className={styles.text}>&copy;{siteText}</span>
      <NavLink className={styles.link} to={Properties.site.host}>
        <img className={styles.ico} src={hostIco} alt="host ico" />
        <span className={styles.text}>{Properties.site.url}</span>
      </NavLink>
      <NavLink className={styles.link} to={`mailto:${Properties.site.email}`}>
        <img className={styles.ico} src={mailIco} alt="mail ico" />
        <span className={styles.text}>{Properties.site.email}</span>
      </NavLink>
    </div>
  );
};
