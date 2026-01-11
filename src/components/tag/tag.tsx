import styles from './tag.module.css';

export type TTagProps = {
  caption: string;
  onClick?: () => void;
  to?: string;
};

export const Tag = (props: TTagProps): React.JSX.Element => {
  return (
    <span
      className={styles.tag}
      onClick={() => {
        props.onClick?.call(this);
      }}
    >
      {props.caption}
    </span>
  );
};
