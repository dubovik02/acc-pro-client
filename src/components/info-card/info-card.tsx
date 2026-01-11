import styles from './info-card.module.css';

export type TInfoCardProps = {
  iconPath: string;
  title: string;
  description: string;
};

export const InfoCard = (props: TInfoCardProps): React.JSX.Element => {
  return (
    <div className={styles.container}>
      <img src={props.iconPath} alt="icon" className={styles.icon} />
      <h3 className={styles.title}>{props.title}</h3>
      <p className={styles.text}>{props.description}</p>
    </div>
  );
};
