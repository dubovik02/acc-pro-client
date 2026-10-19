import styles from './app-button.module.css';

export type TButtonProps = {
  caption: string;
  onClick: () => void;
};

export const AppButton = (props: TButtonProps): React.JSX.Element => {
  return (
    <button onClick={props.onClick} className={styles.button}>
      {props.caption}
    </button>
  );
};
