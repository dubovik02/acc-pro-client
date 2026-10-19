import { AppTab } from '../app-tab/app-tab';

import styles from './app-tab-list.module.css';

export type TAppTabContent = {
  tabIndex: string;
  tabCaption: string | undefined;
  tabContent: React.JSX.Element;
  isActive?: boolean;
};

export type TAppTabListProps = {
  tabsContent: TAppTabContent[];
};

export const AppTabList = (props: TAppTabListProps): React.JSX.Element => {
  return (
    <div className={styles['tabs-container']}>
      <div className={styles['tabs-content']}>
        {props.tabsContent.map((item) => {
          return (
            <div
              className={
                styles.item + ' ' + (item.isActive ? styles['item-active'] : '')
              }
              data-index={item.tabIndex}
              key={item.tabIndex}
            >
              {item.tabContent}
            </div>
          );
        })}
        <ul className={styles.list}>
          {props.tabsContent.map((item) => {
            return (
              <AppTab
                caption={item.tabCaption}
                id={item.tabIndex}
                activeClassName={item.isActive ? styles.activeListItem : ''}
                onClick={(e) => {
                  e.preventDefault();
                  props.tabsContent.forEach((current) => {
                    if (current.tabIndex == item.tabIndex) {
                      document
                        .getElementById(current.tabIndex)
                        ?.classList.add(styles.activeListItem);
                      current.isActive = true;
                    } else {
                      document
                        .getElementById(current.tabIndex)
                        ?.classList.remove(styles.activeListItem);
                      current.isActive = false;
                    }
                  });
                  const tabPanels = document.getElementsByClassName(styles.item);
                  for (let i = 0; i < tabPanels.length; i++) {
                    if (tabPanels.item(i)?.getAttribute('data-index') == item.tabIndex) {
                      tabPanels.item(i)?.classList.add(styles['item-active']);
                    } else {
                      tabPanels.item(i)?.classList.remove(styles['item-active']);
                    }
                  }
                }}
                key={item.tabIndex}
              ></AppTab>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
