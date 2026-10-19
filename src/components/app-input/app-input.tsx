import styles from './app-input.module.css';

export type TAppInputProps = {
  caption?: string;
  inputId: string;
  inputType: string;
  placeHolder?: string;
  errorText?: string;
};

export const AppInput = (props: TAppInputProps): React.JSX.Element => {
  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor={props.inputId}>
        {props.caption}
      </label>
      <input
        className={styles.input}
        type={props.inputType}
        id={props.inputId}
        placeholder={props.placeHolder}
      />
      <span className={styles.errorText}>{props.errorText}</span>
    </div>
  );
};
