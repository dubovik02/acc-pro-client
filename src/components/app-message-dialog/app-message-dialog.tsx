import alertIco from '../../../public/dialogs/alert.png';
import errorIco from '../../../public/dialogs/error64.png';
import infoIco from '../../../public/dialogs/info64.png';
import { AppButton } from '../app-button/app-button';
import { Modal } from '../modal/modal';

import styles from './app-message-dialog.module.css';

export type TAppMessageDialogProps = {
  messageType: 'info' | 'error' | 'alert';
  message: string;
  onCloseEvent: () => void;
};

export const AppMessageDialog = (props: TAppMessageDialogProps): React.JSX.Element => {
  let icoPic;
  switch (props.messageType) {
    case 'info':
      icoPic = infoIco;
      break;

    case 'error':
      icoPic = errorIco;
      break;

    case 'alert':
      icoPic = alertIco;
      break;

    default:
      icoPic = alertIco;
  }

  return (
    <Modal onCloseEvent={props.onCloseEvent}>
      <div className={styles.container}>
        <img className={styles.icon} src={icoPic} alt={'Icon'}></img>
        <p className={styles.message}>{props.message}</p>
      </div>
      <AppButton onClick={props.onCloseEvent} caption="Ok"></AppButton>
    </Modal>
  );
};
