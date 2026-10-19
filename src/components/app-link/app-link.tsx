import { Link } from 'react-router-dom';

import styles from './app-link.module.css';

export type TAppLinkProps = {
  caption: string;
  navigateTo: string;
};

export const AppLink = (props: TAppLinkProps): React.JSX.Element => {
  return (
    <Link className={styles.text} to={props.navigateTo}>
      {props.caption}
    </Link>
  );
};
