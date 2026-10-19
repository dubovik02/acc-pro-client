import { Properties } from '@/properties/Properties';
import { RoutePath } from '@/utils/route-config';
import { NavLink, useNavigate } from 'react-router-dom';

import logo from '../../../public/logo.png';
import loginIco from '../../../public/sign-in.png';
import worldIco from '../../../public/world24.png';

import styles from './app-header.module.css';

type TAppHeaderProps = {
  onLanguageClick: () => void;
};

export const AppHeader = (props: TAppHeaderProps): React.JSX.Element => {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <nav className={`${styles.menu}`}>
        <div className={styles.groupMenu}>
          <NavLink className={styles.link} to={'/'}>
            <img className={styles.logo} src={logo} alt="logo" />
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.link_active}` : `${styles.link}`
            }
            to={'/'}
          >
            <p>{Properties.lang.dict?.header.mainTitle}</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.link_active}` : `${styles.link}`
            }
            to={'/search'}
          >
            <p>{Properties.lang.dict?.header.searchTitle}</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.link_active}` : `${styles.link}`
            }
            to={'/sandbox'}
          >
            <p>{Properties.lang.dict?.header.sandBoxTitle}</p>
          </NavLink>
        </div>
        <div className={styles.groupMenu}>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.link_active}` : `${styles.link}`
            }
            to={'/login'}
          >
            <button
              className={styles.iconButton}
              onClick={() => void navigate(RoutePath.login)}
            >
              <img className={styles.iconNormal} src={loginIco} alt="login" />
              <span className={styles.iconnText}>
                {Properties.lang.dict?.header.login}
              </span>
            </button>
          </NavLink>
          <button
            className={styles.iconButton}
            onClick={() => {
              if (props.onLanguageClick instanceof Function) {
                props.onLanguageClick.call(this);
              }
            }}
          >
            <img className={styles.iconNormal} src={worldIco} alt="languages" />
            <span className={styles.iconnText}>
              {Properties.lang.dict?.meta.displayLang}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};
