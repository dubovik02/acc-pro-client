import styles from './app-menu-item.module.css';

export type TAppMenuItemProps = {
  caption?: string;
  icon?: string;
  action: () => void;
};

export const AppMenuItem = (props: TAppMenuItemProps): React.JSX.Element => {
  return (
    <div
      className={styles.itemContainer}
      onClick={() => {
        props.action.call(this);
      }}
    >
      <img className={styles.itemIco} src={props.icon} alt="icon" />
      {props.caption ? <span>{props.caption}</span> : ''}
    </div>
  );
};
