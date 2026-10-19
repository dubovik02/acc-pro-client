import styles from './dialog-page.module.css';

export type TDialogPageProps = {
  caption?: string;
  children?: React.ReactNode;
};

export const DialogpPage = (props: TDialogPageProps): React.JSX.Element => {
  return (
    <div className={styles.container}>
      <form className={styles.form}>
        <p className={styles.title}>{props.caption}</p>
        {props.children}
      </form>
    </div>
  );
};
