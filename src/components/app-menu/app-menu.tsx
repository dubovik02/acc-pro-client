import GUIDGenerator from '@/utils/GUIDGenerator';

import { AppMenuItem } from '../app-menu-item/app-menu-item';

import type { TAppMenuItemProps } from '../app-menu-item/app-menu-item';

import styles from './app-menu.module.css';

export type TAppMenuProps = {
  menuItems: TAppMenuItemProps[];
};

export const AppMenu = (props: TAppMenuProps): React.JSX.Element => {
  return (
    <div className={styles.menuContainer}>
      {props.menuItems.map((item) => {
        return (
          <AppMenuItem
            action={item.action}
            caption={item.caption}
            icon={item.icon}
            key={GUIDGenerator.createId()}
          />
        );
      })}
    </div>
  );
};
