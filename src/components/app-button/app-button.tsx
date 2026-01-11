import styles from './app-button.module.css';

export type TButtonProps = {
  caption: string;
};

export const AppButton = (props: TButtonProps): React.JSX.Element => {
  return <button className={styles.button}>{props.caption}</button>;
};
