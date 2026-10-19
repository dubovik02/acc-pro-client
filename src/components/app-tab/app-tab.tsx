import type { MouseEventHandler } from 'react';

import styles from './app-tab.module.css';

export type TAppTabProps = {
  id: string;
  caption: string | undefined;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  activeClassName?: string;
};

export const AppTab = (props: TAppTabProps): React.JSX.Element => {
  return (
    <li className={styles.tabContainer}>
      <a
        className={
          // styles.tabButton + ' ' + (props.activeClassName ? props.activeClassName : '')
          styles.tabButton + ' ' + (props.activeClassName ?? '')
        }
        id={props.id}
        onClick={props.onClick}
      >
        {props.caption}
      </a>
    </li>
  );
};
