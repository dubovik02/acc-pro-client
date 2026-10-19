import type { TModalOverlayProps } from '@/utils/types';

import styles from './modal-overlay.module.css';

export const ModalOverlay = (props: TModalOverlayProps): React.JSX.Element => {
  return (
    <div
      className={styles.modalOverlay__container}
      onClick={props.onCloseEvent}
      data-card-test={'overlay'}
    >
      {props.content}
    </div>
  );
};
